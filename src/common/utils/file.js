const SIZE_UNITS = [
  'B',
  'KB',
  'MB'
]

const getFileSizeStr = (fileSize, unitIndex = 0) => {
  if (fileSize < 1024) {
    const value = unitIndex === 2 ? Math.round(fileSize * 100) / 100 : Math.floor(fileSize)
    const unit = SIZE_UNITS[unitIndex]
    return `${value} ${unit}`
  }

  return getFileSizeStr(fileSize / 1024, unitIndex + 1)
}

export {
  getFileSizeStr
}
