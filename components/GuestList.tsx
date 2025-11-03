import React, { useState } from 'react';
import { Plus, Upload, Search, Mail } from 'lucide-react';
import type { Guest } from '../types';
import GuestModal from './GuestModal';

interface GuestListProps {
    guests: Guest[];
    onSave: (guest: Omit<Guest, 'id'> & { id?: string }) => void;
    onDelete: (guestId: string) => void;
}

const GuestList: React.FC<GuestListProps> = ({ guests, onSave, onDelete }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);

    const handleAddGuestClick = () => {
        setSelectedGuest(null);
        setIsModalOpen(true);
    };

    const handleEditGuestClick = (guest: Guest) => {
        setSelectedGuest(guest);
        setIsModalOpen(true);
    };
    
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedGuest(null);
    };

    const handleSaveGuest = (guestToSave: Omit<Guest, 'id'> & { id?: string }) => {
        onSave(guestToSave);
        handleCloseModal();
    };

    const handleDeleteGuest = (guestId: string) => {
        onDelete(guestId);
        handleCloseModal();
    };

    return (
        <div className="animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-stone-800">Guest List</h2>
                    <p className="text-stone-600 mt-1">Manage your wedding invitees and track RSVPs.</p>
                </div>
                <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                    <button className="flex items-center text-sm px-4 py-2 bg-stone-200 text-stone-700 rounded-md font-medium hover:bg-stone-300 transition-colors">
                        <Upload size={16} className="mr-2" />
                        Upload CSV
                    </button>
                    <button onClick={handleAddGuestClick} className="flex items-center text-sm px-4 py-2 bg-rose-gold text-white rounded-md font-semibold hover:bg-gold-700 transition-colors">
                        <Plus size={16} className="mr-2" />
                        Add Guest
                    </button>
                </div>
            </div>

            <div className="bg-white/80 rounded-lg shadow-sm border border-stone-200/80">
                <div className="p-4 flex flex-col sm:flex-row items-center justify-between border-b border-stone-200/80 space-y-2 sm:space-y-0">
                    <div className="relative w-full sm:w-auto">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input type="text" placeholder="Filter guests..." className="w-full sm:w-64 pl-10 pr-4 py-2 border border-stone-300 rounded-md text-sm" />
                    </div>
                     <button className="w-full sm:w-auto flex items-center justify-center text-sm px-4 py-2 bg-stone-700 text-white rounded-md font-semibold hover:bg-stone-800 transition-colors">
                        <Mail size={16} className="mr-2" />
                        Bulk Send Invites
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-stone-600">
                        <thead className="text-xs text-stone-700 uppercase bg-stone-100/50">
                            <tr>
                                <th scope="col" className="px-6 py-3">Name</th>
                                <th scope="col" className="px-6 py-3">Family/Group</th>
                                <th scope="col" className="px-6 py-3">Phone</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                                <th scope="col" className="px-6 py-3">Seat</th>
                                <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {guests.map((guest) => (
                                <tr key={guest.id} className="bg-white border-b border-stone-200/80 hover:bg-gold-100/30">
                                    <td className="px-6 py-4 font-medium text-stone-800 whitespace-nowrap">{guest.name}</td>
                                    <td className="px-6 py-4">{guest.family}</td>
                                    <td className="px-6 py-4">{guest.phone}</td>
                                    <td className="px-6 py-4">{guest.status}</td>
                                    <td className="px-6 py-4 font-semibold">{guest.seat}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => handleEditGuestClick(guest)} className="font-medium text-rose-gold hover:underline">Edit</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {isModalOpen && (
                <GuestModal 
                    guest={selectedGuest}
                    onSave={handleSaveGuest}
                    onDelete={handleDeleteGuest}
                    onClose={handleCloseModal}
                />
            )}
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

export default GuestList;