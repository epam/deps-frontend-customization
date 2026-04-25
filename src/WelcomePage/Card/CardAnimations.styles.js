import { css } from 'styled-components'

export const setFinanceCoinsAnimation = (animationTime) => css`
  .finance_coin {
    offset-distance: 0%;
    opacity: 0%;
  }

  #finance_coin_1 {
    offset-path: path('M6.99998 101.5C25.5 67 -15 35 8 -17');
    transform-origin: 39px 25px;
    transform: rotate(64deg) translateX(63px);
  }

  #finance_coin_2 {
    offset-path: path('M3.50001 102C0 29.5 18 55 3.50001 -10.5');
    transform-origin: 96px 49px;
    transform: rotate(118deg) translate(100px, -20px);
  }

  #finance_coin_3 {
    offset-path: path('M3.00004 104.499C9.5 77 -5 20.5 3.00004 -17');
    transform-origin: 105px 65px;
    transform: rotate(64deg) translateX(89px);
  }

  #finance_coin_4 {
    offset-path: path('M13.4787 104.5C-12.5 62.5 9 46.5 13.4787 -10');
    transform-origin: 112px 77px;
    transform: rotate(123deg) translate(90px, -20px);
  }

  &.animated {
    #finance_coin_1 {
      animation: finance_coin_1_hover ${animationTime}ms;
    }

    #finance_coin_2 {
      animation: finance_coin_2_hover ${animationTime}ms;
    }

    #finance_coin_3 {
      animation: finance_coin_3_hover ${animationTime}ms;
    }

    #finance_coin_4 {
      animation: finance_coin_4_hover ${animationTime}ms;
    }
  }

  @keyframes finance_coin_1_hover {
    0% {
      offset-distance: 0%;
    }

    10% {
      opacity: 100%;
    }

    80% {
      offset-distance: 100%;
    }

    100% {
      opacity: 100%;
      offset-distance: 100%;
    }
  }

  @keyframes finance_coin_2_hover {
    0% {
      offset-distance: 0%;
    }

    15% {
      opacity: 100%;
    }

    85% {
      offset-distance: 100%;
    }

    100% {
      opacity: 100%;
      offset-distance: 100%;
    }
  }

  @keyframes finance_coin_3_hover {
    0% {
      offset-distance: 0%;
    }

    20% {
      opacity: 100%;
    }

    90% {
      offset-distance: 100%;
    }

    100% {
      opacity: 100%;
      offset-distance: 100%;
    }
  }

  @keyframes finance_coin_4_hover {
    0% {
      offset-distance: 0%;
    }

    25% {
      opacity: 100%;
    }

    85% {
      offset-distance: 100%;
    }

    100% {
      opacity: 100%;
      offset-distance: 100%;
    }
  }
`

export const setRetailAnimation = (animationTime) => css`
  &.animated {
    #cart_group {
      animation: cart_group_hover ${animationTime}ms ease-in-out;
    }
  }

  @keyframes cart_group_hover {
    0% {
      transform: translateX(0);
    }

    50% {
      transform: translateX(50px);
    }

    51% {
      transform: translateX(-50px);
    }

    100% {
      transform: translateX(0);
    }
  }
`

export const setOilGasAnimation = (animationTime) => css`
  #earth {
    transform-origin: 72px 69px;
  }

  &.animated {
    #earth {
      animation: earth_hover ${animationTime}ms ease-in-out;
    }
  }

  @keyframes earth_hover {
    0% {
      transform: rotate(0deg);
    }

    100% {
      transform: rotate(360deg);
    }
  }
`

export const setOtherAnimation = (animationTime) => css`
  &.animated {
    #jigsaw_tile_1 {
      animation: jigsaw_tile_1_hover ${animationTime}ms;
    }

    #jigsaw_tile_2 {
      animation: jigsaw_tile_2_hover ${animationTime}ms;
    }

    #jigsaw_tile_3 {
      animation: jigsaw_tile_3_hover ${animationTime}ms;
    }

    #jigsaw_tile_4 {
      animation: jigsaw_tile_4_hover ${animationTime}ms;
    }
  }

  @keyframes jigsaw_tile_1_hover {
    0% {
      fill: #3980e8;
    }

    20%, 60% {
      fill: #c4d9f8;
    }

    100% {
      fill: #3980e8;
    }
  }

  @keyframes jigsaw_tile_2_hover {
    0% {
      fill: #c4d9f8;
    }

    10%, 50% {
      fill: #3980e8;
    }

    80% {
      fill: #c4d9f8;
    }
  }

  @keyframes jigsaw_tile_3_hover {
    20% {
      fill: #c4d9f8;
    }

    30%, 70% {
      fill: #3980e8;
    }

    90% {
      fill: #c4d9f8;
    }
  }

  @keyframes jigsaw_tile_4_hover {
    25% {
      fill: #c4d9f8;
    }

    40%, 70% {
      fill: #3980e8;
    }

    100% {
      fill: #c4d9f8;
    }
  }
`

