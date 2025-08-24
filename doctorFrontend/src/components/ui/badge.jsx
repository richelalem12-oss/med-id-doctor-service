import React from "react";

export function Badge({ children, className = "", variant = "primary", ...props }) {
  const base = "inline-block px-3 py-1 rounded-full text-xs font-semibold ";
  const variants = {
    primary: "bg-blue-100 text-blue-700",
    secondary: "bg-green-100 text-green-700",
    danger: "bg-red-100 text-red-700",
  };
  return (
    <span className={base + (variants[variant] || variants.primary) + " " + className} {...props}>
      {children}
    </span>
  );
}
