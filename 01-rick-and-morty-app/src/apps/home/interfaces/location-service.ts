/* eslint-disable no-unused-vars */
import type { Location } from '../types/location';

export interface ILocationService {
  getAllLocations(): Promise<Location[]>;
  getLocationById(id: number): Promise<Location | null>;
  createLocation(location: Location): Promise<Location>;
  updateLocation(id: number, location: Location): Promise<Location | null>;
  deleteLocation(id: number): Promise<boolean>;
  searchLocations(query: string): Promise<Location[]>;
}
