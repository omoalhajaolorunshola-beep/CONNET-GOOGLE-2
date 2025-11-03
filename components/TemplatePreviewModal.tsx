import React from 'react';
import { X, Edit } from 'lucide-react';
import type { Template } from '../types';
import { MinimalElegantTemplate, FloralGoldTemplate, PhotoQRTemplate, LuxuryMarbleTemplate } from './templates';

interface TemplatePreviewModalProps {
  template: Template;
  onClose: () => void;
  onCustomize: () => void;
}

const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({ template, onClose, onCustomize }) => {
  const renderTemplate = () => {
    // Pass an empty data object for default rendering in preview
    const props = { data: {} };
    switch (template.id) {
      case 'minimal-elegant-1':
        return <MinimalElegantTemplate {...props} />;
      case 'floral-gold-1':
        return <FloralGoldTemplate {...props} />;
      case 'photo-qr-1':
        return <PhotoQRTemplate {...props} />;
      case 'luxury-marble-1':
        return <LuxuryMarbleTemplate {...props} />;
      default:
        return <div className="p-8 bg-white rounded-lg">Template not found</div>;
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
      onClick={onClose}
    >
      <div 
        className="relative transform transition-all duration-300 ease-in-out scale-95 opacity-0 animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center text-stone-600 hover:text-rose-gold hover:rotate-90 transition-transform duration-300 shadow-lg"
          aria-label="Close"
        >
          <X size={24} />
        </button>
        {renderTemplate()}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
            <button
                onClick={onCustomize}
                className="flex items-center justify-center px-6 py-3 bg-rose-gold text-white font-semibold rounded-full shadow-lg hover:bg-gold-700 transition-all duration-300 ease-in-out transform hover:scale-105"
            >
                <Edit size={18} className="mr-2"/>
                Customize this Template
            </button>
        </div>
      </div>
       <style>{`
        @keyframes fade-in-scale {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-scale { animation: fade-in-scale 0.3s forwards cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </div>
  );
};

export default TemplatePreviewModal;
