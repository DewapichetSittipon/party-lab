"use client";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  id: string;
};

const InputField = ({ label, value, onChange, placeholder, type = "text", id }: Props) => (
  <div className="flex flex-col gap-1.5">
    <label
      htmlFor={id}
      className="text-xs font-bold tracking-[0.1em] font-mono text-outline transition-colors peer-focus:text-secondary-container"
    >
      {label}
    </label>
    <input
      id={id}
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="peer w-full bg-surface-container border border-outline/40 rounded px-4 py-2.5 text-on-surface font-body text-sm placeholder:text-outline/50 outline-none transition-all focus:border-secondary-container focus:shadow-[0_0_0_1px_#00eefc,0_0_12px_#00eefc33]"
    />
  </div>
);

export default InputField;
