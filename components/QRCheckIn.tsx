import React from 'react';
import { Camera, Zap, UserCheck } from 'lucide-react';

const QRCheckIn: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">QR Check-in</h1>
      <div className="mt-8 flex flex-col items-center">
        <div className="w-full max-w-md h-64 bg-gray-200 rounded-lg flex items-center justify-center">
          <Camera className="w-16 h-16 text-gray-400" />
        </div>
        <div className="mt-4 flex space-x-4">
          <button className="flex items-center px-4 py-2 bg-gray-200 rounded-lg">
            <Zap className="w-5 h-5 mr-2" />
            Torch
          </button>
        </div>
        <div className="mt-8 p-4 bg-green-100 rounded-lg w-full max-w-md">
          <div className="flex items-center">
            <UserCheck className="w-6 h-6 text-green-600 mr-4" />
            <div>
              <p className="font-bold">Guest Verified</p>
              <p>Aliyu Hassan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCheckIn;
