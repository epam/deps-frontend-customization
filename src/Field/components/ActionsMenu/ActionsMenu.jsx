import React, { useMemo } from 'react'
import { EllipsisOutlined } from '@ant-design/icons'
import Button from 'antd/es/button'
import Dropdown from 'antd/es/dropdown'
import Menu from 'antd/es/menu'
import PropTypes from 'prop-types'
import { ButtonType } from '@/common/enums/ButtonType'

const ActionMenu = ({
  actions,
  disabled
}) => {
  const getDropdownMenu = useMemo(() => {
    return (
      <Menu>
        {
          actions.map((action) => {
            return (
              <Menu.Item key="1">
                <Button
                  disabled={action.disabled}
                  onClick={action.func}
                  type={ButtonType.TEXT}
                >
                  {action.name}
                </Button>
              </Menu.Item>
            )
          })
        }
      </Menu>
    )
  }, [actions])

  return (
    <Dropdown
      disabled={disabled}
      overlay={getDropdownMenu}
      trigger={['click']}
    >
      <Button
        icon={<EllipsisOutlined />}
      />
    </Dropdown>
  )
}

ActionMenu.propTypes = {
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      func: PropTypes.func.isRequired,
      disabled: PropTypes.bool.isRequired
    })
  ),
  disabled: PropTypes.bool.isRequired
}

export {
  ActionMenu
}
