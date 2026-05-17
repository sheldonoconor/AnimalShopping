import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import CartItem from "./CartItem";
import type { CartItemCheckout } from "../models/CartItemCheckout.ts";

// Mock the currency formatter utility so we control exactly what string it spits out
vi.mock("../utils/formatUSDCurrency/formatUSDCurrency.ts", () => ({
    formatUSDCurrency: vi.fn((value: number) => `$${value.toFixed(2)}`),
}));

describe("CartItem", () => {
    const mockItem: CartItemCheckout = {
        id: "item-abc",
        name: "Golden Retriever Kibble",
        price: "45.99",
        image: "dog-food.png",
    };

    it("should display the item name and the formatted currency string", () => {
        // 1. Arrange: Render the component with the mock item data
        render(<CartItem item={mockItem} />);

        const nameElement = screen.getByText("Golden Retriever Kibble");
        expect(nameElement).toBeTruthy();

        const priceElement = screen.getByText("$45.99");
        expect(priceElement).toBeTruthy();
    });
});