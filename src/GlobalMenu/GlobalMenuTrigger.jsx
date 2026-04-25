import React from 'react'
import { MenuOutlined } from '@ant-design/icons'
import { Trigger } from './GlobalMenu.styles'

const MENU_BUTTON_ID = 'global_menu_toggle'

const GlobalMenuTrigger = () => (
  <Trigger id={MENU_BUTTON_ID}>
    <MenuOutlined />
  </Trigger>
)

export {
  GlobalMenuTrigger
}
