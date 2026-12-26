import React from 'react';

export default function Button({ type = 'button', name, onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        padding: '12px 24px',
        fontSize: '16px',
        borderRadius: '8px',
        backgroundColor: '#ff00cc',
        color: '#fff',
        border: 'none',
        cursor: 'pointer',
        marginTop: '16px',
        display: 'inline-block',
      }}
    >
      {name}
    </button>
  );
}
