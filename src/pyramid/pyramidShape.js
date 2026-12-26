// How a pyramid is drawn, touched and looked at. The 3D app asks this wherever a cube
// and a pyramid are not the same.
import * as THREE from "three";
import {
  CORNERS,
  OPPOSITE_CORNERS,
  findCorners,
  getSolvedPyramid,
  isMove,
} from "./pyramidMoves.js";

// For the distance of the camera, it is as big as a cube with this many layers.
export const PYRAMID_SIZE = 3;

// The length of an edge of a small triangle. A whole edge has three of them.
const UNIT = 1.52;
const NUM_ROWS = 3;

const SCALE = UNIT / (2 * Math.SQRT2);

const toVector = ([x, y, z]) => new THREE.Vector3(x, y, z);

const CORNER_LETTERS = Object.keys(CORNERS);

// From the middle to each corner, with a length of 1.
const DIRECTIONS = Object.fromEntries(
  CORNER_LETTERS.map((letter) => [
    letter,
    toVector(CORNERS[letter]).normalize(),
  ])
);

const NORMALS = Object.fromEntries(
  Object.entries(OPPOSITE_CORNERS).map(([face, corner]) => [
    face,
    DIRECTIONS[corner].clone().negate(),
  ])
);

const RADIUS = Math.sqrt(3) * NUM_ROWS * SCALE;
const FACE_DISTANCE = RADIUS / 3;
const HEIGHT = RADIUS + FACE_DISTANCE;

// The point that is so many rows away from the faces opposite of the corners. The
// numbers have a sum of three, such as { U: 3 } for the top.
const getPoint = (rows) =>
  Object.entries(rows).reduce(
    (point, [letter, count]) =>
      point.addScaledVector(toVector(CORNERS[letter]), count * SCALE),
    new THREE.Vector3()
  );

const others = (letters) =>
  CORNER_LETTERS.filter((letter) => !letters.includes(letter));

// Where the corners of a piece are. A tip and an edge are small pyramids, and a centre
// has six corners.
const getOutline = (letters, isTip) => {
  if (letters.length === 2) {
    const [one, other] = letters;
    return [
      { [one]: 2, [other]: 1 },
      { [one]: 1, [other]: 2 },
      ...others(letters).map((letter) => ({
        [one]: 1,
        [other]: 1,
        [letter]: 1,
      })),
    ];
  }
  const [own] = letters;
  const next = others(letters).map((letter) => ({ [own]: 2, [letter]: 1 }));
  if (isTip) return [{ [own]: 3 }, ...next];
  const pairs = others(letters).map((left) =>
    Object.fromEntries([
      [own, 1],
      ...others([own, left]).map((letter) => [letter, 1]),
    ])
  );
  return [...next, ...pairs];
};

const getMiddle = (points) =>
  points
    .reduce((sum, point) => sum.add(point), new THREE.Vector3())
    .divideScalar(points.length);

// The three corners in the order that shows them from outside.
const orderFromOutside = (triangle, outwards) => {
  const [a, b, c] = triangle;
  const normal = b.clone().sub(a).cross(c.clone().sub(a));
  return normal.dot(outwards) > 0 ? [a, b, c] : [a, c, b];
};

// All the sides of a piece: the triangles that have every other corner behind them.
const getSides = (points) => {
  const middle = getMiddle(points);
  const sides = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      for (let k = j + 1; k < points.length; k++) {
        const triangle = [points[i], points[j], points[k]];
        const center = getMiddle(triangle);
        const ordered = orderFromOutside(triangle, center.clone().sub(middle));
        const [a, b, c] = ordered;
        const normal = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
        const isSide = points.every(
          (point) => point.clone().sub(a).dot(normal) < 0.001
        );
        if (isSide) sides.push(ordered);
      }
    }
  }
  return sides;
};

// A very little bigger than its place, so that no light comes through between two pieces.
const GROWTH = 0.003;

