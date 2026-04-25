import Button from 'antd/es/button'
import styled from 'styled-components'
import { COLOR } from '@/common/enums/Color'

const IconWrapper = styled.div`
  font-weight: 600;
  margin-left: auto;
`

const StyledButton = styled(Button)`
  width: 100%;
  display: flex;
  align-items: center;
  font-size: 1.6rem;
  font-weight: 600;
  line-height: 2.2rem;
  background-color: ${COLOR.GRAYSCALE2};
  border: 1px solid ${COLOR.ACTIVE};
  height: 5.6rem;
  color: ${COLOR.GRAYSCALE4};
  margin-bottom: 1.6rem;
  padding: 0 1.6rem 0 0;

  &:last-child {
    margin-bottom: 0;
  }

  & svg {
    fill: ${COLOR.GRAYSCALE4};
  }
`

const LogoWrapper = styled.div`
  align-self: stretch;
  display: flex;
  align-items: center;
  background-color: ${COLOR.WHITE};
  width: 4.8rem;
  padding-left: 1.2rem;
  margin-right: 1.6rem;
  border-radius: 0.6rem 4rem 4rem 0.6rem;
`

const TextButton = styled(Button)`
  color: ${COLOR.PRIMARY};
  border: none;
  font-weight: 600;
  display: flex;
  align-items: center;
  padding: 0;
  margin: 1.6rem 0;
`

const StorageIconWrapper = styled.div`
  background-color: ${COLOR.HOVER};
  border-radius: 50%;
  margin-right: 1.2rem;
  padding: 0.6rem;
`

const PlusWrapper = styled.span`
  font-weight: 700;
  font-size: 2.2rem;
  margin-right: 0.9rem;
`

const TextWrapper = styled.div`
  display: flex;
  align-items: center;
`

export {
  IconWrapper,
  StyledButton as Button,
  LogoWrapper,
  TextButton,
  StorageIconWrapper,
  PlusWrapper,
  TextWrapper
}
