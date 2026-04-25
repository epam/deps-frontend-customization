import Button from 'antd/es/button'
import styled from 'styled-components'

const StyledButton = styled(Button)`
  width: 100%;
  text-align: left;
  padding: 0.5rem 1rem;
  background: none !important;
  color: inherit;
  border: none;
  
  &:hover,
  &:active,
  &:focus {
    color: #657181;
  }
`

export {
  StyledButton as Button
}
