import React from 'react'
import PropTypes from 'prop-types'
import useDrivePicker from 'react-google-drive-picker'
import { FileExtension } from '@/common/enums/FileExtension'
import { GoogleDriveIcon } from '@/Icons/GoogleDrive'
import { DocumentsTable } from './GoogleDrivePicker.styles'
import { StorageButton } from './StorageButton'
import { StorageUploadFile } from './StorageUploadFile'
import { ValidationService } from './ValidationService'

const CLIENT_ID = '<GOOGLE_DRIVE_CLIENT_ID>'
const API_KEY = '<GOOGLE_DRIVE_API_KEY>'
const STORAGE_NAME = 'Google drive'
const MAX_FILE_SIZE_MB = 100

const SUPPORTED_DOCUMENT_EXTENSIONS = [
  FileExtension.JPG,
  FileExtension.JPEG,
  FileExtension.PNG,
  FileExtension.PDF
]

const GoogleDrivePicker = ({
  files,
  onFileValidationFailed,
  onSizeValidationFailed,
  setFiles
}) => {
  const [openPicker] = useDrivePicker()

  const getUnsupportedFilesNames = (files) => (
    files.reduce((acc, file) => {
      const isSizeValid = ValidationService.isSizeValid(
        MAX_FILE_SIZE_MB,
        file.sizeBytes,
        onSizeValidationFailed
      )

      const isFormatValid = ValidationService.isFormatValid(
        SUPPORTED_DOCUMENT_EXTENSIONS,
        file.mimeType,
        file.name
      )

      if (!isSizeValid || !isFormatValid) {
        acc.push(file.name)
      }

      return acc
    }, [])
  )

  const areFilesValid = (files) => {
    const unsupportedFiles = getUnsupportedFilesNames(files)

    !!unsupportedFiles.length &&
      onFileValidationFailed(unsupportedFiles, files)

    return !unsupportedFiles.length
  }

  const pickerCallback = ({ docs }) => {
    if (docs && areFilesValid(docs)) {
      const alreadyUploadedFilesIds = files.map((file) => file.id)
      const filteredFiles = docs.filter((doc) => (
        !alreadyUploadedFilesIds.includes(doc.id)
      ))

      setFiles({
        googleDrive: [...files, ...filteredFiles]
      })
    }
  }

  const handleOpenPicker = () => (
    openPicker({
      clientId: CLIENT_ID,
      developerKey: API_KEY,
      viewId: 'DOCS',
      showUploadView: true,
      supportDrives: true,
      multiselect: true,
      callbackFunction: pickerCallback
    })
  )

  const removeFile = (id) => {
    const filteredFiles = files.filter((file) => file.id !== id)

    setFiles({
      googleDrive: filteredFiles
    })
  }

  return (
    <>
      <StorageButton
        icon={<GoogleDriveIcon />}
        isActive={!!files.length}
        onClick={handleOpenPicker}
        storageName={STORAGE_NAME}
      />
      {
        !!files.length && (
          <DocumentsTable>
            {
              files.map((file) => (
                <StorageUploadFile
                  key={file.id}
                  file={file}
                  removeFile={removeFile}
                  uploading={false}
                />
              ))
            }
          </DocumentsTable>
        )
      }
    </>
  )
}

GoogleDrivePicker.propTypes = {
  files: PropTypes.arrayOf(
    PropTypes.shape({
      description: PropTypes.string,
      embedUrl: PropTypes.string,
      iconUrl: PropTypes.string,
      id: PropTypes.string,
      isShared: PropTypes.bool,
      lastEditedUtc: PropTypes.number,
      mimeType: PropTypes.string,
      name: PropTypes.string,
      serviceId: PropTypes.string,
      sizeBytes: PropTypes.number,
      type: PropTypes.string,
      url: PropTypes.string
    })
  ),
  onFileValidationFailed: PropTypes.func.isRequired,
  onSizeValidationFailed: PropTypes.func.isRequired,
  setFiles: PropTypes.func.isRequired
}

export {
  GoogleDrivePicker
}
