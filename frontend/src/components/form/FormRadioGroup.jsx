import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import FormField from './FormField';

export default function FormRadioGroup({ label, error, required, options = [], value, onValueChange }) {
  return (
    <FormField label={label} error={error} required={required}>
      <RadioGroup value={value} onValueChange={onValueChange}>
        {options.map((opt) => (
          <div key={opt.value} className="flex items-center gap-2">
            <RadioGroupItem value={opt.value} id={opt.value} />
            <label htmlFor={opt.value} className="text-sm leading-none cursor-pointer">{opt.label}</label>
          </div>
        ))}
      </RadioGroup>
    </FormField>
  );
}
