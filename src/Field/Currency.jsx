import React from 'react'
import Progress from 'antd/es/progress'
import PropTypes from 'prop-types'
import { extractedDataFieldShape } from '../common/models/ExtractedData'
import { ActionMenu } from './components/ActionsMenu'
import { Autocomplete } from './components/Autocomplete'
import { Label } from './components/Label'
import {
  OneLineWrapper,
  LabelWrapper
} from './FieldLayout.styles'

const OPTIONS = [
  { value: '$ USD' },
  { value: '€ EUR' },
  { value: '฿ BTC' }
]

const Currency = ({
  edField,
  disabled,
  dtField,
  onChangeData,
  resetValue,
  isResetDisabled
}) => (
  <OneLineWrapper>
    <LabelWrapper>
      <Progress
        percent={Math.floor(edField?.data?.confidence * 100) || 85}
        strokeColor={
          {
            '0%': '#108ee9',
            '100%': '#87d068'
          }
        }
        type={'circle'}
        width={30}
      />
      <Label
        label={dtField?.name}
        modifiedBy={edField?.modifiedBy}
      />
    </LabelWrapper>
    <Autocomplete
      disabled={disabled}
      onSelect={onChangeData}
      options={OPTIONS}
      value={edField?.data?.value}
      width={'auto'}
    />
    <ActionMenu
      actions={
        [{
          name: 'Reset Value',
          func: resetValue,
          disabled: isResetDisabled
        }]
      }
      disabled={disabled}
    />
  </OneLineWrapper>
)

Currency.propTypes = {
  edField: extractedDataFieldShape,
  disabled: PropTypes.bool,
  dtField: PropTypes.shape({
    name: PropTypes.string,
    code: PropTypes.string
  }),
  onChangeData: PropTypes.func.isRequired,
  resetValue: PropTypes.func.isRequired,
  isResetDisabled: PropTypes.bool
}

export { Currency }
