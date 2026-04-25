import React from 'react'
import { shallow } from 'enzyme'
import UserGuideDownloadButton from './UserGuideDownloadButton'

describe('Component: UserGuideDownloadButton', () => {
  const GuideButton = UserGuideDownloadButton()
  let wrapper

  beforeEach(() => {
    wrapper = shallow(<GuideButton />)
  })

  it('should render correctly', () => {
    expect(wrapper).toMatchSnapshot()
  })
})
