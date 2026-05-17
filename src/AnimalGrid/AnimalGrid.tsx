import {useMemo, type JSX} from "react";
import AnimalCard from "../AnimalCard/AnimalCard.tsx";
import useResizeObserver from "../hooks/useResizeObserver/useResizeObserver.ts";
import {CARD_HEIGHT, GAP} from "../constants.ts";
import useGridLayout from "../hooks/useGridLayout/useGridLayout.ts";
import type {Animal} from "../models/Animal.ts";
import { Grid, type CellComponentProps } from "react-window";
import type {AnimalStatus} from "../models/AnimalStatus.ts";
import './AnimalGrid.css';

interface CellProps {
    animals: Animal[];
    getStatus: (animal: Animal) => AnimalStatus;
    onAdd: (animal: Animal) => void;
    columnCount: number;
}

interface GridInnerProps {
    animals: Animal[];
    width: number;
    height: number;
    getStatus: (animal: Animal) => AnimalStatus;
    onAdd: (animal: Animal) => void;
}

interface Props {
    animals: Animal[];
    getStatus: (animal: Animal) => AnimalStatus;
    onAdd: (animal: Animal) => void;
}

const Cell = ({
   columnIndex,
   rowIndex,
   style,
   animals,
   getStatus,
   onAdd,
   columnCount }: CellComponentProps<CellProps>): JSX.Element => {
    const index = rowIndex * columnCount + columnIndex;

    if (index >= animals.length) {
        return (<></>);
    }

    return (
        <div style={style}>
            <div style={{
                position: "absolute",
                inset: GAP / 2,
            }}>
                <AnimalCard
                    animal={animals[index]}
                    status={getStatus(animals[index])}
                    onAddToCart={() => onAdd(animals[index])}
                />
            </div>
        </div>
    );
};

function GridInner({ width, height, animals, getStatus, onAdd }: GridInnerProps) {
    const { columnCount, columnWidth } = useGridLayout(width);
    const rowCount  = Math.ceil(animals.length / columnCount);
    const rowHeight = CARD_HEIGHT + GAP;
    const gridKey = `${columnCount}-${columnWidth}`;

    const cellProps = useMemo(
        () => ({ animals, getStatus, onAdd, columnCount, columnWidth }),
        [animals, getStatus, onAdd, columnCount, columnWidth]
    );

    return (
        <Grid
            cellComponent={Cell}
            key={gridKey}
            cellProps={cellProps}
            defaultHeight={height}
            defaultWidth={width}
            columnCount={columnCount}
            columnWidth={() => columnWidth}
            rowCount={rowCount}
            rowHeight={() => rowHeight}
            // Overscan prevents blank-cell flash at scroll edges
            overscanCount={2}
            // No horizontal scrollbar since columns fill width exactly
            style={{ overflowX: "hidden" }}
        />
    );
}

function AnimalGrid({ animals, getStatus, onAdd }: Props) {
    const [containerRef, { width, height }] = useResizeObserver();

    return (
        <div ref={containerRef} className="animal-grid-container">
            {width > 0 && height > 0 && (
                <GridInner
                    width={width}
                    height={height}
                    animals={animals}
                    getStatus={getStatus}
                    onAdd={onAdd}
                />
            )}
        </div>
    );
}

export default AnimalGrid;