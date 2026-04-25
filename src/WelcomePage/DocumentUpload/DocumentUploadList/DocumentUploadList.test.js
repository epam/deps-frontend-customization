import React from 'react'
import { shallow } from 'enzyme'
import { ComponentSize } from '@/common/enums/ComponentSize'
import { DocumentUploadItem } from '../DocumentUploadItem'
import { UploadStatus } from '../UploadStatus'
import { DocumentUploadList } from './DocumentUploadList'
import { DocumentsTable } from './DocumentUploadList.styles'

describe('Component: DocumentUploadList', () => {
  const mockDocumentWithOneFile = {
    uid: 'mockUIDFile1',
    name: 'date - mockDocumentName1.pdf',
    files: [
      {
        uid: 'mockUIDFile1',
        name: 'mockFileName1'
      }
    ]
  }

  const mockDocumentWithTwoFile = {
    uid: 'mockUIDFile2',
    name: 'date - mockDocumentName2.pdf',
    files: [
      {
        uid: 'mockUIDFile2',
        name: 'mockFileName2'
      },
      {
        uid: 'mockUIDFile22',
        name: 'mockFileName22'
      }
    ]
  }

  let wrapper, defaultProps

  beforeEach(() => {
    defaultProps = {
      documents: [{ ...mockDocumentWithOneFile }],
      uploadState: {
        [mockDocumentWithOneFile.uid]: {
          files: {
            [mockDocumentWithOneFile.files[0].uid]: 90
          },
          status: UploadStatus.PENDING
        }
      },
      size: ComponentSize.SMALL,
      onDocumentsChange: jest.fn(),
      disabled: false,
      uploading: false
    }

    wrapper = shallow(<DocumentUploadList {...defaultProps} />)
  })

  it('should render DocumentsTable and AddDocumentsButton', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should not render DocumentsTable in case empty props.documents', () => {
    defaultProps.documents = []
    wrapper.setProps(defaultProps)
    expect(wrapper.find(DocumentsTable).exists()).toEqual(false)
  })

  it('should pass correct callbacks to DocumentUploadItem', () => {
    const documentUploadProps = wrapper.find(DocumentUploadItem).first().props()
    expect(documentUploadProps.addFiles).toEqual(wrapper.instance().addFiles)
    expect(documentUploadProps.deleteFile).toEqual(wrapper.instance().deleteFile)
  })

  it('should pass UploadStatus.PENDING to uploadStatus DocumentUpload in case empty props.uploadState', () => {
    defaultProps.uploadState = {}
    wrapper.setProps(defaultProps)
    const documentUploadProps = wrapper.find(DocumentUploadItem).first().props()
    expect(documentUploadProps.uploadStatus).toEqual(UploadStatus.PENDING)
  })

  it('should call props.onDocumentsChange with correct args when calling to deleteFile', () => {
    defaultProps.documents = [{ ...mockDocumentWithTwoFile }]
    wrapper.setProps(defaultProps)
    const [mockFromDocument] = defaultProps.documents
    const [mockFile] = defaultProps.documents[0].files
    wrapper.instance().deleteFile(mockFromDocument, mockFile)
    defaultProps.documents[0].files.shift()

    expect(defaultProps.onDocumentsChange).toHaveBeenCalledWith(defaultProps.documents)
  })

  it('should call props.onDocumentsChange with correct args when calling to deleteFile and fromDocument.files.length === 1', () => {
    const { 0: mockFromDocument } = defaultProps.documents
    const [mockFile] = defaultProps.documents[0].files
    wrapper.instance().deleteFile(mockFromDocument, mockFile)
    defaultProps.documents.pop()

    expect(defaultProps.onDocumentsChange).toHaveBeenCalledWith(defaultProps.documents)
  })
})
