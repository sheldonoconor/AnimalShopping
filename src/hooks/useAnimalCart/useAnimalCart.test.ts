import { renderHook, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import useAnimalCart from "./useAnimalCart";
import type {Animal} from "../../models/Animal.ts";

describe("useAnimalCart", () => {
    const mockAnimal1: Animal = { name: "Lion", image: 'lalal.com', id: '1', createdAt: '2021-05-19T00:08:27.341Z', price: '30.00' };
    const mockAnimal2: Animal = { name: "Elephant", image: 'lalal.com', id: '2', createdAt: '2021-05-19T00:08:27.341Z', price: '40.00' };
    const mockAnimal3: Animal = { name: "Penguin", image: 'lalal.com', id: '3', createdAt: '2021-05-19T00:08:27.341Z', price: '50.00' };
    const mockAnimal4: Animal = { name: "Wolf", image: 'lalal.com', id: '4', createdAt: '2021-05-19T00:08:27.341Z', price: '55.00' };

    it("should initialize with an empty cart and 'available' status", () => {
        const { result } = renderHook(() => useAnimalCart());

        expect(result.current.cart).toEqual([]);
        expect(result.current.getAnimalStatus(mockAnimal1)).toBe("available");
    });

    it("should add an animal and reflect that in the cart state", () => {
        const { result } = renderHook(() => useAnimalCart());

        act(() => {
            result.current.addAnimal(mockAnimal1);
        });

        expect(result.current.cart).toHaveLength(1);
        expect(result.current.cart[0]).toEqual(mockAnimal1);
    });

    it("should return 'added' status after an animal is added", () => {
        const { result } = renderHook(() => useAnimalCart());

        act(() => {
            result.current.addAnimal(mockAnimal1);
        });

        // Per your hook logic, speciesExists is checked before alreadyExists
        expect(result.current.getAnimalStatus(mockAnimal1)).toBe("added");
    });

    it("should prevent adding a duplicate ID", () => {
        const { result } = renderHook(() => useAnimalCart());

        act(() => {
            result.current.addAnimal(mockAnimal1);
        });

        act(() => {
            result.current.addAnimal({ ...mockAnimal1, name: "Tiger" });
        });

        expect(result.current.cart).toHaveLength(1);
        expect(result.current.cart[0].name).toBe("Lion");
    });

    it("should prevent adding a duplicate Name (speciesExists check)", () => {
        const { result } = renderHook(() => useAnimalCart());

        act(() => {
            result.current.addAnimal(mockAnimal1);
        });

        act(() => {
            result.current.addAnimal({ ...mockAnimal2, name: "Lion" });
        });

        expect(result.current.cart).toHaveLength(1);
        expect(result.current.getAnimalStatus({ ...mockAnimal2, name: "Lion" })).toBe("speciesExists");
    });

    it("should respect the MAX_CART_SIZE of 3", () => {
        const { result } = renderHook(() => useAnimalCart());

        act(() => {
            result.current.addAnimal(mockAnimal1);
            result.current.addAnimal(mockAnimal2);
            result.current.addAnimal(mockAnimal3);
            result.current.addAnimal(mockAnimal4); // Should be blocked by length check
        });

        expect(result.current.cart).toHaveLength(3);
        expect(result.current.cart).not.toContainEqual(mockAnimal4);
        expect(result.current.getAnimalStatus(mockAnimal4)).toBe("cartFull");
    });

    it("should correctly identify 'speciesExists' for a new animal with a taken name", () => {
        const { result } = renderHook(() => useAnimalCart());

        act(() => {
            result.current.addAnimal(mockAnimal2); // Elephant
        });

        const anotherElephant = { ...mockAnimal4, name: "Elephant" };
        expect(result.current.getAnimalStatus(anotherElephant)).toBe("speciesExists");
    });
});