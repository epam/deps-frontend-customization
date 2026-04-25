import GetApiUrl from './GetApiUrl'

const GetApiUrlFunction = GetApiUrl()
const DOCUMENT_TYPE_CODE = 'UnifiedTable'
const KEY_EXCEL = 'excel'
const MOCK_ID = 'id'

describe('GetApiUrl', () => {
  it('should return undefined if call with incorrect document type', () => {
    const result = GetApiUrlFunction(MOCK_ID, 'test', KEY_EXCEL)
    expect(result).toBe(undefined)
  })

  it('should call request and return response if call with correct document type', () => {
    const result = GetApiUrlFunction(MOCK_ID, DOCUMENT_TYPE_CODE, KEY_EXCEL)
    expect(typeof result).toBe('string')
  })
})
