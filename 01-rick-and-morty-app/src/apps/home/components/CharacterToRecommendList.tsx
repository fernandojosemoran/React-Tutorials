import type { Character } from '../types/character';

import { Link } from 'react-router';
import { characterViewRoute } from '../pages/character.routes';
import { Box, Container, Skeleton, Typography } from '@mui/material';

type CharacterToRecommendListProps = {
  characters: Array<Character>;
  title: string;
  subtitle: string;
  isPending?: boolean;
};

function CharacterToRecommendList({
  characters,
  subtitle,
  title,
  isPending = false,
}: CharacterToRecommendListProps): React.ReactElement {
  return (
    <>
      {characters.length > 0 && (
        <Container sx={{ marginY: '5em' }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 5,
            }}
          >
            <Box>
              <Typography variant="h2" fontSize={40} color="textPrimary">
                {title}
              </Typography>
              <Typography color="textSecondary">{subtitle}</Typography>
            </Box>

            <Box
              sx={{
                display: 'flex',
                gap: 5,
                overflowX: 'auto',
                marginBottom: 15,
                overflow: 'auto',
                scrollbarWidth: 'none',
                MsOverflowStyle: 'none',
                '&::-webkit-scrollbar': { display: 'none' },
              }}
            >
              {isPending
                ? Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton
                      key={index}
                      variant="rectangular"
                      color="white"
                      width={200}
                      height={200}
                      sx={{
                        bgcolor: 'skyBlue.900',
                        opacity: 0.7,
                      }}
                    />
                  ))
                : characters.map((chr) => (
                    <Link
                      viewTransition
                      key={chr.name.concat('-', chr.id.toString())}
                      to={characterViewRoute.path!.replace(':id', chr.id.toString())}
                    >
                      <picture>
                        <img
                          style={{ width: 200, height: 200, objectFit: 'cover' }}
                          src={chr.image}
                          alt={chr.name.concat(' character')}
                        />
                      </picture>
                    </Link>
                  ))}
            </Box>
          </Box>
        </Container>
      )}
    </>
  );
}

export default CharacterToRecommendList;
