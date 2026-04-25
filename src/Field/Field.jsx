import React from 'react'
import PropTypes from 'prop-types'
import { extractedDataFieldShape } from '../common/models/ExtractedData'
import { Currency } from './Currency'
import { RichEditorField } from './RichEditorField'

const Field = ({ children, ...restProps }) => {
  if (restProps.dtField.code === 'document_currency') {
    return (
      <Currency {...restProps} />
    )
  }

  if (restProps.dtField.code.includes('dynamicList')) {
    return (
      <RichEditorField {...restProps} />
    )
  }

  return children
}

Field.propTypes = {
  edField: extractedDataFieldShape,
  disabled: PropTypes.bool,
  dtField: PropTypes.shape({
    name: PropTypes.string,
    code: PropTypes.string
  }),
  children: PropTypes.node,
  onChangeData: PropTypes.func.isRequired,
  resetValue: PropTypes.func.isRequired,
  isResetDisabled: PropTypes.bool
}

export default () => Field
