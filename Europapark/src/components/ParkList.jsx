import React from 'react';
import ParkCard from './ParkCard';

export default function ParkList({ parks, selectedId, onSelect, onWeather, onTickets }) {
  return (
    <div className="space-y-3">
      {Object.values(parks).map((p) => (
        <ParkCard
          key={p.id}
          park={p}
          onSelect={onSelect}
          onWeather={onWeather}
          isSelected={selectedId === p.id}
          onTickets={onTickets}
        />
      ))}
    </div>
  );
}