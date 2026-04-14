
const jumpAnimation = `
  @keyframes letterJump {
    0%, 100% {
      transform: translateY(0) scaleY(1.1);
      opacity: 1;
    }
    10% {
      transform: translateY(-50px) scaleY(1.1) scaleX(0.95);
    }
    20% {
      transform: translateY(0) scaleY(1.1);
    }
  }
`;

if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = jumpAnimation;
  document.head.appendChild(style);
}

export const homeStyles = {
  container: {
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 3,
    position: 'relative',
  },
  backgroundStyle: (bgImage: string) => ({
    backgroundImage: `url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }),
  audioButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: '#fff',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
  },
  title: {
    fontSize: '6rem',
    fontWeight: 700,
    fontFamily: '"Saira Stencil", sans-serif',
    color: '#fff',
    textShadow: '3px 3px 6px rgba(0,0,0,0.4), -1px -1px 3px rgba(255,255,255,0.1)',
    letterSpacing: '3px',
    transform: 'scaleY(1.1)',
    mb: 2,
  },
  letterSpan: (index: number) => ({
    display: 'inline-block',
    animation: 'letterJump 3.2s ease-in-out infinite',
    animationDelay: `${index * 0.15}s`,
    transformOrigin: 'center bottom',
  }),
  titleAccent: {
    color: '#ffed4e',
    display: 'inline-block',
  },
  buttonPlay: {
    backgroundColor: '#2563eb',
    color: '#fff',
    padding: '12px 40px',
    fontSize: '1.1rem',
    fontWeight: '700',
    fontFamily: '"Saira Stencil", sans-serif',
    letterSpacing: '1px',
    borderRadius: '12px',
    border: '3px solid #1e40af',
    boxShadow: '0 8px 16px rgba(37, 99, 235, 0.4), inset 0 -4px 0 rgba(0,0,0,0.2)',
    textTransform: 'uppercase',
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
    position: 'relative',
    '&:hover': {
      backgroundColor: '#1d4ed8',
      transform: 'translateY(-8px)',
      boxShadow: '0 12px 24px rgba(37, 99, 235, 0.6), inset 0 -2px 0 rgba(0,0,0,0.3)',
    },
    '&:active': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(37, 99, 235, 0.4), inset 0 -4px 0 rgba(0,0,0,0.2)',
    },
  },
  buttonLeaderboard: {
    backgroundColor: '#16a34a',
    color: '#fff',
    padding: '10px 32px',
    fontSize: '0.95rem',
    fontWeight: '700',
    fontFamily: '"Saira Stencil", sans-serif',
    letterSpacing: '0.5px',
    borderRadius: '12px',
    border: '3px solid #15803d',
    boxShadow: '0 8px 16px rgba(22, 163, 74, 0.4), inset 0 -4px 0 rgba(0,0,0,0.2)',
    textTransform: 'uppercase',
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
    position: 'relative',
    '&:hover': {
      backgroundColor: '#15803d',
      transform: 'translateY(-8px)',
      boxShadow: '0 12px 24px rgba(22, 163, 74, 0.6), inset 0 -2px 0 rgba(0,0,0,0.3)',
    },
    '&:active': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(22, 163, 74, 0.4), inset 0 -4px 0 rgba(0,0,0,0.2)',
    },
  },
};

export const splitTextForAnimation = (text: string) => {
  return text.split('').map((char, index) => ({
    char,
    index,
  }));
};
