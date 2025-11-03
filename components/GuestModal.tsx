import React, { useState, useEffect } from 'react';
import type { Guest } from '../types';
import { X, Save, Trash2 } from 'lucide-react';

interface GuestModalProps {
  guest: Guest | null;
  onSave: (guest: Omit<Guest, 'id'> & { id?: string }) => void;
  onDelete: (guestId: string) => void;
  onClose: () => void;
}

const GuestModal: React.FC<GuestModalProps> = ({ guest, onSave, onDelete, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    family: '',
    phone: '',
    status: 'Pending' as Guest['status'],
    seat: '—',
  });

  useEffect(() => {
    if (guest) {
      setFormData({
        name: guest.name,
        family: guest.family,
        phone: guest.phone,
        status: guest.status,
        seat: guest.seat,
      });
    } else {
      setFormData({
        name: '',
        family: '',
        phone: '',
        status: 'Pending',
        seat: '—',
      });
    }
  }, [guest]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ id: guest?.id, ...formData });
  };
  
  const handleDelete = () => {
    if (guest && window.confirm(`Are you sure you want to delete ${guest.name}?`)) {
        onDelete(guest.id);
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
        className="relative bg-white rounded-lg shadow-xl w-full max-w-md transform transition-all duration-300 ease-in-out scale-95 opacity-0 animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit}>
            <div className="flex items-center justify-between p-4 border-b">
                <h3 className="text-xl font-serif font-semibold">{guest ? 'Edit Guest' : 'Add New Guest'}</h3>
                <button
                    type="button"
                    onClick={onClose}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-stone-500 hover:bg-stone-100 hover:text-rose-gold transition-colors"
                    aria-label="Close"
                >
                    <X size={20} />
                </button>
            </div>
            <div className="p-6 space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-stone-600 mb-1">Full Name</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} className="w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm" required />
                </div>
                 <div>
                    <label htmlFor="family" className="block text-sm font-medium text-stone-600 mb-1">Family / Group</label>
                    <input type="text" id="family" name="family" value={formData.family} onChange={handleInputChange} className="w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm" />
                </div>
                 <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-stone-600 mb-1">Phone Number</label>
                    <input type="text" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="status" className="block text-sm font-medium text-stone-600 mb-1">Status</label>
                        <select id="status" name="status" value={formData.status} onChange={handleInputChange} className="w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm">
                            <option>Pending</option>
                            <option>RSVP ✅</option>
                            <option>Attended</option>
                            <option>Declined</option>
                        </select>
                    </div>
                     <div>
                        <label htmlFor="seat" className="block text-sm font-medium text-stone-600 mb-1">Seat</label>
                        <input type="text" id="seat" name="seat" value={formData.seat} onChange={handleInputChange} className="w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm" />
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-stone-50 rounded-b-lg">
                <div>
                    {guest && (
                         <button type="button" onClick={handleDelete} className="flex items-center px-4 py-2 text-sm font-medium text-red-600 rounded-md hover:bg-red-50 transition-colors">
                            <Trash2 size={16} className="mr-2"/>
                            Delete
                        </button>
                    )}
                </div>
                <div className="flex items-center space-x-2">
                     <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-stone-700 bg-stone-200 rounded-md hover:bg-stone-300 transition-colors">
                        Cancel
                    </button>
                    <button type="submit" className="flex items-center px-4 py-2 text-sm font-semibold text-white bg-rose-gold rounded-md hover:bg-gold-700 transition-colors">
                        <Save size={16} className="mr-2"/>
                        Save
                    </button>
                </div>
            </div>
        </form>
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

export default GuestModal;