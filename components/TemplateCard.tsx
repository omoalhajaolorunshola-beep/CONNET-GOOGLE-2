
import React from 'react';
import type { Template } from '../types';

interface TemplateCardProps {
  template: Template;
  onSelect: (template: Template) => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect }) => {
  return (
    <article
      className="bg-white rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 cursor-pointer group overflow-hidden"
      onClick={() => onSelect(template)}
    >
      <div className="relative">
        <img
          src={template.previewImage}
          alt={template.name}
          className="w-full h-auto object-cover aspect-[4/5.6]"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
           <span className="text-white text-lg font-semibold bg-black/50 px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">Preview</span>
        </div>
      </div>
      <div className="p-4 text-center">
        <h3 className="font-serif text-xl font-medium text-stone-700">{template.name}</h3>
        <p className="text-sm text-stone-500 capitalize">{template.style}</p>
      </div>
    </article>
  );
};

export default TemplateCard;
