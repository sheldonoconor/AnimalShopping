import './App.css'
import useFetch from "./hooks/useFetch/useFetch.ts";
import {GET_CATS_URL} from "./constants.ts";
import type {Animal} from "./models/Animal.ts";
import useAnimalCart from "./hooks/useAnimalCart/useAnimalCart.ts";
import AnimalShoppingTitle from "./AnimalShoppingTitle/AnimalShoppingTitle.tsx";
import ErrorIcon from '@mui/icons-material/Error';
import LoopIcon from '@mui/icons-material/Loop';
import AnimalGrid from "./AnimalGrid/AnimalGrid.tsx";

function App() {
  const { data: cats, loading, error } = useFetch<Animal[]>(GET_CATS_URL);
  const { cart, addAnimal , getAnimalStatus } = useAnimalCart();

  if (loading) {
      return (
          <>
              <AnimalShoppingTitle cartItems={[]} />
              <div className="center-container">
                  <LoopIcon className="rotating-image" />
              </div></>
      );
  }

  if (error) {
      return (
          <>
              <AnimalShoppingTitle cartItems={[]} />
              <div className="center-container">
                  <ErrorIcon />
                  An unexpected error occurred.
              </div></>
      );
  }

  return (
    <>
      <AnimalShoppingTitle cartItems={cart} />
      <section id="center">
          <AnimalGrid
              animals={cats ?? []}
              getStatus={getAnimalStatus}
              onAdd={addAnimal} />
      </section>
    </>
  );
}

export default App;
