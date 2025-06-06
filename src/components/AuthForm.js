import React from 'react';
import InputField from './InputField';
import Button from './Button';

export default function AuthForm({
  title,
  fields,
  formData,
  onChange,
  onSubmit,
  showPasswordToggle,
  extraContent,
  error,
}) {
  return (
    <form onSubmit={onSubmit} className="form-container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="form-title">{title}</div>

      {fields.map((field) => (
        <InputField
          key={field.name}
          label={field.label}
          type={field.type}
          name={field.name}
          value={formData[field.name]}
          onChange={onChange}
          options={field.options}
        />
      ))}

      {showPasswordToggle && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#e600e6' }}>
          {showPasswordToggle}
        </div>
      )}

      {error && (
        <div style={{ color: 'red', fontWeight: '500', marginBottom: '10px' }}>
          {error}
        </div>
      )}

      <Button type="submit" name={typeof title === 'string' ? title : 'Submit'} />

      {extraContent && (
        <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#333' }}>
          {extraContent}
        </div>
      )}
    </form>
  );
}
