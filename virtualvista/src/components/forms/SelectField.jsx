// ============================================================================
// File: src/components/forms/SelectField.jsx
// Syllabus Reference: Lectures 55-60 (Reusable Input Components)
// Evaluation-II Rubric: Form handling in React (3-4 marks)
// ============================================================================

function SelectField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  touched,
  options = [],
  placeholder = "Select an option...",
  required = false,
  helperText,
  icon,
  disabled = false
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
        <select
          id={id}
          name={name || id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          required={required}
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? `${id}-error` : helperText ? `${id}-helper` : undefined}
          className={`form-input-control form-select-control ${isInvalid ? "input-error" : ""} ${isValid ? "input-valid" : ""}`}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => {
            const optVal = typeof opt === "object" ? opt.value : opt;
            const optLabel = typeof opt === "object" ? opt.label : opt;
            return (
              <option key={optVal} value={optVal}>
                {optLabel}
              </option>
            );
          })}
        </select>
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

export default SelectField;
