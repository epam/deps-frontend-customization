import React from 'react'
import PropTypes from 'prop-types'
import { EmptyFieldLabel } from './EmptyFieldLabel'

const DOCUMENT_TYPE_WITH_CUSTOM_FIELD_LABELS = {
  SPEC_CLAIM: 'Spec_claim_table'
}

const FieldLabel = ({ children, ...rest }) => {
  if (rest.dtField.documentTypeCode === DOCUMENT_TYPE_WITH_CUSTOM_FIELD_LABELS.SPEC_CLAIM) {
    return <EmptyFieldLabel />
  }
  return children
}

FieldLabel.propTypes = {
  active: PropTypes.bool,
  dtField: PropTypes.shape({
    documentTypeCode: PropTypes.string.isRequired
  }),
  children: PropTypes.node.isRequired
}

export default () => FieldLabel
