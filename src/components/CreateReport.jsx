import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Plus, Trash2, Save } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function CreateReport() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    case_id: `GC${Date.now()}`,
    patient_name: '',
    sex: 'Male',
    age: '',
    birthday: '',
    mobile: '',
    passport: '',
    sample_type: 'SERUM',
    ref_by: '',
    ref_id: '',
    registration_date: new Date().toISOString(),
    sample_date: new Date().toISOString(),
    report_date: new Date().toISOString(),
    patient_location: 'non GC',
    billing_location: 'SHREEJI LABORATORY ( LIMBASI )',
    test_category: 'Thyroid Function Test',
    test_results: [{ parameter: '', result: '', unit: '', reference_range: '', method: '' }],
    interpretation: '',
    processing_branch: '27/28, Vishwamitra, Opp. Kalupur Bank, S.P. Stadium Rd, Near Golden Triangle, Ahmedabad-380014',
    pathologist_name: 'Dr. Sheetal Barai',
    pathologist_credentials: 'M.D.(Path.) (G-15476)',
    status: 'completed'
  });

  const createReportMutation = useMutation({
    mutationFn: (data) => base44.entities.LabReport.create(data),
    onSuccess: (newReport) => {
      queryClient.invalidateQueries(['reports']);
      navigate(createPageUrl(`ReportView?id=${newReport.id}`));
    }
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTestResultChange = (index, field, value) => {
    const newResults = [...formData.test_results];
    newResults[index][field] = value;
    setFormData(prev => ({ ...prev, test_results: newResults }));
  };

  const addTestResult = () => {
    setFormData(prev => ({
      ...prev,
      test_results: [...prev.test_results, { parameter: '', result: '', unit: '', reference_range: '', method: '' }]
    }));
  };

  const removeTestResult = (index) => {
    setFormData(prev => ({
      ...prev,
      test_results: prev.test_results.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createReportMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to={createPageUrl('Reports')}>
            <Button variant="ghost" size="icon" className="hover:bg-white">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Create New Report</h1>
            <p className="text-gray-600">Fill in the patient and test details</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Patient Information */}
          <Card className="mb-6 shadow-lg bg-white">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 border-b">
              <CardTitle>Patient Information</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <Label htmlFor="patient_name">Patient Name *</Label>
                  <Input
                    id="patient_name"
                    value={formData.patient_name}
                    onChange={(e) => handleInputChange('patient_name', e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="case_id">Case ID *</Label>
                  <Input
                    id="case_id"
                    value={formData.case_id}
                    onChange={(e) => handleInputChange('case_id', e.target.value)}
                    required
                    className="mt-1 font-mono"
                  />
                </div>
                <div>
                  <Label htmlFor="age">Age (Years) *</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <Label htmlFor="sex">Sex *</Label>
                  <Select value={formData.sex} onValueChange={(value) => handleInputChange('sex', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="birthday">Birthday</Label>
                  <Input
                    id="birthday"
                    value={formData.birthday}
                    onChange={(e) => handleInputChange('birthday', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="mobile">Mobile</Label>
                  <Input
                    id="mobile"
                    value={formData.mobile}
                    onChange={(e) => handleInputChange('mobile', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sample Information */}
          <Card className="mb-6 shadow-lg bg-white">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 border-b">
              <CardTitle>Sample & Test Information</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="sample_type">Sample Type *</Label>
                  <Select value={formData.sample_type} onValueChange={(value) => handleInputChange('sample_type', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SERUM">SERUM</SelectItem>
                      <SelectItem value="EDTA Sample">EDTA Sample</SelectItem>
                      <SelectItem value="Plasma">Plasma</SelectItem>
                      <SelectItem value="Whole Blood">Whole Blood</SelectItem>
                      <SelectItem value="Urine">Urine</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="test_category">Test Category *</Label>
                  <Select value={formData.test_category} onValueChange={(value) => handleInputChange('test_category', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Thyroid Function Test">Thyroid Function Test</SelectItem>
                      <SelectItem value="Immunoassay">Immunoassay</SelectItem>
                      <SelectItem value="HbA1c">HbA1c</SelectItem>
                      <SelectItem value="Lipid Profile">Lipid Profile</SelectItem>
                      <SelectItem value="Liver Function">Liver Function</SelectItem>
                      <SelectItem value="Kidney Function">Kidney Function</SelectItem>
                      <SelectItem value="Complete Blood Count">Complete Blood Count</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="ref_by">Referred By</Label>
                  <Input
                    id="ref_by"
                    value={formData.ref_by}
                    onChange={(e) => handleInputChange('ref_by', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="billing_location">Billing Location</Label>
                  <Input
                    id="billing_location"
                    value={formData.billing_location}
                    onChange={(e) => handleInputChange('billing_location', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Test Results */}
          <Card className="mb-6 shadow-lg bg-white">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 border-b">
              <div className="flex items-center justify-between">
                <CardTitle>Test Results</CardTitle>
                <Button type="button" onClick={addTestResult} size="sm" variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Result
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {formData.test_results.map((result, index) => (
                <Card key={index} className="border-2 border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="font-semibold text-gray-700">Test #{index + 1}</h4>
                      {formData.test_results.length > 1 && (
                        <Button
                          type="button"
                          onClick={() => removeTestResult(index)}
                          size="sm"
                          variant="ghost"
                          className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <Label>Parameter Name</Label>
                        <Input
                          value={result.parameter}
                          onChange={(e) => handleTestResultChange(index, 'parameter', e.target.value)}
                          placeholder="e.g., T3 (Triiodothyronine)"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label>Result Value</Label>
                        <Input
                          value={result.result}
                          onChange={(e) => handleTestResultChange(index, 'result', e.target.value)}
                          placeholder="e.g., 1.5"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label>Unit</Label>
                        <Input
                          value={result.unit}
                          onChange={(e) => handleTestResultChange(index, 'unit', e.target.value)}
                          placeholder="e.g., ng/dL"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label>Reference Range</Label>
                        <Input
                          value={result.reference_range}
                          onChange={(e) => handleTestResultChange(index, 'reference_range', e.target.value)}
                          placeholder="e.g., 0.8-2.0"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label>Method</Label>
                        <Input
                          value={result.method}
                          onChange={(e) => handleTestResultChange(index, 'method', e.target.value)}
                          placeholder="e.g., Chemiluminescence"
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>

          {/* Interpretation */}
          <Card className="mb-6 shadow-lg bg-white overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 border-b">
              <CardTitle>Interpretation</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Textarea
                value={formData.interpretation}
                onChange={(e) => handleInputChange('interpretation', e.target.value)}
                placeholder="Enter interpretation notes..."
                rows={4}
                className="resize-none"
              />
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end gap-4">
            <Link to={createPageUrl('Reports')}>
              <Button type="button" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                Cancel
              </Button>
            </Link>
            <Button 
              type="submit" 
              disabled={createReportMutation.isPending}
              className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white shadow-lg"
            >
              {createReportMutation.isPending ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-solid border-white border-t-transparent"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  Save Report
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}