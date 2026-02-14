import React from "react";
import { ChevronDown } from "lucide-react";

export default function InputField({
  label,
  name,
  value,
  onChange,
  type = "text",
  options,
  placeholder,
  required = false,
}) {
  const inputBase = "w-full rounded-lg border px-3 py-2 text-sm outline-none transition";
  const inputLight = "bg-white/80 border-gray-200 text-gray-900 focus:ring-2 focus:ring-sky-300";

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-medium text-gray-600">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {options ? (
        <div className="relative">
          <select
            name={name}
            value={value}
            onChange={(e) => onChange(name, e.target.value)}
            className={`${inputBase} ${inputLight} appearance-none pr-8 cursor-pointer`}
          >
            <option value="">Select...</option>
            {options.map((o) => {
              const val = o.value ?? o;
              const lab = o.label ?? o;
              return (
                <option key={val} value={val}>
                  {lab}
                </option>
              );
            })}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(name, e.target.value)}
          className={`${inputBase} ${inputLight}`}
          step={type === "number" ? "any" : undefined}
        />
      )}
    </div>
  );
}