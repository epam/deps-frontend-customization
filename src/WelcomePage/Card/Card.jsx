import React, { useRef } from 'react'
import PropTypes from 'prop-types'
import {
  StyledCard,
  StyledMeta
} from './Card.styles'

const Card = ({
  Image,
  description,
  onClick
}) => {
  const containerRef = useRef(null)

  const handleMouseOver = () => {
    containerRef.current.classList.add('animated')
  }

  const handleAnimationEnd = () => {
    containerRef.current.classList.remove('animated')
  }

  return (
    <StyledCard
      ref={containerRef}
      cover={<Image />}
      hoverable
      onAnimationEnd={handleAnimationEnd}
      onClick={onClick}
      onMouseOver={handleMouseOver}
    >
      <StyledMeta title={description} />
    </StyledCard>
  )
}

Card.propTypes = {
  Image: PropTypes.func.isRequired,
  description: PropTypes.string.isRequired,
  onClick: PropTypes.func
}

export {
  Card
}
