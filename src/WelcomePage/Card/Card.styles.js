import Card from 'antd/es/card'
import styled from 'styled-components'
import { COLOR } from '@/common/enums/Color'
import {
  setFinanceCoinsAnimation,
  setHealthcareAnimation,
  setInsuranceAnimation,
  setOilGasAnimation,
  setOtherAnimation,
  setRetailAnimation
} from './CardAnimations.styles'

const { Meta: CardMeta } = Card

const StyledCard = styled(Card)`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  border-radius: 0.8rem;
  border: 1px solid ${COLOR.ACTIVE};

  ${setFinanceCoinsAnimation(2000)}
  ${setRetailAnimation(600)}
  ${setOilGasAnimation(1000)}
  ${setOtherAnimation(2000)}
  ${setHealthcareAnimation(1000)}
  ${setInsuranceAnimation(1000)}

  .ant-card-body {
    display: inherit;
    justify-content: inherit;
    width: 100%;
    border-top: 1px solid ${COLOR.ACTIVE};
    background-color: ${COLOR.GRAYSCALE2};
    pointer-events: none;
  }

  .ant-card-cover {
    height: 17.5rem;
    display: inherit;
    justify-content: inherit;
    align-items: inherit;
    pointer-events: none;
  }
`

const StyledMeta = styled(CardMeta)`
  .ant-card-meta-title {
    font-weight: 600;
    font-size: 2.2rem;
  }
`

export {
  StyledCard,
  StyledMeta
}
