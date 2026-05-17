import type {JSX} from "react";
import Card from "../core-components/Card.tsx";
import Typography from "../core-components/Typography.tsx";
import './Cart.css';
import {formatUSDCurrency} from "../utils/formatUSDCurrency/formatUSDCurrency.ts";
import CartItem from "../CartItem/CartItem.tsx";
import type {CartItemCheckout} from "../models/CartItemCheckout.ts";

interface Props {
    items: CartItemCheckout[];
    width?: string;
}

function Cart({ items, width }: Props): JSX.Element {
    if (items.length === 0) {
        return (
            <Card className="empty-cart-summary">
                <Typography>Cart is empty</Typography>
            </Card>
        );
    }

    const sum = items.reduce((acc, curr): number => acc + +curr.price, 0);
    const sumUSD = formatUSDCurrency(sum);

    return (
        <>
            <ul className="cart-list" style={{ width: width ?? 'auto'}}>
                {items.map(item => (
                    <CartItem key={item.id} item={item} />
                ))}
            </ul>
            <Card style={{ display: 'flex', justifyContent: 'space-between', flexDirection: 'row' }}>
                <Typography>Total:</Typography>
                <Typography>{sumUSD}</Typography>
            </Card>
        </>
    );
}

export default Cart;