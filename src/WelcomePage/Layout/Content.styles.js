import AntdLayout from 'antd/es/layout'
import styled from 'styled-components'

const GAP_SIZE = '2.4rem'

const ContentTitle = styled.span`
  font-weight: 600;
  font-size: 2.2rem;
`

const ContentWrapper = styled(AntdLayout.Content)`
  overflow-y: auto;
  padding: ${GAP_SIZE};
  width: 100%;
  height: 100%;
`

const CardsWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${GAP_SIZE};
  margin: ${GAP_SIZE} 0; 
`

export {
  ContentWrapper,
  ContentTitle,
  CardsWrapper
}
