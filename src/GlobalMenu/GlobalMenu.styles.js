import styled from 'styled-components'

const Trigger = styled.div`
  width: 3.4rem;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 2.2rem;
  cursor: pointer;
  border-radius: 3px;
  background: linear-gradient(273.22deg, #5db9ff -9.6%, #3980e8 104.4%);
  color: #fff;
  transition: box-shadow 0.5s;

  &:hover {
    box-shadow: 0 0.4rem 1rem rgb(57 128 232 / 25%);
  }

  & > .epam-global-menu-qa-label {
    display: none;
  }
`

export {
  Trigger
}
