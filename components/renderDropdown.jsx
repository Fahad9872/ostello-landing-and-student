import React from "react";
import { FaLanguage } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";

const RenderDropdown = ({
  title,
  items,
  selectedItems = [],
  setSelectedItems,
  show,
  setShow,
  multiple = true
}) => {
  const handleDropdownClick = (e) => {
    e.stopPropagation();
    setShow(!show);
  };

  const handleItemClick = (e, element) => {
    e.stopPropagation();
    if (multiple) {
      // Multiple selection
      if (selectedItems.includes(element)) {
        setSelectedItems(selectedItems.filter((item) => item !== element));
      } else {
        setSelectedItems([...selectedItems, element]);
      }
    } else {
      // Single selection
      setSelectedItems([element]); // Only one item can be selected
    }
  };

  return (
    <div onClick={handleDropdownClick}>
      <div className="flex justify-between items-center border border-[#EEEEEE] bg-white rounded-lg p-2 cursor-pointer">
        <span className="flex items-center space-x-2 text-[#525251] mr-2">
          <FaLanguage />
          <span className="text-[#525251]">{title}</span>
        </span>
        <div className="flex items-center gap-2">
          <span className="text-gray-900 font-medium capitalize">
            {selectedItems?.length > 0
              ? selectedItems?.join(", ")?.replaceAll("_", " ")
              : "Select"}
          </span>
          <IoIosArrowForward className="text-[#0C0C0C]" />
        </div>
      </div>

      {show && (
        <div className="mt-2 w-full">
          <div className="py-1 flex flex-wrap" role="none">
            {items?.map((element) => (
              <div
                key={element}
                onClick={(e) => handleItemClick(e, element)}
                className={`flex items-center ${
                  selectedItems.includes(element)
                    ? "border border-[#7D23E0] bg-[#F4EBFF]"
                    : "border border-[#EEEEEE] bg-white"
                } p-2 px-3 cursor-pointer mr-2 my-1 rounded-[5px]`}
              >
                <div className="flex flex-col">
                  <p className="text-[12px]">{element.replaceAll("_", " ")}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RenderDropdown;
