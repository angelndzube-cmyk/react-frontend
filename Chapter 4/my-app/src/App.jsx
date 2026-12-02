import Rating from './Rating.jsx';
import ButtonDefault from './ButtonDefault.jsx';
import Products from './Products'

function App() {
  const isValid = true
  return (
    <div>
      <Products />
      <ButtonDefault />
      <h1>Rating: 1</h1>
      <Rating rating={1} />
      <h1>Rating: 2</h1>
      <Rating rating={2} />
      <h1>Rating: 3</h1>
      <Rating rating={3} />
      <h1>Rating: 4</h1>
      <Rating rating={4} />
      <h1>Rating: 5</h1>
      <Rating rating={5} />
    </div>
  );
}

export default App;