import React from 'react'
import { shallow } from 'enzyme'
import { DocumentType } from '@/common/models/DocumentType'
import { TypeField } from './TypeField'
import { Select } from './TypeField.styles'

const mockTypes = [
  new DocumentType('FirstCode', 'FirstName'),
  new DocumentType('SecondCode', 'SecondName'),
  new DocumentType('ThirdCode', 'ThirdName')
]

describe('Component: TypeField', () => {
  let wrapper
  let defaultProps

  beforeEach(() => {
    defaultProps = {
      types: mockTypes,
      selectedDocumentType: mockTypes[0],
      setSelectedDocumentType: jest.fn()
    }

    wrapper = shallow(<TypeField {...defaultProps} />)
  })

  it('should render correctly', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should call setSelectedDocumentType when change document type', () => {
    wrapper.find(Select).props().onChange(mockTypes[0].name)

    expect(defaultProps.setSelectedDocumentType).nthCalledWith(1, mockTypes[0])
  })
})
