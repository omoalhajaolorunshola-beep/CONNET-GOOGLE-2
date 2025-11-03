import React, { useState, useRef } from 'react';
import type { Template, TemplateData } from '../types';
import { MinimalElegantTemplate, FloralGoldTemplate, PhotoQRTemplate, LuxuryMarbleTemplate } from './templates';
import { ArrowLeft, Save, Upload, Loader } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface EditorProps {
  template: Template;
  onBack: () => void;
}

const Editor: React.FC<EditorProps> = ({ template, onBack }) => {
  const [formData, setFormData] = useState<TemplateData>({
    coupleNames: 'Aisha & Idris',
    date: 'Saturday, 24th November 2025',
    venue: 'The Grand Ballroom, Lagos',
    thankYou: 'Thank you for celebrating with us!',
    couplePhotoUrl: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (formData.couplePhotoUrl && formData.couplePhotoUrl.startsWith('blob:')) {
        URL.revokeObjectURL(formData.couplePhotoUrl);
      }
      const newPhotoUrl = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, couplePhotoUrl: newPhotoUrl }));
    }
  };

  const handleGeneratePdf = async () => {
    if (!previewRef.current) return;
    setIsGenerating(true);

    try {
        const canvas = await html2canvas(previewRef.current, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');
        
        // Using card dimensions for PDF size
        const cardWidth = previewRef.current.offsetWidth;
        const cardHeight = previewRef.current.offsetHeight;

        const pdf = new jsPDF({
            orientation: cardWidth > cardHeight ? 'landscape' : 'portrait',
            unit: 'px',
            format: [cardWidth, cardHeight]
        });

        pdf.addImage(imgData, 'PNG', 0, 0, cardWidth, cardHeight);
        pdf.save('luxconnect-invitation.pdf');
    } catch (error) {
        console.error("Error generating PDF:", error);
        alert("Sorry, there was an error generating the PDF. Please try again.");
    } finally {
        setIsGenerating(false);
    }
  };

  const renderTemplatePreview = () => {
    // In a real app, you'd have a selected guest.
    // For now, we'll use a sample guest ID for QR code generation.
    const sampleGuestId = "guest-abc-123";
    const props = { data: formData, guestId: sampleGuestId };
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
        return <div>Template not found</div>;
    }
  };

  const renderFormFields = () => {
    return template.placeholders
        .filter(p => p !== 'qr_code')
        .map(placeholder => {
            const label = placeholder.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            const key = placeholder as keyof TemplateData;

            if (placeholder === 'couple_photo_url') {
                return (
                    <div key={placeholder} className="mb-4">
                        <label htmlFor={placeholder} className="block text-sm font-medium text-stone-600 mb-1">{label}</label>
                        <div className="flex items-center space-x-2">
                             <input
                                type="text"
                                id={placeholder}
                                name={placeholder}
                                value={formData[key] || ''}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm focus:ring-rose-gold focus:border-rose-gold transition-colors"
                                placeholder="Paste image URL"
                            />
                            <input
                                type="file"
                                accept="image/*"
                                id="file-upload"
                                className="hidden"
                                onChange={handleFileChange}
                            />
                            <label
                                htmlFor="file-upload"
                                className="flex-shrink-0 cursor-pointer flex items-center px-4 py-2 bg-stone-200 text-stone-700 rounded-md text-sm font-medium hover:bg-stone-300 transition-colors"
                            >
                                <Upload size={16} className="mr-2" />
                                Upload
                            </label>
                        </div>
                    </div>
                );
            }

            return (
                <div key={placeholder} className="mb-4">
                    <label htmlFor={placeholder} className="block text-sm font-medium text-stone-600 mb-1">{label}</label>
                    <input
                        type="text"
                        id={placeholder}
                        name={placeholder}
                        value={formData[key] || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm focus:ring-rose-gold focus:border-rose-gold transition-colors"
                    />
                </div>
            );
    });
  };

  return (
    <div className="animate-fade-in">
       <div className="flex items-center justify-between mb-8">
            <div>
                <button onClick={onBack} className="flex items-center text-sm text-stone-600 hover:text-rose-gold transition-colors">
                    <ArrowLeft size={18} className="mr-2" />
                    Back to Gallery
                </button>
                <h2 className="text-3xl font-serif font-bold text-stone-800 mt-1">Customize Your Invitation</h2>
            </div>
            <button 
                onClick={handleGeneratePdf}
                disabled={isGenerating}
                className="flex items-center justify-center px-6 py-2 bg-rose-gold text-white font-semibold rounded-md shadow-md hover:bg-gold-700 transition-colors disabled:bg-stone-400 disabled:cursor-not-allowed"
            >
                {isGenerating ? (
                    <Loader size={18} className="mr-2 animate-spin" />
                ) : (
                    <Save size={18} className="mr-2" />
                )}
                {isGenerating ? 'Generating...' : 'Save & Generate PDF'}
            </button>
       </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 bg-white/80 p-6 rounded-lg shadow-sm border border-stone-200/80 max-h-[70vh] overflow-y-auto">
          <h3 className="font-serif text-xl font-semibold border-b pb-3 mb-4">Invitation Details</h3>
          <form>
            {renderFormFields()}
          </form>
        </div>
        <div className="md:col-span-2 flex items-center justify-center">
          <div className="transform scale-110" ref={previewRef}>
            {renderTemplatePreview()}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-in-out; }
      `}</style>
    </div>
  );
};

export default Editor;