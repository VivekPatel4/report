import React from 'react';

export default function TestResultsTable({ testCategory, testResults, interpretation }) {
  return (
    <div className="mb-6 relative">
      {/* Watermark - Refined to match image */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-[0.08]">
        <div className="relative w-[600px] h-[600px]">
          {/* Main Cross Shape */}
          <div className="absolute inset-0 flex items-center justify-center transform -skew-x-[20deg]">
            {/* Vertical Bar */}
            <div className="w-40 h-full bg-black"></div>
            {/* Horizontal Bar */}
            <div className="absolute h-40 w-full bg-black"></div>
          </div>
        </div>
      </div>

      <div className="relative z-10">
        {/* Table Header */}
        <div className="border-b-[3px] border-black mb-2 pb-1">
          <div className="grid grid-cols-12 gap-2 font-bold text-sm text-black">
            <div className="col-span-4 pl-2">Parameter</div>
            <div className="col-span-2 text-center">Result</div>
            <div className="col-span-2 text-center">Unit</div>
            <div className="col-span-4 pl-2 text-right pr-4">Biological Ref. Interval</div>
          </div>
        </div>

        {/* Category Title */}
        <div className="text-center font-bold text-sm mb-6 uppercase underline decoration-1 underline-offset-2 text-black">
          {testCategory}
        </div>

        {/* Test Results */}
        <div className="space-y-6 min-h-[300px]">
          {testResults.map((test, index) => (
            <div key={index} className="pb-2">
              <div className="grid grid-cols-12 gap-2 mb-1">
                <div className="col-span-4 pl-2">
                  <div className="font-bold text-sm text-black">{test.parameter}</div>
                  {test.method && (
                    <div className="text-[10px] text-gray-600 italic mt-0.5">{test.method}</div>
                  )}
                </div>
                <div className="col-span-2 text-center font-bold text-sm text-black">{test.result}</div>
                <div className="col-span-2 text-center text-sm text-black">{test.unit}</div>
                <div className="col-span-4 pl-2 text-sm text-black whitespace-pre-line leading-tight text-right pr-4">
                  {test.reference_range}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interpretation */}
        {interpretation && (
          <div className="mt-4 mb-4 pl-2">
            <div className="font-bold text-xs mb-1 text-black">Interpretation:</div>
            <div className="text-xs text-black whitespace-pre-line leading-relaxed">
              {interpretation}
            </div>
          </div>
        )}

        {/* End of Report */}
        <div className="text-center mt-12 text-xs text-black flex items-center justify-center gap-2">
          <span className="border-t border-dashed border-black w-24"></span>
          End Of Report
          <span className="border-t border-dashed border-black w-24"></span>
        </div>
      </div>
    </div>
  );
}