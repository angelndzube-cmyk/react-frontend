import Products from './Products';
import HeroCard from './HeroCard';

export default function App() {
  return (
    <div>
      <HeroCard />

      <HeroCard>
        This is a long sentence, and I want to insert content into the hero card component from the outside.
      </HeroCard>

      <Products />
    </div>
  );
}