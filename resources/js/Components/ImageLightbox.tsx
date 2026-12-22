import React from "react";
import { X } from "lucide-react";

interface ImageLightboxProps {
  src: string | null;
  alt?: string;
  onClose: () => void;
}

export default function ImageLightbox({ src, alt = "Enlarged view", onClose }: ImageLightboxProps) {
  if (!src) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative max-w-5xl max-h-[90vh] w-full bg-slate-900 border-2 border-slate-700 rounded-xl overflow-hidden shadow-2xl p-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-[#C41230] transition-colors cursor-pointer"
          aria-label="Close image modal"
        >
          <X size={20} />
        </button>
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full max-h-[85vh] object-contain rounded"
        />
      </div>
    </div>
  );
}
