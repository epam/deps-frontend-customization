const DOCUMENT_TYPE_CODE = 'UnifiedTable'
const REPORT_ENDPOINT = 'https://test/'
const KEY_EXCEL = 'excel'

const GetBlobGetter = (apiRequest, documentTypeCode, getUrl, key) => {
  if (documentTypeCode === DOCUMENT_TYPE_CODE && key === KEY_EXCEL) {
    return () => apiRequest.post(getUrl(REPORT_ENDPOINT))
  }
}

export default () => GetBlobGetter