// How far the flat part of each side is from its edges. It is as wide as on the pieces of
// a cube, so that both look as if they were made in the same way.
const RIM = 0.075;
const ROUNDING = 0.08 * UNIT;
const STEPS_OF_ROUNDING = 5;
const ABOVE_BODY = 0.008 * UNIT;

const getNormal = ([a, b, c]) =>
  b.clone().sub(a).cross(c.clone().sub(a)).normalize();

// Some directions from one to another one.
const makeArc = (from, to) =>
  Array.from({ length: STEPS_OF_ROUNDING + 1 }, (_, step) =>
    from
      .clone()
      .lerp(to, step / STEPS_OF_ROUNDING)
      .normalize()
  );

// The two triangles between four points.
const fill = (a, b, c, d) => [a, b, c, b, d, c];

// The sides that meet at a corner, one next to the other, and from outside the way that
// a clock does not go.
const sortAround = (normals, outwards) => {
  const [first] = normals;
  const right = first
    .clone()
    .addScaledVector(outwards, -first.dot(outwards))
    .normalize();
  const up = outwards.clone().cross(right);
  const getAngle = (normal) => Math.atan2(normal.dot(up), normal.dot(right));
  return [...normals].sort((one, other) => getAngle(one) - getAngle(other));
};

// The lights around a cube make the round edges of its pieces a little brighter than the
// flat sides. Here that is a part of the colours.
const MAX_BRIGHTNESS = 1.5;

const getBrightness = (normal, sides) =>
  Math.min(
    MAX_BRIGHTNESS,
    1 / Math.max(...sides.map((side) => normal.dot(side.normal)))
  );

// A piece with round edges and corners, like those of a cube: triangles of
// { point, brightness }. Each piece is a tetrahedron or an octahedron with equal edges, so a
// smaller one inside, with a ball that rolls over it, has the same shape everywhere.
const makeBody = (points) => {
  const middle = getMiddle(points);
  const sides = getSides(points).map((corners) => ({
    corners,
    normal: getNormal(corners),
  }));
  const neighbours = sides.flatMap((side, index) =>
    sides.slice(index + 1).flatMap((other) => {
      const shared = side.corners.filter((point) =>
        other.corners.includes(point)
      );
      return shared.length === 2 ? [{ sides: [side, other], shared }] : [];
    })
  );
  // The radius with which the flat part of a side begins at the rim.
  const [one, other] = neighbours[0].sides;
  const between = Math.PI - one.normal.angleTo(other.normal);
  const radius = RIM * Math.tan(between / 2);
  const distance = one.corners[0].clone().sub(middle).dot(one.normal);
  const place = (point, normal) => ({
    point: point
      .clone()
      .lerp(middle, radius / distance - GROWTH)
      .addScaledVector(normal, radius),
    brightness: getBrightness(normal, sides),
  });

  const flat = sides.flatMap(({ corners, normal }) =>
    corners.map((corner) => place(corner, normal))
  );
  const edges = neighbours.flatMap(({ sides: [left, right], shared }) => {
    const outwards = left.normal.clone().add(right.normal);
    const [from, to] = shared;
    const isTurned =
      right.normal.clone().cross(left.normal).dot(to.clone().sub(from)) < 0;
    const [start, end] = isTurned ? [to, from] : [from, to];
    if (outwards.lengthSq() === 0) return [];
    const arc = makeArc(left.normal, right.normal);
    return arc
      .slice(1)
      .flatMap((normal, index) =>
        fill(
          place(start, arc[index]),
          place(end, arc[index]),
          place(start, normal),
          place(end, normal)
        )
      );
  });
  const corners = points.flatMap((point) => {
    const outwards = point.clone().sub(middle).normalize();
    const around = sortAround(
      sides
        .filter((side) => side.corners.includes(point))
        .map(({ normal }) => normal),
      outwards
    );
    return around.flatMap((normal, index) => {
      const outline = makeArc(normal, around[(index + 1) % around.length]);
      const rays = outline.map((end) => makeArc(outwards, end));
      return rays
        .slice(1)
        .flatMap((ray, number) =>
          ray
            .slice(1)
            .flatMap((end, step) =>
              fill(
                place(point, rays[number][step]),
                place(point, rays[number][step + 1]),
                place(point, ray[step]),
                place(point, end)
              )
            )
        );
    });
  });
  return [...flat, ...edges, ...corners];
};

