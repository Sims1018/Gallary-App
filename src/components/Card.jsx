import React from 'react';

const Card = ({ elem }) => {
  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg">

      <img
        src={elem.download_url}
        alt={elem.author}
        className="w-full h-48 object-cover"
      />

      <div className="p-3">
        <h2 className="text-white font-semibold text-sm">
          {elem.author}
        </h2>
      </div>

    </div>
  );
};

export default Card;