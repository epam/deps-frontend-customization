import React from 'react'
import PropTypes from 'prop-types'
import { Localization, localize } from '@/localization/i18n'
import { UserCard } from '../UserCard'
import {
  StyledHeader,
  StyledProfile,
  StyledButton
} from './Header.styles'

const Header = ({
  onLogOut,
  renderLogo,
  user
}) => (
  <StyledHeader>
    {renderLogo()}
    <StyledProfile>
      <UserCard user={user} />
      <StyledButton
        onClick={onLogOut}
      >
        {localize(Localization.LOG_OUT)}
      </StyledButton>
    </StyledProfile>
  </StyledHeader>
)

Header.propTypes = {
  onLogOut: PropTypes.func.isRequired,
  renderLogo: PropTypes.func.isRequired,
  user: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string
  }).isRequired
}

export {
  Header
}
