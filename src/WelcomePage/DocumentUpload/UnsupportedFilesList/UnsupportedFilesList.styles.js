import Button from 'antd/es/button'
import List from 'antd/es/list'
import styled from 'styled-components'
import { COLOR } from '@/common/enums/Color'

const StyledList = styled(List)`
  .ant-list-item {
    padding: 0.5rem 0;
  }
`

const ButtonLink = styled(Button)`
  background: none;
  border: none;
  color: ${COLOR.PRIMARY};
  box-shadow: none; 
  padding: 0;
  text-decoration: underline;
  cursor: pointer;

  &&&:disabled,
  &&&:hover {
    background-color: transparent;
    box-shadow: none;
    color: ${COLOR.PRIMARY};
  }
`

export {
  StyledList,
  ButtonLink
}
