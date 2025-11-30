import React from 'react';
import { format } from 'date-fns';

export default function PatientInfoSection({ report }) {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      return format(new Date(dateString), 'dd-MMM-yyyy hh:mm a');
    } catch (e) {
      return dateString;
    }
  };

  return (
    <div className="mb-1 border-t-2 border-black">
      <table className="w-full text-[11px] border-collapse table-fixed">
        <tbody>
          <tr className="border-b border-black">
            <td className="p-0.5 pl-1 font-bold align-top text-black w-[16%]">Name</td>
            <td className="p-0.5 w-[1%] align-top text-black">:</td>
            <td className="p-0.5 font-bold text-black border-r border-black w-[27%]">{report.patient_name}</td>

            <td className="p-0.5 pl-2 font-bold align-top text-black w-[10%]">Sex/Age</td>
            <td className="p-0.5 w-[1%] align-top text-black">:</td>
            <td className="p-0.5 font-bold text-black border-r border-black w-[15%]">{report.sex} / {report.age} Years</td>

            <td className="p-0.5 pl-2 font-bold align-top text-black w-[10%]">BirthDay</td>
            <td className="p-0.5 w-[1%] align-top text-black">:</td>
            <td className="p-0.5 text-black w-[19%]">{report.birthday || ''}</td>
          </tr>

          <tr className="border-b border-black">
            <td className="p-0.5 pl-1 font-bold align-top text-black">Case ID</td>
            <td className="p-0.5 align-top text-black">:</td>
            <td className="p-0.5 font-bold text-black border-r border-black">{report.case_id}</td>

            <td className="p-0.5 pl-2 font-bold align-top text-black">Ref Id1</td>
            <td className="p-0.5 align-top text-black">:</td>
            <td className="p-0.5 text-black border-r border-black">{report.ref_id || ''}</td>

            <td className="p-0.5 pl-2 font-bold align-top text-black">Mobile</td>
            <td className="p-0.5 align-top text-black">:</td>
            <td className="p-0.5 text-black">{report.mobile || ''}</td>
          </tr>

          <tr className="border-b border-black">
            <td className="p-0.5 pl-1 font-bold align-top text-black">Sample Type</td>
            <td className="p-0.5 align-top text-black">:</td>
            <td className="p-0.5 text-black uppercase border-r border-black">{report.sample_type}</td>

            <td className="p-0.5 pl-2 font-bold align-top text-black"></td>
            <td className="p-0.5 align-top text-black"></td>
            <td className="p-0.5 text-black border-r border-black"></td>

            <td className="p-0.5 pl-2 font-bold align-top text-black">Passport</td>
            <td className="p-0.5 align-top text-black">:</td>
            <td className="p-0.5 text-black">{report.passport || ''}</td>
          </tr>

          <tr className="border-b border-black">
            <td className="p-0.5 pl-1 font-bold align-top text-black" colSpan="1">Reg Date and Time</td>
            <td className="p-0.5 align-top text-black">:</td>
            <td className="p-0.5 text-black border-r border-black">{formatDate(report.registration_date)}</td>

            <td className="p-0.5 pl-2 font-bold align-top text-black">Ref. By</td>
            <td className="p-0.5 align-top text-black">:</td>
            <td className="p-0.5 text-black" colSpan="4">{report.ref_by || ''}</td>
          </tr>

          <tr className="border-b border-black">
            <td className="p-0.5 pl-1 font-bold align-top text-black" colSpan="1">Sample Date and Time</td>
            <td className="p-0.5 align-top text-black">:</td>
            <td className="p-0.5 text-black border-r border-black">{formatDate(report.sample_date)}</td>

            <td className="p-0.5 pl-2 font-bold align-top text-black">Pt. Loc</td>
            <td className="p-0.5 align-top text-black">:</td>
            <td className="p-0.5 text-black" colSpan="4">{report.patient_location}</td>
          </tr>

          <tr className="border-b-2 border-black">
            <td className="p-0.5 pl-1 font-bold align-top text-black" colSpan="1">Report Date and Time</td>
            <td className="p-0.5 align-top text-black">:</td>
            <td className="p-0.5 text-black border-r border-black">{formatDate(report.report_date)}</td>

            <td className="p-0.5 pl-2 font-bold align-top text-black">Bill. Loc.</td>
            <td className="p-0.5 align-top text-black">:</td>
            <td className="p-0.5 text-black" colSpan="4">{report.billing_location}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}