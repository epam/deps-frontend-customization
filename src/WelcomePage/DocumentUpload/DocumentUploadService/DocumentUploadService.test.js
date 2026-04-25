import { DocumentUploadService } from './DocumentUploadService'

const mockBatchId = 'mockBatchId'

const api = {
  createSession: jest.fn(() => Promise.resolve({ batchId: mockBatchId })),
  uploadDocument: jest.fn((pageFile, data, onSuccess) => {
    onSuccess()
  }),
  runPipeline: jest.fn(() => Promise.resolve())
}

describe('Service: DocumentUploadService', () => {
  const mockDocumentWithOneFile = {
    uid: 'mockUIDFile1',
    name: 'date - mockDocumentName1.pdf',
    files: [
      {
        uid: 'mockUIDFile1',
        name: 'mockFileName1'
      }
    ]
  }

  const mockDocumentWithTwoFile = {
    uid: 'mockUIDFile2',
    name: 'date - mockDocumentName2.pdf',
    files: [
      {
        uid: 'mockUIDFile2',
        name: 'mockFileName2'
      },
      {
        uid: 'mockUIDFile22',
        name: 'mockFileName22'
      }
    ]
  }

  const mockDocument = 'mockDocument'
  const mockFile = 'mockFile'
  const mockPercent = 'mockFile'

  let uploader, onFileProgress, onDocumentError, onDocumentSuccess, documents

  beforeEach(() => {
    onFileProgress = jest.fn()
    onDocumentError = jest.fn()
    onDocumentSuccess = jest.fn()

    api.createSession.mockClear()
    api.uploadDocument.mockClear()
    api.runPipeline.mockClear()

    uploader = new DocumentUploadService(
      onFileProgress,
      onDocumentError,
      onDocumentSuccess,
      api
    )

    documents = [mockDocumentWithOneFile]
  })

  it('should have correct methods from args', () => {
    expect(uploader.onFileProgress).toEqual(onFileProgress)
    expect(uploader.onDocumentError).toEqual(onDocumentError)
    expect(uploader.onDocumentSuccess).toEqual(onDocumentSuccess)
  })

  it('should not have methods in case empty arguments', () => {
    uploader = new DocumentUploadService()
    expect(uploader.onFileProgress).toEqual(undefined)
    expect(uploader.onDocumentError).toEqual(undefined)
    expect(uploader.onDocumentSuccess).toEqual(undefined)
  })

  it('should call onFileProgressArg callback when calling to uploader.onFileProgress', () => {
    uploader.onFileProgress(mockDocument, mockFile, mockPercent)
    expect(onFileProgress).toHaveBeenCalledWith(mockDocument, mockFile, mockPercent)
  })

  it('should call onDocumentErrorArg callback when calling to uploader.onDocumentError', () => {
    uploader.onDocumentError(mockDocument)
    expect(onDocumentError).toHaveBeenCalledWith(mockDocument)
  })

  it('should call onDocumentSuccessArg callback when calling to uploader.onDocumentSuccess', () => {
    uploader.onDocumentSuccess(mockDocument)
    expect(onDocumentSuccess).toHaveBeenCalledWith(mockDocument)
  })

  const expectOnSuccessAfterUploadsComplete = (documents, expectForSuccess) => {
    let successCallCount = 0
    const uploader = new DocumentUploadService(
      onFileProgress,
      onDocumentError,
      () => {
        if (documents.length - 1 === successCallCount) {
          expectForSuccess()
        }
        successCallCount++
      },
      api
    )

    uploader.upload(documents)
  }

  it('should call correct api methods for document with one file', (done) => {
    expectOnSuccessAfterUploadsComplete(documents, () => {
      expect(api.createSession).toHaveBeenCalledTimes(0)
      expect(api.uploadDocument).toHaveBeenCalledTimes(1)
      expect(api.runPipeline).toHaveBeenCalledTimes(0)
      done()
    })
  })

  it('should call correct api methods for document with two files', (done) => {
    documents = [mockDocumentWithTwoFile]
    expectOnSuccessAfterUploadsComplete(documents, () => {
      expect(api.createSession).toHaveBeenCalledTimes(1)
      expect(api.uploadDocument).toHaveBeenCalledTimes(2)
      expect(api.runPipeline).toHaveBeenCalledTimes(1)
      done()
    })
  })

  it('should call correct api methods for documents (with 1 and 2 files)', (done) => {
    documents = [mockDocumentWithOneFile, mockDocumentWithTwoFile]
    expectOnSuccessAfterUploadsComplete(documents, () => {
      expect(api.createSession).toHaveBeenCalledTimes(1)
      expect(api.uploadDocument).toHaveBeenCalledTimes(3)
      expect(api.runPipeline).toHaveBeenCalledTimes(1)
      done()
    })
  })

  const expectOnErrorAfterUploadsComplete = (documents, expectForError) => {
    const uploader = new DocumentUploadService(
      onFileProgress,
      (document) => {
        expectForError(document)
      },
      onDocumentSuccess,
      api
    )
    uploader.upload(documents)
  }

  it('should pass correct document to onDocumentError callback in case api.createSession rejection', (done) => {
    documents = [mockDocumentWithTwoFile]
    api.createSession.mockImplementationOnce(() => Promise.reject(new Error('mockError')))
    expectOnErrorAfterUploadsComplete(documents, (doc) => {
      expect(doc).toEqual(documents[0])
      done()
    })
  })

  it('should pass correct document to onDocumentError callback in case api.runPipeline rejection', (done) => {
    documents = [mockDocumentWithTwoFile]
    api.runPipeline.mockImplementationOnce(() => Promise.reject(new Error('mockError')))
    expectOnErrorAfterUploadsComplete(documents, (doc) => {
      expect(doc).toEqual(documents[0])
      done()
    })
  })

  const expectOnProgressAfterUploadsComplete = (documents, expectForProgress) => {
    const uploader = new DocumentUploadService(
      (document, file, percent) => {
        expectForProgress(document, file, percent)
      },
      onDocumentError,
      onDocumentSuccess,
      api
    )
    uploader.upload(documents)
  }

  it('should call onFileProgress callback with correct arguments (document, file, percent)', (done) => {
    const mockEvent = { percent: 99 }
    api.uploadDocument.mockImplementationOnce((pageFile, data, onSuccess, onError, onProgress) => {
      onProgress(mockEvent)
    })

    expectOnProgressAfterUploadsComplete(documents, (document, file, percent) => {
      expect(document).toEqual(documents[0])
      expect(file).toEqual(documents[0].files[0])
      expect(percent).toEqual(mockEvent.percent)
      done()
    })
  })
})
