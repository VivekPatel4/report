import React from 'react';

export default function ReportFooter({
  processingBranch,
  pathologistName = "Dr. Sheetal Barai",
  pathologistCredentials = "M.D.(Path.) (G-15476)",
  secondPathologist = "Dr. Narendra Patel",
  secondCredentials = "M.D.(Path & Bact.) (G-3724)",
  pageNumber = "1 of 1"
}) {
  return (
    <div className="mt-auto pt-2">
      {/* Processing Branch */}
      <div className="text-[11px] text-black mb-2 border-t-2 border-black pt-1 font-bold flex items-center">
        <span className="mr-2">Processing Branch :</span>
        <span className="font-normal">{processingBranch}</span>
      </div>

      {/* Signatures and Seal */}
      <div className="flex items-end justify-between relative">
        {/* Left Doctor Signature */}
        <div className="flex-1">
          <div className="mb-1 relative h-12">
            {/* Signature Image Placeholder - empty for manual sign */}
            <div className="absolute bottom-0 left-0">

            </div>
          </div>
          <div className="pt-1 inline-block">
            {/* Name removed for manual sign */}
            <p className="font-bold text-sm text-black h-5"></p>
            <p className="text-[10px] text-black font-medium">{pathologistCredentials}</p>
          </div>
        </div>

        {/* Right Doctor Signature */}
        <div className="flex-1 text-center flex flex-col items-center">
          <div className="mb-1 relative h-12 w-full">
            {/* Signature Placeholder */}
          </div>
          <div className="pt-1 inline-block text-left">
            <p className="font-bold text-sm text-black">{secondPathologist}</p>
            <p className="text-[10px] text-black font-medium">{secondCredentials}</p>
          </div>
        </div>

        {/* Certification Seal */}
        <div className="flex-1 flex flex-col items-end">
          <div className="w-16 h-16 border border-black rounded-full flex items-center justify-center mb-1 relative bg-white">
            <div className="absolute inset-0 rounded-full border border-black m-0.5"></div>
            <div className="w-full h-full flex items-center justify-center relative">
              {/* Star shape */}
              <div className="text-4xl font-bold text-black relative z-10" style={{ lineHeight: 0 }}>
                <span className="block transform rotate-0">✶</span>
              </div>
              {/* Circular text simulation */}
              <div className="absolute inset-0 rounded-full border-[3px] border-double border-gray-300 opacity-50"></div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-black">MC - 7266</p>
            <p className="text-[10px] text-black">Page {pageNumber}</p>
          </div>
        </div>
      </div>
    </div>
  );
}