import React from 'react'
import { shallow } from 'enzyme'
import { GlobalMenuTrigger } from './GlobalMenuTrigger'

describe('Component: GlobalMenuTrigger', () => {
  let wrapper

  beforeEach(() => {
    wrapper = shallow(<GlobalMenuTrigger />)
  })

  it('should render correctly', () => {
    expect(wrapper).toMatchSnapshot()
  })
})
