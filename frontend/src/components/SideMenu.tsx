import React, { useState } from "react";
import {
  Home,
  Table,
  CreditCard,
  Settings,
  User,
  LogIn,
  UserPlus,
  HelpCircle,
  Menu,
  X,
} from "lucide-react";

export const SideMenu: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleMenu = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div
      className={`relative ${
        isExpanded ? "w-66" : "w-16"
      } h-screen flex flex-col shadow-2xl overflow-hidden rounded-2xl transition-all duration-500`}
    >
      {/* Botão para expandir/recolher */}
      <button
        className="absolute top-4 left-4 text-white p-1 rounded-full transition hover:text-blue-700 z-20"
        onClick={toggleMenu}
      >
        {isExpanded ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Menu lateral */}
      <div className="flex flex-col h-full p-6 bg-linear-to-r from-[#060B26] to-[#1A1F37] text-white relative">
        {isExpanded && (
          <>
            <div className="mb-8 mt-8">
              <h1 className="text-lg font-bold">Salus</h1>
            </div>

            <nav className="space-y-4">
              <div>
                <h2 className="text-gray-400 text-xs font-semibold mb-4">
                  DASHBOARD
                </h2>
                <div className="space-y-3">
                  <button className="flex items-center gap-3 w-full px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                    <Home size={20} />
                    <span>Dashboard</span>
                  </button>
                  <button className="flex items-center gap-3 w-full px-4 py-2 text-gray-400 hover:text-white">
                    <Table size={20} />
                    <span>Tables</span>
                  </button>
                  <button className="flex items-center gap-3 w-full px-4 py-2 text-gray-400 hover:text-white">
                    <CreditCard size={20} />
                    <span>Billing</span>
                  </button>
                  <button className="flex items-center gap-3 w-full px-4 py-2 text-gray-400 hover:text-white">
                    <Settings size={20} />
                    <span>RTL</span>
                  </button>
                </div>
              </div>

              <div>
                <h2 className="text-gray-400 text-xs font-semibold mb-4 mt-6">
                  ACCOUNT PAGES
                </h2>
                <div className="space-y-3">
                  <button className="flex items-center gap-3 w-full px-4 py-2 text-gray-400 hover:text-white">
                    <User size={20} />
                    <span>Profile</span>
                  </button>
                  <button className="flex items-center gap-3 w-full px-4 py-2 text-gray-400 hover:text-white">
                    <LogIn size={20} />
                    <span>Sign In</span>
                  </button>
                  <button className="flex items-center gap-3 w-full px-4 py-2 text-gray-400 hover:text-white">
                    <UserPlus size={20} />
                    <span>Sign Up</span>
                  </button>
                </div>
              </div>
            </nav>

            {/* Footer Help Section */}
            <div className="mt-auto bg-linear-to-r from-blue-600 to-purple-600 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle size={20} className="text-white" />
                <h3 className="text-white font-semibold text-sm">Need help?</h3>
              </div>
              <p className="text-white text-xs mb-4">Please check our docs</p>
              <button className="w-full bg-white text-blue-600 text-xs font-semibold py-2 rounded-lg hover:bg-gray-100">
                DOCUMENTATION
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
