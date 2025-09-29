import type { Character } from '../types/character';

import {
  Chip,
  Typography,
  Box,
  Card,
  CardContent,
  CardMedia,
  styled,
  type Theme,
  type SxProps,
  useTheme,
} from '@mui/material';

import FavoriteIcon from '@mui/icons-material/Favorite';
import AlienIcon from '../../shared/components/icons/alien-icon/AlienIcon';
import ManIcon from '@mui/icons-material/Man';
import LocationSearchingIcon from '@mui/icons-material/LocationSearching';
import WomanIcon from '@mui/icons-material/Woman';
import LinkIcon from '@mui/icons-material/Link';

const CardStyleComponent = styled('div')(() => ({
  backgroundColor: 'transparent',
  width: '100%',
  maxWidth: 1000,
  margin: '0 auto',
}));

const chipListStyle: SxProps<Theme> = {
  overflowX: 'auto',
  scrollbarWidth: 'none',
  MsOverflowStyle: 'none',
  '&::-webkit-scrollbar': { display: 'none' },
};

type CharacterDetailCardProps = {
  character: Character;
  children: React.ReactNode;
  enabledDetailIsHuman?: boolean;
  enabledDetailIsAlive?: boolean;
  enabledDetailGender?: boolean;
  enabledDetailOrigin?: boolean;
  enabledDetailLocation?: boolean;
};

const CharacterDetailCard = ({
  children,
  character,
  enabledDetailGender = true,
  enabledDetailIsAlive = true,
  enabledDetailIsHuman = true,
  enabledDetailLocation = true,
  enabledDetailOrigin = true,
}: CharacterDetailCardProps): React.ReactElement => {
  const theme = useTheme();

  const isLiveCharacterChip = enabledDetailIsAlive && (
    <Chip
      sx={{ color: theme.palette.text.secondary }}
      label={character.status === 'Alive' ? 'Live' : 'Dead'}
      icon={<FavoriteIcon color="primary" />}
    />
  );

  const indicateEpisodeChip = enabledDetailOrigin && (
    <Chip
      sx={{ color: theme.palette.text.secondary }}
      label={`Episodes / ${character.episode.length}`}
      icon={<LinkIcon color="primary" />}
    />
  );

  const isHumanaCharacterChip =
    enabledDetailIsHuman &&
    (character.species === 'Human' ? (
      <Chip
        sx={{ color: theme.palette.text.secondary }}
        label="Human"
        icon={<ManIcon color="primary" />}
      />
    ) : (
      <Chip
        sx={{ color: theme.palette.text.secondary }}
        label="Alien"
        icon={<AlienIcon color={theme.palette.primary.dark} />}
      />
    ));

  const genderChip =
    enabledDetailGender &&
    (character.gender === 'Female' ? (
      <Chip
        sx={{ color: theme.palette.text.secondary }}
        label="Woman"
        icon={<WomanIcon color="primary" />}
      />
    ) : (
      <Chip
        sx={{ color: theme.palette.text.secondary }}
        label="Man"
        icon={<ManIcon color="primary" />}
      />
    ));

  const locationChip = enabledDetailLocation && (
    <Chip
      sx={{ color: theme.palette.text.secondary }}
      label={character.location.name}
      icon={<LocationSearchingIcon color="primary" />}
    />
  );

  return (
    <CardStyleComponent>
      <Card
        sx={{
          backgroundColor: 'transparent',
          boxShadow: 'none',
          backgroundImage: 'none',
        }}
      >
        <Box sx={{ paddingY: 5 }}>
          <CardMedia>
            <Box display="flex" justifyContent="center" width={400} margin="0 auto">
              <img
                style={{ width: '100%', display: 'block' }}
                src={character.image}
                alt={character.name.concat(' character')}
              />
            </Box>
          </CardMedia>
          <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box display="flex" gap={1} sx={chipListStyle}>
              {isLiveCharacterChip}

              {indicateEpisodeChip}

              {isHumanaCharacterChip}

              {genderChip}

              {locationChip}
            </Box>
            <Typography variant="h1" fontSize={50} color="textPrimary">
              {character?.name}
            </Typography>
            {children}
          </CardContent>
        </Box>
      </Card>
    </CardStyleComponent>
  );
};

export default CharacterDetailCard;
