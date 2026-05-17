import {useState} from "react";
import type {Animal} from "../../models/Animal.ts";
import type {AnimalStatus} from "../../models/AnimalStatus.ts";

interface AnimalCartResponse {
    cart: Animal[];
    addAnimal: (a: Animal) => void;
    getAnimalStatus: (a: Animal) => AnimalStatus;
    isCartFull: boolean;
}

const MAX_CART_SIZE = 3;

const useAnimalCart = (): AnimalCartResponse => {
    const [cart, setCart] = useState<Animal[]>([]);
    const [addedAnimals, setAddedAnimals] = useState<Record<Animal['id'], boolean>>({});
    const [addedSpecies, setAddedSpecies] = useState<Record<Animal['name'], boolean>>({});
    const isCartFull = cart.length >= MAX_CART_SIZE;

    const addAnimal = (animal: Animal) => {
        setCart((prev) => {
            const speciesExists = addedSpecies[animal.name];
            const alreadyExists = addedAnimals[animal.id];

            if (prev.length >= MAX_CART_SIZE || speciesExists || alreadyExists) {
                return prev;
            }

            setAddedAnimals((i) => ({...i, [animal.id]: true}));
            setAddedSpecies((i) => ({...i, [animal.name]: true}));

            return [...prev, animal];
        });
    }

    const getAnimalStatus = (animal: Animal): AnimalStatus => {
        const speciesExists = addedSpecies[animal.name];
        const alreadyExists = addedAnimals[animal.id];

        if (alreadyExists) {
            return 'added';
        } else if (speciesExists) {
            return 'speciesExists';
        } else if (isCartFull) {
            return 'cartFull';
        }

        return 'available';
    }

    return { cart, addAnimal, getAnimalStatus, isCartFull };
}

export default useAnimalCart;