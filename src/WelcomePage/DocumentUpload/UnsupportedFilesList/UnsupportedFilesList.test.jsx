import React from 'react'
import { shallow } from 'enzyme'
import { UnsupportedFilesList } from './UnsupportedFilesList'
import { ButtonLink } from './UnsupportedFilesList.styles'

const mockFiles1 = ['mockFilename']
const mockFiles2 = ['mockFilename1', 'mockFilename2']

describe('Component: UnsupportedFilesList', () => {
  let wrapper, defaultProps

  beforeEach(() => {
    defaultProps = {
      files: mockFiles2
    }
    wrapper = shallow(<UnsupportedFilesList {...defaultProps} />)
  })

  it('should render message and a button when given several files', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should render expanded layout and remove button on click', () => {
    wrapper.find(ButtonLink).props().onClick()
    expect(wrapper).toMatchSnapshot()
  })

  it('should render only message when given one file', () => {
    defaultProps.files = mockFiles1
    wrapper.setProps(defaultProps)
    expect(wrapper).toMatchSnapshot()
  })
})
