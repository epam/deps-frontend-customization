import React from 'react'
import PropTypes from 'prop-types'
import { documentTypeShape } from '@/common/models/DocumentType'
import { Localization, localize } from '@/localization/i18n'
import {
  FieldWrapper,
  FieldLabel,
  Select
} from './TypeField.styles'

const renderOptions = (types) => types?.map((type) => ({
  value: type.name,
  label: type.name
}))

const TypeField = ({
  types,
  selectedDocumentType,
  setSelectedDocumentType
}) => {
  const setType = (value) => {
    const [documentType] = types.filter((t) => t.name === value)
    setSelectedDocumentType(documentType)
  }

  return (
    <FieldWrapper>
      <FieldLabel>
        {localize(Localization.TYPE)}
      </FieldLabel>
      <Select
        onChange={setType}
        options={renderOptions(types)}
        placeholder={localize(Localization.SELECT_TYPE)}
        value={selectedDocumentType?.name}
      />
    </FieldWrapper>
  )
}

TypeField.propTypes = {
  types: PropTypes.arrayOf(documentTypeShape),
  selectedDocumentType: documentTypeShape,
  setSelectedDocumentType: PropTypes.func.isRequired
}

export {
  TypeField
}
