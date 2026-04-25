/* eslint-disable react/prop-types */

import React, { PureComponent } from 'react'
import Tooltip from 'antd/es/tooltip'
import { Editor, EditorState, ContentBlock, convertFromRaw, convertToRaw, CompositeDecorator } from 'draft-js'
import isEqual from 'lodash/isEqual'
import PropTypes from 'prop-types'
import { fieldDataShape } from '../common/models/ExtractedData'
import { ActionMenu } from './components/ActionsMenu'
import { Label } from './components/Label'
import {
  EditorWrapper,
  LowConfidenceWord,
  OneLineWrapper,
  LabelWrapper
} from './FieldLayout.styles'

const WORDS_SEPARATOR = ' '
const KEY_SEPARATOR = '_'
const CONFIDENCE_LOW_BREAKPOINT = 0.9
const RESOURCE_LOW_WORD_CONFIDENCE = 'Low confidence level: '

const mapEdFieldToEditorState = (edField, props) => {
  const blocks = edField.data.map((item, i) => new ContentBlock({
    key: item.value + KEY_SEPARATOR + i,
    text: item.value + WORDS_SEPARATOR
  }))

  const content = {
    entityMap: {},
    blocks
  }

  const contentState = convertFromRaw(content)
  const editorState = EditorState.createWithContent(contentState, createDecorator(props))
  return editorState
}

const mapEditorStateToEdField = (editorState, initialEdField) => {
  const contentState = editorState.getCurrentContent()
  const { blocks } = convertToRaw(contentState)

  const data = blocks.reduce((acc, { key, text }) => {
    if (!text) {
      return acc
    }

    const [wordKey, index] = key.split(KEY_SEPARATOR)

    const textWithoutSpace = text.trim()

    const dataContent = initialEdField.data.find((d, i) => d.value === wordKey && +index === i) ?? {
      coordinates: null,
      tableCoordinates: null,
      value: textWithoutSpace,
      confidence: 1
    }

    if (dataContent.value === textWithoutSpace) {
      return [...acc, dataContent]
    }

    return [
      ...acc, {
        ...dataContent,
        value: textWithoutSpace,
        confidence: 1
      }
    ]
  }, [])

  return {
    ...initialEdField,
    data
  }
}

const lowConfidenceStrategy = (props) => (contentBlock, callback) => {
  const contentBlockKey = contentBlock.getKey()

  const edWord = props.edField.data.find((d, index) => {
    const key = d.value + KEY_SEPARATOR + index
    return key === contentBlockKey
  })

  if (!edWord) {
    return
  }

  const currentText = contentBlock.getText().trim()
  if (edWord.value !== currentText) {
    return
  }

  const shouldHighlight = props.shouldHighlightWord(edWord.confidence)

  if (!shouldHighlight) {
    return
  }

  callback(0, currentText.length) // eslint-disable-line standard/no-callback-literal
}

const createDecorator = (props) => new CompositeDecorator([{
  strategy: lowConfidenceStrategy(props),
  component: LowConfidenceDecorator(props)
}])

const LowConfidenceDecorator = (props) => (word) => {
  if (!word) {
    return null
  }

  const [wordKey, index] = word.blockKey.split(KEY_SEPARATOR)
  const dataContent = props.edField.data.find((d, i) => d.value === wordKey && +index === i)

  const onWordClick = () => {
    const coords = [{
      x: dataContent.coordinates.x,
      y: dataContent.coordinates.y,
      w: dataContent.coordinates.w,
      h: dataContent.coordinates.h
    }]

    props.highlightArea(coords, dataContent.coordinates.page)
  }

  return (
    <Tooltip
      placement={'bottomLeft'}
      title={RESOURCE_LOW_WORD_CONFIDENCE + Math.ceil(dataContent.confidence * 100) + '%'}
    >
      <LowConfidenceWord onClick={onWordClick}>
        {word.children}
      </LowConfidenceWord>
    </Tooltip>
  )
}

class RichEditorField extends PureComponent {
  static defaultProps = {
    shouldHighlightWord: (confidence) => (confidence !== null && confidence < CONFIDENCE_LOW_BREAKPOINT)
  }

  static propTypes = {
    edField: PropTypes.shape({
      modifiedBy: PropTypes.string,
      data: PropTypes.arrayOf(fieldDataShape)
    }),
    disabled: PropTypes.bool,
    dtField: PropTypes.shape({
      pk: PropTypes.number,
      documentTypeCode: PropTypes.string,
      name: PropTypes.string,
      code: PropTypes.string,
      fieldType: PropTypes.string,
      required: PropTypes.bool
    }),
    resetValue: PropTypes.func.isRequired,
    isResetDisabled: PropTypes.bool,
    setField: PropTypes.func.isRequired,
    onFocus: PropTypes.func.isRequired,
    shouldHighlightWord: PropTypes.func.isRequired // eslint-disable-line react/no-unused-prop-types
  }

  constructor (props) {
    super(props)
    this.state = {
      initialEdField: props.edField,
      editorState: mapEdFieldToEditorState(props.edField, props)
    }
  }

  static getDerivedStateFromProps = (props, state) => {
    if (!state) {
      return null
    }

    const initialWords = state.initialEdField.data.map((item) => item.value)
    const newPropsWords = props.edField.data.map((item) => item.value)

    if (isEqual(initialWords, newPropsWords)) {
      return null
    }

    return {
      initialEdField: props.edField,
      editorState: mapEdFieldToEditorState(props.edField, props)
    }
  }

  onEditorStateChange = (editorState) => {
    this.setState({
      editorState
    })
  }

  onBlur = () => {
    const newEdField = mapEditorStateToEdField(this.state.editorState, this.state.initialEdField)
    if (isEqual(this.state.initialEdField, newEdField)) {
      return
    }

    this.props.setField(newEdField)
    this.setState({
      editorState: mapEdFieldToEditorState(newEdField, this.props)
    })
  }

  onLabelClick = () => {
    const page = this.state.initialEdField.data.find((d) => !!d.coordinates)?.page

    const allCoords = this.state.initialEdField.data
      .filter((d) => !!d.coordinates)
      .map((d) => ({
        x: d.coordinates.x,
        y: d.coordinates.y,
        w: d.coordinates.w,
        h: d.coordinates.h
      }))

    this.props.highlightArea(allCoords, page)
  }

  render = () => {
    return (
      <OneLineWrapper>
        <LabelWrapper
          onClick={this.onLabelClick}
        >
          <Label
            clickable={this.state.initialEdField.data.some((d) => !!d.coordinates)}
            label={this.props.dtField?.name}
          />
        </LabelWrapper>
        <EditorWrapper
          onClick={this.props.onFocus}
        >
          <Editor
            editorState={this.state.editorState}
            onBlur={this.onBlur}
            onChange={this.onEditorStateChange}
            readOnly={this.props.disabled}
          />
        </EditorWrapper>
        <ActionMenu
          actions={
            [{
              name: 'Reset Value',
              func: this.props.resetValue,
              disabled: this.props.isResetDisabled
            }]
          }
          disabled={this.props.disabled}
        />
      </OneLineWrapper>
    )
  }
}

export {
  RichEditorField
}
