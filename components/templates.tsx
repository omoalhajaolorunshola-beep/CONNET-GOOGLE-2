import React from 'react';
import { QRCodeCanvas as QRCode } from 'qrcode.react';
import { Heart, Sparkles, Diamond, Image } from 'lucide-react';
import type { TemplateData } from '../types';

interface TemplateProps {
  data: TemplateData;
  guestId: string;
}

export const MinimalElegantTemplate: React.FC<TemplateProps> = ({ data, guestId }) => {
    const { 
        coupleNames = 'Aisha & Idris', 
        date = 'Saturday, 24th November 2025', 
        venue = 'The Grand Ballroom, Lagos',
        couplePhotoUrl,
    } = data;

    return (
        <div className="w-[350px] h-[500px] bg-ivory shadow-2xl rounded-lg p-8 flex flex-col items-center justify-between font-sans text-stone-700 border border-stone-200">
            <div className="text-center">
            <h2 className="font-serif text-4xl text-stone-800 tracking-wider">{coupleNames}</h2>
            <p className="text-sm mt-2 tracking-widest uppercase">Request the pleasure of your company</p>
            </div>
            <div className="w-24 h-24 bg-stone-200/50 border-2 border-dashed border-stone-300 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
              {couplePhotoUrl ? (
                <img src={couplePhotoUrl} alt="Couple" className="w-full h-full object-cover" />
              ) : (
                <Image className="w-10 h-10 text-stone-400" />
              )}
            </div>
            <div className="text-center">
            <p className="font-semibold">{date}</p>
            <p className="text-sm">{venue}</p>
            </div>
            <div className="p-2 bg-white rounded-md shadow-sm">
            <QRCode value={JSON.stringify({ guestId })} size={90} level="H" fgColor="#44403c" />
            </div>
            <p className="text-xs text-stone-500">Scan to RSVP & View Details</p>
        </div>
    );
};

export const FloralGoldTemplate: React.FC<TemplateProps> = ({ data, guestId }) => {
    const { 
        coupleNames = 'Aisha & Idris', 
        date = '24.11.2025',
        venue = 'LAGOS',
        thankYou = 'Thank you for celebrating with us!' 
    } = data;
    const [firstName, secondName] = coupleNames.split('&').map(name => name.trim());

    return (
        <div className="w-[350px] h-[500px] bg-white shadow-2xl rounded-lg flex flex-col justify-between font-sans text-gold-700 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] opacity-20"></div>
            <div className="text-center pt-8 z-10">
            <p className="tracking-widest text-sm">TOGETHER WITH THEIR FAMILIES</p>
            <h2 className="font-serif text-5xl mt-2">{firstName}<br/>&<br/>{secondName}</h2>
            </div>
            <div className="text-center z-10">
            <Sparkles className="w-8 h-8 text-gold-500 mx-auto" />
            <p className="font-semibold mt-2">{date} | {venue}</p>
            </div>
            <div className="flex items-center justify-center p-6 bg-gold-100/50 z-10">
            <div className="p-1 bg-white rounded-md shadow-sm">
                <QRCode value={JSON.stringify({ guestId })} size={80} level="H" fgColor="#B8860B" />
            </div>
            <p className="text-xs ml-4 max-w-[120px]">{thankYou}</p>
            </div>
        </div>
    );
};

export const PhotoQRTemplate: React.FC<TemplateProps> = ({ data, guestId }) => {
    const { coupleNames = 'Aisha & Idris' } = data;
    return (
        <div className="w-[350px] h-[500px] bg-stone-800 shadow-2xl rounded-lg flex flex-col justify-end font-sans text-white relative overflow-hidden">
            <img src="https://picsum.photos/seed/couplephoto/400/600" alt="Couple" className="absolute inset-0 w-full h-full object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="relative p-6 text-center">
            <h2 className="font-serif text-5xl leading-tight">{coupleNames}</h2>
            <p className="text-lg mt-1">are getting married</p>
            <div className="mt-6 flex justify-center">
                <div className="p-2 bg-white/90 rounded-md shadow-lg">
                    <QRCode value={JSON.stringify({ guestId })} size={100} level="H" />
                </div>
            </div>
            </div>
        </div>
    );
};

export const LuxuryMarbleTemplate: React.FC<TemplateProps> = ({ data, guestId }) => {
    const { coupleNames = 'Aisha & Idris' } = data;
    return (
        <div className="w-[350px] h-[500px] bg-stone-100 shadow-2xl rounded-lg flex flex-col items-center justify-center font-sans text-stone-800 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/subtle-white-feathers.png')] opacity-50"></div>
            <div className="w-full h-full border-8 border-gold-500/50 rounded-lg flex flex-col items-center justify-center p-4">
            <Diamond className="w-10 h-10 text-gold-500"/>
            <p className="font-serif text-sm tracking-[0.2em] mt-4">THE WEDDING OF</p>
            <h2 className="font-serif text-5xl my-4 text-gold-700">{coupleNames}</h2>
            <div className="w-24 h-px bg-gold-500/50 my-4"></div>
            <div className="p-2 bg-white rounded-md shadow-sm">
                <QRCode value={JSON.stringify({ guestId })} size={90} level="H" fgColor="#B8860B"/>
            </div>
            <p className="text-xs mt-4 text-stone-500">SCAN TO CHECK-IN</p>
            </div>
        </div>
    );
};