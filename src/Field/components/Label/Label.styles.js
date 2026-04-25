import styled, { css } from 'styled-components'

const baseActiveLabelStyles = css`
  font-weight: bold;
  text-decoration: underline;
`

const StyledLabel = styled.div`
  display: flex;
  justify-content: space-between;
  min-width: 21rem;
  padding-left: 1rem;
  & > span {
    cursor: default;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  ${(props) => props.$clickable && css`
    & > span:hover {
      cursor: pointer;
      ${baseActiveLabelStyles}
    }
  `}
`

const ModifiedComponent = styled.div`
  display: inline-block;
  height: 1.2rem;
  width: 1.2rem;
  margin: 0.5rem;
  line-height: 1.2rem;
  font-size: 0.9rem;
  color: white;
  border-radius: 2px;
  text-align: center;
  cursor: default;
  text-overflow: initial;
  background-color: violet;
`

export {
  StyledLabel,
  ModifiedComponent
}
