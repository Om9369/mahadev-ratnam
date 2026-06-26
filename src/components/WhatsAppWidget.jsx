"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    // Hide tooltip after 5 seconds
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const whatsappNumber = "919369895157";
  const message = encodeURIComponent("Hello Mahadev Ratnam, I have a enquiry about your jewellery collection.");

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl border border-[#E8D8B8] w-80 overflow-hidden animate-fade-up">
          <div className="bg-[#C9A84C] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <MessageCircle className="text-[#C9A84C]" size={20} />
                </div>
                <div>
                  <h3 className="font-serif text-white font-semibold">Mahadev Ratnam</h3>
                  <p className="text-[#0F0A06] text-xs">Typically replies instantly</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-[#0F0A06] transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>
          <div className="p-4 bg-[#FCF8F3]">
            <p className="text-sm text-[#2D2219] mb-4">
              Welcome to Mahadev Ratnam! How can we help you with your jewellery enquiry today?
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#25D366] hover:bg-[#128C7E] text-white text-center py-3 rounded-xl font-semibold transition-colors"
            >
              Start Chat
            </a>
          </div>
        </div>
      )}

      {/* Tooltip */}
      {showTooltip && !isOpen && (
        <div className="bg-[#0F0A06] text-white px-4 py-2 rounded-lg text-sm mb-2 animate-fade-up">
          Chat with us!
          <div className="absolute right-0 top-full mt-1 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-[#0F0A06]" />
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        aria-label="WhatsApp Chat"
      >
        {isOpen ? (
          <X className="text-white" size={28} />
        ) : (
          <MessageCircle className="text-white" size={28} />
        )}
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full" />
      </button>
    </div>
  );
}
