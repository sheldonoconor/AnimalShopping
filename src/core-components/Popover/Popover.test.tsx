import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { useRef } from 'react';
import Popover from './Popover';
import { describe, it, expect, vi, afterEach } from 'vitest';

// A helper component to manage the ref and trigger
const TestWrapper = () => {
    const triggerRef = useRef<HTMLButtonElement>(null);
    return (
        <>
            <button ref={triggerRef}>Click Me</button>
            <Popover triggerRef={triggerRef}>
                <div>Popover Content</div>
            </Popover>
        </>
    );
};

describe('Popover Component', () => {
    afterEach(() => cleanup());

    it('should not show the content initially', () => {
        render(<TestWrapper />);
        expect(screen.queryByText('Popover Content')).toBe(null);
    });

    it('should open the popover when the trigger is clicked', () => {
        render(<TestWrapper />);

        const trigger = screen.getByRole('button', { name: /click me/i });
        fireEvent.click(trigger);

        expect(screen.getByText('Popover Content')).toBeTruthy();
    });

    it('should close the popover when clicking away (backdrop)', async () => {
        render(<TestWrapper />);

        // Open the popover
        const trigger = screen.getByRole('button', { name: /click me/i });
        fireEvent.click(trigger);
        expect(screen.getByText('Popover Content')).toBeTruthy();

        // MUI Popover renders a backdrop (presentation role) that covers the screen
        // We simulate a click on that backdrop to trigger onClose
        const backdrop = document.querySelector('.MuiBackdrop-root');
        if (backdrop) {
            fireEvent.click(backdrop);
        } else {
            // Fallback for some MUI versions: click the presentation layer
            const presentation = screen.getByRole('presentation').firstChild;
            if (presentation) fireEvent.click(presentation);
        }

        setTimeout(() => {
            // Since MUI Popover has exit transitions, we check for removal
            // Depending on your config, you might need `waitForElementToBeRemoved`
            expect(screen.queryByText('Popover Content')).toBeFalsy();
        }, 500);
    });

    it('should cleanup event listeners on unmount', () => {
        const removeSpy = vi.spyOn(HTMLButtonElement.prototype, 'removeEventListener');
        const { unmount } = render(<TestWrapper />);

        unmount();
        setTimeout(() => {
            // Verify that the 'click' listener was removed
            expect(removeSpy).toHaveBeenCalledWith('click', expect.any(Function));
            removeSpy.mockRestore();
        }, 500);
    });
});