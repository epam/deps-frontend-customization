import React from 'react'
import { shallow } from 'enzyme'
import { ExtractionType } from '@/common/enums/ExtractionType'
import { DocumentType } from '@/common/models/DocumentType'
import { throttleAndMergeArgs } from '@/common/utils/throttleAndMergeArgs'
import { PICKER_TYPES } from '../FilesPicker'
import { DocumentUpload } from './DocumentUpload'
import { FilesPicker, SubmitButton } from './DocumentUpload.styles'
import { DocumentUploadList } from './DocumentUploadList'
import { DocumentUploadService } from './DocumentUploadService'
import { UnsupportedFilesList } from './UnsupportedFilesList'
import { UploadStatus } from './UploadStatus'

const mockDocumentUploadMethod = jest.fn()

jest.mock('@/common/utils/throttleAndMergeArgs', () => ({
  throttleAndMergeArgs: jest.fn((fn) => (newUploadState) => fn(newUploadState))
}))

jest.mock('./DocumentUploadService', () => ({
  DocumentUploadService: jest.fn().mockImplementation(() => ({
    upload: mockDocumentUploadMethod
  }))
}))

const MESSAGE = {
  INVALID_FORMAT: 'No compatible documents were found in the selection',
  TOO_BIG_SIZE: 'Documents over 100 mb cannot be uploaded'
}

