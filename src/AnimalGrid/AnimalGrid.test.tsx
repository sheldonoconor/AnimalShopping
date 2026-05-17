import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import AnimalGrid from "./AnimalGrid";
import type { Animal } from "../models/Animal";
import '@testing-library/jest-dom';

// 1. Mock the child component (AnimalCard) to make assertions clean and deterministic
vi.mock("../AnimalCard/AnimalCard.tsx", () => ({
    default: ({ animal }: { animal: Animal }) => (
        <div data-testid="mock-animal-card">
            Mocked Card: {animal.name}
        </div>
    ),
}));

// 2. Mock useResizeObserver so it immediately returns dimensions
const mockUseResizeObserver = vi.fn();
vi.mock("../hooks/useResizeObserver/useResizeObserver.ts", () => ({
    default: () => mockUseResizeObserver(),
}));

// 3. Mock useGridLayout to simulate a standard layout
vi.mock("../hooks/useGridLayout/useGridLayout.ts", () => ({
    default: () => {
        // If container width is 600, fit 3 columns of 200px each
        return { columnCount: 3, columnWidth: 200 };
    },
}));

describe("AnimalGrid", () => {
    const mockAnimals: Animal[] = [
        { id: "1", name: "Red Panda", price: "100", image: "panda.png", createdAt: "2021-05-19T00:08:27.341Z" },
        { id: "2", name: "Koala Bear", price: "200", image: "koala.png", createdAt: "2021-05-19T00:08:27.341Z" },
    ];

    const mockGetStatus = vi.fn(() => "available" as const);
    const mockOnAdd = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();

        // Default mock behavior: assume container is 600px wide and 800px high
        mockUseResizeObserver.mockReturnValue([
            { current: null }, // Mock ref object
            { width: 600, height: 800 },
        ]);
    });

    it("should render an AnimalCard for each animal inside the viewport layout bounds", () => {
        render(
            <AnimalGrid
                animals={mockAnimals}
                getStatus={mockGetStatus}
                onAdd={mockOnAdd}
            />
        );

        const animalCards = screen.getAllByTestId("mock-animal-card");
        expect(animalCards).toHaveLength(2);

        expect(screen.getByText("Mocked Card: Red Panda")).toBeInTheDocument();
        expect(screen.getByText("Mocked Card: Koala Bear")).toBeInTheDocument();
    });

    it("should not render GridInner if container dimensions are 0 (unmounted/hidden)", () => {
        mockUseResizeObserver.mockReturnValue([
            { current: null },
            { width: 0, height: 0 },
        ]);

        render(
            <AnimalGrid
                animals={mockAnimals}
                getStatus={mockGetStatus}
                onAdd={mockOnAdd}
            />
        );

        const animalCards = screen.queryAllByTestId("mock-animal-card");
        expect(animalCards).toHaveLength(0);
    });
});