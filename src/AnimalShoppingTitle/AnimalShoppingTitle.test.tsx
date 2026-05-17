import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import AnimalShoppingTitle from "./AnimalShoppingTitle";
import type { CartItemCheckout } from "../models/CartItemCheckout.ts";

describe("AnimalShoppingTitle", () => {
    const mockCartItems: CartItemCheckout[] = [
        { id: "1", name: "Big Cat", price: '15', image: '' },
    ];

    it("should open the shopping cart popover when the cart icon button is clicked", async () => {
        render(<AnimalShoppingTitle cartItems={mockCartItems} />);

        expect(screen.queryByText(mockCartItems[0].name)).toBeFalsy();

        const cartButton = screen.getByRole("button", { name: /shopping cart/i });
        await userEvent.click(cartButton);

        const cartItem = await screen.findByText(mockCartItems[0].name);
        expect(cartItem).toBeTruthy();
    });
});