export type Experience = {
  id: string;
  role: string;
  organization: string;
  organizationUrl?: string;

  type: 'internship' | 'employment' | 'organization';
  location?: string;
  isOnGoing: boolean;
  date: {
    started: string;
    ended: string;
  };
  description: string;
};
