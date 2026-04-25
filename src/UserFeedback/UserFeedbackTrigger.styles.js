import Button from 'antd/es/button'
import styled from 'styled-components'

export const StyledButton = styled(Button)`
  display: flex;
  align-items: center;
  padding: 2px 10px;
  background: linear-gradient(273.22deg, #5db9ff -9.6%, #3980e8 104.4%);
  color: #fff;
  border-radius: 0.5rem;
  border-color: transparent;

  &:hover {
    color: #fff;
    background: linear-gradient(273.22deg, #5db9ff -9.6%, #3980e8 104.4%);
    box-shadow: 0 0.4rem 1rem rgba(57, 128, 232, 0.25);
  }

  &:active, &:focus {
    color: #fff;
    background: linear-gradient(273.22deg, #5db9ff -9.6%, #3980e8 104.4%);
    border-color: transparent;
  }
`

const Icon = styled.span`
  line-height: 1;
  padding-right: 0.5rem;
  
  svg path {
    fill: white;
  }
`

export {
  StyledButton as Button,
  Icon
}
