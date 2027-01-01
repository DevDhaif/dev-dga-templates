import fort from '@/assets/founding-day/photo-fort.webp';
import fortMobile from '@/assets/founding-day/photo-fort-mobile.webp';
import henna from '@/assets/founding-day/photo-henna.webp';
import hennaMobile from '@/assets/founding-day/photo-henna-mobile.webp';
import man from '@/assets/founding-day/photo-man.webp';
import manMobile from '@/assets/founding-day/photo-man-mobile.webp';
import palms from '@/assets/founding-day/photo-palms.webp';
import palmsMobile from '@/assets/founding-day/photo-palms-mobile.webp';
import riders from '@/assets/founding-day/photo-riders.webp';
import ridersMobile from '@/assets/founding-day/photo-riders-mobile.webp';
import walls from '@/assets/founding-day/photo-walls.webp';
import wallsMobile from '@/assets/founding-day/photo-walls-mobile.webp';

const PHOTOS = {
  man: { desktop: man, mobile: manMobile },
  fort: { desktop: fort, mobile: fortMobile },
  henna: { desktop: henna, mobile: hennaMobile },
  riders: { desktop: riders, mobile: ridersMobile },
  walls: { desktop: walls, mobile: wallsMobile },
  palms: { desktop: palms, mobile: palmsMobile },
};

type PhotoKey = keyof typeof PHOTOS;

const withKey = (key: PhotoKey) => ({ key, ...PHOTOS[key] });

export const SEPIA_PHOTOS = (['man', 'fort', 'henna', 'riders'] as const).map(withKey);
export const COLOR_PHOTOS = (['man', 'walls', 'palms', 'fort'] as const).map(withKey);
