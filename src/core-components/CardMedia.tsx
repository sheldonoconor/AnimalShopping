import MUCardMedia, {type CardMediaProps} from '@mui/material/CardMedia';
import { styled } from '@mui/material/styles';
import type {SyntheticEvent} from "react";
import DoNotDisturbIcon from "@mui/icons-material/DoNotDisturb";
import {useState} from "react";

type Props = CardMediaProps & { alt?: string, width?: string, height?: string };

const InternalCardMedia = styled(MUCardMedia)({
    aspectRatio: '16 / 9',
});

function CardMedia(props: Props) {
    const [imageError, setImageError] = useState(false);

    const handleOnError = (event: SyntheticEvent<HTMLDivElement>) => {
        if (props?.onError) {
            props.onError(event);
        }

        setImageError(true);
    }

    if (imageError) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: props.width ?? 'auto',
                height: props.height ?? '100%',
                color: 'darkgray'
            }}>
                <DoNotDisturbIcon />
            </div>
        );
    }

    return (
       <>
           <InternalCardMedia {...props}  />
           {/*img helps detect if image src will throw an error*/}
           <img
               alt={props.alt}
               style={{ display: 'none' }}
               src={props.image}
               onError={(e) => handleOnError(e)}
           />
       </>
    )
}
export default CardMedia;
