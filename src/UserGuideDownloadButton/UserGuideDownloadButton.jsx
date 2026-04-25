import React from 'react'
import PropTypes from 'prop-types'
import UserGuide from '@/common/assets/pdfs/DEPS_User_Guide.pdf'
import { ButtonType } from '@/common/enums/ButtonType'
import { Button } from './UserGuideDownloadButton.styles.'

const RESOURCE_DOCUMENT_NAME = 'DEPS_User_Guide.pdf'

const UserGuideDownloadButton = ({
  name,
  showErrorMessage,
  icon
}) => {
  const download = async () => {
    try {
      const link = document.createElement('a')
      const pdfBase64 = await fetch(UserGuide)

      const blobPdf = await pdfBase64.blob()
      const href = URL.createObjectURL(blobPdf)

      link.href = href
      link.download = RESOURCE_DOCUMENT_NAME
      link.click()

      URL.revokeObjectURL(href)
      link.remove()
    } catch (e) {
      showErrorMessage && showErrorMessage()
      throw new Error(e)
    }
  }

  return (
    <Button
      icon={icon}
      onClick={download}
      type={ButtonType.TEXT}
    >
      {name}
    </Button>
  )
}

UserGuideDownloadButton.propTypes = {
  name: PropTypes.string,
  showErrorMessage: PropTypes.func,
  icon: PropTypes.node
}

export default () => UserGuideDownloadButton
