/**
 * Situational Presenter Media Manifest
 * Uses pixel-matched poster frames extracted directly from the cleaned clips
 * so load -> play -> 2-min pause transitions have zero visual jump.
 */
export interface PresenterVideoSet {
  poster: string;
  idleVideo?: string;
  activeVideo?: string;
}

export const HERO_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/hero-poster.jpg',
  idleVideo: 'assets/hero-intro.mp4',
  activeVideo: 'assets/hero-intro.mp4',
};

export const PROJECTS_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/projects-poster.jpg',
  idleVideo: 'assets/projects-idle.mp4',
  activeVideo: 'assets/projects-gesture.mp4',
};
