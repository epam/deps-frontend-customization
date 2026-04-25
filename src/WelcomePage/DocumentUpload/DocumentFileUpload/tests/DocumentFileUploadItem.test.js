import React from 'react'
import { shallow } from 'enzyme'
import { MimeType } from '@/common/enums/MimeType'
import { getFileSizeStr } from '@/common/utils/file'
import { FileImageIcon } from '@/Icons/FileImageIcon'
import { FileJPGIcon } from '@/Icons/FileJPGIcon'
import { FilePDFIcon } from '@/Icons/FilePDFIcon'
import { UploadStatus } from '../../UploadStatus'
import { DocumentFileUploadItem } from '../DocumentFileUploadItem'
import { ListItem } from '../DocumentFileUploadItem.styles'

jest.mock('@/common/utils/file', () => ({
  getFileSizeStr: jest.fn(() => '74 KB')
}))

describe('Component: DocumentFileUploadItem', () => {
  let wrapper, defaultProps

  beforeEach(() => {
    defaultProps = {
      file: {
        uid: 'mockID1',
        name: 'mockName.pdf'
      },
      documentUploadState: {
        files: {
          mockID1: 90
        },
        status: UploadStatus.PENDING
      },
      document: {
        uid: 'mockID1',
        name: 'date - mockName.pdf',
        files: [
          {
            uid: 'mockID1',
            name: 'mockName'
          }
        ]
      },
      deleteFile: jest.fn(),
      uploading: false
    }

    wrapper = shallow(<DocumentFileUploadItem {...defaultProps} />)
  })

  it('should render correct Avatar with correct IconType according to MimeType', () => {
    Object.values(MimeType).forEach((mimeType) => {
      defaultProps.file.mime = mimeType
      wrapper.setProps(defaultProps)
      const Avatar = shallow(wrapper.instance().renderIcon())
      if (mimeType === MimeType.IMAGE_JPEG) {
        const Icon = Avatar.find(FileJPGIcon)
        expect(Icon.exists()).toEqual(true)
      } else if (mimeType === MimeType.APPLICATION_PDF) {
        const Icon = Avatar.find(FilePDFIcon)
        expect(Icon.exists()).toEqual(true)
      } else {
        const Icon = Avatar.find(FileImageIcon)
        expect(Icon.exists()).toEqual(true)
      }
    })
  })

  it('should render ListItem with correct props', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should call props.deleteFile with correct props.document and props.file when call onRemoveClick method', () => {
    wrapper.instance().onRemoveClick()
    expect(defaultProps.deleteFile).nthCalledWith(1, defaultProps.document, defaultProps.file)
  })

  it('should call util getFileSizeStr with correct props.file.size', () => {
    expect(getFileSizeStr).nthCalledWith(1, defaultProps.file.size)
  })

  it('should render disabled Remove action button in case props.uploading === true', () => {
    defaultProps.uploading = true
    wrapper.setProps(defaultProps)
    const ButtonLinkRemove = shallow(wrapper.find(ListItem).props().actions[0])
    expect(ButtonLinkRemove.props().disabled).toEqual(defaultProps.uploading)
  })
})
