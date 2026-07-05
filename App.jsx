import { useState } from 'react';

const CAT_API_URL = 'https://api.thecatapi.com/v1/images/search?has_breeds=1&include_breeds=1&limit=1';
const MAX_ATTEMPTS = 25;

function cleanValue(value, fallback = 'Unknown') {
  if (!value || String(value).trim() === '') return fallback;
  return String(value).trim();
}

function formatCatData(apiItem) {
  const breed = apiItem?.breeds?.[0] || {};

  return {
    id: apiItem.id,
    image: apiItem.url,
    breed: cleanValue(breed.name),
    origin: cleanValue(breed.origin),
    temperament: cleanValue(breed.temperament),
    lifeSpan: cleanValue(breed.life_span, 'Unknown lifespan'),
    description: cleanValue(breed.description, 'No description available.'),
  };
}

function catHasBannedValue(cat, banList) {
  return banList.some((bannedItem) => {
    const currentValue = cat[bannedItem.type];
    return currentValue === bannedItem.value;
  });
}

function App() {
  const [currentCat, setCurrentCat] = useState(null);
  const [banList, setBanList] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchRandomCat() {
    setLoading(true);
    setError('');

    try {
      for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        const response = await fetch(`${CAT_API_URL}&timestamp=${Date.now()}-${attempt}`);

        if (!response.ok) {
          throw new Error('The cat API did not respond correctly.');
        }

        const data = await response.json();
        const cat = formatCatData(data[0]);

        if (!catHasBannedValue(cat, banList)) {
          setCurrentCat(cat);
          setHistory((previousHistory) => [cat, ...previousHistory]);
          setLoading(false);
          return;
        }
      }

      setError('Everything found matched your ban list. Remove a banned item or try again.');
    } catch (err) {
      setError('Something went wrong while fetching a cat. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function addToBanList(type, label, value) {
    const alreadyBanned = banList.some((item) => item.type === type && item.value === value);

    if (!alreadyBanned) {
      setBanList((previousBanList) => [...previousBanList, { type, label, value }]);
    }
  }

  function removeFromBanList(type, value) {
    setBanList((previousBanList) =>
      previousBanList.filter((item) => !(item.type === type && item.value === value))
    );
  }

  return (
    <main className="app">
      <section className="hero">
        <p className="eyebrow">Unit 4 Project 4</p>
        <h1>Veni Vici: Cat Discovery</h1>
        <p>
          Click discover to stumble across a random cat breed. If you do not want to keep seeing a
          certain breed, origin, or temperament, click it to ban it from future discoveries.
        </p>
        <button className="discover-button" onClick={fetchRandomCat} disabled={loading}>
          {loading ? 'Finding a cat...' : 'Discover'}
        </button>
        {error && <p className="error-message">{error}</p>}
      </section>

      <section className="content-grid">
        <div className="card result-card">
          {!currentCat ? (
            <div className="empty-state">
              <h2>No cat discovered yet</h2>
              <p>Press the Discover button to make your first API request.</p>
            </div>
          ) : (
            <>
              <img className="cat-image" src={currentCat.image} alt={currentCat.breed} />
              <div className="cat-info">
                <h2>{currentCat.breed}</h2>
                <p className="description">{currentCat.description}</p>

                <div className="attribute-list">
                  <button onClick={() => addToBanList('breed', 'Breed', currentCat.breed)}>
                    <span>Breed</span>
                    {currentCat.breed}
                  </button>
                  <button onClick={() => addToBanList('origin', 'Origin', currentCat.origin)}>
                    <span>Origin</span>
                    {currentCat.origin}
                  </button>
                  <button onClick={() => addToBanList('temperament', 'Temperament', currentCat.temperament)}>
                    <span>Temperament</span>
                    {currentCat.temperament}
                  </button>
                  <button onClick={() => addToBanList('lifeSpan', 'Life Span', currentCat.lifeSpan)}>
                    <span>Life Span</span>
                    {currentCat.lifeSpan} years
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        <aside className="side-panel">
          <div className="card ban-card">
            <h2>Ban List</h2>
            <p>Click any banned item to remove it.</p>
            {banList.length === 0 ? (
              <p className="muted">Nothing has been banned yet.</p>
            ) : (
              <div className="ban-list">
                {banList.map((item) => (
                  <button
                    key={`${item.type}-${item.value}`}
                    onClick={() => removeFromBanList(item.type, item.value)}
                  >
                    {item.label}: {item.value}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="card history-card">
            <h2>History</h2>
            <p>Previous discoveries from this session.</p>
            {history.length === 0 ? (
              <p className="muted">Your discovered cats will show up here.</p>
            ) : (
              <div className="history-list">
                {history.map((cat, index) => (
                  <article key={`${cat.id}-${index}`} className="history-item">
                    <img src={cat.image} alt={cat.breed} />
                    <div>
                      <h3>{cat.breed}</h3>
                      <p>{cat.origin}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}

export default App;
