// Letters on the stickers of the 3D cube, for blindfolded solving. They belong to the
// pieces, so they turn along. When the cube is still, they are all the right way up, as
// an M would look like a W.
import * as THREE from "three";

// In the units of a piece, which goes from -1 to 1 on every side.
const SIZE = 1.15;
const ABOVE_STICKER = 1.02;
const PIXELS = 128;

const BADGE = "#16202c";
const INK = "#ffffff";

const NAME = "letter";

const NORMALS = {
  up: [0, 1, 0],
  down: [0, -1, 0],
  left: [-1, 0, 0],
  right: [1, 0, 0],
  front: [0, 0, 1],
  back: [0, 0, -1],
};

// Above and below there is no "up", so the letters there stand on the front side.
const getUp = (normal) => {
  if (normal.y > 0.5) return new THREE.Vector3(0, 0, -1);
  if (normal.y < -0.5) return new THREE.Vector3(0, 0, 1);
  return new THREE.Vector3(0, 1, 0);
};

// A round badge, which looks like the one in the texts and not like a move.
const drawLetter = (text) => {
  const canvas = document.createElement("canvas");
  canvas.width = PIXELS;
  canvas.height = PIXELS;
  // Not every browser of a test can draw.
  const context = window.CanvasRenderingContext2D && canvas.getContext("2d");
  if (!context) return null;
  const middle = PIXELS / 2;
  context.fillStyle = BADGE;
  context.beginPath();
  context.arc(middle, middle, middle - 2, 0, 2 * Math.PI);
  context.fill();
  context.fillStyle = INK;
  context.font = `700 ${PIXELS * 0.68}px Roboto, Arial, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  context.fillText(text, middle, middle + PIXELS * 0.245);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
};

export const createStickerLetters = () => {
  const materials = new Map();
  let geometry = null;

  const getMaterial = (text) => {
    if (!materials.has(text)) {
      materials.set(
        text,
        new THREE.MeshBasicMaterial({
          map: drawLetter(text),
          transparent: true,
        })
      );
    }
    return materials.get(text);
  };

  const makeUpright = (uiPiece) => {
    const back = uiPiece.quaternion.clone().invert();
    uiPiece.children
      .filter(({ name }) => name === NAME)
      .forEach((letter) => {
        const normal = new THREE.Vector3(
          ...NORMALS[letter.userData.face]
        ).applyQuaternion(uiPiece.quaternion);
        const up = getUp(normal);
        const right = new THREE.Vector3().crossVectors(up, normal);
        const upright = new THREE.Matrix4().makeBasis(right, up, normal);
        letter.quaternion.setFromRotationMatrix(upright).premultiply(back);
      });
  };

  // texts: what is on each face of the piece, if there is something.
  const add = (uiPiece, texts) => {
    Object.entries(texts).forEach(([face, text]) => {
      geometry ??= new THREE.PlaneGeometry(1, 1);
      const letter = new THREE.Mesh(geometry, getMaterial(text));
      letter.name = NAME;
      letter.userData = { face, text };
      letter.position.set(...NORMALS[face]).multiplyScalar(ABOVE_STICKER);
      letter.scale.setScalar(SIZE);
      uiPiece.add(letter);
    });
    makeUpright(uiPiece);
  };

  const dispose = () => {
    materials.forEach((material) => {
      material.map?.dispose();
      material.dispose();
    });
    materials.clear();
    geometry?.dispose();
    geometry = null;
  };

  return { add, makeUpright, dispose };
};
