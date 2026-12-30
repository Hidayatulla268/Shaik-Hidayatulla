/**
 * Situational Presenter Media Manifest
 * All clips have the Gemini watermark cleanly removed, audio stripped for reliable autoplay,
 * and color grading matched to the #070709 obsidian + #9B2C2C brick-red studio system.
 */
export interface PresenterVideoSet {
  poster: string;
  idleVideo?: string;
  activeVideo?: string;
  walkVideo?: string;
}

export const HERO_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/shaik-hero.jpg',
  idleVideo: 'assets/hero-intro.mp4',
  activeVideo: 'assets/hero-intro.mp4',
};

export const PROJECTS_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/shaik-about.jpg',
  idleVideo: 'assets/projects-idle.mp4',
  activeVideo: 'assets/projects-gesture.mp4',
  walkVideo: 'assets/projects-gesture-alt.mp4',
};
