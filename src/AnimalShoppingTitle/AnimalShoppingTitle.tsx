import {type JSX, useRef} from "react";
import StickyTitle from "../core-components/StickyTitle/StickyTitle.tsx";
import {Tooltip} from "@mui/material";
import IconButton from "../core-components/IconButton.tsx";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Popover from "../core-components/Popover/Popover.tsx";
import Cart from "../Cart/Cart.tsx";
import type {CartItemCheckout} from "../models/CartItemCheckout.ts";

interface Props {
    cartItems: CartItemCheckout[];
}

function AnimalShoppingTitle({ cartItems }: Props): JSX.Element {
    const cartBtnRef = useRef(null);

    const titleActions = (
        <>
            <Tooltip title="Shopping Cart">
                <IconButton ref={cartBtnRef} aria-label="Shopping Cart">
                    <ShoppingCartIcon/>
                </IconButton>
            </Tooltip>
            <Popover triggerRef={cartBtnRef}>
                <Cart items={cartItems} width="300px"/>
            </Popover>
        </>
    );

    return (<StickyTitle title="Animal Shopping" actions={titleActions} />);
}

export default AnimalShoppingTitle;