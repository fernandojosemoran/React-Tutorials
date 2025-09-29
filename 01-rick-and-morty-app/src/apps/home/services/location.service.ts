import Env from '../../shared/constants/env';
import HttpError from '../../shared/errors/httpError';

import type { ILocationService } from '../interfaces/location-service';
import type { Location, LocationResponse } from '../types/location';

class LocationService implements ILocationService {
  private readonly errorReference: string = 'location-service';

  private readonly API_URL: string = Env.API_URL.concat('/location');

  public async getAllLocations(): Promise<Location[]> {
    const response = await fetch(this.API_URL);

    const data: LocationResponse<Location[]> = await response.json();

    if (!response.ok) throw new HttpError(data.error!, this.errorReference);

    return data.results;
  }

  public async getLocationById(id: number): Promise<Location | null> {
    const response = await fetch(this.API_URL.concat(`/${id}`));

    const data: Location = await response.json();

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

  public async createLocation(location: Location): Promise<Location> {
    throw new Error(`La api no permite crear episodios. ${location.name}`);
  }

  public async updateLocation(id: number, location: Location): Promise<Location | null> {
    throw new Error(`La api no permite actualizar episodios. ${id}/${location.name}`);
  }

  public async deleteLocation(id: number): Promise<boolean> {
    throw new Error(`La api no permite eliminar personajes. ${id}`);
  }

  public async searchLocations(query: string): Promise<Location[]> {
    const response = await fetch(this.API_URL.concat('/?name=', query, '&status=alive'));

    const data: LocationResponse<Location[]> = await response.json();

    if (!response.ok && response.status !== 404)
      throw new HttpError(
        'Lo siento algo salio mal con la solicitud del personaje.',
        this.errorReference,
        'InternalServerError'
      );

    if (response.status === 404)
      throw new HttpError('El personaje no fue encontrado.', this.errorReference);

    return data.results;
  }
}

export default LocationService;
