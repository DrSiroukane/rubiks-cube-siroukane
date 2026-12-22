const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const getClampedNumber = (queryParams, name, min, max, defaultValue) => {
  const value = queryParams.getNumber(name, defaultValue);
  return Number.isFinite(value) ? clamp(value, min, max) : defaultValue;
};

const getClampedInteger = (...args) => Math.round(getClampedNumber(...args));

export const getCubeOptions = (queryParams) => ({
  cubeSize: getClampedInteger(queryParams, "cubeSize", 2, 5, 3),
  animationSpeed: getClampedNumber(
    queryParams,
    "animationSpeed",
    100,
    5000,
    400
  ),
  scrambleMoves: getClampedInteger(queryParams, "scrambleMoves", 10, 100, 75),
  autoRotate: queryParams.getBool("autoRotate", false),
  autoRotateSpeed: getClampedNumber(queryParams, "autoRotateSpeed", 0, 10, 1),
  axesEnabled: queryParams.getBool("axesEnabled", false),
  showMoveLabels: queryParams.getBool("showMoveLabels", true),
});
