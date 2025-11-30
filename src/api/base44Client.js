import { supabase } from './supabaseClient';

// Mock implementation of the base44 client for demonstration purposes
// In a real application, this would connect to an actual API

// Mock data for fallback/reference
/*
const mockReports = [
  {
    id: '1',
    case_id: 'GC123456789',
    patient_name: 'John Doe',
    sex: 'Male',
    age: '35',
    birthday: '1988-05-15',
    mobile: '123-456-7890',
    passport: 'P12345678',
    sample_type: 'SERUM',
    ref_by: 'Dr. Smith',
    ref_id: 'REF001',
    registration_date: '2023-01-15T09:30:00Z',
    sample_date: '2023-01-15T10:00:00Z',
    report_date: '2023-01-16T14:00:00Z',
    patient_location: 'non GC',
    billing_location: 'SHREEJI LABORATORY ( LIMBASI )',
    test_category: 'Thyroid Function Test',
    test_results: [
      {
        parameter: 'T3 (Triiodothyronine)',
        result: '1.5',
        unit: 'ng/dL',
        reference_range: '0.8-2.0',
        method: 'Chemiluminescence'
      },
      {
        parameter: 'T4 (Thyroxine)',
        result: '8.2',
        unit: 'μg/dL',
        reference_range: '4.5-12.0',
        method: 'Chemiluminescence'
      },
      {
        parameter: 'TSH (Thyroid Stimulating Hormone)',
        result: '2.1',
        unit: 'μIU/mL',
        reference_range: '0.4-4.0',
        method: 'Chemiluminescence'
      }
    ],
    interpretation: 'All values are within normal range. No signs of thyroid dysfunction.',
    processing_branch: '27/28, Vishwamitra, Opp. Kalupur Bank, S.P. Stadium Rd, Near Golden Triangle, Ahmedabad-380014',
    pathologist_name: 'Dr. Sheetal Barai',
    pathologist_credentials: 'M.D.(Path.) (G-15476)',
    status: 'completed'
  },
  {
    id: '2',
    case_id: 'GC987654321',
    patient_name: 'Jane Smith',
    sex: 'Female',
    age: '28',
    birthday: '1995-08-22',
    mobile: '098-765-4321',
    passport: 'P98765432',
    sample_type: 'EDTA Sample',
    ref_by: 'Dr. Johnson',
    ref_id: 'REF002',
    registration_date: '2023-01-14T11:15:00Z',
    sample_date: '2023-01-14T11:45:00Z',
    report_date: '2023-01-15T16:30:00Z',
    patient_location: 'non GC',
    billing_location: 'SHREEJI LABORATORY ( LIMBASI )',
    test_category: 'Complete Blood Count',
    test_results: [
      {
        parameter: 'Hemoglobin',
        result: '13.2',
        unit: 'g/dL',
        reference_range: '12.0-16.0',
        method: 'Automated Hematology Analyzer'
      },
      {
        parameter: 'RBC Count',
        result: '4.8',
        unit: 'x10^6/μL',
        reference_range: '4.2-5.9',
        method: 'Automated Hematology Analyzer'
      },
      {
        parameter: 'WBC Count',
        result: '7.5',
        unit: 'x10^3/μL',
        reference_range: '4.0-11.0',
        method: 'Automated Hematology Analyzer'
      }
    ],
    interpretation: 'Normal CBC values. No evidence of anemia or infection.',
    processing_branch: '27/28, Vishwamitra, Opp. Kalupur Bank, S.P. Stadium Rd, Near Golden Triangle, Ahmedabad-380014',
    pathologist_name: 'Dr. Sheetal Barai',
    pathologist_credentials: 'M.D.(Path.) (G-15476)',
    status: 'verified'
  }
];
*/

export const base44 = {
  entities: {
    LabReport: {
      list: async (sortBy = '-created_at') => {
        try {
          const { data, error } = await supabase
            .from('lab_reports')
            .select('*')
            .order('created_at', { ascending: false });

          if (error) throw error;
          return data || [];
        } catch (error) {
          console.error('Error fetching reports:', error);
          return [];
        }
      },
      filter: async (filters) => {
        try {
          let query = supabase.from('lab_reports').select('*');

          // Apply filters
          Object.keys(filters).forEach(key => {
            if (filters[key]) {
              if (key === 'id') {
                // Exact match for ID (bigint)
                query = query.eq(key, filters[key]);
              } else {
                // Partial match for text fields
                query = query.ilike(key, `%${filters[key]}%`);
              }
            }
          });

          const { data, error } = await query;
          if (error) throw error;
          return data || [];
        } catch (error) {
          console.error('Error filtering reports:', error);
          return [];
        }
      },
      create: async (data) => {
        try {
          const { data: newReport, error } = await supabase
            .from('lab_reports')
            .insert([data])
            .select()
            .single();

          if (error) throw error;
          return newReport;
        } catch (error) {
          console.error('Error creating report:', error);
          throw error;
        }
      }
    }
  }
};