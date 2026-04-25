import styled, { css } from 'styled-components'
import { ComponentSize } from '@/common/enums/ComponentSize'

const SMALL_LIST = css`
  margin-bottom: 0;
`

const DocumentsTable = styled.ul`
  ${({ size }) => size === ComponentSize.SMALL && SMALL_LIST}

  margin-bottom: 1.6rem;
`

export {
  DocumentsTable
}
