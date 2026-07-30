import { Input } from '@/components/ui/input';
import FormField from './FormField';

export default function FormInput({ label, error, required, ...props }) {
  return (
    <FormField label={label} error={error} required={required}>
      <Input {...props} />
    </FormField>
  );
}
