import './HomePage.css';

import type { JSX } from '@emotion/react/jsx-runtime';

import { useContext, useEffect, useState, useTransition } from 'react';
import { Alert, Box, Typography } from '@mui/material';

import CircularProgress from '@mui/material/CircularProgress';

import Filter from '../../../shared/components/Filter';
import CharacterService from '../../services/character.service';
import characterContext from '../../providers/character/character-context';
import useCharacterFilter from '../../hooks/useCharacterFilter';
import useDebounce from '../../../shared/hooks/useDebounce';
import CharactersGridList from '../../components/CharactersGridList';
import useCharacterCache from '../../hooks/useCharacterCache';
import type HttpError from '../../../shared/errors/httpError';

const characterService: CharacterService = new CharacterService();

function HomePage(): React.ReactElement {
  const { characterDispatch, charactersState } = useContext(characterContext);
  const { debounce } = useDebounce({ delay: 400 });

  const [isPending, transition] = useTransition();
  const [error, setError] = useState<string | undefined>();

  const {
    setCharacters,
    term,
    characters,
    handlerOnComboBoxChange,
    handlerOnTextInputChange,
    setTerm,
  } = useCharacterFilter({ characterDispatch });

  const [getCharactersCaching, addCharacterCaching] = useCharacterCache({
    setTerm,
    setCharacters,
  });

  useEffect(getCharactersCaching, []);

  const makeRequest = async (): Promise<void> => {
    try {
      const data = await characterService.searchCharacters(term);
      setCharacters(data);
      characterDispatch({ type: 'ADD', payload: data });
      addCharacterCaching(data, term);
    } catch (error) {
      const err: HttpError = error as HttpError;
      console.log(err);
      setError(err.message);
    }
  };

  const updateCharacter = (): void => {
    if (term === '') {
      addCharacterCaching([], term);
      return;
    }

    characterDispatch({ type: 'SEARCH', payload: term });

    if (charactersState.searched.length !== 0) {
      addCharacterCaching(charactersState.searched, term);
      return setCharacters(charactersState.searched);
    }

    transition(makeRequest);
  };

  useEffect(() => debounce((): void => updateCharacter()), [term]);

  const filter: JSX.Element = (
    <Filter
      text={term}
      placeholder="Buscar..."
      width={300}
      options={Array.from(new Set(characters?.map((chr) => chr.name) ?? []))}
      textChangeEvent={handlerOnTextInputChange}
      comboBoxChangeEvent={handlerOnComboBoxChange}
    />
  );

  const title: JSX.Element = (
    <Box marginBottom={15} textAlign="center">
      <Typography sx={{ fontWeight: 400 }} color="textPrimary" variant="h1" fontSize={40}>
        Buscador
      </Typography>
      <Typography
        sx={({ palette }) => ({ color: palette.primary.dark, fontWeight: 800 })}
        variant="h2"
        fontSize={40}
      >
        Rick And Morty
      </Typography>
    </Box>
  );

  if (isPending)
    return (
      <>
        {title}
        {filter}
        <div className="character__data">
          <CircularProgress size={100} />
        </div>
      </>
    );

  if (error?.length === 0)
    return (
      <>
        {title}
        {filter}
        <Alert variant="filled" color="error" severity="error">
          {error}
        </Alert>
      </>
    );

  return (
    !isPending && (
      <>
        {title}
        {filter}
        <div className="character__data">
          <div className="character-card__list">
            <CharactersGridList
              characters={characters}
              count={charactersState.all.length}
            />
          </div>
        </div>
      </>
    )
  );
}

export default HomePage;
