import type { Character } from '../../types/character';
import type { Episode } from '../../types/episode';
import type HttpError from '../../../shared/errors/httpError';

import { useEffect, useState, useTransition } from 'react';
import { useNavigate, useParams } from 'react-router';
import { rootRoute } from '../../../../routes';
import { Box, CircularProgress, Container, styled, Typography } from '@mui/material';

import CharacterToRecommendList from '../../components/CharacterToRecommendList';
import EpisodeService from '../../services/episode.service';
import Error404 from '../../../shared/components/errors/Error404/Error404';
import CharacterService from '../../services/character.service';

const episodeService: EpisodeService = new EpisodeService();
const characterService: CharacterService = new CharacterService();

const TextStyled = styled('div')(({ theme }) => ({
  color: theme.palette.text.primary,
}));

function EpisodeView(): React.ReactElement {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [isPendingEpisode, startTransitionEpisode] = useTransition();
  const [isPendingCharacters, startTransitionCharacters] = useTransition();
  const [episodeError, setEpisodeError] = useState<string>('');
  const [charactersError, setCharactersError] = useState<string>('');
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [characters, setCharacters] = useState<Character[] | []>([]);

  const getEpisode = (): void => {
    ((): unknown => (!id || isNaN(+id)) && navigate(rootRoute.path!))();

    startTransitionEpisode(async () => {
      try {
        const response = await episodeService.getEpisodeById(+id);

        if (!response) return;

        setEpisode(response);
      } catch (error) {
        const err: HttpError = error as HttpError;
        setEpisodeError(err.message);
        console.error(err);
      }
    });
  };

  useEffect(getEpisode, [id]);

  const getCharacterLinkToEpisode = (): void => {
    const characterIds =
      episode?.characters.map((chr) => chr.split('/').at(-1) ?? '').filter(Boolean) ?? [];

    if (characterIds.length === 0) {
      setCharacters([]);
      return;
    }

    startTransitionCharacters(async () => {
      try {
        const characterPromises = characterIds.map(async (id) => {
          if (isNaN(+id)) return null;
          return characterService.getCharacterById(+id);
        });

        const loadedCharacters = (await Promise.all(characterPromises)).filter(
          Boolean
        ) as Character[];
        setCharacters(loadedCharacters);
      } catch (error) {
        const err: HttpError = error as HttpError;
        setCharactersError(err.message);
        console.error(err);
      }
    });
  };

  useEffect(getCharacterLinkToEpisode, [episode]);

  const charactersLinkToEpisodeNode = !charactersError && (
    <CharacterToRecommendList
      characters={characters}
      title="Personajes relacionados con el episodio"
      subtitle={`Total / ${characters.length}`}
      isPending={isPendingCharacters}
    />
  );

  if (episodeError) return <Error404 />;

  if (isPendingEpisode)
    return (
      <Box
        display="flex"
        height="100vh"
        width="100%"
        alignItems="center"
        justifyContent="center"
      >
        <CircularProgress size={150} />
      </Box>
    );

  if (episode)
    return (
      <TextStyled>
        <Container>
          <Box display="flex" flexDirection="column" gap={5}>
            <Typography color="textPrimary" variant="h1">
              {episode?.name}
            </Typography>
            <Box display="flex" flexDirection="column" gap={2}>
              <Box>
                <Typography variant="h2" fontSize={40} color="textPrimary">
                  Fecha de estreno
                </Typography>
                <Typography color="textSecondary">{episode?.air_date}</Typography>
              </Box>
              <Box>
                <Typography variant="h2" fontSize={40} color="textPrimary">
                  Fecha de creacion
                </Typography>
                <Typography color="textSecondary">
                  {new Date(episode?.created).toDateString()}
                </Typography>
              </Box>
            </Box>
          </Box>
          {charactersLinkToEpisodeNode}
        </Container>
      </TextStyled>
    );

  return <></>;
}

export default EpisodeView;
