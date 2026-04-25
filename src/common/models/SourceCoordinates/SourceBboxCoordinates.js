import PropTypes from 'prop-types'
import { rectCoordsShape } from '../Rect'

const sourceBboxCoordinatesShape = PropTypes.shape({
  sourceId: PropTypes.string.isRequired,
  bboxes: PropTypes.arrayOf(
    rectCoordsShape.isRequired
  ).isRequired,
  page: PropTypes.number
})

export {
  sourceBboxCoordinatesShape
}
