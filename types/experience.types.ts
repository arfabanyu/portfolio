export type Experience = {
  id: string;
  role: string;
  organization: string;
  organizationUrl?: string;

  type: 'internship' | 'employment' | 'organization';
  location?: string;

  startDate: string;
  endDate: string | null;
  description: string;
};
