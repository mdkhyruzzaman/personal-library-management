import FormField from './FormField';

export default function FormSelect({ label, error, required, placeholder, options = [], value, onValueChange }) {
  return (
    <FormField label={label} error={error} required={required}>
      <select
        value={value || ''}
        onChange={(e) => onValueChange(e.target.value)}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={String(opt.value)}>
            {opt.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}
