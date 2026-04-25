import React from 'react'
import { shallow } from 'enzyme'
import { MimeType } from '@/common/enums/MimeType'
import { StorageUploadFile } from './StorageUploadFile'
import { ListItem } from './StorageUploadFile.styles'

const mockFile = {
  id: 'id',
  sizeBytes: 123,
  name: 'name.pdf',
  mimeType: MimeType.APPLICATION_PDF
}

describe('Component: StorageUploadFile', () => {
  let wrapper
  let defaultProps

  beforeEach(() => {
    defaultProps = {
      file: mockFile,
      removeFile: jest.fn(),
      uploading: false
    }

    wrapper = shallow(<StorageUploadFile {...defaultProps} />)
  })

  it('should render correctly', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should disable button if uploading in true', () => {
    defaultProps.uploading = true

    wrapper = shallow(<StorageUploadFile {...defaultProps} />)

    const Button = wrapper.find(ListItem).props().actions[0]

    expect(Button.props.disabled).toBe(true)
  })

  it('should call removeFile when click on remove button', () => {
    wrapper.find(ListItem).props().actions[0].props.onClick()

    expect(defaultProps.removeFile).nthCalledWith(1, mockFile.id)
  })
})
