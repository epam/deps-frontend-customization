import React from 'react'
import Comment from '@/common/assets/icons/ic-16-comment.svg'
import { Button, Icon } from './UserFeedbackTrigger.styles'

const RESOURCE_BUTTON_TEXT = 'Feedback'
const FEEDBACK_BUTTON_ID = 'inAppHelpCustomButton'

const CommentIcon = () => (
  <Icon>
    <Comment />
  </Icon>
)

const UserFeedbackTrigger = () => (
  <Button
    icon={<CommentIcon />}
    id={FEEDBACK_BUTTON_ID}
  >
    {RESOURCE_BUTTON_TEXT}
  </Button>
)

export {
  UserFeedbackTrigger
}
