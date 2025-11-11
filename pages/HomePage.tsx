
import React from 'react';
import { Link } from 'react-router-dom';
import PanicButton from '../components/PanicButton';
import { MessageCircle, MapPin, ShieldAlert } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#EAF6FF] p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center text-[#112D4E]">
        <h1 className="text-4xl md:text-5xl font-bold text-[#3F72AF] mb-3">
          💙 ApoioJá
        </h1>
        <p className="text-lg text-[#6B7A90] mb-8">
          Um espaço seguro e anônimo para pedir ajuda e denunciar.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <Link to="/denuncia" className="group flex flex-col items-center justify-center p-6 bg-[#DBE2EF]/50 rounded-lg hover:bg-[#3F72AF] hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg">
                <ShieldAlert className="w-10 h-10 mb-2 text-[#3F72AF] group-hover:text-white" />
                <span className="font-semibold">Fazer uma Denúncia</span>
                <span className="text-xs text-[#6B7A90] group-hover:text-gray-200">Registre um ocorrido</span>
            </Link>
             <Link to="/chat" className="group flex flex-col items-center justify-center p-6 bg-[#DBE2EF]/50 rounded-lg hover:bg-[#3F72AF] hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg">
                <MessageCircle className="w-10 h-10 mb-2 text-[#3F72AF] group-hover:text-white" />
                <span className="font-semibold">Chat de Apoio</span>
                <span className="text-xs text-[#6B7A90] group-hover:text-gray-200">Converse com IA</span>
            </Link>
             <Link to="/mapa" className="group col-span-1 md:col-span-2 flex flex-col items-center justify-center p-6 bg-[#DBE2EF]/50 rounded-lg hover:bg-[#3F72AF] hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg">
                <MapPin className="w-10 h-10 mb-2 text-[#3F72AF] group-hover:text-white" />
                <span className="font-semibold">Encontrar Locais Seguros</span>
                <span className="text-xs text-[#6B7A90] group-hover:text-gray-200">Apoio próximo a você</span>
            </Link>
        </div>

        <div className="mt-6 border-t pt-6">
            <PanicButton className="w-full md:w-auto bg-gray-200 text-gray-700 hover:bg-gray-300" />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
