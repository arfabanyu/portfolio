import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function displayText() {
  return cn('text-primary font-display');
}

export function accentText() {
  return cn('text-primary font-accent');
}

export function getRepos() {
  return new Promise(async (resolve) => {
    const res = await fetch(
      'https://api.github.com/users/arfabanyu/repos?per_page=100&sort=pushed&visibility=public',
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_PERSONAL_ACCESS_TOKEN}`,
          Accept: 'application/vnd.github+json',
        },
      },
    );
    resolve(await res.json());
  });
}

export const formatDate = (date: Date) =>
  Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    month: 'short',
    year: 'numeric',
  }).format(date);

export const formatDateRange = (
  started: string,
  ended?: string,
  isOnGoing = false,
) => {
  const startDate = new Date(`${started}-01T00:00:00+07:00`);
  const endDate = ended ? new Date(`${ended}-01T00:00:00+07:00`) : undefined;

  const monthFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    month: 'short',
  });

  const startMonth = monthFormatter.format(startDate);
  const startYear = startDate.getFullYear();

  if (isOnGoing) {
    return `${startMonth} ${startYear} - Present`;
  }

  if (!endDate) {
    return formatDate(startDate);
  }

  const endMonth = monthFormatter.format(endDate);
  const endYear = endDate.getFullYear();

  if (startYear === endYear && startDate.getMonth() === endDate.getMonth()) {
    return `${startMonth} ${startYear}`;
  }

  if (startYear === endYear) {
    return `${startMonth} - ${endMonth} ${endYear}`;
  }

  return `${startMonth} ${startYear} - ${endMonth} ${endYear}`;
};

export const getVideoSrc = (id: number) => `/projects/${id}/video.webm`;
export const getThumbnailSrc = (id: number) => `/projects/${id}/thumbnail.png`;
