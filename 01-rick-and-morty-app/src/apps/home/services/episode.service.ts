import Env from '../../shared/constants/env';
import HttpError from '../../shared/errors/httpError';
import type { IEpisodeService } from '../interfaces/episode-service';
import type { Episode, EpisodeResponse } from '../types/episode';

class EpisodeService implements IEpisodeService {
  private readonly errorReference: string = 'episode-service';

  private readonly API_URL: string = Env.API_URL.concat('/episode');

  public async getAllEpisodes(): Promise<Episode[]> {
    const response = await fetch(this.API_URL);

    const data: EpisodeResponse<Episode[]> = await response.json();

    if (!response.ok && response.status !== 404)
      throw new HttpError(
        'Lo siento algo salio mal con la solicitud del episodio.',
        this.errorReference,
        'InternalServerError'
      );

    if (response.status === 404)
      throw new HttpError('El episodio no fue encontrado.', this.errorReference);

    return data.results;
  }

  public async getEpisodeById(id: number): Promise<Episode | null> {
    const response = await fetch(this.API_URL.concat(`/${id}`));

    const data: Episode = await response.json();

    if (!response.ok && response.status !== 404)
      throw new HttpError(
        'Lo siento algo salio mal con la solicitud del episodio.',
        this.errorReference,
        'InternalServerError'
      );

    if (response.status === 404)
      throw new HttpError('El episodio no fue encontrado.', this.errorReference);

    return data;
  }

  public async createEpisode(episode: Episode): Promise<Episode> {
    throw new Error(`La api no permite crear episodios. ${episode.name}`);
  }

  public async updateEpisode(id: number, episode: Episode): Promise<Episode | null> {
    throw new Error(`La api no permite actualizar episodios. ${id}/${episode.name}`);
  }

  public async deleteEpisode(id: number): Promise<boolean> {
    throw new Error(`La api no permite eliminar personajes. ${id}`);
  }

  public async searchEpisodes(query: string): Promise<Episode[]> {
    const response = await fetch(this.API_URL.concat('/?name=', query, '&status=alive'));

    const data: EpisodeResponse<Episode[]> = await response.json();

    if (!response.ok && response.status !== 404)
      throw new HttpError(
        'Lo siento algo salio mal con la solicitud del episodio.',
        this.errorReference,
        'InternalServerError'
      );

    if (response.status === 404)
      throw new HttpError('El episodio no fue encontrado.', this.errorReference);

    return data.results;
  }
}

export default EpisodeService;
