import { Box, CircularProgress, Container, Typography } from '@mui/material';

import { useParams } from 'react-router';
import { useContext, useEffect } from 'react';

import Error404 from '../../../shared/components/errors/Error404/Error404';
import characterViewContext from '../../providers/characterView/manageCharacterViewStates/ManageCharacterViewStatesContext';
import useRequestByCharacterAndEpisodes from '../../hooks/useRequestByCharacterAndEpisodes';
import EpisodeList from '../../components/EpisodeList';
import CharacterToRecommendList from '../../components/CharacterToRecommendList';
import CharacterDetailCard from '../../components/CharacterDetailCard';

const isPendingCharacterNode = (
  <Box
    display="flex"
    height="100vh"
    width="100%"
    alignItems="center"
    justifyContent="center"
  >
    <CircularProgress size={100} />
  </Box>
);

function CharacterView(): React.ReactNode {
  const { id } = useParams<{ id: string }>();

  const {
    isPendingCharacter,
    isPendingEpisodes,
    character,
    characterError,
    recommendedCharacters,
    episodes,
  } = useContext(characterViewContext);

  const { getCharacterById, getRecommendedCharacters, getEpisodes } =
    useRequestByCharacterAndEpisodes();

  useEffect(() => getCharacterById(+(id ?? '')), [id]);

  useEffect(getRecommendedCharacters, [character]);

  useEffect(getEpisodes, [character]);

  if (characterError) return <Error404 />;

  if (isPendingCharacter) return isPendingCharacterNode;

  if (character)
    return (
      <>
        <Container
          sx={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: 10,
            gap: 20,
          }}
        >
          <CharacterDetailCard character={character}>
            <Typography color="textSecondary">
              Rick and Morty is an American adult animated science fiction sitcom created
              by Justin Roiland and Dan Harmon for Cartoon Network's nighttime programming
              block Adult Swim. The series follows the misadventures of Rick Sanchez, a
              cynical mad scientist, and his good-hearted but fretful grandson Morty
              Smith, who split their time between domestic life and interdimensional
              adventures that take place across an infinite number of realities, often
              traveling to other planets and dimensions through portals and on Rick's
              flying saucer.
            </Typography>
            <EpisodeList
              episodes={episodes}
              title="Episodios"
              subtitle={`Total / ${character.episode.length}`}
              isPendingEpisodes={isPendingEpisodes}
            />
          </CharacterDetailCard>
        </Container>

        <CharacterToRecommendList
          characters={recommendedCharacters}
          title="Recomendaciones"
          subtitle={`Total / ${recommendedCharacters.length}`}
        />
      </>
    );
}

export default CharacterView;
