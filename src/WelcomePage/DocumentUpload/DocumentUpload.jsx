import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'
import { ButtonType } from '@/common/enums/ButtonType'
import { ComponentSize } from '@/common/enums/ComponentSize'
import { ExtractionType } from '@/common/enums/ExtractionType'
import { FileExtension } from '@/common/enums/FileExtension'
import { documentTypeShape } from '@/common/models/DocumentType'
import { getMime } from '@/common/utils/getMime'
import { throttleAndMergeArgs } from '@/common/utils/throttleAndMergeArgs'
import { LoadingIcon } from '@/Icons/LoadingIcon'
import { PlusCircleFilledIcon } from '@/Icons/PlusCircleFilledIcon'
import { UploadFilledIcon } from '@/Icons/UploadFilledIcon'
import { Localization, localize } from '@/localization/i18n'
import { PICKER_TYPES } from '../FilesPicker'
import { GoogleDrivePicker } from '../GoogleDrivePicker'
import { DocumentStorages } from '../UploadDocumentDrawer/DocumentStorages'
import {
  UploadWrapper,
  FilesPicker,
  UploadFilesList,
  Button,
  SubmitButton,
  UploadFooter,
  StoragesWrapper
} from './DocumentUpload.styles'
import { DocumentUploadList } from './DocumentUploadList'
import { DocumentUploadService } from './DocumentUploadService'
import { UnsupportedFilesList } from './UnsupportedFilesList'
import { UploadStatus } from './UploadStatus'

const UI_UPDATES_DELAY = 750
const MAX_FILE_SIZE_MB = 100

const DEFAULT_LANGUAGE_CODE = 'eng'
const DEFAULT_ENGINE_CODE = 'TESSERACT'

const SUPPORTED_EXTENSIONS_DOCUMENTS = [
  FileExtension.JPG,
  FileExtension.JPEG,
  FileExtension.PNG,
  FileExtension.PDF
]

const getSupportedFormats = (formats) => (
  localize(Localization.SUPPORTED_FORMATS, { formats: formats.join(', ') })
)

class DocumentUpload extends PureComponent {
  static propTypes = {
    onUpload: PropTypes.func,
    notifications: PropTypes.shape({
      success: PropTypes.func,
      warning: PropTypes.func,
      error: PropTypes.func,
      progress: PropTypes.func
    }),
    api: PropTypes.shape({
      uploadDocument: PropTypes.func.isRequired,
      runPipeline: PropTypes.func.isRequired,
      createSession: PropTypes.func.isRequired,
      uploadFiles: PropTypes.func.isRequired
    }).isRequired,
    goTo: PropTypes.func,
    documentType: documentTypeShape
  }

  state = {
    filesStorage: {
      local: [],
      googleDrive: []
    },
    uploadState: {},
    uploading: false
  }

  mergeDocumentUploadState = (uploadState, uploadStateUpdates) => (
    Object.keys(uploadStateUpdates).reduce((acc, documentUid) => ({
      ...acc,
      [documentUid]: {
        ...acc[documentUid],
        ...uploadStateUpdates[documentUid],
        files: {
          ...(acc[documentUid] && acc[documentUid].files),
          ...(uploadStateUpdates[documentUid].files && uploadStateUpdates[documentUid].files)
        }
      }
    }), uploadState)
  )

  _mergeCallback = (acc, [stateUpdate]) => this.mergeDocumentUploadState(acc, stateUpdate)

  constructor (props) {
    super(props)
    this.onDocumentUploadStateChange = throttleAndMergeArgs(
      this.onUploadStateChange,
      UI_UPDATES_DELAY,
      this._mergeCallback,
      {}
    )
  }

  areAllDocumentsFinished = (uploadState) => {
    const uploadValues = Object.values(uploadState)
    return (
      !!uploadValues.length &&
      uploadValues.every(({ status }) => status !== UploadStatus.PENDING)
    )
  }

