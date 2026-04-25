import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'
import { DocumentUploadItem } from '../DocumentUploadItem'
import { UploadStatus } from '../UploadStatus'
import { DocumentsTable } from './DocumentUploadList.styles'

class DocumentUploadList extends PureComponent {
  static propTypes = {
    size: PropTypes.string,
    documents: PropTypes.arrayOf(PropTypes.shape({
      files: PropTypes.arrayOf(PropTypes.shape({
        uid: PropTypes.string,
        mime: PropTypes.string,
        type: PropTypes.string,
        name: PropTypes.string,
        size: PropTypes.number
      })),
      name: PropTypes.string,
      uid: PropTypes.string
    })).isRequired,
    uploadState: PropTypes.objectOf(
      PropTypes.shape({
        status: PropTypes.string.isRequired,
        files: PropTypes.shape({
          _id: PropTypes.string
        }).isRequired
      }).isRequired
    ).isRequired,
    uploading: PropTypes.bool.isRequired,
    onDocumentsChange: PropTypes.func.isRequired
  }

  deleteDocument = (document) => this.props.onDocumentsChange(this.props.documents.filter((d) => d !== document))

  deleteFile = (fromDocument, file) => {
    if (fromDocument.files.length === 1) {
      this.deleteDocument(fromDocument)
      return
    }

    this.props.onDocumentsChange(
      this.props.documents.map((document) => {
        if (document === fromDocument) {
          document.files = document.files.filter((f) => f !== file)
        }
        return document
      })
    )
  }

  render = () => (
    !!this.props.documents.length && (
      <DocumentsTable size={this.props.size}>
        {
          this.props.documents.map((document) => (
            <DocumentUploadItem
              key={document.uid}
              deleteFile={this.deleteFile}
              document={document}
              documentUploadState={this.props.uploadState[document.uid] || {}}
              size={this.props.size}
              uploadStatus={this.props.uploadState[document.uid]?.status || UploadStatus.PENDING}
              uploading={this.props.uploading}
            />
          ))
        }
      </DocumentsTable>
    )
  )
}

export {
  DocumentUploadList
}
