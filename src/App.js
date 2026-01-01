import React from 'react';
import './App.css';
import ImageCard from './ImageCard';

// 1. Store image details in an array of objects
const birdData = [
  {
    id: 1,
    title: "Scarlet Macaw",
    description: "A colorful parrot native to humid evergreen forests of tropical South America.",
    image: "https://images.pexels.com/photos/2317904/pexels-photo-2317904.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 2,
    title: "Bald Eagle",
    description: "A bird of prey found in North America, known for its white head and brown body.",
    image: "https://images.pexels.com/photos/145962/pexels-photo-145962.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 3,
    title: "Peacock",
    description: "Known for their iridescent tails, these birds are a symbol of grace and joy.",
    image: "https://images.pexels.com/photos/45911/peacock-plumage-bird-peafowl-45911.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 4,
    title: "Rabbit",
    description: "Small to medium-sized, brightly colored birds with large heads and long bills.",
    image: "https://images.pexels.com/photos/326012/pexels-photo-326012.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 5,
    title: "Owl",
    description: "Nocturnal birds of prey with large eyes and a flat face.",
    image: "https://images.pexels.com/photos/106686/pexels-photo-106686.jpeg?auto=compress&cs=tinysrgb&w=600"
  }
];

function App() {
  return (
    // 2. Using React Fragments to avoid extra DOM elements
    <>
      <header className="app-header">
        <h1>Aniaml Gallery</h1>
      </header>
     
      <main className="gallery-container">
        {/* 3. Using map() to dynamically render cards */}
        {birdData.map((bird) => (
          <ImageCard
            key={bird.id}
            title={bird.title}
            description={bird.description}
            image={bird.image}
          />
        ))}
      </main>
    </>
  );
}

export default App;
