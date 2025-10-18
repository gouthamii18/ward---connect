import { keyframes } from '@emotion/react'

// Keyframe Animations
export const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

export const scaleIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`

export const slideIn = keyframes`
  from {
    transform: translateX(-20px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`

// Transition Presets
export const transitions = {
  hover: {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
  },
  active: {
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
    transition: 'all 0.1s cubic-bezier(0.4, 0, 0.2, 1)'
  },
  buttonHover: {
    transform: 'translateY(-2px) scale(1.02)',
    boxShadow: '0 4px 12px rgba(118, 171, 174, 0.3)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
  },
  cardHover: {
    transform: 'translateY(-6px)',
    boxShadow: '0 12px 24px rgba(0,0,0,0.2)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
  }
}

// Enhanced Styles
export const enhancedStyles = {
  card: {
    backgroundColor: '#31363F',
    borderRadius: '12px',
    padding: '1.5rem',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': transitions.cardHover
  },
  button: {
    backgroundColor: '#76ABAE',
    color: '#EEEEEE',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': transitions.buttonHover
  },
  input: {
    backgroundColor: '#222831',
    border: '2px solid #31363F',
    color: '#EEEEEE',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    '&:focus': {
      borderColor: '#76ABAE',
      boxShadow: '0 0 0 3px rgba(118, 171, 174, 0.2)',
      outline: 'none'
    }
  }
}

// Animation Variants for Framer Motion
export const motionVariants = {
  pageTransition: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.3, ease: 'easeInOut' }
  },
  listItem: {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  },
  staggerChildren: {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }
}