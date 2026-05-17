import MUCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';

const Card = styled(MUCard)({
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    padding: 16,
    flexGrow: 1,
    '&:last-child': {
        paddingBottom: 16,
    },
});

export default Card;