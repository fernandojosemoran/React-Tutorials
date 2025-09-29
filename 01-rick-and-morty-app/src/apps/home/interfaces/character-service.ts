/* eslint-disable no-unused-vars */
import type { Character } from '../types/character';

export interface ICharacterService {
  getAllCharacters(): Promise<Character[]>;
  getCharacterById(id: number): Promise<Character | null>;
  createCharacter(character: Character): Promise<Character>;
  updateCharacter(id: number, character: Character): Promise<Character | null>;
  deleteCharacter(id: number): Promise<boolean>;
  searchCharacters(query: string): Promise<Character[]>;
}
