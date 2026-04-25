import { FileExtension } from '@/common/enums/FileExtension'
import { MimeType } from '@/common/enums/MimeType'

const MIME_TO_EXTENSION = {
  [MimeType.IMAGE_JPEG]: [FileExtension.JPG, FileExtension.JPEG],
  [MimeType.IMAGE_PNG]: [FileExtension.PNG],
  [MimeType.APPLICATION_PDF]: [FileExtension.PDF]
}

const mapHeaderToMime = (header) => {
  switch (header) {
    case '89504e47':
      return MimeType.IMAGE_PNG
    case 'ffd8ffe0':
    case 'ffd8ffe1':
    case 'ffd8ffe2':
    case 'ffd8ffe3':
    case 'ffd8ffe8':
    case 'ffd8ffdb':
      return MimeType.IMAGE_JPEG
    case '25504446':
      return MimeType.APPLICATION_PDF
    default:
      return null
  }
}

const getHeader = (file) => {
  return new Promise((resolve, reject) => {
    const fileReader = new FileReader()

    fileReader.onloadend = (e) => {
      const arr = (new Uint8Array(e.target.result)).subarray(0, 4)
      let header = ''
      for (let i = 0; i < arr.length; i++) {
        header += arr[i].toString(16)
      }

      resolve(header)
    }

    fileReader.onerror = reject
    fileReader.readAsArrayBuffer(file)
  })
}

const getMime = async (file) => {
  try {
    return mapHeaderToMime(await getHeader(file))
  } catch (e) {
    return null
  }
}

const getExtensionsFromMime = (mimeType) => MIME_TO_EXTENSION[mimeType]

export {
  getMime,
  getExtensionsFromMime
}
