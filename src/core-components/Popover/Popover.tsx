import MUPopover, {type PopoverProps} from '@mui/material/Popover';
import {type RefObject, useEffect, useId, useState} from "react";

// Pass a `triggerRef` pointing to the element that should open the popover on click.
// The popover attaches its own click listener to that element and manages its own
// id, open/closed state, and close handler — callers don't need to wire those up.
type Props = Pick<PopoverProps, 'anchorOrigin' | 'children'> & { triggerRef: RefObject<HTMLElement | null> };

function Popover(props: Props) {
    const id = useId();
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const open = Boolean(anchorEl);

    useEffect(() => {
        const handleClick = (): void => {
            setAnchorEl(props.triggerRef?.current);
        };

        props.triggerRef?.current?.addEventListener('click', handleClick);

        return () => props.triggerRef?.current?.removeEventListener('click', handleClick);
    }, [props.triggerRef]);

    const handleClose = (): void => {
        setAnchorEl(null);
    };

    return(
        <MUPopover
            id={id}
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
                vertical: props?.anchorOrigin?.vertical ?? 'bottom',
                horizontal: props?.anchorOrigin?.horizontal ?? 'left',
            }}
        >
            {props.children}
        </MUPopover>
    );
}

export default Popover;