import React, { PureComponent } from 'react'
import Avatar from 'antd/es/avatar'
import Progress from 'antd/es/progress'
import PropTypes from 'prop-types'
import { ButtonType } from '@/common/enums/ButtonType'
import { MimeType } from '@/common/enums/MimeType'
import { getFileSizeStr } from '@/common/utils/file'
import { FileImageIcon } from '@/Icons/FileImageIcon'
import { FileJPGIcon } from '@/Icons/FileJPGIcon'
import { FilePDFIcon } from '@/Icons/FilePDFIcon'
import { UploadStatus } from '../UploadStatus'
import {
  ListItem,
  ListMeta,
  ListContent,
  FileIcon,
  Button
} from './DocumentFileUploadItem.styles'

const REMOVE_BTN_VALUE = 'Remove'
const REMOVE_BTN_KEY = 'remove'

const setIconStyles = (icon) => (
  <FileIcon>
    {icon}
  </FileIcon>
)

const MIME_TO_ICON = {
  [MimeType.IMAGE_JPEG]: setIconStyles(<FileJPGIcon />),
  [MimeType.APPLICATION_PDF]: setIconStyles(<FilePDFIcon />)
}

class DocumentFileUploadItem extends PureComponent {
  static propTypes = {
    file: PropTypes.shape({
      uid: PropTypes.string,
      mime: PropTypes.string,
      type: PropTypes.string,
      name: PropTypes.string,
      size: PropTypes.number
    }).isRequired,
    documentUploadState: PropTypes.shape({
      status: PropTypes.string,
      files: PropTypes.shape({
        _id: PropTypes.string
      })
    }).isRequired,
    document: PropTypes.shape({
      files: PropTypes.arrayOf(PropTypes.shape({
        uid: PropTypes.string,
        mime: PropTypes.string,
        type: PropTypes.string,
        name: PropTypes.string,
        size: PropTypes.number
      })),
      name: PropTypes.string,
      uid: PropTypes.string
    }).isRequired,
    deleteFile: PropTypes.func.isRequired,
    uploading: PropTypes.bool.isRequired
  }

  getFilePercent = () => {
    const percent = this.props.documentUploadState.files?.[this.props.file.uid]
    return Math.floor(percent)
  }

  onRemoveClick = () => this.props.deleteFile(this.props.document, this.props.file)

  renderFileActions = () => [
    <Button
      key={REMOVE_BTN_KEY}
      disabled={this.props.uploading}
      onClick={this.onRemoveClick}
      type={ButtonType.Text}
    >
      {REMOVE_BTN_VALUE}
    </Button>
  ]

  getIcon = () => (
    MIME_TO_ICON[this.props.file.mime ?? this.props.file.type]
      ? MIME_TO_ICON[this.props.file.mime ?? this.props.file.type]
      : setIconStyles(<FileImageIcon />)
  )

  renderIcon = () => (
    <Avatar>
      {this.getIcon()}
    </Avatar>
  )

  renderPageTitle = () => <span title={this.props.file.name}>{this.props.file.name}</span>

  render = () => (
    <ListItem
      actions={this.renderFileActions()}
    >
      <ListMeta
        avatar={this.renderIcon()}
        description={getFileSizeStr(this.props.file.size)}
        title={this.renderPageTitle()}
      />
      <ListContent>
        {
          this.props.documentUploadState.status === UploadStatus.PENDING && (
            <Progress percent={this.getFilePercent()} />
          )
        }
      </ListContent>
    </ListItem>
  )
}

export {
  DocumentFileUploadItem
}