// A sticker with round corners, as triangles around its middle.
const makeSticker = (triangle, normal) => {
  const middle = getMiddle(triangle);
  const raised = triangle.map((point) =>
    point.clone().addScaledVector(normal, ABOVE_BODY)
  );
  const [a, b, c] = orderFromOutside(raised, normal);
  // Outwards from the middle of each side.
  const getSideNormal = (from, to) =>
    to.clone().sub(from).cross(normal).normalize();
  const sideNormals = [
    getSideNormal(c, a),
    getSideNormal(a, b),
    getSideNormal(b, c),
  ];
  const center = middle.clone().addScaledVector(normal, ABOVE_BODY);
  const outline = [a, b, c].flatMap((corner, index) => {
    // The rounding begins where both sides are this far away.
    const inner = corner.clone().add(
      center
        .clone()
        .sub(corner)
        .normalize()
        .multiplyScalar(2 * (RIM + ROUNDING))
    );
    const from = sideNormals[index];
    const to = sideNormals[(index + 1) % 3];
    return Array.from({ length: STEPS_OF_ROUNDING + 1 }, (_, step) =>
      inner.clone().addScaledVector(
        from
          .clone()
          .lerp(to, step / STEPS_OF_ROUNDING)
          .normalize(),
        ROUNDING
      )
    );
  });
  return outline.flatMap((point, index) => [
    center,
    point,
    outline[(index + 1) % outline.length],
  ]);
};

const PIECES = new Map(
  getSolvedPyramid().map((piece) => {
    const letters = findCorners([piece.x, piece.y, piece.z]);
    const rows = getOutline(letters, piece.isTip);
    const stickers = Object.fromEntries(
      Object.entries(piece.faces).map(([localFace, face]) => {
        const triangle = rows
          .filter((each) => !each[OPPOSITE_CORNERS[face]])
          .map(getPoint);
        return [localFace, { triangle, normal: NORMALS[face] }];
      })
    );
    return [
      piece.id,
      {
        body: makeBody(rows.map(getPoint)),
        stickers: Object.entries(stickers).map(
          ([localFace, { triangle, normal }]) => ({
            localFace,
            normal,
            middle: getMiddle(triangle),
            points: makeSticker(triangle, normal),
          })
        ),
      },
    ];
  })
);

// getColor: of a sticker by its letter, or of the body for "-".
const makePieceGeometry = ({ id, faces }, getColor) => {
  const { body, stickers } = PIECES.get(id);
  const positions = [];
  const colors = [];
  const add = ({ x, y, z }, { r, g, b }, brightness = 1) => {
    positions.push(x, y, z);
    colors.push(r * brightness, g * brightness, b * brightness);
  };
  const bodyColor = getColor("-");
  body.forEach(({ point, brightness }) => add(point, bodyColor, brightness));
  stickers.forEach(({ localFace, points }) => {
    const color = getColor(faces[localFace]);
    points.forEach((point) => add(point, color));
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  return geometry;
};

const FRONT = new THREE.Vector3(0, 0, 1);
const SIGN_SIZE = 0.17 * UNIT;

// Where a sign goes on each sticker of a piece.
const getSignPlaces = ({ id }) =>
  Object.fromEntries(
    PIECES.get(id).stickers.map(({ localFace, normal, middle }) => [
      localFace,
      {
        position: middle.clone().addScaledVector(normal, 2 * ABOVE_BODY),
        quaternion: new THREE.Quaternion().setFromUnitVectors(FRONT, normal),
        size: SIGN_SIZE,
      },
    ])
  );

const ROOM_BELOW = 0.45;

// Holds everything so that U is on top and F in front, with the middle of its height in
// the middle of the picture.
const createHolder = () => {
  const up = DIRECTIONS.U;
  const forward = NORMALS.F.clone()
    .addScaledVector(up, -NORMALS.F.dot(up))
    .normalize();
  const right = up.clone().cross(forward);
  const holder = new THREE.Group();
  holder.quaternion
    .setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, forward))
    .invert();
  // The lower corners come closer to the camera, so they need more room than the top.
  holder.position.y = ROOM_BELOW - (RADIUS - FACE_DISTANCE) / 2;
  holder.updateMatrixWorld();
  return holder;
};

