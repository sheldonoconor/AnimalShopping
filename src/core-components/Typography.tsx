import MUTypography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const Typography = styled(MUTypography)({
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: 2,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
});

export default Typography;