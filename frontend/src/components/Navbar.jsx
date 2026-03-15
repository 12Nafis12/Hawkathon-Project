import { useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Languages } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function Navbar() {
  const { language, toggleLanguage } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] h-16 flex items-center justify-between px-6 transition-all duration-300 border-b border-gray-100/50">
      <div className="flex items-center gap-3">
        {!isHome && (
          <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-gray-100/80 transition-colors active:scale-95">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
        )}
        <span className="text-xl font-extrabold tracking-tight" style={{ color: 'var(--primary)' }}>
          SehatSetu 
          <span className="text-emerald-500 ml-1 opacity-90">AI</span>
        </span>
      </div>
      <button
        onClick={toggleLanguage}
        className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-bold border-2 transition-all duration-300 hover:bg-[#0A6E6E] hover:text-white active:scale-95"
        style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}
      >
        <Languages size={16} />
        {language === 'hi' ? 'EN' : 'HI'}
      </button>
    </nav>
  );
}
