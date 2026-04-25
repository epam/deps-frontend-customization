import React from 'react'
import { shallow } from 'enzyme'
import { ComponentSize } from '@/common/enums/ComponentSize'
import { UploadStatus } from '../UploadStatus'
import { DocumentUploadItem } from './DocumentUploadItem'
import { DocumentUploadStatus } from './DocumentUploadItem.styles'

describe('Component: DocumentUploadItem', () => {
  let wrapper, defaultProps

  beforeEach(() => {
    defaultProps = {
      document: {
        uid: 'mockUID1',
        name: 'mockName.pdf',
        isMessage: false,
        files: [
          {
            uid: 'mockUID1',
            name: 'mockName.pdf'
          }
        ]
      },
      size: ComponentSize.SMALL,
      deleteFile: jest.fn(),
      documentUploadState: {
        files: {
          mockUID1: 100
        },
        status: UploadStatus.SUCCESS
      },
      uploadStatus: UploadStatus.SUCCESS,
      uploading: false
    }

    wrapper = shallow(<DocumentUploadItem {...defaultProps} />)
  })

  it('should render DocumentUploadCard', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should render Failed Status in case props.uploadStatus!==SUCCESS', () => {
    defaultProps.uploadStatus = UploadStatus.FAILURE
    wrapper.setProps(defaultProps)
    expect(wrapper.instance().renderDocumentUploadStatus()).toMatchSnapshot()
  })

  it('should not render DocumentUploadStatus in Card when props.uploadStatus===PENDING', () => {
    defaultProps.uploadStatus = UploadStatus.PENDING
    wrapper.setProps(defaultProps)
    expect(wrapper.exists(DocumentUploadStatus)).toEqual(false)
  })
})
