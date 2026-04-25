import React, { useState, useEffect } from 'react'
import AntdAutocomplete from 'antd/es/auto-complete'
import PropTypes from 'prop-types'

const optionShape = PropTypes.shape({
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number
  ])
})

const Autocomplete = (props) => {
  const [options, setOptions] = useState(props.options)
  const [value, setValue] = useState('')

  const onSearch = (searchText) => {
    if (!searchText) {
      setOptions(props.options)
      return
    }
    setOptions(props.options.filter((o) => o.value.toLowerCase().includes(searchText.toLowerCase())))
  }

  useEffect(() => {
    setValue(props.value)
  }, [props.value])

  const onChange = (newValue) => {
    setValue(newValue)
  }

  return (
    <AntdAutocomplete
      allowClear
      defaultValue={props.value}
      disabled={props.disabled}
      notFoundContent={props.notFoundContent}
      onChange={onChange}
      onSearch={onSearch}
      onSelect={props.onSelect}
      options={options}
      style={
        {
          width: props.width
        }
      }
      value={value}
    />
  )
}

Autocomplete.defaultProps = {
  notFoundContent: 'NOT FOUND',
  width: 200
}

Autocomplete.propTypes = {
  value: PropTypes.string,
  notFoundContent: PropTypes.string,
  onSelect: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(optionShape),
  width: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string
  ]),
  disabled: PropTypes.bool
}

export {
  Autocomplete
}
