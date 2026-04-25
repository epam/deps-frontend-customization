import Select from 'antd/es/select'
import styled from 'styled-components'
import { COLOR } from '@/common/enums/Color'

const FieldWrapper = styled.div`
  padding: 0 2.4rem;
  margin-bottom: 1.6rem;
`

const StyledSelect = styled(Select)`
  width: 100%;
`

const FieldLabel = styled.span`
  display: block;
  font-size: 1.2rem;
  font-weight: 600;
  line-height: 1.2rem;
  margin-bottom: 0.8rem;
  color: ${COLOR.GRAYSCALE3};
`

export {
  FieldWrapper,
  StyledSelect as Select,
  FieldLabel
}