  getUploadReport = () => {
    const uploadDocs = Object.values(this.state.uploadState)
    const totalCount = uploadDocs.length
    const successCount = uploadDocs.filter(({ status }) => status === UploadStatus.SUCCESS).length
    const failureCount = uploadDocs.filter(({ status }) => status === UploadStatus.FAILURE).length
    return {
      totalCount,
      successCount,
      failureCount
    }
  }

  showNotificationUploadStatus = () => {
    const uploadReport = this.getUploadReport()
    if (uploadReport.successCount === uploadReport.totalCount) {
      return this.props.notifications.success(localize(Localization.UPLOAD_SUCCESS))
    }

    if (uploadReport.failureCount === uploadReport.totalCount) {
      return this.props.notifications.error(localize(Localization.UPLOAD_ERROR))
    }

    return this.props.notifications.warning(localize(Localization.ALL_UPLOADS_WARNING_STATUS,
      {
        successCount: uploadReport.successCount,
        failureCount: uploadReport.failureCount
      })
    )
  }

  onUploadStateChange = (newUploadState) => {
    this.setState((state) => {
      const newState = {
        ...state,
        uploadState: this.mergeDocumentUploadState(state.uploadState, newUploadState)
      }

      if (this.areAllDocumentsFinished(newState.uploadState)) {
        newState.uploading = false
      }

      return newState
    }, async () => {
      if (this.areAllDocumentsFinished(this.state.uploadState)) {
        this.showNotificationUploadStatus()
        this.props.onUpload?.()
        await this.uploadFilesFromStorages()
      }
    })
  }

  onDocumentsChange = (documents) => {
    this.setState((prev) => ({
      uploadState: {},
      filesStorage: {
        ...prev.filesStorage,
        local: documents
      }
    }))
  }

  showUnsupportedSizeMessage = () => this.props.notifications.warning(localize(Localization.TOO_BIG_SIZE))

  showNoValidFilesFound = () => this.props.notifications.error(localize(Localization.INVALID_FORMAT))

  renderDocumentUploadList = () => this.state.filesStorage.local && (
    <DocumentUploadList
      disabled={this.areAllDocumentsFinished(this.state.uploadState)}
      documents={this.state.filesStorage.local}
      onDocumentsChange={this.onDocumentsChange}
      size={ComponentSize.SMALL}
      uploadState={this.state.uploadState}
      uploading={this.state.uploading}
    />
  )

  onDocumentUploadSuccess = (document) => this.onDocumentUploadStateChange({
    [document.uid]: {
      status: UploadStatus.SUCCESS
    }
  })

  onFileUploadProgress = (document, file, percent) => this.onDocumentUploadStateChange({
    [document.uid]: {
      status: UploadStatus.PENDING,
      files: {
        [file.uid]: percent
      }
    }
  })

  onDocumentUploadError = (document) => this.onDocumentUploadStateChange({
    [document.uid]: {
      status: UploadStatus.FAILURE
    }
  })

  uploadFilesFromStorages = async () => {
    try {
      const storagesWithFiles = Object.entries(this.state.filesStorage)
        .filter(([key, value]) => key !== 'local' && value.length)

      await Promise.all(
        storagesWithFiles.map(([source, files]) => (
          this.props.api.uploadFiles?.({
            source,
            files
          })
        ))
      )

      this.props?.goTo()
    } catch {
      this.props.notifications.error(localize(Localization.UPLOAD_ERROR))
    }
  }

  onUploadClick = async () => {
    if (this.state.filesStorage.local.length) {
      return this.uploadLocalDocuments()
    }

    await this.uploadFilesFromStorages()
  }

