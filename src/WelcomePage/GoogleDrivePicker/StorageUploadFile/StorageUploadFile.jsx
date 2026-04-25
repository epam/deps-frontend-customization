import React, { useCallback, useMemo } from 'react'
import PropTypes from 'prop-types'
import { ButtonType } from '@/common/enums/ButtonType'
import { MimeType } from '@/common/enums/MimeType'
import { getFileSizeStr } from '@/common/utils/file'
import { FileImageIcon } from '@/Icons/FileImageIcon'
import { FileJPGIcon } from '@/Icons/FileJPGIcon'
import { FilePDFIcon } from '@/Icons/FilePDFIcon'
import {
  ListItem,
  ListMeta,
  FileIcon,
  Button,
  Avatar
} from './StorageUploadFile.styles'

const REMOVE_BTN_VALUE = 'Remove'
const REMOVE_BTN_KEY = 'remove'

const getItemSizeText = (size) => `Size: ${getFileSizeStr(size)}`

const setIconStyles = (icon) => (
  <FileIcon>
    {icon}
  </FileIcon>
)

const renderIcon = (mimeType) => (
  <Avatar>
    {
      MIME_TO_ICON[mimeType] ||
      setIconStyles(<FileImageIcon />)
    }
  </Avatar>
)

const renderTitle = (name) => (
  <span title={name}>{name}</span>
)

const MIME_TO_ICON = {
  [MimeType.IMAGE_JPEG]: setIconStyles(<FileJPGIcon />),
  [MimeType.APPLICATION_PDF]: setIconStyles(<FilePDFIcon />)
}

const StorageUploadFile = ({
  file,
  removeFile,
  uploading
}) => {
  const { id, name, mimeType, sizeBytes } = file

  const onRemoveClick = useCallback(() => (
    removeFile(id)
  ), [id, removeFile])

  const fileActions = useMemo(() => ([
    <Button
      key={REMOVE_BTN_KEY}
      disabled={uploading}
      onClick={onRemoveClick}
      type={ButtonType.Text}
    >
      {REMOVE_BTN_VALUE}
    </Button>
  ]), [onRemoveClick, uploading])

  return (
    <ListItem
      actions={fileActions}
    >
      <ListMeta
        avatar={renderIcon(mimeType)}
        description={getItemSizeText(sizeBytes)}
        title={renderTitle(name)}
      />
    </ListItem>
  )
}

StorageUploadFile.propTypes = {
  file: PropTypes.shape({
    description: PropTypes.string,
    embedUrl: PropTypes.string,
    iconUrl: PropTypes.string,
    id: PropTypes.string,
    isShared: PropTypes.bool,
    lastEditedUtc: PropTypes.number,
    mimeType: PropTypes.string,
    name: PropTypes.string,
    serviceId: PropTypes.string,
    sizeBytes: PropTypes.number,
    type: PropTypes.string,
    url: PropTypes.string
  }).isRequired,
  removeFile: PropTypes.func.isRequired,
  uploading: PropTypes.bool.isRequired
}

export {
  StorageUploadFile
}
