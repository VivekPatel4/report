import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Plus, Search, FileText, Calendar, User, Eye } from 'lucide-react';
import { format } from 'date-fns';

export default function Reports() {
  const [searchTerm, setSearchTerm] = useState('');

  const { data: reports = [], isLoading } = useQuery({
    queryKey: ['reports'],
    queryFn: () => base44.entities.LabReport.list('-created_date')
  });

  const filteredReports = reports.filter(report => 
    report.patient_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.case_id?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const statusColors = {
    draft: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    completed: 'bg-green-100 text-green-800 border-green-200',
    verified: 'bg-blue-100 text-blue-800 border-blue-200',
    delivered: 'bg-purple-100 text-purple-800 border-purple-200'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Laboratory Reports</h1>
            <p className="text-gray-600">Manage and view all patient reports</p>
          </div>
          <Link to={createPageUrl('CreateReport')}>
            <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white shadow-lg">
              <Plus className="w-5 h-5 mr-2" />
              New Report
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-md border-l-4 border-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Reports</p>
                  <p className="text-3xl font-bold text-gray-800">{reports.length}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-md border-l-4 border-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">This Month</p>
                  <p className="text-3xl font-bold text-gray-800">
                    {reports.filter(r => {
                      const date = new Date(r.created_date);
                      const now = new Date();
                      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
                    }).length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-md border-l-4 border-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Verified</p>
                  <p className="text-3xl font-bold text-gray-800">
                    {reports.filter(r => r.status === 'verified' || r.status === 'delivered').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Eye className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-md border-l-4 border-yellow-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Pending</p>
                  <p className="text-3xl font-bold text-gray-800">
                    {reports.filter(r => r.status === 'draft' || r.status === 'completed').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search by patient name or case ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white shadow-sm"
            />
          </div>
        </div>

        {/* Reports List */}
        <Card className="bg-white shadow-lg overflow-hidden">
          <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-blue-50 ">
            <CardTitle>All Reports</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-12 text-center text-gray-500">Loading reports...</div>
            ) : filteredReports.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                {searchTerm ? 'No reports found matching your search.' : 'No reports yet. Create your first report!'}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left p-4 font-semibold text-gray-700">Case ID</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Patient Name</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Age/Sex</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Test Category</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Report Date</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Status</th>
                      <th className="text-center p-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReports.map((report) => (
                      <tr key={report.id} className="border-b hover:bg-gray-50 transition-colors">
                        <td className="p-4">
                          <span className="font-mono text-sm font-semibold text-gray-800">{report.case_id}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                              {report.patient_name?.charAt(0)}
                            </div>
                            <span className="font-medium text-gray-800">{report.patient_name}</span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-700">
                          {report.age} Years / {report.sex}
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            {report.test_category}
                          </Badge>
                        </td>
                        <td className="p-4 text-gray-700 text-sm">
                          {format(new Date(report.report_date), 'dd MMM yyyy, hh:mm a')}
                        </td>
                        <td className="p-4">
                          <Badge className={`${statusColors[report.status]} border`}>
                            {report.status}
                          </Badge>
                        </td>
                        <td className="p-4 text-center">
                          <Link to={`${createPageUrl('ReportView')}?id=${report.id}`}>
                            <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-800 hover:bg-blue-50">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}