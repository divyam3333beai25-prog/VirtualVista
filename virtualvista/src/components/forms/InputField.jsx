// ============================================================================
// File: src/components/forms/InputField.jsx
// Syllabus Reference: Lectures 55-60 (Reusable Input Components, Form Handling)
// Evaluation-II Rubric: Form handling in React (3-4 marks)
//
// Features:
// - Reusable controlled input wrapper
// - Accessible ARIA attributes (aria-invalid, aria-describedby)
// - Visual feedback for touched valid/invalid states
// - Inline validation error message
// ============================================================================

function InputField({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder,
  required = false,
  helperText,
  icon,
  min,
  max,
  disabled = false,
  autoComplete
}) {
  const isInvalid = Boolean(touched && error);
  const isValid = Boolean(touched && !error && value);

  return (
    <div className={`form-field-group ${isInvalid ? "has-error" : ""} ${isValid ? "is-valid" : ""}`}>
      <label htmlFor={id} className="field-label">
        {icon && <span className="field-icon-prefix" aria-hidden="true">{icon}</span>}
        <span>{label}</span>
        {required && <span className="required-star" aria-hidden="true"> *</span>}
      </label>

      <div className="input-wrapper">
        <input
          id={id}
          name={name || id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? `${id}-error` : helperText ? `${id}-helper` : undefined}
          className={`form-input-control ${isInvalid ? "input-error" : ""} ${isValid ? "input-valid" : ""}`}
        />

        {isValid && (
          <span className="field-status-indicator status-valid" aria-label="Field is valid">
            ✓
          </span>
        )}

        {isInvalid && (
          <span className="field-status-indicator status-invalid" aria-label="Field has error">
            !
          </span>
        )}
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

export default InputField;
