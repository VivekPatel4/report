import React, { useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import ReportHeader from '../components/reports/ReportHeader';
import ReportFooter from '../components/reports/ReportFooter';
import PatientInfoSection from '../components/reports/PatientInfoSection';
import TestResultsTable from '../components/reports/TestResultsTable';

export default function ReportView() {
  const printRef = useRef();
  const urlParams = new URLSearchParams(window.location.search);
  const reportId = urlParams.get('id');
  const shouldDownload = urlParams.get('download') === 'true';

  const { data: report, isLoading } = useQuery({
    queryKey: ['report', reportId],
    queryFn: async () => {
      const reports = await base44.entities.LabReport.filter({ id: reportId });
      return reports[0];
    },
    enabled: !!reportId
  });

  useEffect(() => {
    if (report && shouldDownload) {
      const timer = setTimeout(() => {
        window.print();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [report, shouldDownload]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading report...</p>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Report not found</p>
          <Link to={createPageUrl('Reports')}>
            <Button>Back to Reports</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Generate full URL for QR code with download=true
  const qrCodeData = `${window.location.origin}${window.location.pathname}?id=${reportId}&download=true`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50">
      {/* Action Bar - Hidden when printing */}
      <div className="print:hidden bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to={createPageUrl('Reports')}>
            <Button variant="ghost" className="hover:bg-gray-100">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Reports
            </Button>
          </Link>
          <div className="flex gap-3">
            <Button onClick={handlePrint} variant="outline" className="border-blue-500 text-blue-600 hover:bg-blue-50">
              <Printer className="w-5 h-5 mr-2" />
              Print
            </Button>
            <Button onClick={handleDownloadPDF} className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
              <Download className="w-5 h-5 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Report Content */}
      <div className="p-6 print:p-0">
        <div
          ref={printRef}
          className="max-w-[210mm] mx-auto bg-white shadow-2xl print:shadow-none print:max-w-full"
          style={{ minHeight: '297mm' }}
        >
          <div className="p-8 print:p-6 flex flex-col" style={{ minHeight: '297mm' }}>
            <ReportHeader caseId={report.case_id} qrCodeData={qrCodeData} />
            <PatientInfoSection report={report} />
            <TestResultsTable
              testCategory={report.test_category}
              testResults={report.test_results}
              interpretation={report.interpretation}
            />
            <ReportFooter
              processingBranch={report.processing_branch}
              pathologistName={report.pathologist_name}
              pathologistCredentials={report.pathologist_credentials}
            />
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
          }
          @page {
            size: A4;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}