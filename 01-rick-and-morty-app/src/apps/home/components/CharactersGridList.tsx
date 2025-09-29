import type { Character } from '../types/character';

import { Container, Grid } from '@mui/material';
import { Link } from 'react-router';
import { characterViewRoute } from '../pages/character.routes';

import CharacterCard from './CharacterCard';

type CharactersGridListParams = {
  characters: Character[];
  count: number;
};

function CharactersGridList(props: CharactersGridListParams): React.ReactElement {
  return (
    <Container>
      <Grid container spacing={{ xs: 1, sm: 1, md: 2, lg: 3, xl: 4 }} gap={2}>
        {props.characters?.map((character, index) => (
          <Grid
            key={`${character.id}-${index}`}
            size={{ sm: 12, md: 6, xs: 12, lg: 4, xl: 3 }}
            alignItems="center"
          >
            <Link
              style={{ textDecoration: 'none' }}
              viewTransition
              to={characterViewRoute.path!.replace(':id', character.id.toString())}
            >
              <CharacterCard img={character.image} name={character.name} />
            </Link>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default CharactersGridList;
