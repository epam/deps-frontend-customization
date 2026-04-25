import React from 'react'
import PropTypes from 'prop-types'
import { ButtonType } from '@/common/enums/ButtonType'
import { Path } from '@/common/enums/Path'
import { Localization, localize } from '@/localization/i18n'
import { Button } from './StartTourButton.styles'

const StartTourButton = ({
  onClick
}) => {
  const onButtonClick = (e) => onClick(e, Path.WELCOME)

  return (
    <Button
      onClick={onButtonClick}
      type={ButtonType.TEXT}
    >
      {localize(Localization.START_TOUR)}
    </Button>
  )
}

StartTourButton.propTypes = {
  onClick: PropTypes.func.isRequired
}

export default () => StartTourButton
