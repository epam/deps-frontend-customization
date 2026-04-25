import React from 'react'
import { shallow } from 'enzyme'
import GlobalMenu from './GlobalMenu'

jest.mock('@/common/hooks/useDynamicScript', () => ({
  useDynamicScript: jest.fn(() => ({
    ready: true,
    failed: true
  }))
    .mockImplementationOnce(() => ({
      ready: true,
      failed: false
    }))
}))

describe('Component: GlobalMenu', () => {
  const Menu = GlobalMenu()
  let wrapper

  beforeEach(() => {
    wrapper = shallow(<Menu />)
  })

  it('should render correctly if script have loaded successfully', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should render empty if script load fails', () => {
    expect(wrapper.isEmptyRender()).toBe(true)
  })
})
