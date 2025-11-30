import React, { useState, useRef, useEffect } from 'react';

const Select = ({ children, onValueChange, value, ...props }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('');
  const selectRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (selectRef.current && !selectRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Extract label from SelectItem
  useEffect(() => {
    if (value && children) {
      const allChildren = React.Children.toArray(children);
      let selectedItem = null;
      allChildren.forEach(child => {
        if (child.props?.children) {
          const items = React.Children.toArray(child.props.children);
          const found = items.find(item => item.props?.value === value);
          if (found) selectedItem = found;
        }
      });
      if (selectedItem) {
        setSelectedLabel(selectedItem.props.children);
      }
    }
  }, [value, children]);

  const handleSelect = (selectedValue, label) => {
    if (onValueChange) onValueChange(selectedValue);
    setSelectedLabel(label);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={selectRef} {...props}>
      {React.Children.map(children, child =>
        React.cloneElement(child, {
          isOpen,
          setIsOpen,
          handleSelect,
          selectedValue: value,
          selectedLabel
        })
      )}
    </div>
  );
};

const SelectTrigger = React.forwardRef(
  ({ className, children, isOpen, setIsOpen, selectedLabel, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`flex h-12 w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm cursor-pointer ${className}`}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        {...props}
      >
        <span>{selectedLabel || children}</span>
        <span className="text-gray-600">{isOpen ? "▲" : "▼"}</span>
      </div>
    );
  }
);

SelectTrigger.displayName = "SelectTrigger";

const SelectContent = ({ children, isOpen, handleSelect, selectedValue }) => {
  if (!isOpen) return null;

  return (
    <div className="mt-2 w-full rounded-lg border border-gray-200 bg-white shadow">
      {React.Children.map(children, child =>
        React.cloneElement(child, { handleSelect, selectedValue })
      )}
    </div>
  );
};

const SelectItem = ({ children, value, handleSelect, selectedValue }) => {
  const isSelected = selectedValue === value;

  return (
    <div
      className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${
        isSelected ? "bg-gray-100 font-medium" : ""
      }`}
      onClick={() => handleSelect(value, children)}
    >
      {children}
    </div>
  );
};

const SelectValue = ({ placeholder, selectedLabel }) => {
  // If we have a selected label, show it. Otherwise, show placeholder if provided.
  if (selectedLabel) {
    return selectedLabel;
  }
  return placeholder ? <span className="text-gray-400">{placeholder}</span> : null;
};

export { Select, SelectTrigger, SelectContent, SelectItem, SelectValue };
