import { Textarea } from '@/components/ui/textarea';
import FormField from './FormField';

export default function FormTextarea({ label, error, required, ...props }) {
  return (
    <FormField label={label} error={error} required={required}>
      <Textarea {...props} />
    </FormField>
  );
}
