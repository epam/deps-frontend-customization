import React from 'react'
import { shallow } from 'enzyme'
import Field from './Field'

describe('ExportContainers: Field', () => {
  let wrapper
  let defaultProps

  beforeEach(() => {
    defaultProps = {
      edField: {
        modifiedBy: 'mockUser',
        data: {
          value: 'mockValue'
        }
      },
      disabled: false,
      dtField: {
        name: 'mock name'
      },
      children: <div>Child</div>,
      onChangeData: jest.fn(),
      resetValue: jest.fn(),
      isResetDisabled: true
    }

    wrapper = shallow(<Field {...defaultProps} />)
  })

  it('shoul render correctly', () => {
    expect(wrapper).toMatchSnapshot()
  })
})
