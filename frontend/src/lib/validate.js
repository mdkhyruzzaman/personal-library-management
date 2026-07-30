export function validate(rules, values) {
  const errors = {};
  for (const [field, fieldRules] of Object.entries(rules)) {
    for (const rule of fieldRules) {
      if (rule === 'required' && (!values[field] || values[field] === '' || (Array.isArray(values[field]) && values[field].length === 0))) {
        errors[field] = `${field.replace(/_/g, ' ')} is required`;
        break;
      }
      if (typeof rule === 'object') {
        if (rule.minLength && values[field] && values[field].length < rule.minLength) {
          errors[field] = `${field.replace(/_/g, ' ')} must be at least ${rule.minLength} characters`;
          break;
        }
        if (rule.pattern && values[field] && !rule.pattern.test(values[field])) {
          errors[field] = rule.message || `${field.replace(/_/g, ' ')} is invalid`;
          break;
        }
        if (rule.min !== undefined && values[field] !== undefined && values[field] !== '' && Number(values[field]) < rule.min) {
          errors[field] = `${field.replace(/_/g, ' ')} must be at least ${rule.min}`;
          break;
        }
        if (rule.max !== undefined && values[field] !== undefined && values[field] !== '' && Number(values[field]) > rule.max) {
          errors[field] = `${field.replace(/_/g, ' ')} must be at most ${rule.max}`;
          break;
        }
      }
    }
  }
  return errors;
}
