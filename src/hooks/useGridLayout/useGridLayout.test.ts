import { renderHook } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import useGridLayout from "./useGridLayout";

const CARD_MIN_WIDTH = 220;

describe("useGridLayout", () => {
    it("should return fallback layout when containerWidth is 0", () => {
        const { result } = renderHook(() => useGridLayout(0));

        expect(result.current).toEqual({
            columnCount: 1,
            columnWidth: CARD_MIN_WIDTH,
        });
    });

    it("should fit exactly 1 column if container is small", () => {
        // Width is 300px. Formula check:
        // (300 + 16) / (200 + 16) = 316 / 216 = 1.46 -> Math.floor is 1.
        // ColumnWidth: Math.floor(300 / 1) = 300
        const { result } = renderHook(() => useGridLayout(300));

        expect(result.current).toEqual({
            columnCount: 1,
            columnWidth: 300,
        });
    });

    it("should fit exactly 2 columns when width matches the threshold perfectly", () => {
        // Perfect 2-column threshold: (220 * 2) + 16 = 456px
        // Formula check: (456 + 16) / 236 = 472 / 236 = 2 columns
        // ColumnWidth: Math.floor(456 / 2) = 228
        const { result } = renderHook(() => useGridLayout(456));

        expect(result.current).toEqual({
            columnCount: 2,
            columnWidth: 228,
        });
    });

    it("should stretch 2 columns properly if there is extra space but not enough for a 3rd", () => {
        // Width is 500px. Still fits 2 columns.
        // ColumnWidth: Math.floor(500 / 2) = 250
        const { result } = renderHook(() => useGridLayout(500));

        expect(result.current).toEqual({
            columnCount: 2,
            columnWidth: 250,
        });
    });

    it("should apply Math.floor to columnWidth to prevent subpixel rendering issues", () => {
        // Width is 501px. 501 / 2 = 250.5. Math.floor should make it 250.
        const { result } = renderHook(() => useGridLayout(501));

        expect(result.current.columnWidth).toBe(250);
    });

    it("should update layout calculations dynamically when containerWidth changes", () => {
        const { result, rerender } = renderHook(
            (width) => useGridLayout(width),
            { initialProps: 300 }
        );

        // Initial state check (1 column)
        expect(result.current.columnCount).toBe(1);

        // Dynamic update check (re-render with a wider viewport)
        rerender(700);

        // (700 + 16) / 216 = 716 / 216 = 3.31 -> 3 columns
        // 700 / 3 = 233.333 -> 233
        expect(result.current).toEqual({
            columnCount: 3,
            columnWidth: 233,
        });
    });
});