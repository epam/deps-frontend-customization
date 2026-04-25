import React from 'react'
import { shallow } from 'enzyme'
import DownloadDropdownButton from './DownloadDropdownButton'
import { Button } from './DownloadDropdownButton.styles'

window.URL = {
  createObjectURL: jest.fn(),
  revokeObjectURL: jest.fn()
}

describe('Component: DownloadDropdownButton', () => {
  const DownloadButton = DownloadDropdownButton()
  let wrapper
  let defaultProps

  beforeEach(() => {
    defaultProps = {
      documentTypeCode: 'UnifiedTable',
      documentId: '123',
      documentName: 'Title',
      apiGetRequest: jest.fn()
    }
    wrapper = shallow(<DownloadButton {...defaultProps} />)
  })

  it('should render correctly if correct documentType is provided', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should not render download button if document type is incorrect', () => {
    defaultProps.documentTypeCode = 'test'

    wrapper.setProps(defaultProps)

    expect(wrapper.find(Button).exists()).toBe(false)
  })

  it('should call apiGetRequest when click on Button', async () => {
    await wrapper.find(Button).props().onClick()

    expect(defaultProps.apiGetRequest).toHaveBeenCalled()
  })
})
