import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import Cart from './Cart';
import type {CartItemCheckout} from "../models/CartItemCheckout.ts";
import '@testing-library/jest-dom/vitest';

describe('Cart Component UI', () => {
    afterEach(cleanup);

    const mockItems: CartItemCheckout[] = [
        { id: '1', name: 'Mechanical Keyboard', image: 'kb.png', price: '150' },
        { id: '2', name: 'Gaming Mouse', image: 'mouse.png', price: '50' },
    ];

    it('renders the empty state when no items are provided', () => {
        render(<Cart items={[]} />);

        const emptyMessage = screen.getByText(/cart is empty/i);
        expect(emptyMessage).toBeInTheDocument();

        // Ensure the list and total card are NOT rendered
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
        expect(screen.queryByText(/total:/i)).not.toBeInTheDocument();
    });

    it('renders the list of items and their details', () => {
        render(<Cart items={mockItems} />);

        // Check that the list exists
        const list = screen.getByRole('list');
        expect(list).toBeInTheDocument();

        // Verify individual item names appear in the UI
        expect(screen.getByText('Mechanical Keyboard')).toBeInTheDocument();
        expect(screen.getByText('Gaming Mouse')).toBeInTheDocument();
    });

    it('calculates and displays the correct total sum from price strings', () => {
        render(<Cart items={mockItems} />);

        // Logic: 150 + 50 = 200
        const totalDisplay = screen.getByText('$200.00');
        expect(totalDisplay).toBeInTheDocument();

        const totalLabel = screen.getByText(/total:/i);
        expect(totalLabel).toBeInTheDocument();
    });

    it('applies the width style to the cart list container', () => {
        const customWidth = '75%';
        render(<Cart items={mockItems} width={customWidth} />);

        const list = screen.getByRole('list');
        // Verifying the actual inline style applied to the UI element
        expect(list).toHaveStyle({ width: '75%' });
    });

    it('renders with "auto" width by default', () => {
        render(<Cart items={mockItems} />);

        const list = screen.getByRole('list');
        expect(list).toHaveStyle({ width: 'auto' });
    });

    it('handles decimal prices correctly', () => {
        const decimalItems: CartItemCheckout[] = [
            { id: '1', name: 'Item A', image: '', price: '10.50' },
            { id: '2', name: 'Item B', image: '', price: '20.25' },
        ];

        render(<Cart items={decimalItems} />);

        // 10.50 + 20.25 = 30.75
        expect(screen.getByText('$30.75')).toBeInTheDocument();
    });
});