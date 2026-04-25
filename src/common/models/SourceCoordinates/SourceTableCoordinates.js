import PropTypes from 'prop-types'

const sourceCellCoordinateShape = PropTypes.shape({
  row: PropTypes.number.isRequired,
  column: PropTypes.number.isRequired
})

const sourceCellRangeShape = PropTypes.shape({
  begin: sourceCellCoordinateShape.isRequired,
  end: sourceCellCoordinateShape
})

const sourceTableCoordinatesShape = PropTypes.shape({
  sourceId: PropTypes.string.isRequired,
  cellRanges: PropTypes.arrayOf(
    sourceCellRangeShape.isRequired
  ).isRequired
})

export {
  sourceTableCoordinatesShape
}
