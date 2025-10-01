import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="bg-teal-700 text-white py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          {/* Informações de Contato */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>(11) 3456-7890</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>contato@vacinafacil.com.br</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>São Paulo, SP</span>
            </div>
          </div>

          {/* Horário de Atendimento */}
          <div className="text-sm">
            <span className="font-semibold">Horário:</span> Seg-Sex 8h-18h | Sáb 8h-12h
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;