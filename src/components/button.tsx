import React from "react";

export default function Button({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      className={
        className +
        " bg-blue-500 hover:bg-blue-600 px-4 py-2 text-white rounded cursor-pointer duration-300"
      }
      {...props}
    >
      {children}
    </button>
  );
}
