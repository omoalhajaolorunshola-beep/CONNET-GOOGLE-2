import React, { useState } from 'react';
import { TEMPLATES } from '../constants';
import type { Template } from '../types';
import TemplateCard from './TemplateCard';
import TemplatePreviewModal from './TemplatePreviewModal';

interface TemplateSelectorProps {
  onCustomize: (template: Template) => void;
}


const TemplateSelector: React.FC<TemplateSelectorProps> = ({ onCustomize }) => {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  const handleSelectTemplate = (template: Template) => {
    setSelectedTemplate(template);
  };

  const handleCloseModal = () => {
    setSelectedTemplate(null);
  };

  const handleCustomize = () => {
    if (selectedTemplate) {
      onCustomize(selectedTemplate);
    }
  };

  return (
    <>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-bold text-stone-800">Choose Your Template</h2>
        <p className="mt-2 text-lg text-stone-600 max-w-2xl mx-auto">Select a base design for your wedding invitation. Each template can be customized with your details.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {TEMPLATES.map((template) => (
          <TemplateCard key={template.id} template={template} onSelect={handleSelectTemplate} />
        ))}
      </div>

      {selectedTemplate && (
        <TemplatePreviewModal 
          template={selectedTemplate} 
          onClose={handleCloseModal}
          onCustomize={handleCustomize}
        />
      )}
    </>
  );
};

export default TemplateSelector;
