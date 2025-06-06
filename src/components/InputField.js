// components/InputField.jsx
import React from 'react';

export default function InputField({ label, type, name, value, onChange, options }) {
  return (
    <div className="input-group">
      <label>{label}</label>
      {type === 'select' ? (
        <select name={name} value={value} onChange={onChange} required>
          {options.map((opt, idx) => (
            <option key={idx} value={opt === 'Select' ? '' : opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <input type={type} name={name} value={value} onChange={onChange} required />
      )}
    </div>
  );
}
