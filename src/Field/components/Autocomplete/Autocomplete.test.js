import React from 'react'
import { shallow } from 'enzyme'
import { Autocomplete } from '.'

describe('Component: Autocomplete', () => {
  let defaultProps
  let wrapper

  beforeEach(() => {
    defaultProps = {
      notFoundContent: 'not Found Content mock',
      onSelect: jest.fn(),
      options: [{
        label: 'mock label',
        value: 'mockValue'
      }],
      placeholder: 'mock placeholder',
      width: 250
    }

    wrapper = shallow(<Autocomplete {...defaultProps} />)
  })

  it('should render correct layout according to props', () => {
    expect(wrapper).toMatchSnapshot()
  })
})
