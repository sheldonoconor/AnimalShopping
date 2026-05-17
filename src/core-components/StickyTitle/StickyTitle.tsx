import {type JSX} from "react";
import Typography from "../Typography.tsx";
import './StickyTitle.css';

interface Props {
    title: string;
    actions?: JSX.Element;
}

function StickyTitle({  title, actions }: Props): JSX.Element {
    return (
        <div className="sticky-title">
            <Typography variant="h1" className="title-header" color="primary">
                { title }
            </Typography>

            {actions &&
                <div className="actions-container">
                    {actions}
                </div>
            }
        </div>
    );
}

export default StickyTitle;