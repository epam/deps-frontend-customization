import React from 'react'
import Tooltip from 'antd/es/tooltip'
import PropTypes from 'prop-types'
import { StyledLabel, ModifiedComponent } from './Label.styles'

const Label = ({
  label,
  modifiedBy,
  clickable
}) => {
  return (
    <StyledLabel
      $clickable={clickable}
    >
      <span>
        {label}
        :
      </span>
      {
        modifiedBy &&
        (
          <Tooltip title={`Modified by ${modifiedBy}`}>
            <ModifiedComponent>M</ModifiedComponent>
          </Tooltip>
        )
      }
    </StyledLabel>
  )
}

Label.propTypes = {
  clickable: PropTypes.bool,
  label: PropTypes.string,
  modifiedBy: PropTypes.string
}

export {
  Label
}
