import PropTypes from 'prop-types'
import { fieldCoordinatesShape } from '../FieldCoordinates'
import { sourceBboxCoordinatesShape, sourceTableCoordinatesShape } from '../SourceCoordinates'
import { tableCoordinatesShape } from '../TableCoordinates'

const fieldDataShape = PropTypes.shape({
  confidence: PropTypes.number,
  coordinates: PropTypes.oneOfType([
    PropTypes.arrayOf(fieldCoordinatesShape),
    fieldCoordinatesShape
  ]),
  tableCoordinates: PropTypes.arrayOf(tableCoordinatesShape),
  sourceBboxCoordinates: PropTypes.arrayOf(sourceBboxCoordinatesShape),
  sourceTableCoordinates: PropTypes.arrayOf(sourceTableCoordinatesShape),
  value: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.number,
    PropTypes.string
  ]),
  index: PropTypes.number,
  modifiedBy: PropTypes.string,
  setIndex: PropTypes.number
})

const dictFieldDataShape = PropTypes.shape({
  key: fieldDataShape,
  value: fieldDataShape
})

export {
  dictFieldDataShape,
  fieldDataShape
}
