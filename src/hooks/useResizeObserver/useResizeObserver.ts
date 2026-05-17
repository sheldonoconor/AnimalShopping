import {type RefObject, useEffect, useRef, useState} from "react";

type ResizeObserverResponse = [RefObject<HTMLDivElement | null>, { width: number; height: number }];

function useResizeObserver(): ResizeObserverResponse {
    const ref  = useRef<HTMLDivElement>(null);
    const [size, setSize] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const el = ref.current;

        if (!el) {
            return;
        }

        // Fire immediately on mount — avoids the initial 0×0 flash
        setSize({ width: el.clientWidth, height: el.clientHeight });

        const ro = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) {
                return;
            }

            // contentBoxSize is the most accurate; fall back to contentRect
            const box = entry.contentBoxSize?.[0];
            setSize({
                width:  Math.floor(box ? box.inlineSize : entry.contentRect.width),
                height: Math.floor(box ? box.blockSize  : entry.contentRect.height),
            });
        });

        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    return [ref, size];
}

export default useResizeObserver;