export const setHealthcareAnimation = (animationTime) => css`
  &.animated {
    #healthcare_jar_1 {
      animation: healthcare_jar_1_hover ${animationTime}ms ease-in-out;
    }

    #healthcare_jar_2 {
      animation: healthcare_jar_2_hover ${animationTime}ms ease-in-out;
    }

    #healthcare_pill {
      animation: healthcare_pill_hover ${animationTime}ms ease-in-out;
    }
  }

  @keyframes healthcare_jar_1_hover {
    10% {
      opacity: 100%;
      transform: translateX(0px);
    }

    30% {
      opacity: 0%;
      transform: translateX(0px);
    }

    31%, 60% {
      opacity: 100%;
      transform: translateX(45px);
    }

    100% {
      opacity: 100%;
      transform: translateX(0px);
    }
  }

  @keyframes healthcare_jar_2_hover {
    0% {
      opacity: 100%;
      transform: translateX(0px);
    }

    20% {
      opacity: 0%;
      transform: translateX(0px);
    }

    21% {
      opacity: 100%;
      transform: translateX(55px);
    }

    70% {
      opacity: 100%;
      transform: translateX(55px);
    }

    100% {
      opacity: 100%;
      transform: translateX(0px);
    }
  }

  @keyframes healthcare_pill_hover {
    0% {
      opacity: 100%;
      transform: translateX(0px);
    }

    20% {
      opacity: 0%;
      transform: translateX(0px);
    }

    21% {
      opacity: 100%;
      transform: translateX(-86px);
    }

    60% {
      opacity: 100%;
      transform: translateX(-86px);
    }

    100% {
      opacity: 100%;
      transform: translateX(0px);
    }
  }
`

export const setInsuranceAnimation = (animationTime) => css`
  #insurance_shield {
    transform-origin: center center;
  }

  &.animated {
    #insurance_shield {
      animation: insurance_shield_hover ${animationTime}ms ease-out;
    }

    #insurance_coin_1 {
      animation: insurance_coin_1_hover ${animationTime}ms ease-out;
    }

    #insurance_coin_2 {
      animation: insurance_coin_2_hover ${animationTime}ms ease-out;
    }

    #insurance_coin_3 {
      animation: insurance_coin_3_hover ${animationTime}ms ease-out;
    }

    #insurance_coin_4 {
      animation: insurance_coin_4_hover ${animationTime}ms ease-out;
    }
  }

  @keyframes insurance_shield_hover {
    0% {
      transform: scale(100%);
    }

    40% {
      transform: scale(90%);
    }

    100% {
      transform: scale(100%);
    }
  }

  @keyframes insurance_coin_1_hover {
    0% {
      opacity: 100%;
      transform: translate(0px, 0px);
    }

    20% {
      opacity: 0%;
      transform: translate(0px, 0px);
    }

    49% {
      opacity: 0%;
      transform: translate(-41px, -65px);
    }

    50% {
      opacity: 100%;
      transform: translate(-41px, -65px);
    }

    100% {
      opacity: 100%;
      transform: translate(0px, 0px);
    }
  }

  @keyframes insurance_coin_2_hover {
    0% {
      opacity: 100%;
      transform: translate(0px, 0px);
    }

    20% {
      opacity: 0%;
      transform: translate(0px, 0px);
    }

    49% {
      opacity: 0%;
      transform: translate(45px, -70px);
    }

    50% {
      opacity: 100%;
      transform: translate(45px, -70px);
    }

    100% {
      opacity: 100%;
      transform: translate(0px, 0px);
    }
  }

  @keyframes insurance_coin_3_hover {
    0% {
      opacity: 100%;
      transform: translate(0px, 0px);
    }

    20% {
      opacity: 0%;
      transform: translate(0px, 0px);
    }

    49% {
      opacity: 0%;
      transform: translate(-65px, 40px);
    }

    50% {
      opacity: 100%;
      transform: translate(-65px, 40px);
    }

    100% {
      opacity: 100%;
      transform: translate(0px, 0px);
    }
  }

  @keyframes insurance_coin_4_hover {
    0% {
      opacity: 100%;
      transform: translate(0px, 0px);
    }

    20% {
      opacity: 0%;
      transform: translate(0px, 0px);
    }

    49% {
      opacity: 0%;
      transform: translate(30px, 57px);
    }

    50% {
      opacity: 100%;
      transform: translate(30px, 57px);
    }

    100% {
      opacity: 100%;
      transform: translate(0px, 0px);
    }
  }
`
