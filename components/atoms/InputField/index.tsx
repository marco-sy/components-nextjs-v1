import { error } from "console";
import React from "react";

interface Props {
  name: string;
  type?: string;
  label: string;
  placeholder: string;
  error?: string;
}

const InputField = ({
  name,
  placeholder,
  label,
  type = "text",
  ...props
}: Props) => {
  const { error } = props;
  return (
    <div className="flex flex-col gap-2 mb-4">
      <label htmlFor={name}>{label}</label>
      <input
        aria-label={name}
        placeholder={placeholder}
        type={type}
        name={name}
        id={name}
        className="outline-gray-800 border border-zinc-800 rounded-lg px-4 py-2 focus:outline-none focus:border-amber-400"
      />

      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
};

export default InputField;
