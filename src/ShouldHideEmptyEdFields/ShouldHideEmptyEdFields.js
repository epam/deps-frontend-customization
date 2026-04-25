const DOCUMENT_TYPES_TO_HIDE_EMPTY_ED_FIELDS = ['Spec_claim_table']

const ShouldHideEmptyEdFields = (documentTypeCode) => {
  return DOCUMENT_TYPES_TO_HIDE_EMPTY_ED_FIELDS.includes(documentTypeCode)
}

export default () => ShouldHideEmptyEdFields
