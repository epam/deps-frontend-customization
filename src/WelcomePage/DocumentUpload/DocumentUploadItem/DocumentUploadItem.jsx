import React, { Fragment, PureComponent } from 'react'
import Card from 'antd/es/card'
import PropTypes from 'prop-types'
import { CheckCircleIcon } from '@/Icons/CheckCircleIcon'
import { CloseCircleIcon } from '@/Icons/CloseCircleIcon'
import { Localization, localize } from '@/localization/i18n'
import { DocumentFileUploadList } from '../DocumentFileUpload'
import { UploadStatus } from '../UploadStatus'
import {
  DocumentUploadCard,
  DocumentTitle,
  DocumentUploadStatus,
  Centered
} from './DocumentUploadItem.styles'

class DocumentUploadItem extends PureComponent {
  static propTypes = {
    document: PropTypes.shape({
      name: PropTypes.string,
      documentType: PropTypes.string,
      language: PropTypes.string,
      engine: PropTypes.string,
      files: PropTypes.arrayOf(PropTypes.shape({
        uid: PropTypes.string,
        mime: PropTypes.string,
        type: PropTypes.string,
        name: PropTypes.string,
        size: PropTypes.number
      }))
    }).isRequired,
    documentUploadState: PropTypes.shape({
      status: PropTypes.string,
      files: PropTypes.shape({
        _id: PropTypes.string
      })
    }).isRequired,
    size: PropTypes.string.isRequired,
    deleteFile: PropTypes.func.isRequired,
    uploading: PropTypes.bool.isRequired,
    uploadStatus: PropTypes.string.isRequired
  }

  renderSuccessStatus = () => (
    <Fragment>
      <CheckCircleIcon />
      <span>{localize(Localization.DOCUMENT_SUCCESS_UPLOAD_STATUS)}</span>
    </Fragment>
  )

  renderFailedStatus = () => (
    <Fragment>
      <CloseCircleIcon />
      <span>{localize(Localization.DOCUMENT_FAILURE_UPLOAD_STATUS)}</span>
    </Fragment>
  )

  renderDocumentUploadStatus = () => (
    <DocumentUploadStatus>
      <Centered>
        {this.props.uploadStatus === UploadStatus.SUCCESS ? this.renderSuccessStatus() : this.renderFailedStatus()}
      </Centered>
    </DocumentUploadStatus>
  )

  render = () => (
    <DocumentUploadCard size={this.props.size}>
      <Card
        bodyStyle={{ position: 'relative' }}
        size={this.props.size}
        title={
          <DocumentTitle>{this.props.document.name}</DocumentTitle>
        }
      >
        <DocumentFileUploadList
          deleteFile={this.props.deleteFile}
          document={this.props.document}
          documentUploadState={this.props.documentUploadState}
          files={this.props.document.files}
          size={this.props.size}
          uploading={this.props.uploading}
        />
        {this.props.uploadStatus !== UploadStatus.PENDING && this.renderDocumentUploadStatus()}
      </Card>
    </DocumentUploadCard>
  )
}

export {
  DocumentUploadItem
}
