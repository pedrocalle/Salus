import React from "react";
import {
  Home,
  Table,
  CreditCard,
  Settings,
  User,
  LogIn,
  UserPlus,
  HelpCircle,
} from "lucide-react";

export const SideMenu: React.FC = () => {
  return (
    <div
      className="w-66 z-10 h-screen flex flex-col p-6 shadow-2xl relative overflow-hidden rounded-2xl"
      style={{
        background: `
    linear-gradient(
      90deg,
      rgba(0,0,0,0.85) 0%,
      rgba(0,0,0,0.65) 20%,
      rgba(0,0,0,0.35) 45%,
      rgba(0,0,0,0.15) 65%,
      rgba(0,0,0,0.05) 80%,
      rgba(0,0,0,0) 100%
    )
  `,
      }}
    >
      {/* overlay escuro */}
      <div className="absolute inset-0 bg-black/25 pointer-events-none z-0" />

      <div className="relative z-10">
        <div className="mb-8">
          <h1 className="text-white text-lg font-bold">Salus</h1>
        </div>

        <nav className="flex-1 space-y-4">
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

          {/* Account Pages */}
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
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle size={20} className="text-white" />
            <h3 className="text-white font-semibold text-sm">Need help?</h3>
          </div>
          <p className="text-white text-xs mb-4">Please check our docs</p>
          <button className="w-full bg-white text-blue-600 text-xs font-semibold py-2 rounded-lg hover:bg-gray-100">
            DOCUMENTATION
          </button>
        </div>
      </div>
    </div>
  );
};
