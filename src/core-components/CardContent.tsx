import MUCardContent from '@mui/material/CardContent';
import { styled } from '@mui/material/styles';

const CardContent = styled(MUCardContent)({
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    padding: 16,
    flexGrow: 1,
    '&:last-child': {
        paddingBottom: 16,
    },
});

export default CardContent;