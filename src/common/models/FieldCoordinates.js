import PropTypes from 'prop-types'

const fieldCoordinatesShape = PropTypes.shape({
  page: PropTypes.number.isRequired,
  x: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  w: PropTypes.number.isRequired,
  h: PropTypes.number.isRequired
})

export {
  fieldCoordinatesShape
}
