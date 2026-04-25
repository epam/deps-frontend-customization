import React, { PureComponent } from 'react'
import Button from 'antd/es/button'
import Upload from 'antd/es/upload'
import PropTypes from 'prop-types'
import { ButtonType } from '@/common/enums/ButtonType'
import { getFileExtension } from '@/common/utils/getFileExtension'
import { getExtensionsFromMime, getMime } from '@/common/utils/getMime'
import 'antd/lib/upload/style/index.less'

const CURRENTLY_ADDING_FILES = 'Selected files are being added...'

const convertBytesToMegaBytes = (bytes) => bytes / (1024 * 1024)

const PICKER_TYPES = {
  FILE: 'file',
  DIRECTORY: 'directory',
  DRAGGER: 'dragger'
}

const Dragger = Upload.Dragger

class FilesPicker extends PureComponent {
  static propTypes = {
    multiple: PropTypes.bool,
    className: PropTypes.string,
    accept: PropTypes.string,
    type: PropTypes.oneOf(
      Object.values(PICKER_TYPES)
    ),
    iconForDraggerUpload: PropTypes.element,
    icon: PropTypes.element,
    text: PropTypes.string,
    description: PropTypes.string,
    disabled: PropTypes.bool.isRequired,
    onFileSelected: PropTypes.func,
    onFilesSelected: PropTypes.func.isRequired,
    children: PropTypes.oneOfType([
      PropTypes.arrayOf(PropTypes.node),
      PropTypes.node,
      PropTypes.element
    ]),
    maxFileSize: PropTypes.number,
    onFileSizeValidationFailed: PropTypes.func,
    onFilesValidationFailed: PropTypes.func.isRequired,
    renderUploadTrigger: PropTypes.func,
    getMime: PropTypes.func,
    notifyProgress: PropTypes.func.isRequired
  }

  static defaultProps = {
    multiple: true
  }

  constructor (props) {
    super(props)
    this.processedFilesCounter = 0
    this.supportedFiles = []
    this.unsupportedFiles = []
  }

  getMime = this.props.getMime || getMime

  beforeUpload = (file, fileList) => {
    this.closeNotification ||= this.props.notifyProgress(CURRENTLY_ADDING_FILES)
    this.getMime(file).then((mime) => {
      file.mime = mime
      const isFileFormatValid = this.isFormatValid(file)
      const isFileSizeValid = this.isSizeValid(file)
      return isFileFormatValid && isFileSizeValid
    }).then((isSupported) => {
      if (isSupported) {
        this.supportedFiles.push(file)
        this.props.onFileSelected?.(file)
      } else {
        this.unsupportedFiles.push(file.name)
      }
      this.processedFilesCounter++

      if (this.processedFilesCounter === fileList.length) {
        this.unsupportedFiles.length && this.props.onFilesValidationFailed(this.unsupportedFiles, fileList)
        this.supportedFiles.length && this.props.onFilesSelected(this.supportedFiles)
        this.unsupportedFiles = []
        this.supportedFiles = []
        this.processedFilesCounter = 0
        this.closeNotification?.()
      }
    })
    return false
  }

  isFormatValid = (file) => {
    const extensions = getExtensionsFromMime(file.mime)
    const nameExtension = getFileExtension(file.name)

    if (
      !extensions ||
      extensions?.every((extension) => extension !== nameExtension)
    ) {
      return false
    }

    if (!this.props.accept || this.props.accept.includes(file.mime)) {
      return true
    }

    if (extensions) {
      for (const e of extensions) {
        if (this.props.accept.includes(e)) {
          return true
        }
      }
    }
    return false
  }

  isSizeValid = (file) => {
    if (!this.props.maxFileSize) {
      return true
    }

    const fileSizeInMb = convertBytesToMegaBytes(file.size)
    const isFileSizeValid = fileSizeInMb <= this.props.maxFileSize
    !isFileSizeValid && this.props.onFileSizeValidationFailed()
    return isFileSizeValid
  }

  renderDefaultUploadTrigger = () => (
    <Button
      disabled={this.props.disabled}
      title={this.props.description}
      type={ButtonType.GHOST}
    >
      {this.props?.icon}
      {this.props.text}
    </Button>
  )

  renderButton = () => {
    const renderTrigger = this.props.renderUploadTrigger || this.renderDefaultUploadTrigger

    return (
      <Upload
        accept={this.props.accept}
        beforeUpload={this.beforeUpload}
        className={this.props.className}
        directory={this.props.type === PICKER_TYPES.DIRECTORY}
        multiple={this.props.multiple}
        showUploadList={false}
      >
        {renderTrigger()}
      </Upload>
    )
  }

  renderDragger = () => (
    <Dragger
      beforeUpload={this.beforeUpload}
      className={this.props.className}
      disabled={this.props.disabled}
      multiple={this.props.multiple}
      showUploadList={false}
    >
      {this.props.children}
      <p className="ant-upload-drag-icon">
        {this.props?.iconForDraggerUpload}
      </p>
      <p className="ant-upload-text">
        {this.props.text}
      </p>
      <p className="ant-upload-hint">
        {this.props.description}
      </p>
    </Dragger>
  )

  render = () => this.props.type === PICKER_TYPES.DRAGGER ? this.renderDragger() : this.renderButton()
}

export {
  FilesPicker,
  PICKER_TYPES
}
