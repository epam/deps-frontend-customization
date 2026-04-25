import GetBlobGetter from './GetBlobGetter'

const GetBlobGetterFunction = GetBlobGetter()
const DOCUMENT_TYPE_CODE = 'UnifiedTable'
const KEY_EXCEL = 'excel'

describe('GetBlobGetter', () => {
  it('should return undefined if call with incorrect document type', () => {
    const result = GetBlobGetterFunction(jest.fn(), 'test', jest.fn(), KEY_EXCEL)
    expect(result).toBe(undefined)
  })

  it('should call request and return response if call with correct document type', () => {
    const result = GetBlobGetterFunction(jest.fn(), DOCUMENT_TYPE_CODE, jest.fn(), KEY_EXCEL)
    expect(typeof result).toBe('function')
  })
})
