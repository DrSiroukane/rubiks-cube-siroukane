# Description

A [three.js](https://threejs.org/) visualisation of solving a Rubik's cube.

# Status

Currently, I have not implemented the solving part. Instead, I am cheating
by using a reversed list of opposite moves as the solution.

# Screens

The main menu leads to:

* **Example App** - a cube with all the settings, whose size can be changed
* **2x2x2, 3x3x3, 4x4x4 and 5x5x5 Cube** - one screen per cube size

# Query Params

The following query params can be added. They apply to every screen,
except for `cubeSize` which only applies to the Example App:

| Query Param | Description | Values | Default |
| ----------- | ----------- | ------ | ------- |
| cubeSize        | The initial size of the cube | 2-5 | 3 |
| animationSpeed  | How long each move takes | 100-5000 ms | 750 ms |
| autoRotate      | Auto rotate the cube | bool | false |
| autoRotateSpeed | Speed of auto rotation (if enabled) | 0-10 | 1 |
| axesEnabled     | Draw the X, Y and Z axes | bool | false |

## Examples

* `?animationSpeed=250`
* `?animationSpeed=250&cubeSize=2`
* `?animationSpeed=250&cubeSize=4`
* `?animationSpeed=250&cubeSize=4&axesEnabled`

# TODO

* ~~Improve the look of the cube pieces~~
* ~~Add a slide-out panel to configure the size, speed etc~~
* Implement an algorithm to solve the cube properly

# Links

* [Rubik's Cube - Wikipedia](https://en.wikipedia.org/wiki/Rubik%27s_Cube)
* [three.js documentation](https://threejs.org/docs/index.html)
* [Some examples of how to manually create AnimationClips](https://threejs.org/examples/js/animation/AnimationClipCreator.js)
    * this link came from [the three.js documentation for KeyframeTrack](https://threejs.org/docs/index.html#api/animation/KeyframeTrack)
* [Rubik's Cube Notation - How to read the rotation letters](https://ruwix.com/the-rubiks-cube/notation/)
* [Advanced Rubik's Cube Notation](https://ruwix.com/the-rubiks-cube/notation/advanced/)
