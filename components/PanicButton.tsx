
import React from 'react';

interface PanicButtonProps {
    className?: string;
    children?: React.ReactNode;
}

const PanicButton: React.FC<PanicButtonProps> = ({ className, children }) => {
  const handlePanic = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {
      console.error("Failed to clear storage:", e);
    }
    window.location.href = 'https://www.google.com';
  };

  return (
    <button
      onClick={handlePanic}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${className}`}
      title="Modo Silêncio: Limpa seu histórico de navegação e te redireciona para um site seguro."
    >
      {children || '🕵️ Modo Silêncio'}
    </button>
  );
};

export default PanicButton;
