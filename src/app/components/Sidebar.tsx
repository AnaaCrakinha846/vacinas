'use client';

import React, { useState } from 'react';
import { Syringe, Home, Calendar, FileText, User, Settings, Bell, LogOut, Menu, X } from 'lucide-react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: 'Início', href: '#inicio' },
    { icon: Syringe, label: 'Vacinas', href: '#vacinas' },
    { icon: Calendar, label: 'Agendamento', href: '#agendamento' },
    { icon: FileText, label: 'Carteira', href: '#carteira' },
    { icon: Bell, label: 'Notificações', href: '#notificacoes' },
    { icon: Settings, label: 'Configurações', href: '#configuracoes' },
  ];

  return (
    <>
      {/* Botão Mobile para abrir Sidebar */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-20 left-4 z-50 bg-teal-500 text-white p-3 rounded-lg shadow-lg hover:bg-teal-600 transition-colors"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Overlay para mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white shadow-xl z-40 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 w-64`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="bg-teal-500 p-2 rounded-lg">
                <Syringe className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-teal-700">VacinaFácil</span>
            </div>
          </div>

          {/* Perfil do Usuário */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="bg-teal-100 p-3 rounded-full">
                <User className="h-6 w-6 text-teal-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">João Silva</p>
                <p className="text-sm text-gray-500">joao@email.com</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <nav className="flex-grow p-4 overflow-y-auto">
            <ul className="space-y-2">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors group"
                  >
                    <item.icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span className="font-medium">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Botão de Logout */}
          <div className="p-4 border-t border-gray-200">
            <button className="flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors w-full">
              <LogOut className="h-5 w-5" />
              <span className="font-medium">Sair</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;