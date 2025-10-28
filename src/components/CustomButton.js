import React from 'react';

function CustomButton({ 
  children, 
  variant = 'primary', 
  type = 'button', 
  onClick, 
  disabled = false 
}) {
  return (
    <button 
      className={`custom-btn ${variant}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default CustomButton;