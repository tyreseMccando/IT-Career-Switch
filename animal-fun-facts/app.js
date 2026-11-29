import { animals } from './animals';
// Step 1:
import react from 'react';
import { createRoot } from 'react-dom/client';
//Step 2:
const container = document.getElementById('app');
//Step 3:
const root = createRoot(container);
//Step 4 & 5 & 7 & 8 & 9 & 10 & 11 & 12 & 13:
const title = '';
const background = 
<img 
className='background'
alt='ocean'
src='/images/ocean.jpg'/>;
function displayFact(e) {
  const animal = e.target.alt
  const index = Math.floor(Math.random() * animals[animal].facts.length);
  const funFact = animals[animal].facts[index];
  const p = document.getElementById('fact');
  p.innerHTML = funFact;
  };
const images = [];
for (const animal in animals) {
  const image = (
    <img 
      key={animal}
      className='animal'
      alt={animal}
      src={animals[animal].image}
      aria-label={animal}
      role='button'
      onClick={displayFact}
    />
  );
  images.push(image);
}
const animalFacts =
(<div>
<h1>{title === '' ? 'Click an animal for a fun fact!' : title}</h1>
{background}
<div className='animals'>{images}</div>
</div>
<p id='fact'>{animalFacts}</p>
);
//Step 6:
root.render(animalFacts);











