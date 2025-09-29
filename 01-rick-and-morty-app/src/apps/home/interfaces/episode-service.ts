/* eslint-disable no-unused-vars */

import type { Episode } from '../types/episode';

export interface IEpisodeService {
  getAllEpisodes(): Promise<Episode[]>;
  getEpisodeById(id: number): Promise<Episode | null>;
  createEpisode(episode: Episode): Promise<Episode>;
  updateEpisode(id: number, episode: Episode): Promise<Episode | null>;
  deleteEpisode(id: number): Promise<boolean>;
  searchEpisodes(query: string): Promise<Episode[]>;
}
