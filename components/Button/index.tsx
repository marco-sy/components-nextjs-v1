import React from "react";

interface Props {
  children?: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset" | undefined;
  onClick?: () => void;
  onsubmit?: (e: any) => void;
}
const Button = (props: Props) => {
  const { children, onClick, onsubmit, type = "button" } = props;

  return (
    <button
      className={`bg-amber-400 text-zinc-800 px-8 py-1 rounded-lg cursor-pointer`}
      onClick={onClick}
      onSubmit={onsubmit}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;
