import React from 'react'
import PropTypes from 'prop-types'
import FileJPG from '@/common/assets/icons/file-jpg.svg'

const FileJPGIcon = (props) => (
  <FileJPG className={props.className} />
)

FileJPGIcon.propTypes = {
  className: PropTypes.string
}

export {
  FileJPGIcon
}
