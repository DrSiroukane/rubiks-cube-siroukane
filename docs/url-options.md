# URL options

[← Back to the README](../README.md)

The following query params can be added. They work in every cube screen, except for `cubeSize`:

| Query Param     | Description                                    | Values      | Default |
| --------------- | ---------------------------------------------- | ----------- | ------- |
| cubeSize        | The initial size of the cube (playground only) | 2–5         | 3       |
| animationSpeed  | How quickly to animate the moves (see below)   | 100–5000 ms | 400 ms  |
| scrambleMoves   | Number of scramble moves                       | 10–100      | 75      |
| beforeDelay     | Pause after scramble before solving            | 0–5000 ms   | 2000 ms |
| autoRotate      | Auto-rotate the cube                           | bool        | false   |
| autoRotateSpeed | Camera orbit speed (see below)                 | 0–10        | 1       |
| axesEnabled     | Draw the X, Y and Z axes                       | bool        | false   |
| showMoveLabels  | Show current move in the corner overlay        | bool        | true    |

## animationSpeed

The default of 400 ms is for the playground. Everywhere else the app starts with the speed that you chose last, or 1200 ms.

## autoRotateSpeed

This is a dimensionless multiplier passed to Three.js [OrbitControls](https://threejs.org/docs/#examples/en/controls/OrbitControls) — not radians or degrees per second. It controls how fast the camera orbits the cube when `autoRotate` is enabled.

Approximate time for one full 360° orbit:

| Value       | Orbit period |
| ----------- | ------------ |
| 1 (default) | ~60 s        |
| 2           | ~30 s        |
| 5           | ~12 s        |
| 10          | ~6 s         |

In general: **orbit period (seconds) ≈ 60 ÷ value**

## Keyboard shortcuts

**`2`** / **`3`** / **`4`** / **`5`** switch cube size (playground only); **`a`** toggles axes; **`r`** toggles auto-rotate; **`m`** toggles move labels; **`f`** toggles fullscreen. In the lessons and on the other cube screens only **`a`** applies, as the other letters [turn the cube](step-player.md).

## Examples

- `?animationSpeed=250`
- `?animationSpeed=250&cubeSize=4&axesEnabled`
- `?showMoveLabels=false&scrambleMoves=50`
