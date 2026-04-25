import React from 'react'
import { shallow } from 'enzyme'
import { Label } from './Label'

describe('Components: Label', () => {
  let wrapper
  let defaultProps

  beforeEach(() => {
    defaultProps = {
      label: 'mockLabel',
      modifideBy: 'mock User'
    }

    wrapper = shallow(<Label {...defaultProps} />)
  })

  it('should render correctly', () => {
    expect(wrapper).toMatchSnapshot()
  })
})