// How far a point is from the face opposite of a corner, in rows.
const countRows = (point, letter) =>
  ((point.dot(DIRECTIONS[letter]) + FACE_DISTANCE) / HEIGHT) * NUM_ROWS;

// A swipe has to go about the way that a turn would go. This is the cosine.
const MIN_SIMILARITY = 0.7;

// Which turn a swipe makes that begins at this point. Each corner whose layer has the
// point can turn. On a tip only the tip turns, as with a real one.
export const getPyramidTurn = ({
  camera,
  size,
  point,
  face,
  swipe,
  holder,
}) => {
  const toPixels = (local) => {
    const { x, y } = holder.localToWorld(local.clone()).project(camera);
    return new THREE.Vector2((x * size.width) / 2, (y * size.height) / 2);
  };
  const start = toPixels(point);
  const [best] = CORNER_LETTERS.filter(
    (letter) =>
      letter !== OPPOSITE_CORNERS[face] && countRows(point, letter) > 1
  )
    .map((letter) => {
      const isTip = countRows(point, letter) > 2;
      // Clockwise, along the rows of this face.
      const direction = NORMALS[face].clone().cross(DIRECTIONS[letter]);
      direction.normalize().multiplyScalar(0.1);
      const onScreen = toPixels(point.clone().add(direction)).sub(start);
      return {
        letter: isTip ? letter.toLowerCase() : letter,
        similarity: onScreen.normalize().dot(swipe.clone().normalize()),
      };
    })
    .sort((a, b) => Math.abs(b.similarity) - Math.abs(a.similarity));
  if (!best || Math.abs(best.similarity) < MIN_SIMILARITY) return null;
  return `${best.letter}${best.similarity > 0 ? "" : "'"}`;
};

// Finds what is under a finger: { id, point, face }, with the point as in the solved
// position of the pyramid.
export const findTouched = ({ camera, screenPosition, holder, uiPieces }) => {
  camera.updateMatrixWorld();
  holder.updateMatrixWorld();
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(screenPosition, camera);
  const [hit] = raycaster.intersectObjects(uiPieces, false);
  if (!hit) return null;
  const point = holder.worldToLocal(hit.point.clone());
  // The face that the point is closest to.
  const face = Object.keys(NORMALS).reduce((best, other) =>
    point.dot(NORMALS[other]) > point.dot(NORMALS[best]) ? other : best
  );
  return { id: hit.object.userData, point, face };
};

// The rows that turn, counted from the face opposite of the corner, and how long an arrow
// is there.
const ROWS_OF_ARROWS = {
  tip: [{ row: 2.3, length: 0.62, size: 0.62 }],
  corner: [{ row: 1.5, length: 1.55, size: 0.95 }],
  whole: [
    { row: 0.5, length: 2.2, size: 0.95 },
    { row: 1.5, length: 1.55, size: 0.95 },
  ],
};

const getKindOfTurn = (letter) => {
  if (letter === "y") return "whole";
  return letter === letter.toUpperCase() ? "corner" : "tip";
};

