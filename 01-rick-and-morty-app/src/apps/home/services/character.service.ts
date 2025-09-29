import Env from '../../shared/constants/env';
import HttpError from '../../shared/errors/httpError';

import type { ICharacterService } from '../interfaces/character-service';
import type { Character, CharacterResponse } from '../types/character';

class CharacterService implements ICharacterService {
  private readonly errorReference: string = 'character-service';

  private readonly API_URL: string = Env.API_URL.concat('/character');

  public async getAllCharacters(): Promise<Character[]> {
    const response = await fetch(this.API_URL);

    const data: CharacterResponse<Character[]> = await response.json();

    if (!response.ok) throw new HttpError(data.error!, this.errorReference);

    return data.results;
  }

  public async getCharacterById(id: number): Promise<Character | null> {
    const response = await fetch(this.API_URL.concat(`/${id}`));

    const data: Character = await response.json();

    if (!response.ok && response.status !== 404)
      throw new HttpError(
        'Lo siento algo salio mal con la solicitud del personaje.',
        this.errorReference,
        'InternalServerError'
      );
    if (response.status === 404)
      throw new HttpError('El personaje no fue encontrado.', this.errorReference);

    return data;
  }

  public async createCharacter(character: Character): Promise<Character> {
    throw new Error(`La api no permite crear personajes. ${character.name}`);
  }

  public async updateCharacter(
    id: number,
    character: Character
  ): Promise<Character | null> {
    throw new Error(`La api no permite actualizar personajes. ${id}/${character.name}`);
  }

  public async deleteCharacter(id: number): Promise<boolean> {
    throw new Error(`La api no permite eliminar personajes. ${id}`);
  }

  public async searchCharacters(query: string): Promise<Character[]> {
    const response = await fetch(this.API_URL.concat('/?name=', query, '&status=alive'));

    const data: CharacterResponse<Character[]> = await response.json();

    if (!response.ok && response.status !== 404)
      throw new HttpError(
        'Lo siento algo salio mal con la solicitud del personaje.',
        this.errorReference,
        'InternalServerError'
      );

    if (response.status === 404)
      throw new HttpError(
        'El personaje no fue encontrado.',
        this.errorReference,
        'NotFound'
      );

    return data.results;
  }
}

export default CharacterService;
