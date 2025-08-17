import React from "react";
import "tailwindcss";
function InputType({ labelText, labelFor, inputType, value, onChange, name }) {
  return (
    <div>
      <label htmlFor={labelFor} className="block text-gray-300 mb-1">
        {labelText}
      </label>
      <input
        id={labelFor}
        type={inputType}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
      />
    </div>
  );
}

export default InputType;
