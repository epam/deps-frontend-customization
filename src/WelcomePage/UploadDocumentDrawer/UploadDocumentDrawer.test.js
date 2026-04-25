import React from 'react'
import { shallow } from 'enzyme'
import { Domains } from '../Domains'
import { UploadDocumentDrawer } from './UploadDocumentDrawer'
import { Drawer } from './UploadDocumentDrawer.styles'

describe('Component: UploadDocumentDrawer', () => {
  let wrapper
  let defaultProps

  beforeEach(() => {
    defaultProps = {
      setActiveDomain: jest.fn(),
      activeDomain: Domains.FINANCE,
      notifications: {
        success: jest.fn(),
        error: jest.fn(),
        warning: jest.fn(),
        progress: jest.fn()
      },
      api: {
        uploadDocument: jest.fn(),
        runPipeline: jest.fn(),
        createSession: jest.fn(),
        uploadFiles: jest.fn()
      },
      goTo: jest.fn()
    }

    wrapper = shallow(<UploadDocumentDrawer {...defaultProps} />)
  })

  it('should render correctly', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should call setActiveDomain when close drawer', () => {
    wrapper.find(Drawer).props().onClose()

    expect(defaultProps.setActiveDomain).nthCalledWith(1, null)
  })
})
