import React from 'react'
import { useDynamicScript } from '@/common/hooks/useDynamicScript'
import { UserFeedbackTrigger } from './UserFeedbackTrigger'

const INTEGRATION_SCRIPT = 'https://menu.epam.com/scripts/menu.js?app=DEPS'

const UserFeedback = () => {
  const { ready, failed } = useDynamicScript(INTEGRATION_SCRIPT)

  if (!ready || failed) {
    return null
  }

  return (
    <UserFeedbackTrigger />
  )
}

export default () => UserFeedback
