import React, { useState } from "react";
import { GrFormClose } from "react-icons/gr";

const CategorySelect = ({
  className = "",
  categories,
  placeholderText,
  selectedState,
  errorState,
  disabled,
}) => {
  // Destructure state
  const [rawValue, setSelected] = selectedState;
  const [error, setError] = errorState;
  const [optionSelected, setOptionSelected] = useState("");

  /**
   * SAFETY GUARD:
   * We ensure 'selected' is always an array locally.
   * If the parent passes an object or undefined, we treat it as []
   */
  const selected = Array.isArray(rawValue) ? rawValue : [];

  const handleSelect = (e) => {
    e.preventDefault();
    const currentValue = e.target.value;

    // Safety check before calling .includes
    if (currentValue && !selected.includes(currentValue)) {
      setError("");
      // Functional update to ensure we don't overwrite other fields in the parent object
      setSelected((prev) => {
        const currentArr = Array.isArray(prev) ? prev : [];
        return [...currentArr, currentValue];
      });
    }
    setOptionSelected("");
  };

  const removeSelected = (name) => {
    // Safety check before calling .includes
    if (selected.includes(name)) {
      const filtered = selected.filter((item) => item !== name);
      setSelected(filtered);
    }
  };

  return (
    <div className={`my-2 flex flex-col ${className}`}>
      {error?.length > 0 && (
        <p className="text-xs w-full text-right text-[#FF0000]">{error}</p>
      )}

      <select
        disabled={disabled}
        value={optionSelected}
        onChange={handleSelect}
        className={`my-2 form-select w-full px-4 py-2 text-base font-normal bg-white border border-solid rounded-xl shadow-md focus:outline-none ${
          error?.length === 0 ? "border-[#D0D5DD]" : "border-red-500"
        }`}
      >
        <option value="" disabled>
          {placeholderText}
        </option>

        {categories?.length > 0 &&
          categories.map((category, idx) => (
            <option
              key={idx}
              value={category}
              className="w-full text-[14px] font-normal text-black"
            >
              {category}
            </option>
          ))}
      </select>

      {/* Render Tags */}
      <div className="flex flex-wrap mt-1">
        {selected.map((name, idx) => (
          <CategoryTag
            key={`${name}-${idx}`}
            disabled={disabled}
            categoryName={name}
            removeSelected={removeSelected}
          />
        ))}
      </div>
    </div>
  );
};

const CategoryTag = ({ categoryName, removeSelected, disabled }) => {
  return (
    <div className="mr-2 mb-2 w-fit px-3 py-1 font-dm-sans space-x-2 flex items-center border border-light-gray rounded-xl shadow-sm bg-primary/10 transition-all">
      <p className="text-sm font-medium text-slate-700">{categoryName}</p>
      {!disabled && (
        <button
          type="button"
          className="text-lg text-primary hover:bg-primary/20 rounded-full transition-colors"
          onClick={() => removeSelected(categoryName)}
        >
          <GrFormClose />
        </button>
      )}
    </div>
  );
};

export default CategorySelect;
