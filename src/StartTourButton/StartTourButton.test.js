import React from 'react'
import { shallow } from 'enzyme'
import { Path } from '@/common/enums/Path'
import StartTourButton from './StartTourButton'

describe('Component: StartTourButton', () => {
  const Button = StartTourButton()
  let wrapper, defaultProps

  beforeEach(() => {
    defaultProps = {
      onClick: jest.fn()
    }
    wrapper = shallow(<Button {...defaultProps} />)
  })

  it('should render correct layout', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should call onClick from props with correct arguments', () => {
    const mockEvent = {
      target: 'mockTarget'
    }

    wrapper.props().onClick(mockEvent)

    expect(defaultProps.onClick).toHaveBeenCalledWith(mockEvent, Path.WELCOME)
  })
})
