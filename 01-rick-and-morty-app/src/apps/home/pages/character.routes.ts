import type { RouteObject } from 'react-router';

import CharacterView from './characterView/CharacterView';
import EpisodeView from './episodeView/EpisodeView';

export const characterViewRoute: RouteObject = {
  path: '/view-character/:id',
  Component: CharacterView,
};

export const episodeViewRoute: RouteObject = {
  path: '/episode-view/:id',
  Component: EpisodeView,
};

const characterRoutes: RouteObject[] = [characterViewRoute, episodeViewRoute];

export default characterRoutes;
