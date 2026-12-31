/**
 * Presenter Media Manifest
 * Using the new classic straight-on Midnight Navy (#0F172A) & Champagne Gold (#D4AF37)
 * executive leadership headshot (`hero-leadership.jpg`).
 *
 * When you generate a calm looping .mp4 in Google Flow using `assets/hero-leadership.jpg`
 * as both Start & End frame, upload it in chat to wire up & remove any watermark.
 */
export interface PresenterVideoSet {
  poster: string;
  idleVideo?: string;
  activeVideo?: string;
}

export const HERO_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/hero-leadership.jpg',
  // idleVideo: 'assets/hero-leadership-idle.mp4',
  // activeVideo: 'assets/hero-leadership-intro.mp4',
};

export const PROJECTS_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/hero-leadership.jpg',
};
