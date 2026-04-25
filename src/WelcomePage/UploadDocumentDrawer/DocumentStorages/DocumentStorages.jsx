import React from 'react'
import { ArrowRightOutlined } from '@ant-design/icons'
import { EmailIcon } from '@/Icons/EmailIcon'
import { OneDriveIcon } from '@/Icons/OneDriveIcon'
import { SalesforceIcon } from '@/Icons/SalesforceIcon'
import {
  IconWrapper,
  Button,
  LogoWrapper
} from './DocumentStorages.styles'

const DocumentStorage = {
  ONE_DRIVE: 'OneDrive',
  SALESFORCE: 'Salesforce',
  EMAIL: 'Email'
}

const StorageConfigs = [
  {
    name: DocumentStorage.SALESFORCE,
    icon: <SalesforceIcon />,
    disabled: true
  },
  {
    name: DocumentStorage.ONE_DRIVE,
    icon: <OneDriveIcon />,
    disabled: true
  },
  {
    name: DocumentStorage.EMAIL,
    icon: <EmailIcon />,
    disabled: true
  }
]

const DocumentStorages = () => (
  <>
    {
      StorageConfigs.map(({
        name,
        disabled,
        icon
      }) => (
        <Button
          key={name}
          disabled={disabled}
        >
          <LogoWrapper>
            { icon }
          </LogoWrapper>
          {name}
          <IconWrapper>
            <ArrowRightOutlined />
          </IconWrapper>
        </Button>
      ))
    }
  </>
)

export {
  DocumentStorages
}
