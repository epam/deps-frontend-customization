import PropTypes from 'prop-types'
import { ExtractionType } from '@/common/enums/ExtractionType'

class DocumentType {
  constructor (
    code,
    name,
    extractionType = ExtractionType.TEMPLATE
  ) {
    this.code = code
    this.name = name
    this.extractionType = extractionType
  }
}

const documentTypeShape = PropTypes.shape({
  code: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  extractionType: PropTypes.oneOf(
    Object.values(ExtractionType)
  ).isRequired
})

export {
  DocumentType,
  documentTypeShape
}