// An arrow on each face that turns along.
export const placePyramidArrows = ({ id }) => {
  const [letter, suffix] = id;
  const kind = getKindOfTurn(letter);
  const corner = kind === "whole" ? "U" : letter.toUpperCase();
  const axis = DIRECTIONS[corner];
  return Object.entries(OPPOSITE_CORNERS)
    .filter(([, opposite]) => opposite !== corner)
    .flatMap(([face]) =>
      ROWS_OF_ARROWS[kind].map(({ row, length, size }) => {
        const normal = NORMALS[face];
        // Along the axis up to this row, and then out to the face.
        const height = (row / NUM_ROWS) * HEIGHT - FACE_DISTANCE;
        const outwards = normal
          .clone()
          .addScaledVector(axis, -normal.dot(axis))
          .normalize();
        const distance =
          (FACE_DISTANCE - height * axis.dot(normal)) / outwards.dot(normal);
        const position = axis
          .clone()
          .multiplyScalar(height)
          .addScaledVector(outwards, distance);
        const clockwise = position.clone().cross(axis).normalize();
        return {
          position,
          normal,
          direction: suffix ? clockwise.negate() : clockwise,
          // Before it is made smaller.
          length: (length * UNIT) / size,
          size,
        };
      })
    );
};

// How far the camera goes around, and how high it is. The front is always in sight, and
// a part of the side next to it.
const LOOK_HEIGHT = 0.62;

const PYRAMID_LOOKS = {
  right: { angle: 0.8 },
  left: { angle: -0.8 },
  farRight: { angle: 1.75 },
  farLeft: { angle: -1.75 },
  U: { angle: 0.35, height: 1 },
  D: { angle: 0.3, height: -0.9 },
  F: { angle: 0.15, height: 0.45 },
  L: { angle: -0.75, height: 0.5 },
  R: { angle: 0.75, height: 0.5 },
  B: { angle: 2.45, height: 0.5 },
};

// Where the label of the front goes: below its lower edge, or on its tip when it is seen
// from below.
const MIN_IN_SIGHT = 0.12;
const LABEL_DISTANCE = 0.3;

const getFrontSpot = (camera, holder) => {
  const normal = NORMALS.F.clone().applyQuaternion(holder.quaternion);
  const toCamera = camera.position.clone().sub(holder.position);
  const isInSight =
    toCamera.dot(normal) - FACE_DISTANCE > MIN_IN_SIGHT * toCamera.length();
  // The face leans back, from its lower edge to the top.
  const depth = FACE_DISTANCE * Math.sqrt(2);
  const part = camera.position.y < 0 ? 0.8 : -LABEL_DISTANCE / HEIGHT;
  const point = new THREE.Vector3(
    0,
    part * HEIGHT - FACE_DISTANCE,
    depth * (1 - Math.max(0, part))
  );
  return { isInSight, point: point.add(holder.position) };
};

export const createPyramidShape = () => {
  const holder = createHolder();

  // Whether the user can see a piece from here.
  const isInSight = (camera, uiPiece) => {
    const toCamera = holder.worldToLocal(camera.position.clone());
    return PIECES.get(uiPiece.userData).stickers.some(({ normal }) => {
      const turned = normal.clone().applyQuaternion(uiPiece.quaternion);
      return toCamera.dot(turned) - FACE_DISTANCE > 0.1 * toCamera.length();
    });
  };

  return {
    holder,
    size: PYRAMID_SIZE,
    looks: PYRAMID_LOOKS,
    height: LOOK_HEIGHT,
    numSides: 3,
    // The colours have to be exactly right on every face, so no light is needed.
    material: new THREE.MeshBasicMaterial({ vertexColors: true }),
    isMove,
    makePieceGeometry,
    getSignPlaces,
    isInSight,
    getFrontSpot: (camera) => getFrontSpot(camera, holder),
    placeArrows: placePyramidArrows,
    findTouched: (camera, screenPosition, uiPieces) =>
      findTouched({ camera, screenPosition, uiPieces, holder }),
    getTurn: (camera, size, { point, face }, swipe) =>
      getPyramidTurn({ camera, size, point, face, swipe, holder }),
  };
};
