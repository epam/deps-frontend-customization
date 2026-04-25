import React from 'react'
import { useDynamicScript } from '@/common/hooks/useDynamicScript'
import { GlobalMenuTrigger } from './GlobalMenuTrigger'

const GlobalMenu = () => {
  const INTEGRATION_SCRIPT = window?._env_?.MENU_INTEGRATION_SCRIPT_URI ?? ''

  const { ready, failed } = useDynamicScript(INTEGRATION_SCRIPT)

  if (!ready || failed) {
    return null
  }

  return (
    <GlobalMenuTrigger />
  )
}

export default () => GlobalMenu
