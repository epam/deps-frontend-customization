import PropTypes from 'prop-types'
import { DictionaryShape } from '../utils/propTypes'

const rectCoordsShape = PropTypes.shape({
  h: PropTypes.number.isRequired,
  x: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  w: PropTypes.number.isRequired
})

const rectCoordsByPageShape = DictionaryShape(
  PropTypes.number,
  PropTypes.arrayOf(rectCoordsShape)
)

export {
  rectCoordsByPageShape,
  rectCoordsShape
}
