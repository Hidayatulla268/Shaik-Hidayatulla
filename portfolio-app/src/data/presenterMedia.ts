/**
 * Presenter Media Manifest — Using Shaik's real, untouched photograph (`shaik-real.jpg`).
 */
export interface PresenterVideoSet {
  poster: string;
  idleVideo?: string;
  activeVideo?: string;
}

export const HERO_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/shaik-real.jpg',
};

export const PROJECTS_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/shaik-real.jpg',
};
