import Drawer from 'antd/es/drawer'
import styled from 'styled-components'
import { COLOR } from '@/common/enums/Color'

const DrawerHeaderWrapper = styled.div`
  display: flex;
  align-items: center;
  font-weight: 600;
  font-size: 1.4rem;
  line-height: 2.2rem;
  color: ${COLOR.DRAWER_TITLE};

  svg {
    margin-right: 0.5rem;
  }
`

const StyledDrawer = styled(Drawer)`
  & .ant-drawer-body {
    display: flex;
    flex-direction: column;
    padding: 2.4rem 0 0;
  }
`

export {
  DrawerHeaderWrapper,
  StyledDrawer as Drawer
}
