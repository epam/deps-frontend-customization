import React from 'react'
import { shallow } from 'enzyme'
import { MimeType } from '@/common/enums/MimeType'
import { GoogleDrivePicker } from './GoogleDrivePicker'
import { StorageButton } from './StorageButton'

const mockOpenPicker = jest.fn((params) => params)

jest.mock('react-google-drive-picker', () => ({
  __esModule: true,
  default: jest.fn(() => [mockOpenPicker])
}))

const mockFile = {
  id: 'id',
  sizeBytes: 123,
  name: 'name.pdf',
  mimeType: MimeType.APPLICATION_PDF
}

describe('Container: GoogleDrivePicker', () => {
  let wrapper
  let defaultProps

  beforeEach(() => {
    defaultProps = {
      files: [mockFile],
      onFileValidationFailed: jest.fn(),
      onSizeValidationFailed: jest.fn(),
      setFiles: jest.fn()
    }

    wrapper = shallow(<GoogleDrivePicker {...defaultProps} />)
  })

  it('should render correctly', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should call openPicker when click on StorageButton', () => {
    wrapper.find(StorageButton).props().onClick()

    expect(mockOpenPicker).toHaveBeenCalled()
  })

  it('should not call setFiles if no docs provided', () => {
    const params = wrapper.find(StorageButton).props().onClick()

    params.callbackFunction({})

    expect(defaultProps.setFiles).not.toHaveBeenCalled()
  })

  it('should not call setFiles if docs provided but they are invalid', () => {
    const params = wrapper.find(StorageButton).props().onClick()

    const copyMockFile = { ...mockFile }
    copyMockFile.mimeType = 'test'

    params.callbackFunction({ docs: [copyMockFile] })

    expect(defaultProps.setFiles).not.toHaveBeenCalled()
  })

  it('should call setFiles if provided valid docs', () => {
    const params = wrapper.find(StorageButton).props().onClick()

    params.callbackFunction({ docs: [mockFile] })

    expect(defaultProps.setFiles).toHaveBeenCalled()
  })
})
