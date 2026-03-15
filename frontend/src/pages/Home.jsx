import { useNavigate } from 'react-router-dom';
import { Plus, User, Stethoscope } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-[#0f5151] via-[#0a6e6e] to-[#085a5a] flex flex-col items-center justify-center px-6 py-10 relative overflow-hidden">
      
      {/* Soft Decorative Orbs in Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-emerald-400 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-float pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-cyan-400 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-float pointer-events-none" style={{ animationDelay: '2s' }}></div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-sm">

        {/* Floating Glowing Logo */}
        <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mb-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] border border-white/20 animate-pulse-glow">
          <Plus size={48} className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" strokeWidth={2.5} />
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight drop-shadow-md text-center">
          SehatSetu AI
        </h1>
        <p className="text-emerald-50 text-lg md:text-xl mb-12 font-medium text-center">
          आपका डिजिटल स्वास्थ्य साथी
        </p>

        {/* Hero Selection Cards */}
        <div className="grid grid-cols-2 gap-5 w-full">
          
          {/* Patient Card */}
          <button
            onClick={() => navigate('/register')}
            className="group relative bg-white/95 backdrop-blur-sm rounded-[24px] p-6 flex flex-col items-center gap-4 transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] border border-white/50 cursor-pointer shadow-lg"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:bg-emerald-100 transition-all duration-300">
              <User size={32} className="text-[#0a6e6e]" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-[15px] sm:text-[16px] text-gray-800 text-center leading-tight">
              Main Patient Hun
            </span>
          </button>

          {/* Doctor Card */}
          <button
            onClick={() => navigate('/doctor-login')}
            className="group relative bg-white/95 backdrop-blur-sm rounded-[24px] p-6 flex flex-col items-center gap-4 transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] border border-white/50 cursor-pointer shadow-lg"
          >
            <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:bg-teal-100 transition-all duration-300">
              <Stethoscope size={32} className="text-[#0a6e6e]" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-[15px] sm:text-[16px] text-gray-800 text-center leading-tight">
              Main Doctor Hun
            </span>
          </button>

        </div>

        <div className="mt-16">
          <div className="px-5 py-2 rounded-full bg-black/20 backdrop-blur-sm border border-white/10">
            <p className="text-white/80 text-sm font-medium tracking-wide">
              Nabha aur 173 gaon ke liye
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
