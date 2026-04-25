import Button from 'antd/es/button'
import styled from 'styled-components'
import { COLOR } from '@/common/enums/Color'

const StyledButton = styled(Button)`
  width: 100%;
  text-align: left;
  padding: 0;
  background: none !important;
  color: inherit;
  transition: none;
  font-family: inherit;
  height: fit-content;
  
  &:hover {
    color: ${COLOR.GRAYSCALE3} !important;
  }
`

export {
  StyledButton as Button
}
