import { Checkbox } from '@/components/ui/checkbox';

export default function FormCheckbox({ label, error, checked, onCheckedChange }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2">
        <Checkbox checked={checked} onCheckedChange={onCheckedChange} />
        <label className="text-sm font-medium leading-none cursor-pointer">{label}</label>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