describe('Component: DocumentUpload', () => {
  let wrapper, defaultProps

  beforeEach(() => {
    defaultProps = {
      onUpload: jest.fn(),
      notifications: {
        error: jest.fn(),
        success: jest.fn(),
        progress: jest.fn(),
        warning: jest.fn()
      },
      api: {
        createSession: jest.fn(),
        runPipeline: jest.fn(),
        uploadDocument: jest.fn(),
        uploadFiles: jest.fn()
      },
      documentType: new DocumentType('TestCode', 'TestName')
    }

    wrapper = shallow(<DocumentUpload {...defaultProps} />)
  })

  it('should render DocumentUpload Upload with correct props', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should call notifications.warning with correct message when onFilesValidationFailed is called with unsupported and all files selected to upload', () => {
    const mockUnsupportedFiles = ['mockFile1', 'mockFile2']
    const mockFileList = ['mockFile1', 'mockFile2', 'mockFile3']
    wrapper.instance().onFilesValidationFailed(mockUnsupportedFiles, mockFileList)
    expect(defaultProps.notifications.warning).nthCalledWith(1, <UnsupportedFilesList files={mockUnsupportedFiles} />)
  })

  it('should call notifications.error with correct message when calling to onFilesValidationFailed with no supported files', () => {
    const mockUnsupportedFiles = ['mockFile1', 'mockFile2']
    wrapper.instance().onFilesValidationFailed(mockUnsupportedFiles, mockUnsupportedFiles)
    expect(defaultProps.notifications.error).nthCalledWith(1, MESSAGE.INVALID_FORMAT)
  })

  it('should call notifications.warning with correct message when calling to calling showUnsupportedSizeMessage', () => {
    wrapper.instance().showUnsupportedSizeMessage()
    expect(defaultProps.notifications.warning).toHaveBeenCalledWith(MESSAGE.TOO_BIG_SIZE)
  })

  it('should pass correct disabled prop to Button in case state.documents is empty', () => {
    wrapper.setState({
      filesStorage: {
        local: []
      }
    })
    const startUploadBtnProps = wrapper.find(SubmitButton).props()
    expect(startUploadBtnProps.disabled).toEqual(true)
  })

  it('should pass correct disabled prop to Button in case all documents are finished', () => {
    const mockDocuments = [{
      uid: 'mockUID1',
      name: 'mockName.pdf',
      files: [
        {
          uid: 'mockUID1',
          name: 'mockName.pdf'
        }
      ]
    }]

    wrapper.setState({
      filesStorage: {
        local: mockDocuments
      },
      uploadState: {
        mockUID1: {
          files: {
            mockUID1: 100
          },
          status: UploadStatus.SUCCESS
        }
      }
    })

    const startUploadBtnProps = wrapper.find(SubmitButton).props()
    expect(startUploadBtnProps.disabled).toEqual(true)
  })

  it('should pass correct onClick prop to Button', () => {
    const mockDocument = { uid: 'mockUID1' }

    wrapper.setState({
      filesStorage: {
        local: [mockDocument]
      }
    })

    const startUploadBtnProps = wrapper.find(SubmitButton).props()
    expect(startUploadBtnProps.onClick).toEqual(wrapper.instance().onUploadClick)
  })

  it('should call DocumentUploader upload method with correct data in case clicking Start Upload Button', () => {
    const mockDocument = { uid: 'mockUID1' }

    wrapper.setState({
      filesStorage: {
        local: [mockDocument]
      }
    })

    const onFileUploadProgress = wrapper.instance().onFileUploadProgress
    const onDocumentUploadError = wrapper.instance().onDocumentUploadError
    const onDocumentUploadSuccess = wrapper.instance().onDocumentUploadSuccess

    const startUploadBtnProps = wrapper.find(SubmitButton).props()
    startUploadBtnProps.onClick()

    expect(DocumentUploadService).nthCalledWith(
      1,
      onFileUploadProgress,
      onDocumentUploadError,
      onDocumentUploadSuccess,
      defaultProps.api
    )
    jest.clearAllMocks()
  })

  it('should call DocumentUploader upload method with correct data in case clicking Start Upload Button', () => {
    const mockDocument = {
      uid: 'mockUID1',
      name: 'mockName.pdf',
      files: [
        {
          uid: 'mockUID1',
          name: 'mockName.pdf'
        }
      ]
    }

    wrapper.setState({
      filesStorage: {
        local: [mockDocument]
      }
    })

    const startUploadBtnProps = wrapper.find(SubmitButton).props()
    startUploadBtnProps.onClick()

    const expected = [{
      ...mockDocument,
      assignedToMe: false,
      engine: 'TESSERACT',
      language: 'eng',
      documentType: defaultProps.documentType.code,
      extractData: true,
      extractionParams: null
    }]

    expect(mockDocumentUploadMethod).nthCalledWith(1, expected)
    jest.clearAllMocks()
  })

  it('should not set engine when call DocumentUploader upload method if documentType has ml extraction type', () => {
    const mockDocument = {
      uid: 'mockUID1',
      name: 'mockName.pdf',
      files: [
        {
          uid: 'mockUID1',
          name: 'mockName.pdf'
        }
      ]
    }

    defaultProps = {
      ...defaultProps,
      documentType: new DocumentType('code', 'name', ExtractionType.ML)
    }

    wrapper.setProps(defaultProps)

    wrapper.setState({
      filesStorage: {
        local: [mockDocument]
      }
    })

    const startUploadBtnProps = wrapper.find(SubmitButton).props()
    startUploadBtnProps.onClick()

    const expected = [{
      ...mockDocument,
      assignedToMe: false,
      engine: null,
      language: 'eng',
      documentType: defaultProps.documentType.code,
      extractData: true,
      extractionParams: null
    }]

    expect(mockDocumentUploadMethod).nthCalledWith(1, expected)
    jest.clearAllMocks()
  })

  it('should pass correct onDocumentsChange prop to DocumentUploadList', () => {
    const documentUploadsProps = wrapper.find(DocumentUploadList).props()
    expect(documentUploadsProps.onDocumentsChange).toEqual(wrapper.instance().onDocumentsChange)
  })

  it('should pass correct uploadState and documents props to DocumentUploadList in case new documents upload', () => {
    const mockDocument = {
      uid: 'mockUID1',
      name: 'mockName.pdf',
      files: [
        {
          uid: 'mockUID1',
          name: 'mockName.pdf'
        }
      ]
    }

    wrapper.setState({
      uploadState: {
        mockUID1: {
          status: UploadStatus.SUCCESS,
          files: {
            mockUID1: 100
          }
        }
      }
    })
    wrapper.instance().onDocumentsChange([mockDocument])
    const documentUploadsProps = wrapper.find(DocumentUploadList).props()
    expect(documentUploadsProps.uploadState).toEqual({})
    expect(documentUploadsProps.documents).toEqual([mockDocument])
  })

  it('should call throttleAndMergeArgs with correct arguments', () => {
    const wrapper = shallow(<DocumentUpload {...defaultProps} />)
    const delay = 750
    expect(throttleAndMergeArgs).toHaveBeenCalledWith(wrapper.instance().onUploadStateChange, delay, wrapper.instance()._mergeCallback, {})
  })

  it('should pass correct type to FilesPicker in case empty state.documents', () => {
    wrapper.setState({
      filesStorage: {
        local: []
      }
    })

    const filesPickerProps = wrapper.find(FilesPicker).props()
    expect(filesPickerProps.type).toEqual(PICKER_TYPES.DRAGGER)
  })

  it('should pass correct callbacks to FilesPicker', () => {
    const filesPickerProps = wrapper.find(FilesPicker).props()
    expect(filesPickerProps.onFilesSelected).toEqual(wrapper.instance().addDocuments)
    expect(filesPickerProps.onFileSizeValidationFailed).toEqual(wrapper.instance().showUnsupportedSizeMessage)
    expect(filesPickerProps.onFilesValidationFailed).toEqual(wrapper.instance().onFilesValidationFailed)
  })
})
