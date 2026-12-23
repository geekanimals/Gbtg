'use client';

import { useState } from 'react';
import CityMap from '@/components/map/CityMap';
import Chips from '@/components/ui/Chips';
import Style from '@/components/ui/Style';
import { problems } from '@/data/problems';

const css = `.map-with-missions{display:grid;gap:18px}`;

const mapped = problems.filter((problem) => problem.mapPlaces.length > 0);

// The city map with a filter: shows the places each problem page names.
export default function MapWithMissions() {
  const [id, setId] = useState('water');
  const problem = mapped.find((item) => item.id === id);
  return (
    <div className="map-with-missions">
      <Style id="map-with-missions" css={css} />
      <Chips
        label="Problem on the map"
        options={mapped.map((item) => ({ value: item.id, label: item.shortName }))}
        value={id}
        onChange={setId}
      />
      <CityMap
        points={problem.mapPlaces.map((name) => ({ name, color: problem.color }))}
        legend={[{ label: `Places named on the ${problem.name} page`, color: problem.color }]}
      />
    </div>
  );
}
