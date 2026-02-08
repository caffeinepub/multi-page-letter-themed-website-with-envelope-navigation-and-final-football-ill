import { type ReactNode } from 'react';

interface ThemedButtonProps {
  onClick: () => void;
  children: ReactNode;
}

export default function ThemedButton({ onClick, children }: ThemedButtonProps) {
  return (
    <button
      onClick={onClick}
      className="themed-button"
    >
      {children}
    </button>
  );
}
