/**
 * Presenter Media Manifest
 * Primary Hero portrait: crisp studio three-quarter shot in Midnight Navy with golden rim light.
 */
export interface PresenterVideoSet {
  poster: string;
  idleVideo?: string;
  activeVideo?: string;
}

export const HERO_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/hero-portrait.jpg',
};

export const PROJECTS_PRESENTER_MEDIA: PresenterVideoSet = {
  poster: 'assets/hero-portrait.jpg',
};
