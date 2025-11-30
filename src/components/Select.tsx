import React from "react";

type SelectProps = {
    options: { value: string; label: string }[];
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export default function Select(
  props: SelectProps
) {
  return (
    <select
      {...props}
      className="border rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-offset-1 h-8"
    >
        {props.options?.map((option) => (
            <option key={option.value} value={option.value}>
                {option.label}
            </option>
        ))}
    </select>
  );
}
