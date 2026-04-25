import PropTypes from 'prop-types'
import {
  fieldDataShape,
  dictFieldDataShape
} from './FieldData'

const extractedDataFieldShape = PropTypes.shape({
  fieldPk: PropTypes.oneOfType([
    PropTypes.number.isRequired,
    PropTypes.string.isRequired
  ]),
  data: PropTypes.oneOfType([
    fieldDataShape,
    PropTypes.arrayOf(
      PropTypes.oneOfType([
        fieldDataShape,
        dictFieldDataShape
      ])
    ),
    dictFieldDataShape
  ]),
  modifiedBy: PropTypes.string
})

export { extractedDataFieldShape }
