
"use client"

import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp = () => {
  return (
    <a 
      href="https://wa.me/2349041357966?text=I%20have%20a%20question%20about%20the%20robot%20vacuum"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl shadow-green-500/40 hover:scale-110 active:scale-95 transition-all animate-bounce"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-white text-[10px] text-green-600 font-bold items-center justify-center">1</span>
      </span>
    </a>
  );
};
