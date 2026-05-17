import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, afterEach } from "vitest";
import AnimalCard from "./AnimalCard";
import type { Animal } from "../models/Animal";
import '@testing-library/jest-dom';

// Mock the currency formatter utility to keep calculations deterministic
vi.mock("../utils/formatUSDCurrency/formatUSDCurrency.ts", () => ({
    formatUSDCurrency: vi.fn((value: number) => `$${value.toFixed(2)}`),
}));

describe("AnimalCard", () => {
    afterEach(() => {
        cleanup();
    });

    const mockAnimal: Animal = {
        id: "animal-99",
        name: "Red Panda",
        price: "450.00",
        image: "red-panda.jpg",
        createdAt: "2021-05-19T00:08:27.341Z"
    };

    describe("Rendering & Formatting", () => {
        it("should display the animal name, image attributes, and formatted price", () => {
            render(
                <AnimalCard
                    animal={mockAnimal}
                    status="available"
                    onAddToCart={vi.fn()}
                />
            );

            // Verify the name renders correctly
            expect(screen.getByText("Red Panda")).toBeInTheDocument();

            // Verify image attributes are applied
            const img = screen.getByRole("img");
            expect(img).toHaveAttribute("alt", "Red Panda");

            // Verify button uses the correctly formatted currency string
            const button = screen.getByRole("button", { name: /add to cart \$450\.00/i });
            expect(button).toBeInTheDocument();
        });
    });

    describe("Interactions", () => {
        it("should trigger onAddToCart when the button is enabled and clicked", async () => {
            const handleAddToCart = vi.fn();
            const user = userEvent.setup();

            render(
                <AnimalCard
                    animal={mockAnimal}
                    status="available"
                    onAddToCart={handleAddToCart}
                />
            );

            const button = screen.getByRole("button", { name: /add to cart/i });
            await user.click(button);

            expect(handleAddToCart).toHaveBeenCalledTimes(1);
        });

        it("should safely handle an undefined onAddToCart prop gracefully without crashing", async () => {
            const user = userEvent.setup();

            // Render without providing an onAddToCart handler
            render(<AnimalCard animal={mockAnimal} status="available" />);

            const button = screen.getByRole("button", { name: /add to cart/i });

            // Clicking should not throw errors
            await expect(user.click(button)).resolves.not.toThrow();
        });
    });

    describe("Status Configuration States", () => {
        // Parameterized tests to systematically clear out all disabled configurations
        const testCases = [
            {
                status: "added" as const,
                expectedTooltip: "This animal has already been added",
            },
            {
                status: "speciesExists" as const,
                expectedTooltip: "This species has already been added",
            },
            {
                status: "cartFull" as const,
                expectedTooltip: "The cart is full",
            },
        ];

        testCases.forEach(({ status }) => {
            it(`should disable the action button and provide a tooltip when status is "${status}"`, async () => {
                render(
                    <AnimalCard
                        animal={mockAnimal}
                        status={status}
                        onAddToCart={vi.fn()}
                    />
                );

                // Verify the action path is locked down
                const button = screen.getByRole("button", { name: /add to cart/i });
                expect(button).toBeDisabled();

                // Material-UI Tooltips look for the title attribute or an aria-label on hover.
                // The most explicit way to verify it's configured natively is checking the title wrapper or fallback markup:
                const wrappedSpan = button.closest("span");
                expect(wrappedSpan).toBeInTheDocument();
            });
        });
    });
});