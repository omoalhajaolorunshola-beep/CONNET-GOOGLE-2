import React, { useState } from 'react';
import { Mail, Users, LayoutDashboard, Table, Globe, QrCode, FileText } from 'lucide-react';
import Header from './components/Header';
import TemplateSelector from './components/TemplateSelector';
import Editor from './components/Editor';
import GuestList from './components/GuestList';
import Dashboard from './components/Dashboard';
import TableSeating from './components/TableSeating';
import WeddingWebsite from './components/WeddingWebsite';
import QRCheckIn from './components/QRCheckIn';
import Reports from './components/Reports';
import type { Template, Guest } from './types';

type MainView = 'dashboard' | 'guests' | 'invitations' | 'seating' | 'website' | 'check-in' | 'reports';
type InvitationView = 'selector' | 'editor';

const sampleGuests: Guest[] = [
    { id: '1', name: 'Aisha Bello', family: 'Bello', phone: '+2348012345678', status: 'RSVP ✅', seat: 'T4' },
    { id: '2', name: 'Idris Team', family: 'Groom', phone: 'Admin Added', status: 'Pending', seat: '—' },
    { id: '3', name: 'Fatima Abubakar', family: 'Abubakar', phone: '+2348087654321', status: 'Attended', seat: 'T1' },
    { id: '4', name: 'John Doe', family: 'Friend', phone: '+2348011223344', status: 'Pending', seat: '—' },
    { id: '5', name: 'Jane Smith', family: 'Friend', phone: '+2348055667788', status: 'Declined', seat: '—' },
];

const App: React.FC = () => {
  const [mainView, setMainView] = useState<MainView>('dashboard');
  const [invitationView, setInvitationView] = useState<InvitationView>('selector');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [guests, setGuests] = useState<Guest[]>(sampleGuests);

  const handleSelectTemplateForEditing = (template: Template) => {
    setSelectedTemplate(template);
    setInvitationView('editor');
  };

  const handleBackToSelector = () => {
    setSelectedTemplate(null);
    setInvitationView('selector');
  };

  const handleSaveGuest = (guestToSave: Omit<Guest, 'id'> & { id?: string }) => {
    if (guestToSave.id) {
        setGuests(guests.map(g => g.id === guestToSave.id ? { ...g, ...guestToSave } as Guest : g));
    } else {
        const newGuest: Guest = { ...guestToSave, id: new Date().toISOString() };
        setGuests([...guests, newGuest]);
    }
  };

  const handleDeleteGuest = (guestId: string) => {
      setGuests(guests.filter(g => g.id !== guestId));
  };

  const renderMainView = () => {
    switch(mainView) {
      case 'invitations':
        if (invitationView === 'selector') {
          return <TemplateSelector onCustomize={handleSelectTemplateForEditing} />;
        }
        if (invitationView === 'editor' && selectedTemplate) {
          return <Editor template={selectedTemplate} onBack={handleBackToSelector} />;
        }
        return null;
      case 'guests':
        return <GuestList guests={guests} onSave={handleSaveGuest} onDelete={handleDeleteGuest} />;
      case 'dashboard':
        return <Dashboard guests={guests} />;
      case 'seating':
        return <TableSeating />;
      case 'website':
        return <WeddingWebsite />;
      case 'check-in':
        return <QRCheckIn />;
      case 'reports':
        return <Reports />;
      default:
        return null;
    }
  }

  const NavItem: React.FC<{ view: MainView; label: string; icon: React.ReactNode; }> = ({ view, label, icon }) => (
    <button
      onClick={() => setMainView(view)}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-md transition-colors ${
        mainView === view ? 'bg-rose-gold text-white shadow-sm' : 'text-stone-600 hover:bg-gold-100/50 hover:text-stone-800'
      }`}
    >
      {icon}
      <span className="ml-3">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-ivory font-sans text-stone-800 antialiased">
      <Header />
      <div className="flex" style={{ height: 'calc(100vh - 73px)'}}>
        <aside className="w-64 bg-white/80 backdrop-blur-sm border-r border-stone-200/80 p-4">
          <nav className="space-y-2">
            <NavItem view="dashboard" label="Dashboard" icon={<LayoutDashboard size={20} />} />
            <NavItem view="guests" label="Guest List" icon={<Users size={20} />} />
            <NavItem view="invitations" label="Invitations" icon={<Mail size={20} />} />
            <NavItem view="seating" label="Table Seating" icon={<Table size={20} />} />
            <NavItem view="website" label="Wedding Website" icon={<Globe size={20} />} />
            <NavItem view="check-in" label="QR Check-in" icon={<QrCode size={20} />} />
            <NavItem view="reports" label="Reports & Export" icon={<FileText size={20} />} />
          </nav>
        </aside>
        <main className="flex-1 overflow-y-auto p-8">
          {renderMainView()}
        </main>
      </div>
    </div>
  );
}

export default App;