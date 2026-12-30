/**
 * Situational Presenter Media Manifest
 * ------------------------------------
 * CSS/JS alone cannot make a static JPEG realistically blink, walk, or gesture with hands.
 * Once real AI-generated or recorded MP4/WebM clips are placed inside `public/assets/` (and `assets/`),
 * simply set the matching clip path below (e.g. 'assets/hero-idle.mp4') and rebuild — the site will
 * automatically cross-fade between idle, intro-speaking, walking, and gesturing states with zero flicker.
 */
export interface PresenterVideoSet {
  poster: string;
  idleVideo?: string;      // Calm looping breathing + natural eye blinks
  activeVideo?: string;    // Hero: speaking/gesturing during "Play Intro" | Projects: gesturing toward card
  walkVideo?: string;      // Projects: short entrance / step-shift clip
}

export const HERO_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/shaik-hero.jpg',
  // Uncomment after placing clips in assets/
  // idleVideo: 'assets/hero-idle.mp4',
  // activeVideo: 'assets/hero-intro.mp4',
};

export const PROJECTS_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/shaik-about.jpg',
  // Uncomment after placing clips in assets/
  // idleVideo: 'assets/projects-idle.mp4',
  // activeVideo: 'assets/projects-gesture.mp4',
  // walkVideo: 'assets/projects-walk.mp4',
};
