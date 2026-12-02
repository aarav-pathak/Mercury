import { ChevronDown } from "lucide-react";

interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  label?: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  className?: string;
}

export function Dropdown({ label, value, options, onChange, className = "" }: DropdownProps) {
  return (
    <label className={`inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] ${className}`}>
      {label && <span className="whitespace-nowrap">{label}</span>}
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="kaizen-input h-9 appearance-none pr-8 pl-3 text-xs font-medium cursor-pointer"
        >
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className="bg-[var(--bg-surface-solid)] text-[var(--text-primary)]"
            >
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </div>
    </label>
  );
}
