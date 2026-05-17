import {type JSX} from "react";
import Card from "../core-components/Card.tsx";
import CardContent from "../core-components/CardContent.tsx";
import CardMedia from "../core-components/CardMedia.tsx";
import type {Animal} from "../models/Animal.ts";
import Typography from "../core-components/Typography.tsx";
import CardActions from "../core-components/CardActions.tsx";
import Button from "../core-components/Button.tsx";
import {type MouseEvent} from "react";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import type {AnimalStatus} from "../models/AnimalStatus.ts";
import {Tooltip} from "@mui/material";
import {formatUSDCurrency} from "../utils/formatUSDCurrency/formatUSDCurrency.ts";

interface Props {
    animal: Animal;
    status: AnimalStatus;
    onAddToCart?: (event: MouseEvent) => void;
}

const STATUS_CONFIG: { [key in AnimalStatus]: { canAdd: boolean; tooltip?: string }} = {
    available: { canAdd: true, tooltip: undefined },
    added: { canAdd: false, tooltip: 'This animal has already been added' },
    speciesExists: { canAdd: false, tooltip: 'This species has already been added' },
    cartFull: { canAdd: false, tooltip: 'The cart is full' },
};

function AnimalCard({ animal, onAddToCart, status }: Props): JSX.Element {
    const statusConfig = STATUS_CONFIG[status];
    return (
        <Card style={{ height: '250px' }}>
            <CardContent>
                <CardMedia image={animal.image} alt={animal.name} width="100%" height="60%" />
                <Typography>
                    {animal.name}
                </Typography>
            </CardContent>
            <CardActions style={{ justifyContent: 'center' }}>
                <Tooltip title={statusConfig.tooltip} enterDelay={200}>
                    <span>
                        <Button
                            startIcon={<ShoppingCartIcon />}
                            disabled={!statusConfig.canAdd}
                            onClick={(event: MouseEvent<HTMLButtonElement>) => onAddToCart ? onAddToCart(event) : undefined}>
                        Add to cart {formatUSDCurrency(+animal.price)}
                    </Button>
                    </span>
                </Tooltip>
            </CardActions>
        </Card>
    )
}

export default AnimalCard;