import React from 'react'
import PropTypes from 'prop-types'
import { ButtonType } from '@/common/enums/ButtonType'
import { Button } from './DownloadDropdownButton.styles'

const RequestConfig = {
  responseType: 'blob'
}

const UNIFIED_TABLE_DOC_TYPE_CODE = 'UnifiedTable'
const REFORMAT_ENDPOINT = 'https://test/'
const RESOURCE_BUTTON_NAME = 'Export'

const DownloadDropdownButton = ({
  documentTypeCode,
  documentId,
  documentName,
  apiGetRequest,
  showErrorMessage
}) => {
  const downloadFile = async () => {
    try {
      const blob = await apiGetRequest(`${REFORMAT_ENDPOINT}${documentId}`, RequestConfig)
      const link = document.createElement('a')
      const href = URL.createObjectURL(blob)

      link.href = href
      link.download = documentName
      link.click()

      URL.revokeObjectURL(href)
      link.remove()
    } catch (err) {
      showErrorMessage && showErrorMessage()
      throw err
    }
  }

  if (documentTypeCode !== UNIFIED_TABLE_DOC_TYPE_CODE) {
    return null
  }

  return (
    <Button
      onClick={downloadFile}
      type={ButtonType.Text}
    >
      {RESOURCE_BUTTON_NAME}
    </Button>
  )
}

DownloadDropdownButton.propTypes = {
  documentTypeCode: PropTypes.string.isRequired,
  documentId: PropTypes.string.isRequired,
  documentName: PropTypes.string.isRequired,
  apiGetRequest: PropTypes.func.isRequired,
  showErrorMessage: PropTypes.func
}

export default () => DownloadDropdownButton
