import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { ThemeProvider } from 'styled-components'
import { ButtonType } from '@/common/enums/ButtonType'
import {
  StyledList,
  ButtonLink
} from './UnsupportedFilesList.styles'

const getUnsupportedFileNameMessage = (fileName) => `File ${fileName} has unsupported format!`

const getUnsupportedFilesMessage = (fileName, filesQuantity) => (
  `${fileName} and ${filesQuantity} more selected documents are not compatible.`
)

const SHOW_FILES = 'Show Files'

const UnsupportedFilesList = ({ files }) => {
  const [visible, setVisible] = useState(false)

  const toggleVisibility = useCallback(() => {
    setVisible((visible) => !visible)
  }, [])

  if (files.length === 1) {
    return getUnsupportedFileNameMessage(files[0])
  }

  const notificationMessage = getUnsupportedFilesMessage(files[0], files.length - 1)

  const renderItem = (item, idx) => (
    <StyledList.Item key={idx}>
      {<>&bull; </>}
      {item}
    </StyledList.Item>
  )

  const renderItemList = () => (
    <StyledList
      dataSource={files.slice(1)}
      renderItem={
        (item, idx) => renderItem(item, idx)
      }
    />
  )

  const renderButton = () => (
    <ButtonLink
      onClick={toggleVisibility}
      type={ButtonType.TEXT}
    >
      {SHOW_FILES}
    </ButtonLink>
  )

  return (
    <ThemeProvider theme={{}}>
      {notificationMessage}
      <br />
      {
        !visible
          ? renderButton()
          : renderItemList()
      }
    </ThemeProvider>
  )
}

UnsupportedFilesList.propTypes = {
  files: PropTypes.arrayOf(PropTypes.string)
}

export {
  UnsupportedFilesList
}
