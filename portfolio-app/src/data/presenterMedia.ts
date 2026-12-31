/**
 * Presenter Media Manifest
 * `hero-gold-intro.mp4`: watermark-free, Midnight Navy & Champagne Gold intro clip
 * paired with exact pixel-matched smiling resting frame `hero-gold-poster.jpg`.
 */
export interface PresenterVideoSet {
  poster: string;
  idleVideo?: string;
  activeVideo?: string;
}

export const HERO_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/hero-gold-poster.jpg',
  idleVideo: 'assets/hero-gold-intro.mp4',
  activeVideo: 'assets/hero-gold-intro.mp4',
};

export const PROJECTS_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/hero-gold-poster.jpg',
};
