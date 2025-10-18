export interface User {
  id: string;
  name: string;
  role: 'student' | 'recruiter';
  companyId?: string;
}

export interface Company {
  id:string;
  name: string;
  logoUrl: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  company: Company;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  companyLogoUrl: string;
  user: {
    id: string;
    name: string;
  };
  resumeUrl: string; // This would be a URL to Supabase storage
  resumeContent: string; // For mock purposes, we'll store the content directly
  status: 'Submitted' | 'Under Review' | 'Rejected';
}

export interface ResumeAnalysis {
    summary: string;
    strengths: string[];
    weaknesses: string[];
    matchPercentage: number;
}
