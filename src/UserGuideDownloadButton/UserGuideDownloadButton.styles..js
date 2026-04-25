import Button from 'antd/es/button'
import styled from 'styled-components'

const StyledButton = styled(Button)`
  width: 100% !important;
  height: 100%;
  text-align: left;
  padding: 0;
  background: none !important;
  color: inherit;
  transition: none;
  display: flex;
  justify-content: center;
  align-items: center;
  
  &:hover {
    color: inherit;
  }
`

export {
  StyledButton as Button
}
