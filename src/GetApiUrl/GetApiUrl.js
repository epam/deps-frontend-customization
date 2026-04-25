const DOCUMENT_TYPE_CODE = 'UnifiedTable'
const REPORT_ENDPOINT = 'https://test/'
const KEY_EXCEL = 'excel'

const GetApiUrl = (documentId, documentTypeCode, key) => {
  if (documentTypeCode === DOCUMENT_TYPE_CODE && key === KEY_EXCEL) {
    return REPORT_ENDPOINT + documentId
  }
}

export default () => GetApiUrl
