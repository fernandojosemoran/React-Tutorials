import {
  Card,
  CardContent,
  CardMedia,
  Container,
  styled,
  Typography,
  type SxProps,
  type Theme,
} from '@mui/material';

type CardWithButtonsParams = {
  name: string;
  img: string;
  color?: string;
};

const CardStyled = styled('div')(() => ({
  height: '22em',
  transition: 'box-shadow 0.3s ease-in-out',
  '&:hover': {
    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
    '.MuiCardMedia-root': {
      transform: 'scale(1.1)',
    },
  },
}));

const cardMediaStyles: SxProps<Theme> = {
  objectFit: 'cover',
  transition: 'transform 0.3s ease-in-out',
};

const CharacterCard = (props: CardWithButtonsParams): React.ReactElement => {
  return (
    <Container>
      <CardStyled>
        <Card>
          <CardMedia
            sx={cardMediaStyles}
            width="100%"
            alt={`${props.name} character.`}
            image={props.img}
            component="img"
            height="140"
          />

          <CardContent
            sx={{ '& .MuiCardContent-root': { backgroundColor: 'transparent' } }}
          >
            <Typography color="textPrimary" gutterBottom variant="h5" component="div">
              {props.name}
            </Typography>
            <Typography
              color="textSecondary"
              variant="body2"
              sx={{ color: 'text.secondary' }}
            >
              Lizards are a widespread group of squamate reptiles, with over 6,000
              species, ranging across all continents except Antarctica
            </Typography>
          </CardContent>
        </Card>
      </CardStyled>
    </Container>
  );
};

export default CharacterCard;
