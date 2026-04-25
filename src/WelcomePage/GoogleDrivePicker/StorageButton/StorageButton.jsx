import React from 'react'
import { ArrowRightOutlined } from '@ant-design/icons'
import PropTypes from 'prop-types'
import { GoogleDriveIcon } from '@/Icons/GoogleDrive'
import {
  IconWrapper,
  Button,
  LogoWrapper,
  TextButton,
  StorageIconWrapper,
  PlusWrapper,
  TextWrapper
} from './StorageButton.styles'

const getStorageButtonName = (name) => `${name} document (s)`

const StorageButton = ({
  isActive,
  onClick,
  storageName,
  icon
}) => {
  if (isActive) {
    return (
      <TextButton
        onClick={onClick}
      >
        <StorageIconWrapper>
          <GoogleDriveIcon />
        </StorageIconWrapper>
        <TextWrapper>
          <PlusWrapper>
            &#43;
          </PlusWrapper>
          {getStorageButtonName(storageName)}
        </TextWrapper>
      </TextButton>
    )
  }

  return (
    <Button
      onClick={onClick}
    >
      <LogoWrapper>
        {icon}
      </LogoWrapper>
      {storageName}
      <IconWrapper>
        <ArrowRightOutlined />
      </IconWrapper>
    </Button>
  )
}

StorageButton.propTypes = {
  isActive: PropTypes.bool,
  onClick: PropTypes.func.isRequired,
  storageName: PropTypes.string.isRequired,
  icon: PropTypes.element.isRequired
}

export {
  StorageButton
}
