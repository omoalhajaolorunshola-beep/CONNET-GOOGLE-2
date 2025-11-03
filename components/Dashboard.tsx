import React from 'react';
import type { Guest } from '../types';
import { Users, CheckCircle, XCircle, Clock } from 'lucide-react';

interface DashboardProps {
  guests: Guest[];
}

const StatCard: React.FC<{ title: string; value: number; icon: React.ReactNode; color: string; }> = ({ title, value, icon, color }) => (
    <div className={`bg-white/80 rounded-lg shadow-sm border border-stone-200/80 p-6 flex items-center space-x-4`}>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-stone-500 text-sm font-medium">{title}</p>
            <p className="text-3xl font-bold text-stone-800">{value}</p>
        </div>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ guests }) => {
    const totalGuests = guests.length;
    const rsvps = guests.filter(g => g.status === 'RSVP ✅').length;
    const checkedIn = guests.filter(g => g.status === 'Attended').length;
    const pending = guests.filter(g => g.status === 'Pending').length;

    return (
        <div className="animate-fade-in">
            <div className="mb-8">
                <h2 className="text-3xl font-serif font-bold text-stone-800">Wedding Dashboard</h2>
                <p className="text-stone-600 mt-1">An overview of your event's progress.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <StatCard 
                    title="Total Guests" 
                    value={totalGuests} 
                    icon={<Users size={24} className="text-white"/>}
                    color="bg-blue-500"
                />
                 <StatCard 
                    title="RSVPs" 
                    value={rsvps} 
                    icon={<CheckCircle size={24} className="text-white"/>}
                    color="bg-green-500"
                />
                 <StatCard 
                    title="Checked In" 
                    value={checkedIn} 
                    icon={<Clock size={24} className="text-white"/>}
                    color="bg-rose-gold"
                />
                 <StatCard 
                    title="Pending Response" 
                    value={pending} 
                    icon={<XCircle size={24} className="text-white"/>}
                    color="bg-amber-500"
                />
            </div>

             <div className="mt-12">
                 <h3 className="text-2xl font-serif font-bold text-stone-800 mb-4">Next Steps</h3>
                 <div className="bg-white/80 rounded-lg shadow-sm border border-stone-200/80 p-6">
                    <p className="text-stone-600">The dashboard is now live!</p>
                    <p className="text-stone-600 mt-2">The next phase will focus on generating unique, personalized QR codes for each guest and enabling bulk PDF downloads. This will connect your guest list directly to your beautiful invitation designs.</p>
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

export default Dashboard;
