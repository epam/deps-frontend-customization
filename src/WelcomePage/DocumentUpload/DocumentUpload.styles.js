import Button from 'antd/es/button'
import styled from 'styled-components'
import { COLOR } from '@/common/enums/Color'
import { FilesPicker } from '../FilesPicker'

const UploadWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: auto;
`

const UploadFilesList = styled.div`
  overflow-y: auto;
  margin: 0 1.4rem 1.6rem 2.4rem !important;
  padding-right: 1rem;
`

const StyledFilesPicker = styled(FilesPicker)`
  display: flex;
  justify-content: end;
  color: ${COLOR.GRAYSCALE4};
  margin: 0 2.4rem !important;
  width: auto !important;

  & .ant-upload-drag {
    background-color: ${COLOR.GRAYSCALE2};
  }

  & button {
    width: 24rem;
    display: flex;
    justify-content: space-between;
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 2.2rem;
    color: ${COLOR.PRIMARY};
  }

  & span:not(.ant-upload-btn) button {
    width: 22rem;
    border-color: ${COLOR.PRIMARY};
    margin-bottom: 1.6rem;

    &:hover {
      background-color: rgb(234, 240, 248);
    }
  }

  && .ant-upload-drag-container {
    & .ant-upload-drag-icon {
      margin-bottom: 1.3rem;
    }

    & .ant-upload-text {
      font-size: 1.4rem;
      line-height: 2.2rem;
    }

    .ant-upload-hint {
      font-size: 1rem;
      line-height: 1.2rem;
      font-weight: 600;
      color: ${COLOR.GRAYSCALE4};
    }
  }
`

const StyledButton = styled(Button)`
  align-items: center;
  padding: 0.2rem 2.3rem;
  margin: 0 auto;
`

const UploadFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  position: sticky;
  background: white;
  bottom: 0;
  border-top: 1px solid ${COLOR.GRAYSCALE};
  padding: 2.4rem;
`

const SubmitButton = styled(Button)`
  font-weight: 600;
  padding: 0.4rem 2rem;
`

const StoragesWrapper = styled.div`
  flex: 1 1;
  min-height: 6.5rem;
  padding: 0 1rem 0 2.4rem;
  margin: 0 1.4rem 1.6rem 0;
  overflow: auto;
`

export {
  UploadWrapper,
  UploadFilesList,
  StyledFilesPicker as FilesPicker,
  StyledButton as Button,
  SubmitButton,
  UploadFooter,
  StoragesWrapper
}
