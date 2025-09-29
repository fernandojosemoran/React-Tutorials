import {
  Box,
  List,
  ListItemButton,
  ListItemText,
  Skeleton,
  styled,
  Typography,
  type SxProps,
  type Theme,
} from '@mui/material';

import type { Episode } from '../types/episode';

import { useNavigate } from 'react-router';
import { episodeViewRoute } from '../pages/character.routes';

type EpisodeListProps = {
  episodes: Array<Episode>;
  title: string;
  subtitle: string;
  isPendingEpisodes: boolean;
};

const episodeListItemButton: SxProps<Theme> = {
  fontSize: 20,
  textWrap: 'wrap',
  '& .MuiListItemText-secondary': (theme: Theme) => ({
    color: theme.palette.text.disabled,
  }),
};

const ListStyle = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.primary.dark,
  width: '100%',
}));

function EpisodeList({
  episodes,
  subtitle,
  title,
  isPendingEpisodes,
}: EpisodeListProps): React.ReactNode {
  const navigate = useNavigate();

  const showAllCharacterLinkToEpisode = (
    <>
      {episodes.map((ep) => (
        <Box key={`${ep.name}-${ep.id}`}>
          <ListStyle>
            <List>
              <ListItemButton
                onClick={() =>
                  navigate(episodeViewRoute.path!.replace(':id', String(ep.id)), {
                    viewTransition: true,
                    replace: true,
                  })
                }
              >
                <ListItemText
                  primary={ep.name}
                  secondary={ep.air_date}
                  sx={episodeListItemButton}
                />
              </ListItemButton>
            </List>
          </ListStyle>
        </Box>
      ))}
    </>
  );

  if (episodes.length === 0) return;

  return (
    <>
      <Box>
        <Typography variant="h3" fontSize={40} color="textPrimary">
          {title}
        </Typography>
        <Typography color="textSecondary">{subtitle}</Typography>
      </Box>
      <Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: 2 }}>
          {isPendingEpisodes ? (
            <Skeleton variant="rounded" width={210} height={60} />
          ) : (
            showAllCharacterLinkToEpisode
          )}
        </Box>
      </Box>
    </>
  );
}

export default EpisodeList;
