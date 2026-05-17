import type {JSX} from "react";
import type {CartItemCheckout} from "../models/CartItemCheckout.ts";
import Card from "../core-components/Card.tsx";
import CardMedia from "../core-components/CardMedia.tsx";
import Typography from "../core-components/Typography.tsx";
import './CartItem.css';
import {formatUSDCurrency} from "../utils/formatUSDCurrency/formatUSDCurrency.ts";

interface Props {
    item: CartItemCheckout;
}

function CartItem({ item }: Props): JSX.Element {
    return (
        <Card style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
            <div className="card-content">
                <CardMedia image={item.image} width="40px" />
                <Typography>{item.name}</Typography>
            </div>
            <Typography style={{flex: '0 0 auto', whiteSpace: 'nowrap' }}>{formatUSDCurrency(+item.price)}</Typography>
        </Card>
    );
}

export default CartItem;