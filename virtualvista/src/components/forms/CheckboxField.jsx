// ============================================================================
// File: src/components/forms/CheckboxField.jsx
// Syllabus Reference: Lectures 55-60 (Reusable Form Elements & Validation)
// ============================================================================

function CheckboxField({
  id,
  name,
  label,
  checked,
  onChange,
  onBlur,
  error,
  touched,
  required = false
}) {
  const isInvalid = Boolean(touched && error);

  return (
    <div className={`checkbox-field-group ${isInvalid ? "has-error" : ""}`}>
      <label htmlFor={id} className="checkbox-custom-label">
        <input
          id={id}
          name={name || id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? `${id}-error` : undefined}
          className="checkbox-native-input"
        />
        <span className="checkbox-custom-box" aria-hidden="true">
          {checked && "✓"}
        </span>
        <span className="checkbox-label-text">
          {label}
          {required && <span className="required-star" aria-hidden="true"> *</span>}
        </span>
      </label>

      {isInvalid && (
        <p id={`${id}-error`} className="field-error-message checkbox-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default CheckboxField;
