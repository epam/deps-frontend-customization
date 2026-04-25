import { getFileExtension } from '@/common/utils/getFileExtension'
import { getExtensionsFromMime } from '@/common/utils/getMime'

const convertBytesToMegaBytes = (bytes) => bytes / (1024 * 1024)

class ValidationService {
  static isSizeValid (
    maxFileSize,
    fileSize,
    cb
  ) {
    const fileSizeInMb = convertBytesToMegaBytes(fileSize)
    const isFileSizeValid = fileSizeInMb <= maxFileSize
    !isFileSizeValid && cb()
    return isFileSizeValid
  }

  static isFormatValid (
    supportedExtensions,
    mimeType,
    name
  ) {
    const extensions = getExtensionsFromMime(mimeType)
    const nameExtension = getFileExtension(name)

    if (
      !extensions ||
      extensions?.every((extension) => extension !== nameExtension)
    ) {
      return false
    }

    return (
      extensions.some((e) => supportedExtensions.includes(e))
    )
  }
}

export {
  ValidationService
}
