import Pizza from "./Pizza";
import Order from "./Order";
import "./App.css";
import "./styles/variables.css";
import "./styles/footer.css";
import "./styles/courses.css";

const App = () => {
  return (
    <div>
      <h1>Padre Gino's Pizza – Order Now</h1>
      <Order />
    </div>
  );
};

export default App;
