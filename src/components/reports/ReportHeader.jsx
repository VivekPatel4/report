import React from 'react';

export default function ReportHeader({ caseId, qrCodeData }) {
  const qrData = qrCodeData || caseId;

  return (
    <div className="mb-1">
      {/* Logo and QR Code Row */}
      <div className="flex items-start justify-between mb-1">
        {/* Logo */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <div className="relative w-14 h-14">
              {/* Blue Chevron/Arrow shape */}
              <div className="absolute top-0 left-0 w-8 h-10 bg-blue-900 transform -skew-x-[20deg] origin-bottom-left"></div>
              <div className="absolute top-4 left-4 w-8 h-10 bg-blue-900 transform -skew-x-[20deg] origin-bottom-left"></div>

              {/* Green Cross */}
              <div className="absolute top-2 left-1 w-10 h-10 bg-white flex items-center justify-center z-10">
                <div className="relative w-8 h-8">
                  <div className="absolute inset-0 bg-green-600 rounded-sm"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-2 bg-white"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-5 bg-white"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                    <div className="w-2 h-5 bg-green-600 absolute"></div>
                    <div className="w-5 h-2 bg-green-600 absolute"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center -ml-1 mt-2">
              <h1 className="text-3xl font-black text-green-600 italic tracking-wider leading-none" style={{ fontFamily: 'Arial, sans-serif', transform: 'scaleY(0.9)' }}>GREEN CROSS</h1>
            </div>
          </div>
        </div>

        {/* QR Code */}
        <div className="w-20 h-20">
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrData)}`}
            alt="QR Code"
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Lab Info */}
      <div className="border-t-2 border-black pt-1 mb-1">
        <h2 className="text-sm font-bold text-black">Green Cross Genetics Lab Pvt.Ltd.(Naranpura)</h2>
        <p className="text-[10px] text-gray-900 leading-tight">
          27/28, Vishwamitra, Opp. Kalupur Bank, S.P. Stadium Rd, Near Golden Triangle, Ahmedabad-380014
        </p>
        <p className="text-[10px] text-gray-900">
          Ph. 48910458 Contact No : 079 -49186079, 49187039. Mo: 9925244859 ,9824048882
        </p>
      </div>

      {/* Title and Barcode */}
      <div className="border-t-[3px] border-black border-b border-black mb-1 py-0.5 flex items-center justify-between relative h-9">
        <div className="absolute left-0 right-0 text-center">
          <h1 className="text-lg font-bold text-black uppercase tracking-wide">LABORATORY REPORT</h1>
        </div>
        <div className="ml-auto z-10 bg-white pl-2 h-full flex items-center">
          {/* Barcode Placeholder */}
          <div className="flex flex-col items-end h-full justify-center">
            <div className="h-6 flex items-end gap-[1px]">
              {Array.from({ length: 45 }).map((_, i) => (
                <div key={i} className={`${Math.random() > 0.6 ? 'w-px' : 'w-[2px]'} h-full bg-black`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}