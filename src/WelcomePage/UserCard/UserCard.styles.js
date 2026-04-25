import AntdAvatar from 'antd/es/avatar'
import styled from 'styled-components'
import { COLOR } from '@/common/enums/Color'

const StyledUserCard = styled.div`
  display: flex;
  align-items: center;
`

const FullNameBlock = styled.div`
  display: flex;
  align-items: center;
  line-height: 1.5rem;
  font-weight: 400;
`

const UserHeadline = styled.div`
  display: flex;
  flex-direction: column;
  height: 3rem;
  padding: 0 1rem;
  justify-content: center;
`

const StyledAvatar = styled(AntdAvatar)`
  display: flex;
  align-items: center;
  justify-content: center;
  font-style: normal;
  font-weight: normal;
  font-size: 1.2rem;
  line-height: 3rem;
  border: 1px solid ${COLOR.GRAYSCALE};
`

export {
  StyledUserCard,
  StyledAvatar,
  UserHeadline,
  FullNameBlock
}
