// ============================================================================
// File: src/components/forms/TextareaField.jsx
// Syllabus Reference: Lectures 55-60 (Reusable Form Inputs)
// ============================================================================

function TextareaField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder,
  rows = 3,
  maxLength = 500,
  required = false,
  helperText,
  icon,
  disabled = false
}) {
  const isInvalid = Boolean(touched && error);
  const isValid = Boolean(touched && !error && value);

  return (
    <div className={`form-field-group ${isInvalid ? "has-error" : ""} ${isValid ? "is-valid" : ""}`}>
      <div className="label-with-counter">
        <label htmlFor={id} className="field-label">
          {icon && <span className="field-icon-prefix" aria-hidden="true">{icon}</span>}
          <span>{label}</span>
          {required && <span className="required-star" aria-hidden="true"> *</span>}
        </label>
        {maxLength && (
          <span className="character-counter">
            {(value || "").length}/{maxLength}
          </span>
        )}
      </div>

      <div className="input-wrapper">
        <textarea
          id={id}
          name={name || id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          rows={rows}
          maxLength={maxLength}
          disabled={disabled}
          required={required}
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? `${id}-error` : helperText ? `${id}-helper` : undefined}
          className={`form-input-control form-textarea-control ${isInvalid ? "input-error" : ""} ${isValid ? "input-valid" : ""}`}
        />
      </div>

      {isInvalid && (
        <p id={`${id}-error`} className="field-error-message" role="alert">
          {error}
        </p>
      )}

      {!isInvalid && helperText && (
        <p id={`${id}-helper`} className="field-helper-text">
          {helperText}
        </p>
      )}
    </div>
  );
}

export default TextareaField;
