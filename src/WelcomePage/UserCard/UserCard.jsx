import React from 'react'
import PropTypes from 'prop-types'
import {
  StyledUserCard,
  StyledAvatar,
  UserHeadline,
  FullNameBlock
} from './UserCard.styles'

const getFirstChar = (name) => name?.[0] ?? ''

const getAvatarCharacters = (user) => {
  const firstNameChar = getFirstChar(user.firstName)
  const lastNameChar = getFirstChar(user.lastName)
  return `${firstNameChar}${lastNameChar}`
}

const getUserCaption = (user) => `${user.firstName ?? ''} ${user.lastName ?? ''}`

const UserCard = ({ user }) => (
  <StyledUserCard>
    <StyledAvatar>
      {getAvatarCharacters(user)}
    </StyledAvatar>
    <UserHeadline>
      {
        (user.firstName || user.lastName) &&
            (
              <FullNameBlock>
                {getUserCaption(user)}
              </FullNameBlock>
            )
      }
    </UserHeadline>
  </StyledUserCard>
)

UserCard.propTypes = {
  user: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string
  }).isRequired
}

export {
  UserCard
}
