
import React, { useState } from 'react';
import { MapPin, LocateFixed } from 'lucide-react';

interface Location {
    latitude: number;
    longitude: number;
}

const MapPage: React.FC = () => {
    const [location, setLocation] = useState<Location | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            setError("Geolocalização não é suportada por este navegador.");
            return;
        }

        setIsLoading(true);
        setError(null);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                });
                setIsLoading(false);
            },
            () => {
                setError("Não foi possível obter sua localização. Verifique as permissões do navegador.");
                setIsLoading(false);
            }
        );
    };


    return (
        <div className="min-h-[calc(100vh-64px)] bg-[#EAF6FF] flex justify-center items-start p-4 md:p-10">
            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-6 md:p-10 text-center">
                <MapPin className="w-12 h-12 mx-auto text-[#3F72AF] mb-4" />
                <h2 className="text-3xl font-bold text-[#3F72AF] mb-2">Encontre Apoio Perto de Você</h2>
                <p className="text-[#6B7A90] mb-6">Veja locais seguros e serviços de apoio próximos à sua localização.</p>

                <div className="bg-gray-100 p-4 rounded-lg mb-6">
                    <button 
                        onClick={handleGetLocation} 
                        disabled={isLoading}
                        className="flex items-center justify-center w-full md:w-auto mx-auto bg-[#3F72AF] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#112D4E] transition-colors disabled:bg-gray-400"
                    >
                        <LocateFixed className="w-5 h-5 mr-2" />
                        {isLoading ? "Obtendo localização..." : "Usar Minha Localização Atual"}
                    </button>
                    {error && <p className="text-sm text-[#E74C3C] mt-2">{error}</p>}
                    {location && (
                         <p className="text-sm text-[#2E8B57] mt-2">
                             Localização obtida! Lat: {location.latitude.toFixed(4)}, Lon: {location.longitude.toFixed(4)}
                         </p>
                    )}
                </div>

                <div className="aspect-w-16 aspect-h-9">
                     <iframe 
                        className="w-full h-96 rounded-lg shadow-md border"
                        src={location ? `https://maps.google.com/maps?q=${location.latitude},${location.longitude}&hl=pt&z=14&amp;output=embed` : "https://maps.google.com/maps?q=delegacia%20de%20policia&hl=pt&z=10&amp;output=embed"}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Mapa de Locais Seguros"
                    ></iframe>
                </div>
                 <p className="text-xs text-gray-400 mt-2">O mapa acima é uma integração com o Google Maps para fins ilustrativos.</p>
            </div>
        </div>
    );
};

export default MapPage;
