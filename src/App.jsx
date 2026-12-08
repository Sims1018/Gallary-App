
import React, { useEffect, useState } from 'react';
import Card from './components/card';

const App = () => {

  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getData = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        `https://picsum.photos/v2/list?page=${index}&limit=12`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      const data = await response.json();

      setUserData(data);

    } catch (error) {
      console.log(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="bg-black min-h-screen p-4 text-white">

      <h1 className="text-3xl text-center font-bold p-4">
        Picsum Image Gallery
      </h1>

      {loading && (
        <h3 className="text-center text-gray-300 p-5">
          Loading...
        </h3>
      )}

      {error && (
        <h3 className="text-center text-red-500">
          {error}
        </h3>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-2">

        {userData.map((elem) => (
          <Card key={elem.id} elem={elem} />
        ))}

      </div>

      <div className="flex justify-center gap-6 items-center p-6">

        <button
          disabled={index === 1 || loading}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold disabled:opacity-50"
          onClick={() => setIndex(index - 1)}
        >
          Prev
        </button>

        <h4>Page {index}</h4>

        <button
          disabled={loading}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold disabled:opacity-50"
          onClick={() => setIndex(index + 1)}
        >
          Next
        </button>

      </div>

    </div>
  );
};

export default App;

