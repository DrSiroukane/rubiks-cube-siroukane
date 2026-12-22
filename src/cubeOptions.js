const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

const getClampedNumber = (queryParams, name, min, max, defaultValue) => {
  const value = queryParams.getNumber(name, defaultValue)
  return Number.isFinite(value) ? clamp(value, min, max) : defaultValue
}

export const getCubeOptions = queryParams => ({
  cubeSize: Math.round(getClampedNumber(queryParams, "cubeSize", 2, 5, 3)),
  animationSpeed: getClampedNumber(queryParams, "animationSpeed", 100, 5000, 750),
  autoRotate: queryParams.getBool("autoRotate", false),
  autoRotateSpeed: getClampedNumber(queryParams, "autoRotateSpeed", 0, 10, 1),
  axesEnabled: queryParams.getBool("axesEnabled", false)
})
