
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

export default function DoctorLogin({ onLogin, onDoctorPortal }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [hospitalPIN, setHospitalPIN] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onLogin) onLogin({ name: username, role: "doctor" });
      if (onDoctorPortal) onDoctorPortal();
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
     
      <div className="absolute inset-0 z-0 animate-gradient bg-gradient-to-br from-blue-300 via-blue-100 to-blue-400 opacity-80" />

      <div className="flex flex-col md:flex-row shadow-2xl rounded-3xl overflow-hidden bg-white/30 backdrop-blur-xl max-w-4xl w-full border border-blue-100 z-10">
        
        
        <div className="flex flex-col justify-center items-center bg-gradient-to-br from-blue-400 to-blue-700 w-full md:w-1/2 p-10">
          <div className="flex flex-row gap-8 mb-8">
            <img src="/DR.sosna.png" alt="Doctor Sosna"
              className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-xl transition-transform duration-200 hover:scale-105" />
            <img src="/DR.alemu.png" alt="Doctor Alemu"
              className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-xl transition-transform duration-200 hover:scale-105" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">Welcome Doctor!</h2>
          <p className="text-blue-100 text-lg text-center">
            Securely access your dashboard and manage your patients with ease.
          </p>
        </div>

    
        <div className="flex-1 flex flex-col justify-center p-8 relative z-10">
          <div className="flex justify-center">
            <span className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-tr from-blue-400 to-blue-600 rounded-full shadow-lg">
              <User className="w-10 h-10 text-white" />
            </span>
          </div>

          <h1 className="text-4xl font-extrabold text-center text-blue-700 mt-4 drop-shadow-lg">Welcome Back</h1>

          <form onSubmit={handleSubmit} className="space-y-7 mt-6">
           
            <div className="relative">
              <input type="text" id="username" value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                className="peer w-full px-5 py-3 pt-6 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50 transition" 
                placeholder=" " autoComplete="username" required />
              <label htmlFor="username"
                className={`absolute left-5 top-3 text-blue-500 bg-blue-50 px-1 transition-all duration-200 pointer-events-none
                  ${username ? 'text-xs text-blue-700' : 'top-1/2 -translate-y-1/2'}
                  peer-focus:top-3 peer-focus:text-xs peer-focus:text-blue-700`}>
                Username
              </label>
            </div>

           
            <div className="relative">
              <input type={showPassword ? "text" : "password"} id="password"
                value={password} onChange={(e) => setPassword(e.target.value)} 
                className="peer w-full px-5 pr-20 py-3 pt-6 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50 transition" 
                placeholder=" " autoComplete="current-password" required />
              <label htmlFor="password"
                className={`absolute left-5 top-3 text-blue-500 bg-blue-50 px-1 transition-all duration-200 pointer-events-none
                  ${password ? 'text-xs text-blue-700' : 'top-1/2 -translate-y-1/2'}
                  peer-focus:top-3 peer-focus:text-xs peer-focus:text-blue-700`}>
                Password
              </label>
              <button type="button" onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 inset-y-0 my-auto h-7 flex items-center text-blue-400 hover:text-blue-700 text-xs font-semibold focus:outline-none px-2 bg-white/80 z-10"
                aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
              </button>
            </div>

          
            <div className="relative">
              <input type="text" id="hospitalPin" value={hospitalPIN}
                onChange={(e) => setHospitalPIN(e.target.value)} 
                className="peer w-full px-5 py-3 pt-6 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50 transition"
                placeholder=" " autoComplete="off" required />
              <label htmlFor="hospitalPin"
                className={`absolute left-5 top-3 text-blue-500 bg-blue-50 px-1 transition-all duration-200 pointer-events-none
                  ${hospitalPIN ? 'text-xs text-blue-700' : 'top-1/2 -translate-y-1/2'}
                  peer-focus:top-3 peer-focus:text-xs peer-focus:text-blue-700`}>
                Hospital PIN
              </label>
            </div>

           
            <button type="submit" disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold rounded-lg shadow-md hover:scale-105 hover:from-blue-600 hover:to-blue-800 transition transform duration-150 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  Logging in...
                </span>
              ) : "Login"}
            </button>
          </form>

          <p className="text-xs text-gray-500 text-center mt-6 italic">
            Your medical data is encrypted and secured using blockchain technology.
          </p>
        </div>
      </div>
    </div>
  );
}
