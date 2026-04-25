import styled from 'styled-components'
import { COLOR } from '@/common/enums/Color'
import { ComponentSize } from '@/common/enums/ComponentSize'

const SMALL_LIST_ITEM = `
  &:not(:last-child) {
    margin-bottom: 1rem;
}
`

const DocumentUploadCard = styled.li`
  &:not(:last-child) {
    margin-bottom: 2rem;
  }
  
  .ant-card-body {
    padding: 0;
  }
    
  .ant-card-bordered {
    border: 1px solid ${COLOR.GRAYSCALE};
  }

  .ant-card-head {
    border-bottom: 1px solid ${COLOR.GRAYSCALE};
  }
  
  ${({ size }) => size === ComponentSize.SMALL && SMALL_LIST_ITEM}
`

const DocumentTitle = styled.span`
  display: block;
  padding-right: 1.2rem;
  max-width: 35rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const DocumentUploadStatus = styled.div`
  text-align: center;
  position: absolute;
  top: 2px;
  left: 0;
  right: 0;
  bottom: 2px;
  background: ${COLOR.WHITE_LIGHT};

  i {
    font-size: 1.6rem;
    line-height: 1.6rem;
  }

  span {
    font-weight: 500;
    white-space: nowrap;
  }
`

const Centered = styled.div`
  top: 50%;
  left: 50%;
  position: absolute;
  transform: translate(-50%, -50%);
`

export {
  DocumentUploadCard,
  DocumentTitle,
  DocumentUploadStatus,
  Centered
}
