import Button from 'antd/es/button'
import styled from 'styled-components'
import { COLOR } from '@/common/enums/Color'

const StyledHeader = styled.header`
  padding: 0.8rem 1.6rem 0.8rem 1.2rem;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 2;
  background: ${COLOR.WHITE};
  box-shadow: 0 0.3rem 1.9rem ${COLOR.GRAYSCALE};
`

const StyledProfile = styled.div`
  display: flex;
  gap: 2.4rem;
`

const StyledButton = styled(Button)`
  border-color: ${COLOR.PRIMARY};
  color: ${COLOR.PRIMARY};
  background-color: ${COLOR.WHITE};

  &:hover {
    background-color: ${COLOR.HOVER};
  }

  &:active {
    background-color: ${COLOR.ACTIVE};
  }
`

export {
  StyledHeader,
  StyledProfile,
  StyledButton
}
