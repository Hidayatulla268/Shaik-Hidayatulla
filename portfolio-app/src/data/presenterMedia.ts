/**
 * Situational Presenter Media Manifest
 * Currently displaying the new Midnight Navy (#0F172A) & Champagne Gold (#D4AF37)
 * executive studio portrait (`hero-navy-a.jpg`) with zero mismatched brick-red video clips.
 *
 * When you generate a matching Midnight Navy .mp4 in Google Flow using
 * `assets/hero-navy-a.jpg` (start) and `assets/hero-navy-a.jpg` or `assets/hero-navy-b.jpg` (end),
 * drop it into `portfolio-app/public/assets/hero-navy-intro.mp4` and uncomment below.
 */
export interface PresenterVideoSet {
  poster: string;
  idleVideo?: string;
  activeVideo?: string;
}

export const HERO_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/hero-navy-a.jpg',
  // idleVideo: 'assets/hero-navy-idle.mp4',
  // activeVideo: 'assets/hero-navy-intro.mp4',
};

export const PROJECTS_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/hero-navy-b.jpg',
};