  uploadLocalDocuments = () => {
    const uploader = new DocumentUploadService(
      this.onFileUploadProgress,
      this.onDocumentUploadError,
      this.onDocumentUploadSuccess,
      this.props.api
    )

    const { code, extractionType } = this.props.documentType

    const documentsWithMeta = this.state.filesStorage.local.map((document) => ({
      ...document,
      language: DEFAULT_LANGUAGE_CODE,
      engine: (
        extractionType === ExtractionType.TEMPLATE
          ? DEFAULT_ENGINE_CODE
          : null
      ),
      documentType: code,
      extractData: true,
      assignedToMe: false,
      extractionParams: null
    }))

    uploader.upload(documentsWithMeta)

    this.setState(() => ({
      uploading: true
    }))
  }

  mapFileToDocument = (file) => ({
    uid: file.uid,
    name: file.name,
    files: [file]
  })

  addDocuments = (supportedFiles) => {
    if (this.areAllDocumentsFinished(this.state.uploadState)) {
      this.onDocumentsChange(supportedFiles.map(this.mapFileToDocument))
    } else {
      this.onDocumentsChange([
        ...this.state.filesStorage.local,
        ...supportedFiles.map(this.mapFileToDocument)
      ])
    }
  }

  onFilesValidationFailed = (unsupportedFiles, fileList) => {
    this.props.notifications.warning(<UnsupportedFilesList files={unsupportedFiles} />)

    if (unsupportedFiles.length === fileList.length) {
      this.showNoValidFilesFound()
    }
  }

  renderFilesPicker = () => {
    const hasDocuments = !!this.state.filesStorage.local.length
    const buttonText = localize(Localization.ADD_DOCUMENT)
    const draggerText = localize(Localization.DRAG_FILE)

    return (
      <FilesPicker
        accept={SUPPORTED_EXTENSIONS_DOCUMENTS.join(', ')}
        description={getSupportedFormats(SUPPORTED_EXTENSIONS_DOCUMENTS)}
        disabled={this.state.uploading}
        getMime={getMime}
        icon={<PlusCircleFilledIcon />}
        iconForDraggerUpload={
          (
            <Button>
              { <UploadFilledIcon /> }
              { localize(Localization.UPLOAD_FROM_DEVICE) }
            </Button>
          )
        }
        maxFileSize={MAX_FILE_SIZE_MB}
        notifyProgress={this.props.notifications.progress}
        onFileSizeValidationFailed={this.showUnsupportedSizeMessage}
        onFilesSelected={this.addDocuments}
        onFilesValidationFailed={this.onFilesValidationFailed}
        text={hasDocuments ? buttonText : draggerText}
        type={hasDocuments ? PICKER_TYPES.FILE : PICKER_TYPES.DRAGGER}
      />
    )
  }

  areDocumentsSelected = () => (
    Object.values(this.state.filesStorage).some(
      (files) => files.length
    )
  )

  renderUploadButton = () => (
    <SubmitButton
      disabled={
        !this.areDocumentsSelected() ||
        !this.props.documentType ||
        this.areAllDocumentsFinished(this.state.uploadState) ||
        this.state.uploading
      }
      onClick={this.onUploadClick}
      type={ButtonType.PRIMARY}
    >
      {this.state.uploading && <LoadingIcon />}
      {localize(Localization.SUBMIT)}
    </SubmitButton>
  )

  updateStorageFiles = (files) => {
    this.setState((prev) => ({
      filesStorage: {
        ...prev.filesStorage,
        ...files
      }
    }))
  }

  render = () => (
    <UploadWrapper>
      {this.renderFilesPicker()}
      <UploadFilesList>
        {this.renderDocumentUploadList()}
      </UploadFilesList>
      <StoragesWrapper>
        {
          !this.state.filesStorage.local.length && (
            <>
              <GoogleDrivePicker
                files={this.state.filesStorage.googleDrive}
                onFileValidationFailed={this.onFilesValidationFailed}
                onSizeValidationFailed={this.showUnsupportedSizeMessage}
                setFiles={this.updateStorageFiles}
              />
              <DocumentStorages />
            </>
          )
        }
      </StoragesWrapper>
      <UploadFooter>
        {this.renderUploadButton()}
      </UploadFooter>
    </UploadWrapper>
  )
}

export {
  DocumentUpload
}
