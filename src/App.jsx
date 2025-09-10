import Pizza from "./Pizza";
import Order from "./Order";
import "./App.css";
import "./styles/variables.css";
import "./styles/footer.css";
import "./styles/courses.css";
import Header from "./Header";
import PizzaOfTheDay from "./PizzaOfTheDay";
import Cart from "./Cart";
import { StrictMode, useState } from "react";
import { CartContext } from "./contexts";

const App = () => {
  const cartHook = useState([]);

  return (
    <StrictMode>
      <CartContext.Provider value={cartHook}>
        <div>
          <Header />
          <h1>Padre Gino's Pizza – Order Now</h1>
          <Order />
          <PizzaOfTheDay />
        </div>
      </CartContext.Provider>
    </StrictMode>
  );
};

export default App;
