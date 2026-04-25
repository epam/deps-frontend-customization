import PropTypes from 'prop-types'

const sourceCharRangeShape = PropTypes.shape({
  begin: PropTypes.number.isRequired,
  end: PropTypes.number.isRequired
})

const sourceTextCoordinatesShape = PropTypes.shape({
  sourceId: PropTypes.string.isRequired,
  charRanges: PropTypes.arrayOf(sourceCharRangeShape).isRequired
})

export {
  sourceTextCoordinatesShape,
  sourceCharRangeShape
}
