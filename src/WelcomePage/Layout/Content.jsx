/* eslint-disable max-len */

import React from 'react'
import PropTypes from 'prop-types'
import { Localization, localize } from '@/localization/i18n'
import { Card } from '../Card'
import { Finance } from '../CardImages/Finance'
import { HealthCare } from '../CardImages/HealthCare'
import { Insurance } from '../CardImages/Insurance'
import { OilGas } from '../CardImages/OilGas'
import { Other } from '../CardImages/Other'
import { Retail } from '../CardImages/Retail'
import { Domains } from '../Domains'
import {
  ContentWrapper,
  ContentTitle,
  CardsWrapper
} from './Content.styles'

const CardsConfig = [
  {
    Image: Finance,
    key: Domains.FINANCE,
    description: localize(Localization.FINANCE)
  },
  {
    Image: OilGas,
    key: Domains.OIL_N_GAS,
    description: localize(Localization.OIL_N_GAS)
  },
  {
    Image: Insurance,
    key: Domains.INSURANCE,
    description: localize(Localization.INSURANCE)
  },
  {
    Image: HealthCare,
    key: Domains.HEALTHCARE,
    description: localize(Localization.HEALTHCARE)
  },
  {
    Image: Retail,
    key: Domains.RETAIL,
    description: localize(Localization.RETAIL)
  },
  {
    Image: Other,
    key: Domains.OTHER,
    description: localize(Localization.OTHER)
  }
]

const Content = ({ setActiveDomain }) => (
  <ContentWrapper>
    <ContentTitle>
      {localize(Localization.WELCOME_TITLE)}
    </ContentTitle>
    <CardsWrapper>
      {
        CardsConfig.map((config) => (
          <Card
            key={config.key}
            onClick={() => setActiveDomain(config.key)}
            {...config}
          />
        ))
      }
    </CardsWrapper>
  </ContentWrapper>
)

Content.propTypes = {
  setActiveDomain: PropTypes.func
}

export {
  Content
}
