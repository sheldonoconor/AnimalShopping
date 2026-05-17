import { render, screen, act, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import React from "react";
import useResizeObserver from "./useResizeObserver";

function TestComponent({ onSizeChange }: { onSizeChange: (size: { width: number; height: number }) => void }) {
    const [ref, size] = useResizeObserver();

    React.useEffect(() => {
        onSizeChange(size);
    }, [size, onSizeChange]);

    return <div ref={ref} data-testid="observe-me">Hello</div>;
}

describe("useResizeObserver", () => {
    let resizeCallback: ResizeObserverCallback;
    const mockObserve = vi.fn();
    const mockDisconnect = vi.fn();
    const mockUnobserve = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
        cleanup();

        globalThis.ResizeObserver = class {
            constructor(callback: ResizeObserverCallback) {
                resizeCallback = callback;
            }
            observe = mockObserve;
            disconnect = mockDisconnect;
            unobserve = mockUnobserve;
        };
    });

    it("should capture element resizing accurately", () => {
        const handleSizeChange = vi.fn();

        render(<TestComponent onSizeChange={handleSizeChange} />);

        // Because the ref is now properly bound to the DOM node,
        // the hook's useEffect successfully fires and calls mockObserve
        expect(mockObserve).toHaveBeenCalled();

        act(() => {
            resizeCallback([
                    {
                        target: screen.getByTestId("observe-me"),
                        contentBoxSize: [{inlineSize: 150.6, blockSize: 300.2}],
                        borderBoxSize: [],
                        contentRect: new DOMRectReadOnly(),
                        devicePixelContentBoxSize: []
                    },
            ],
                new ResizeObserver(() => {}));
        });

        // Check if the component received the Math.floor'd dimensions
        expect(handleSizeChange).toHaveBeenLastCalledWith({ width: 150, height: 300 });
    });
});