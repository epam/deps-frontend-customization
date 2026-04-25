import React from 'react'
import { shallow } from 'enzyme'
import { ActionMenu } from './ActionsMenu'

describe('Components: ActionsMenu', () => {
  let wrapper
  let defaultProps

  beforeEach(() => {
    defaultProps = {
      disabled: false,
      actions: [
        {
          name: 'mockAction',
          func: jest.fn(),
          disabled: false
        }
      ]
    }

    wrapper = shallow(<ActionMenu {...defaultProps} />)
  })

  it('should render corretly', () => {
    expect(wrapper).toMatchSnapshot()
  })
})
