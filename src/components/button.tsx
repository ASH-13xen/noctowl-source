import React from "react";
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: React.ReactNode;
}

export const Button = ({ children, className = "", ...props }: ButtonProps) => {
  return (
    <button
      className={`px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
