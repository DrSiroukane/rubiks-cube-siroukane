import EventEmitter from "events"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import * as L from "./logic"
import * as U from "./logic/utils"

const url = new URL(document.location)
const searchParams = url.searchParams

const queryParamInt = (paramName, min, max, defaultValue) => {
  const clamp = v => {
    const localMin = min !== undefined ? min : Number.MIN_SAFE_INTEGER
    const localMax = max !== undefined ? max : Number.MAX_SAFE_INTEGER
    return Math.max(localMin, Math.min(localMax, v))
  }
  if (!searchParams.has(paramName)) return clamp(defaultValue)
  const valueString = searchParams.get(paramName)
  const valueInteger = Number(valueString)
  const value = Number.isInteger(valueInteger) ? valueInteger : defaultValue
  return clamp(value)
}

const COLOR_TABLE = {
  "U": new THREE.Color("blue"),
  "D": new THREE.Color("green"),
  "L": new THREE.Color("red"),
  "R": new THREE.Color("darkorange"),
  "F": new THREE.Color("yellow"),
  "B": new THREE.Color("ghostwhite"),
  "-": new THREE.Color(0x282828)
}

const threeApp = ({
  cubeSize = 3,
  cubeSizeLocked = false,
  animationSpeed = 750,
  autoRotate = false,
  autoRotateSpeed = 1.0,
  axesEnabled = false
} = {}) => {

  const pieceMaterial = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    metalness: .5,
    roughness: .1,
    clearcoat: .1,
    reflectivity: .5
  })

  const globals = {
    pieceGeometry: undefined,
    cube: undefined,
    renderer: undefined,
    camera: undefined,
    scene: undefined,
    container: undefined,
    puzzleGroup: undefined,
    animationGroup: undefined,
    axesHelper: undefined,
    controls: undefined,
    clock: undefined,
    animationMixer: undefined,
    cubeSize,
    cubeSizeChanged: false,
    animationSpeed,
    axesEnabled: false,
    scrambleEnabled: false,
    animationFrameId: undefined,
    scrambleTimeoutId: undefined,
    disposed: false,
  }

  const SETTINGS_CHANGED_EVENT_NAME = 'settings-changed'

  const eventEmitter = new EventEmitter()

  const addSettingsChangedListener = listener =>
    eventEmitter.on(SETTINGS_CHANGED_EVENT_NAME, listener)

  const removeSettingsChangedListener = listener =>
    eventEmitter.off(SETTINGS_CHANGED_EVENT_NAME, listener)

  const getSettings = () => {
    return {
      cubeSize: globals.cubeSize,
      animationSpeed: globals.animationSpeed,
      autoRotate: globals.controls.autoRotate,
      autoRotateSpeed: globals.controls.autoRotateSpeed,
      axesEnabled: globals.axesEnabled,
      scrambleEnabled: globals.scrambleEnabled,
    }
  }

  const emitSettingsChanged = () => {
    eventEmitter.emit(SETTINGS_CHANGED_EVENT_NAME, getSettings())
  }

  const NUM_RANDOM_MOVES = queryParamInt("randomMoves", 10, 100, 25)
  const BEFORE_DELAY = queryParamInt("beforeDelay", 0, 5000, 2000)

  const makeRotationMatrix4 = rotationMatrix3 => {
    const n11 = rotationMatrix3.get([0, 0])
    const n12 = rotationMatrix3.get([1, 0])
    const n13 = rotationMatrix3.get([2, 0])
    const n21 = rotationMatrix3.get([0, 1])
    const n22 = rotationMatrix3.get([1, 1])
    const n23 = rotationMatrix3.get([2, 1])
    const n31 = rotationMatrix3.get([0, 2])
    const n32 = rotationMatrix3.get([1, 2])
    const n33 = rotationMatrix3.get([2, 2])
    return new THREE.Matrix4().set(
      n11, n12, n13, 0,
      n21, n22, n23, 0,
      n31, n32, n33, 0,
      0, 0, 0, 1)
  }

  const loadGeometry = url =>
    new Promise((resolve, reject) => {
      const loader = new GLTFLoader()
      loader.load(
        url,
        gltf => {
          const bufferGeometry = gltf.scene.children[0].geometry
          resolve(bufferGeometry.toNonIndexed())
        },
        undefined,
        reject)
    })

  const lookupColorForFaceNormal = (piece, normalX, normalY, normalZ) => {
    if (U.closeTo(normalY, 1)) return COLOR_TABLE[piece.faces.up]
    if (U.closeTo(normalY, -1)) return COLOR_TABLE[piece.faces.down]
    if (U.closeTo(normalX, -1)) return COLOR_TABLE[piece.faces.left]
    if (U.closeTo(normalX, 1)) return COLOR_TABLE[piece.faces.right]
    if (U.closeTo(normalZ, 1)) return COLOR_TABLE[piece.faces.front]
    if (U.closeTo(normalZ, -1)) return COLOR_TABLE[piece.faces.back]
    return COLOR_TABLE["-"]
  }

  const setGeometryVertexColors = (piece) => {
    const pieceGeoemtry = globals.pieceGeometry.clone()
    const normalAttribute = pieceGeoemtry.getAttribute("normal")

    const colors = []

    for (let normalIndex = 0; normalIndex < normalAttribute.count; normalIndex += 3) {

      let arrayIndex = normalIndex * normalAttribute.itemSize
      const normalX = normalAttribute.array[arrayIndex++]
      const normalY = normalAttribute.array[arrayIndex++]
      const normalZ = normalAttribute.array[arrayIndex++]

      const color = lookupColorForFaceNormal(piece, normalX, normalY, normalZ)

      colors.push(color.r, color.g, color.b)
      colors.push(color.r, color.g, color.b)
      colors.push(color.r, color.g, color.b)
    }

    pieceGeoemtry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3))

    return pieceGeoemtry
  }

  const recreateUiPieces = () => {
    globals.cube = L.getSolvedCube(globals.cubeSize)
    createUiPieces()
  }

  const clearUiPieces = () => {
    for (const group of [globals.puzzleGroup, globals.animationGroup]) {
      group.children.forEach(uiPiece => uiPiece.geometry.dispose())
      group.clear()
    }
  }

  const createUiPieces = () => {
    // The geometry is loaded asynchronously. init() creates the pieces once it is available.
    if (!globals.pieceGeometry) return
    globals.cube.forEach(piece => {
      const uiPiece = createUiPiece(piece)
      globals.puzzleGroup.add(uiPiece)
    })
  }

  const createUiPiece = piece => {
    const pieceGeometryWithColors = setGeometryVertexColors(piece)
    const uiPiece = new THREE.Mesh(pieceGeometryWithColors, pieceMaterial)
    uiPiece.scale.set(0.5, 0.5, 0.5)
    uiPiece.userData = piece.id
    resetUiPiece(uiPiece, piece)
    return uiPiece
  }

  const resetUiPiece = (uiPiece, piece) => {
    const isEvenSizedCube = globals.cubeSize % 2 === 0
    const adjustValue = v => isEvenSizedCube ? v < 0 ? v + 0.5 : v - 0.5 : v
    uiPiece.position.x = adjustValue(piece.x)
    uiPiece.position.y = adjustValue(piece.y)
    uiPiece.position.z = adjustValue(piece.z)
    uiPiece.setRotationFromMatrix(makeRotationMatrix4(piece.accTransform3))
  }

  const findUiPiece = piece =>
    globals.puzzleGroup.children.find(child => child.userData === piece.id)

  const resetUiPieces = cube => {
    cube.forEach(piece => {
      const uiPiece = findUiPiece(piece)
      resetUiPiece(uiPiece, piece)
    })
  }

  const animate = () => {
    globals.animationFrameId = window.requestAnimationFrame(animate)
    globals.controls.update()
    const delta = globals.clock.getDelta() * globals.animationMixer.timeScale
    globals.animationMixer.update(delta)
    globals.renderer.render(globals.scene, globals.camera)
  }

  const movePiecesBetweenGroups = (uiPieces, fromGroup, toGroup) => {
    if (uiPieces.length) {
      fromGroup.remove(...uiPieces)
      toGroup.add(...uiPieces)
    }
  }

  const createAnimationClip = move => {
    const numTurns = move.numTurns
    const t0 = 0
    const t1 = numTurns * (globals.animationSpeed / 1000)
    const times = [t0, t1]
    const values = []
    const startQuaternion = new THREE.Quaternion()
    const endQuaternion = new THREE.Quaternion()
    const rotationMatrix3 = move.rotationMatrix3
    const rotationMatrix4 = makeRotationMatrix4(rotationMatrix3)
    endQuaternion.setFromRotationMatrix(rotationMatrix4)
    startQuaternion.toArray(values, values.length)
    endQuaternion.toArray(values, values.length)
    const duration = -1
    const tracks = [new THREE.QuaternionKeyframeTrack(".quaternion", times, values)]
    return new THREE.AnimationClip(move.id, duration, tracks)
  }

  const animateMoves = (moves, nextMoveIndex = 0) => {

    if (globals.cubeSizeChanged) {
      globals.scrambleTimeoutId = setTimeout(scramble, 0)
      return
    }

    const move = moves[nextMoveIndex]

    if (!move) {
      setScrambleEnabled(false)
      return null
    }

    const pieces = L.getPieces(globals.cube, move.coordsList)
    const uiPieces = pieces.map(findUiPiece)
    movePiecesBetweenGroups(uiPieces, globals.puzzleGroup, globals.animationGroup)

    const onFinished = () => {
      globals.animationMixer.removeEventListener("finished", onFinished)
      movePiecesBetweenGroups(uiPieces, globals.animationGroup, globals.puzzleGroup)
      globals.cube = move.makeMove(globals.cube)
      const rotationMatrix3 = move.rotationMatrix3
      const rotationMatrix4 = makeRotationMatrix4(rotationMatrix3)
      for (const uiPiece of uiPieces) {
        uiPiece.applyMatrix4(rotationMatrix4)
      }
      animateMoves(moves, nextMoveIndex + 1)
    }

    globals.animationMixer.addEventListener("finished", onFinished)

    const animationClip = createAnimationClip(move)
    const clipAction = globals.animationMixer.clipAction(
      animationClip,
      globals.animationGroup)
    clipAction.setLoop(THREE.LoopOnce)
    clipAction.play()
  }

  /*const makeMove = move => {
    const pieces = L.getPieces(globals.cube, move.coordsList)
    const uiPieces = pieces.map(findUiPiece)
    movePiecesBetweenGroups(uiPieces, globals.puzzleGroup, globals.animationGroup)

    const onFinished = () => {
      globals.animationMixer.removeEventListener("finished", onFinished)
      movePiecesBetweenGroups(uiPieces, globals.animationGroup, globals.puzzleGroup)
      globals.cube = move.makeMove(globals.cube)
      const rotationMatrix3 = move.rotationMatrix3
      const rotationMatrix4 = makeRotationMatrix4(rotationMatrix3)
      for (const uiPiece of uiPieces) {
        uiPiece.applyMatrix4(rotationMatrix4)
      }
    }

    globals.animationMixer.addEventListener("finished", onFinished)

    const animationClip = createAnimationClip(move)
    const clipAction = globals.animationMixer.clipAction(
        animationClip,
        globals.animationGroup)
    clipAction.setLoop(THREE.LoopOnce)
    clipAction.play()
  }*/

  const showSolutionByCheating = randomMoves => {
    const solutionMoves = randomMoves
      .map(move => move.oppositeMoveId)
      .map(id => L.lookupMoveId(globals.cubeSize, id))
      .reverse()
    console.log(`solution moves: ${solutionMoves.map(move => move.id).join(" ")}`)
    animateMoves(solutionMoves)
  }

  const scramble = () => {
    globals.cubeSizeChanged = false
    const randomMoves = U.range(NUM_RANDOM_MOVES).map(() => L.getRandomMove(globals.cubeSize))
    L.removeRedundantMoves(randomMoves)
    console.log(`random moves: ${randomMoves.map(move => move.id).join(" ")}`)
    globals.cube = L.makeMoves(randomMoves, L.getSolvedCube(globals.cubeSize))
    resetUiPieces(globals.cube)
    globals.scrambleTimeoutId = setTimeout(showSolutionByCheating, BEFORE_DELAY, randomMoves)
  }

  const positionCamera = () => {
    const cameraX = globals.cubeSize + 1
    const cameraY = globals.cubeSize + 1
    const cameraZ = globals.cubeSize * 4
    globals.camera.position.set(cameraX, cameraY, cameraZ)
    globals.camera.lookAt(new THREE.Vector3(0, 0, 0))
  }

  const changeCubeSize = () => {
    globals.cubeSizeChanged = false
    clearUiPieces()
    globals.controls.reset()
    positionCamera()
    recreateUiPieces()
  }

  const onWindowResize = () => {
    const { offsetWidth, offsetHeight } = globals.container
    globals.renderer.setSize(offsetWidth, offsetHeight)
    globals.camera.aspect = offsetWidth / offsetHeight
    globals.camera.updateProjectionMatrix()
  }

  const onDocumentKeyDown = e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.ShiftKey) return
    switch (e.key) {
      case '2': return setCubeSize(2)
      case '3': return setCubeSize(3)
      case '4': return setCubeSize(4)
      case '5': return setCubeSize(5)
      case 'a': return toggleAxes()
      case 'r': return toggleAutoRotate()
      default: return
    }
  }

  const init = async container => {

    globals.container = container
    const w = container.offsetWidth
    const h = container.offsetHeight
    globals.renderer = new THREE.WebGLRenderer({ antialias: true })
    globals.renderer.setPixelRatio(window.devicePixelRatio)
    globals.renderer.setSize(w, h)
    container.appendChild(globals.renderer.domElement)

    window.addEventListener("resize", onWindowResize)

    globals.scene = new THREE.Scene()
    globals.scene.background = new THREE.Color(0x000000)
    globals.camera = new THREE.PerspectiveCamera(34, w / h, 1, 100)
    positionCamera()
    globals.scene.add(globals.camera)

    const LIGHT_COLOR = 0xffffff
    const LIGHT_INTENSITY = 2
    const LIGHT_DISTANCE = 4

    const light1 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY)
    light1.position.set(0, 0, LIGHT_DISTANCE)
    globals.scene.add(light1)

    const light2 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY)
    light2.position.set(0, 0, -LIGHT_DISTANCE)
    globals.scene.add(light2)

    const light3 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY)
    light3.position.set(0, LIGHT_DISTANCE, 0)
    globals.scene.add(light3)

    const light4 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY)
    light4.position.set(0, -LIGHT_DISTANCE, 0)
    globals.scene.add(light4)

    const light5 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY)
    light5.position.set(LIGHT_DISTANCE, 0, 0)
    globals.scene.add(light5)

    const light6 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY)
    light6.position.set(-LIGHT_DISTANCE, 0, 0)
    globals.scene.add(light6)

    globals.puzzleGroup = new THREE.Group()
    globals.scene.add(globals.puzzleGroup)

    globals.animationGroup = new THREE.Group()
    globals.scene.add(globals.animationGroup)

    globals.controls = new OrbitControls(globals.camera, globals.renderer.domElement)
    globals.controls.minDistance = 5.0
    globals.controls.maxDistance = 40.0
    globals.controls.enableDamping = true
    globals.controls.dampingFactor = 0.9
    globals.controls.autoRotate = autoRotate
    globals.controls.autoRotateSpeed = autoRotateSpeed

    globals.clock = new THREE.Clock()
    globals.animationMixer = new THREE.AnimationMixer()

    if (axesEnabled) {
      setAxesEnabled(true)
    }

    globals.cube = L.getSolvedCube(globals.cubeSize)
    const pieceGeometry = await loadGeometry(`${process.env.PUBLIC_URL}/cube-bevelled.glb`)

    // The user may have left the screen while the geometry was loading.
    if (globals.disposed) {
      pieceGeometry.dispose()
      return
    }

    globals.pieceGeometry = pieceGeometry
    createUiPieces()

    animate()

    document.addEventListener("keydown", onDocumentKeyDown)
  }

  const dispose = () => {
    if (globals.disposed) return
    globals.disposed = true

    window.cancelAnimationFrame(globals.animationFrameId)
    clearTimeout(globals.scrambleTimeoutId)
    window.removeEventListener("resize", onWindowResize)
    document.removeEventListener("keydown", onDocumentKeyDown)
    eventEmitter.removeAllListeners()

    // init() may have failed early, e.g. if WebGL is not available.
    if (!globals.renderer) return

    clearUiPieces()
    removeAxesHelper()
    globals.pieceGeometry?.dispose()
    pieceMaterial.dispose()
    globals.controls.dispose()
    globals.renderer.dispose()
    // Browsers only allow a limited number of live WebGL contexts, so release this one now.
    globals.renderer.forceContextLoss()
    globals.renderer.domElement.remove()
  }

  const addAxesHelper = () => {
    if (globals.axesHelper) return
    globals.axesHelper = new THREE.AxesHelper(5)
    globals.scene.add(globals.axesHelper)
  }

  const removeAxesHelper = () => {
    if (!globals.axesHelper) return
    globals.scene.remove(globals.axesHelper)
    globals.axesHelper.dispose()
    globals.axesHelper = undefined
  }

  const setCubeSize = value => {
    if (cubeSizeLocked) return

    if (globals.scrambleEnabled) {
      console.log("You can not change size while scrambling !")
      return;
    }

    globals.cubeSizeChanged = value !== globals.cubeSize
    globals.cubeSize = value
    if (globals.cubeSizeChanged) {
      changeCubeSize()
    }

    emitSettingsChanged()
  }

  const setAnimationSpeed = value => {
    globals.animationSpeed = value
    emitSettingsChanged()
  }

  const setAutoRotate = value => {
    globals.controls.autoRotate = value
    emitSettingsChanged()
  }

  const setAutoRotateSpeed = value => {
    globals.controls.autoRotateSpeed = value
    emitSettingsChanged()
  }

  const setAxesEnabled = value => {
    globals.axesEnabled = value
    globals.axesEnabled ? addAxesHelper() : removeAxesHelper()
    emitSettingsChanged()
  }

  const setScrambleEnabled = value => {
    // There is nothing to scramble until the pieces have been created.
    if (value && !globals.pieceGeometry) return

    globals.scrambleEnabled = value
    if (globals.scrambleEnabled) {
      scramble()
    }
    emitSettingsChanged()
  }

  const toggleAxes = () => {
    setAxesEnabled(!globals.axesEnabled)
  }

  const toggleAutoRotate = () => {
    setAutoRotate(!globals.controls.autoRotate)
  }

  return {
    init,
    dispose,
    addSettingsChangedListener,
    removeSettingsChangedListener,
    setCubeSize,
    setAnimationSpeed,
    setAutoRotate,
    setAutoRotateSpeed,
    setAxesEnabled,
    setScrambleEnabled,
    getSettings
  }
}

export default threeApp
