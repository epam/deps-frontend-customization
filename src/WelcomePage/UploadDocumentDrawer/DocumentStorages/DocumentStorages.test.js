import React from 'react'
import { shallow } from 'enzyme'
import { DocumentStorages } from './DocumentStorages'

describe('Component: DocumentStorages', () => {
  let wrapper

  beforeEach(() => {
    wrapper = shallow(<DocumentStorages />)
  })

  it('should render correctly', () => {
    expect(wrapper).toMatchSnapshot()
  })
})
