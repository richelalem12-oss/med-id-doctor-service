import React from "react";

export default function Home({ onDoctorLogin }) {
  return (
  <main
    className="min-h-screen flex flex-col bg-cover bg-center"
    style={{ backgroundImage: "url('/doctec.jpg')" }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-blue-800/50 to-blue-700/60"></div>

    
    <div className="relative z-10 flex flex-col min-h-screen">

      
      <nav className="flex items-center justify-between px-8 py-4 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-md">
        
        <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-widest drop-shadow-lg font-serif mx-auto">
          Med<span className="text-blue-200">-ID</span>
          <span className="text-blue-100 font-light">Ethiopia</span>
        </h1>

       
        <div className="flex gap-6 text-base md:text-lg font-semibold text-white">
          <button
            onClick={onDoctorLogin}
            className="hover:underline hover:text-blue-200 transition"
          >
            Only Doctors
          </button>
          <a href="#" className="hover:underline hover:text-blue-200 transition">
            About Us
          </a>
        </div>
      </nav>

      <section className="flex flex-col items-start justify-center flex-1 px-6 py-16">
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl flex flex-row items-center max-w-2xl w-full p-8 gap-8 border border-white/20">
          
         
          <img
            src="/med-idlogo.jpg"
            alt="Med-ID Ethiopia Logo"
            className="w-32 h-32 object-contain rounded-xl shadow-lg bg-white/90 border border-blue-200"
          />

          
          <div className="flex-1 text-left space-y-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg leading-tight">
              Secure Digital Health Records
            </h2>
            <p className="text-lg md:text-xl text-blue-100 leading-relaxed">
              One digital ID connects your complete medical history across all hospitals in Ethiopia. 
              Safe, instant, and accessible—empowering healthcare in 2025 and beyond.
            </p>
          </div>
        </div>
      </section>

      
      <footer className="bg-white/10 backdrop-blur-md border-t border-white/20 text-white text-center py-4 mt-auto text-sm tracking-wide shadow-inner">
        &copy; 2025 <span className="font-bold tracking-widest">Med-ID Ethiopia</span>. All rights reserved.
      </footer>
    </div>
  </main>
);

}