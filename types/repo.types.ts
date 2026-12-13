export type Repo = {
  id: number;
  name: string;
  description: string;
  html_url: string;
  has_pages: boolean;
  homepage: string;
  language: string[];
  stargazers_count: number;
  updated_at: string;
} & ModifiedRepo;

export type ModifiedRepo = {
  displayName: string;
  category: string;
  videoSrc: string;
  thumbnailSrc: string;
  isOnGoing: boolean;
  date: {
    // MM-DD-YYYY
    started: string;
    ended: string;
  };
};
