import { useState } from "react";

interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  options: Option[];
  placeholder?: string;
  onChange: (value: string) => void;
  className?: string;
  defaultValue?: string;
  value?: string; // <--- Tambahkan props ini
}

const Select: React.FC<SelectProps> = ({
  options,
  placeholder = "Select an option",
  onChange,
  className = "",
  defaultValue = "",
  value, // <--- Tangkap props value
}) => {
  // Jika props 'value' ada, gunakan itu. Jika tidak, gunakan state internal.
  const [selectedValue, setSelectedValue] = useState<string>(defaultValue);

  // Tentukan nilai mana yang akan dipakai oleh tag <select>
  // Prioritaskan props 'value' jika dikirim dari parent
  const currentValue = value !== undefined ? value : selectedValue;

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = e.target.value;
    setSelectedValue(newValue);
    onChange(newValue);
  };

  return (
    <select
      className={`... ${currentValue ? "text-gray-800" : "text-gray-400"} ${className}`}
      value={currentValue} // <--- Sekarang dikontrol oleh currentValue
      onChange={handleChange}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
