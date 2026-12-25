import { getThumbnailSrc, getVideoSrc } from '@/lib/utils';
import { ModifiedRepo } from '@/types/repo.types';

export const selectedRepos: Record<number, ModifiedRepo> = {
  1015474777: {
    displayName: 'Studemon',
    category: 'Web app',
    videoSrc: getVideoSrc(1015474777),
    thumbnailSrc: getThumbnailSrc(1015474777),
    isOnGoing: true,
    date: {
      started: '2025-07',
      ended: '',
    },
  },
  1457621743: {
    displayName: 'Re:lele',
    category: 'Game web',
    videoSrc: getVideoSrc(1457621743),
    thumbnailSrc: getThumbnailSrc(1457621743),
    isOnGoing: false,
    date: {
      started: '2026-11',
      ended: '2026-11',
    },
  },
  // 1167142877: {
  //   displayName: 'Belajr: Cari Partner Belajar',
  //   category: 'Mobile app',
  //   videoSrc: getVideoSrc(1167142877),
  //   thumbnailSrc: getThumbnailSrc(1167142877),
  //   isOnGoing: false,
  //   date: {
  //     started: '2026-02',
  //     ended: '2026-04',
  //   },
  // },
  1048117163: {
    displayName: 'Potator',
    category: 'Web game',
    videoSrc: getVideoSrc(1048117163),
    thumbnailSrc: getThumbnailSrc(1048117163),
    isOnGoing: false,
    date: {
      started: '2025-09',
      ended: '2025-09',
    },
  },
  958647502: {
    displayName: 'Banyu Service',
    category: 'Web page',
    videoSrc: getVideoSrc(958647502),
    thumbnailSrc: getThumbnailSrc(958647502),
    isOnGoing: false,
    date: {
      started: '2025-04',
      ended: '2025-04',
    },
  },
  // 998141063: {
  //   displayName: 'Open Music API V2',
  //   category: 'Api',
  //   videoSrc: getVideoSrc(998141063),
  //   thumbnailSrc: getThumbnailSrc(998141063),
  //   isOnGoing: false,
  //   date: {
  //     started: '2025-04',
  //     ended: '2025-06',
  //   },
  // },
  // 952961007: {
  //   displayName: 'Budgetin',
  //   category: 'Web app',
  //   videoSrc: getVideoSrc(952961007),
  //   thumbnailSrc: getThumbnailSrc(952961007),
  //   isOnGoing: false,
  //   date: {
  //     started: '2025-03',
  //     ended: '2025-04',
  //   },
  // },
  806857534: {
    displayName: 'Uynab AI',
    category: 'Web app',
    videoSrc: getVideoSrc(806857534),
    thumbnailSrc: getThumbnailSrc(806857534),
    isOnGoing: false,
    date: {
      started: '2024-05',
      ended: '2024-06',
    },
  },
  844121154: {
    displayName: 'Gerakan Sekolah Sehat',
    category: 'Web page',
    videoSrc: getVideoSrc(844121154),
    thumbnailSrc: getThumbnailSrc(844121154),
    isOnGoing: false,
    date: {
      started: '2024-08',
      ended: '2024-08',
    },
  },
  804138818: {
    displayName: 'Uynab Anime List V2',
    category: 'Web app',
    videoSrc: getVideoSrc(804138818),
    thumbnailSrc: getThumbnailSrc(804138818),
    isOnGoing: false,
    date: {
      started: '2024-05',
      ended: '2024-06',
    },
  },
  791233266: {
    displayName: 'Birthday Game',
    category: 'Web game',
    videoSrc: getVideoSrc(791233266),
    thumbnailSrc: getThumbnailSrc(791233266),
    isOnGoing: false,
    date: {
      started: '2024-04',
      ended: '2024-04',
    },
  },
};
