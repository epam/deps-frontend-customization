import styled from 'styled-components'

const COLOR = {
  warning: '#FFB357',
  primary: '#ffffff',
  grayscale: '#DCE1E7'
}

const OneLineWrapper = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr 2fr 3.2rem;
  grid-gap: 0.4rem;
  margin: 0.4rem 0;
  align-items: center;
`

const LabelWrapper = styled.div`
  display: flex;
`

const EditorWrapper = styled.div`
  width: 100%;

  .DraftEditor-editorContainer {
    background-color: ${COLOR.primary};
    padding: 0 4px;
    border: 1px solid ${COLOR.grayscale};
    border-radius: 0.3rem;

    [data-block] {
      display: inline-block;
    }
  }

  .public-DraftStyleDefault-block {
    margin: 0;
    line-height: 21px;
  }
`

const LowConfidenceWord = styled.span`
  display: inline-block;
  background: ${COLOR.warning};
`

export {
  OneLineWrapper,
  LabelWrapper,
  EditorWrapper,
  LowConfidenceWord
}
