import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import PanicButton from './PanicButton';
import { ArrowLeft } from 'lucide-react';

const Header: React.FC = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-[#3F72AF] text-white p-4 shadow-lg flex justify-between items-center sticky top-0 z-50">
      {/* Left section */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 p-2 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Voltar para a página anterior"
        >
          <ArrowLeft size={20} />
          <span className="hidden sm:inline text-sm font-medium">Voltar</span>
        </button>
        <Link to="/" className="text-2xl font-bold flex items-center">
          <span>💙</span>
          <span className="hidden sm:inline ml-2">ApoioJá</span>
        </Link>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        <nav className="hidden md:flex items-center space-x-2">
          <NavLink to="/denuncia" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-white/20' : 'hover:bg-white/10'}`}>
            Denúncia
          </NavLink>
          <NavLink to="/chat" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-white/20' : 'hover:bg-white/10'}`}>
            Chat de Apoio
          </NavLink>
          <NavLink to="/mapa" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-white/20' : 'hover:bg-white/10'}`}>
            Locais Seguros
          </NavLink>
        </nav>
        <PanicButton className="text-white bg-transparent hover:bg-white/10" />
      </div>
    </header>
  );
};

export default Header;
