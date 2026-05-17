import {useMemo} from "react";
import {CARD_MIN_WIDTH, GAP} from "../../constants.ts";

type GridLayoutResponse = { columnCount: number; columnWidth: number };

function useGridLayout(containerWidth: number): GridLayoutResponse {
    return useMemo(() => {
        if (!containerWidth) return { columnCount: 1, columnWidth: CARD_MIN_WIDTH };

        const columnCount = Math.max(
            1,
            Math.floor((containerWidth + GAP) / (CARD_MIN_WIDTH + GAP))
        );
        // Stretch columns to fill the full container width
        const columnWidth = Math.floor(containerWidth / columnCount);

        return { columnCount, columnWidth };
    }, [containerWidth]);
}

export default useGridLayout;