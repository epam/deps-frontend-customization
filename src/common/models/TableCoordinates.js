import PropTypes from 'prop-types'

const tableCoordinatesShape = PropTypes.shape({
  page: PropTypes.number.isRequired,
  cellRange: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.number))
})

export {
  tableCoordinatesShape
}
