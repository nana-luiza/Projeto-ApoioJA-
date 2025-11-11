
import React, { useState } from 'react';
import type { Report } from '../types';

const ReportPage: React.FC = () => {
  const [formState, setFormState] = useState<Report>({ category: '', description: '', location: '' });
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' | 'warning' } | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(true);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormState(prevState => ({ ...prevState, [id]: value }));
  };

  const clearFields = () => {
    setFormState({ category: '', description: '', location: '' });
    setMessage(null);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.category || !formState.description || !formState.location) {
      setMessage({ text: 'Por favor, preencha todos os campos.', type: 'error' });
      return;
    }

    try {
      // This is where you would fetch your backend API.
      // Since we don't have a live backend, we'll simulate the API call.
      // const resp = await fetch('/api/reports', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formState)
      // });
      
      // if (resp.ok) {
      //   setMessage({ text: '✅ Denúncia enviada com sucesso.', type: 'success' });
      //   clearFields();
      // } else {
      //   setMessage({ text: '❌ Erro ao enviar denúncia. Tente novamente.', type: 'error' });
      // }

      // Simulating a successful response
      await new Promise(resolve => setTimeout(resolve, 500));
      setMessage({ text: '✅ Denúncia enviada com sucesso. Seu relato está seguro.', type: 'success' });
      clearFields();


    } catch (err) {
      setMessage({ text: '⚠️ Falha de conexão com o servidor.', type: 'warning' });
    }
  };

  const messageColor = {
    success: 'text-[#2E8B57]',
    error: 'text-[#E74C3C]',
    warning: 'text-[#E67E22]',
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#EAF6FF] flex justify-center items-start p-4 md:p-10">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-6 md:p-10 text-center">
        <h2 className="text-3xl font-bold text-[#3F72AF] mb-2">Registrar Denúncia</h2>
        <p className="text-[#6B7A90] mb-6">Seu relato é totalmente anônimo e protegido.</p>
        
        {isFormVisible && (
          <form id="formDenuncia" className="text-left" onSubmit={handleSubmit} noValidate>
            <div className="mb-5">
              <label htmlFor="category" className="block text-sm font-semibold text-[#112D4E] mb-2">Categoria</label>
              <input type="text" id="category" value={formState.category} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3F72AF] focus:border-transparent transition" placeholder="Ex: Violência, Bullying, Discriminação" required />
            </div>
            <div className="mb-5">
              <label htmlFor="location" className="block text-sm font-semibold text-[#112D4E] mb-2">Local do Ocorrido</label>
              <input type="text" id="location" value={formState.location} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3F72AF] focus:border-transparent transition" placeholder="Ex: Escola, Trabalho, Rua, Online" required />
            </div>
            <div className="mb-6">
              <label htmlFor="description" className="block text-sm font-semibold text-[#112D4E] mb-2">Descrição Detalhada</label>
              <textarea id="description" value={formState.description} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3F72AF] focus:border-transparent transition min-h-[120px]" placeholder="Descreva o que aconteceu com o máximo de detalhes possível. Não se preocupe, sua identidade está segura." required></textarea>
            </div>
            <div className="flex flex-col md:flex-row gap-3">
              <button type="submit" className="w-full bg-[#3F72AF] text-white font-bold py-3 px-4 rounded-lg hover:bg-[#112D4E] transition-colors">📨 Enviar Denúncia</button>
              <button type="button" onClick={clearFields} className="w-full bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors">🧹 Limpar</button>
            </div>
          </form>
        )}
        
        <button type="button" onClick={() => setIsFormVisible(!isFormVisible)} className="mt-4 text-sm text-[#3F72AF] hover:underline">
          {isFormVisible ? '🙈 Esconder Formulário' : '🙉 Mostrar Formulário'}
        </button>

        {message && <p className={`mt-4 font-semibold ${messageColor[message.type]}`}>{message.text}</p>}

        <div className="mt-8 pt-8 border-t border-gray-200">
          <h3 className="text-xl font-bold text-[#3F72AF] mb-4">🗺️ Em caso de emergência, ligue 190.</h3>
           <p className="text-[#6B7A90]">Você também pode procurar a delegacia de polícia mais próxima.</p>
           <img src="https://picsum.photos/800/400?grayscale" alt="Mapa Simulado" className="w-full rounded-lg mt-4 shadow-md" />
           <p className="text-xs text-gray-400 mt-2">Mapa meramente ilustrativo.</p>
        </div>
      </div>
    </div>
  );
};

export default ReportPage;
