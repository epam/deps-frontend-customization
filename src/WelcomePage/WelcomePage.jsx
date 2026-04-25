import React, { useState } from 'react'
import AntdLayout from 'antd/es/layout'
import PropTypes from 'prop-types'
import {
  Content,
  Header
} from './Layout'
import { UploadDocumentDrawer } from './UploadDocumentDrawer'

const PATH = '/welcome'

const Component = ({
  user,
  renderApplicationLogo,
  onLogOut,
  notifications,
  api,
  goTo
}) => {
  const [activeDomain, setActiveDomain] = useState(null)

  return (
    <AntdLayout>
      <Header
        onLogOut={onLogOut}
        renderLogo={renderApplicationLogo}
        user={user}
      />
      <Content
        setActiveDomain={setActiveDomain}
      />
      <UploadDocumentDrawer
        activeDomain={activeDomain}
        api={api}
        goTo={goTo.documentsPage}
        notifications={notifications}
        setActiveDomain={setActiveDomain}
      />
    </AntdLayout>
  )
}

Component.propTypes = {
  renderApplicationLogo: PropTypes.func.isRequired,
  onLogOut: PropTypes.func.isRequired,
  user: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string
  }).isRequired,
  notifications: PropTypes.shape({
    success: PropTypes.func,
    warning: PropTypes.func,
    error: PropTypes.func,
    progress: PropTypes.func
  }),
  api: PropTypes.shape({
    uploadDocument: PropTypes.func.isRequired,
    runPipeline: PropTypes.func.isRequired,
    createSession: PropTypes.func.isRequired
  }).isRequired,
  goTo: PropTypes.shape({
    documentsPage: PropTypes.func.isRequired
  })
}

const WelcomePage = {
  path: PATH,
  Component
}

export {
  WelcomePage
}
