import React from "react";

export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={
        "px-4 py-2 rounded font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}
