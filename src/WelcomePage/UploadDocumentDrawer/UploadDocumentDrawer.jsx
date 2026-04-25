import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { CloudIcon } from '@/Icons/CloudIcon'
import { Localization, localize } from '@/localization/i18n'
import { DocumentUpload } from '../DocumentUpload'
import { DomainsDocumentTypes } from '../Domains'
import { TypeField } from './TypeField'
import {
  DrawerHeaderWrapper,
  Drawer
} from './UploadDocumentDrawer.styles'

const DRAWER_WIDTH = '45rem'

const DrawerTitle = (
  <DrawerHeaderWrapper>
    <CloudIcon />
    {localize(Localization.UPLOAD_DOCUMENT)}
  </DrawerHeaderWrapper>
)

const UploadDocumentDrawer = ({
  setActiveDomain,
  activeDomain,
  notifications,
  api,
  goTo
}) => {
  const [selectedDocumentType, setSelectedDocumentType] = useState(null)

  const handleOnClose = () => {
    setActiveDomain(null)
    setSelectedDocumentType(null)
  }

  return (
    <Drawer
      closable={false}
      destroyOnClose
      footer={null}
      onClose={handleOnClose}
      title={DrawerTitle}
      visible={
        DomainsDocumentTypes[activeDomain]?.length &&
        !!activeDomain
      }
      width={DRAWER_WIDTH}
    >
      <TypeField
        selectedDocumentType={selectedDocumentType}
        setSelectedDocumentType={setSelectedDocumentType}
        types={DomainsDocumentTypes[activeDomain]}
      />
      <DocumentUpload
        api={api}
        documentType={selectedDocumentType}
        goTo={goTo}
        notifications={notifications}
        onUpload={handleOnClose}
      />
    </Drawer>
  )
}

UploadDocumentDrawer.propTypes = {
  setActiveDomain: PropTypes.func.isRequired,
  activeDomain: PropTypes.string,
  notifications: PropTypes.shape({
    success: PropTypes.func,
    warning: PropTypes.func,
    error: PropTypes.func,
    progress: PropTypes.func
  }),
  api: PropTypes.shape({
    uploadDocument: PropTypes.func.isRequired,
    runPipeline: PropTypes.func.isRequired,
    createSession: PropTypes.func.isRequired,
    uploadFiles: PropTypes.func.isRequired
  }).isRequired,
  goTo: PropTypes.func
}

export {
  UploadDocumentDrawer
}
