import { useState } from "react";
import map from "../assets/map.webp";
import city from "../assets/city.webp";
import { AREAS, PLACES } from "../data/world";
import { DataBox, Stepper, Window } from "./ui";

const step = (index: number, by: number, total: number) => (index + by + total) % total;

export function WorldMap() {
  const [index, setIndex] = useState(0);
  const area = AREAS[index];

  return (
    <Window id="map" title="World map" note={`You are in ${area.name}`}>
      <div className="map-layout">
        <div className="picture">
          <img src={map} width="676" height="616" loading="lazy" alt="Pixel art map of the island, with File City in the middle" />
          {AREAS.map((item, i) => (
            <button
              key={i}
              type="button"
              className="pin"
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
              aria-label={item.name === "???" ? "Undiscovered area" : item.name}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <div className="map-side">
          <DataBox tag="Area data" title={area.name}>
            <p className="hot">{area.kind}</p>
            <p aria-live="polite">{area.blurb}</p>
          </DataBox>
          <Stepper label="area" onStep={(by) => setIndex(step(index, by, AREAS.length))} />
        </div>
      </div>
      <p className="hint">Click an area to see it.</p>
    </Window>
  );
}

export function FileCity() {
  const [index, setIndex] = useState(7);
  const place = PLACES[index];

  return (
    <Window id="city" title="File City" note="Residents 3 / 44">
      <p className="lead">
        This is the town on your first day: dark, boarded up and almost empty. Win over Digimon across the island and they
        move in, reopen the buildings and bring File City back to life.
      </p>
      <div className="picture">
        <img src={city} width="1000" height="520" loading="lazy" alt="File City in pixel art, with most buildings boarded up and abandoned" />
        {PLACES.map((item, i) => (
          <button
            key={item.name}
            type="button"
            className="spot"
            style={{ left: `${item.rect[0]}%`, top: `${item.rect[1]}%`, width: `${item.rect[2]}%`, height: `${item.rect[3]}%` }}
            aria-label={item.name === "???" ? "Blocked passage" : item.name}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
      <div className="city-side">
        <DataBox tag="Place data" title={place.name}>
          <p className={place.open ? "good" : "warn"}>{place.open ? "Open" : "Abandoned"}</p>
          <p aria-live="polite">{place.blurb}</p>
        </DataBox>
        <Stepper label="place" onStep={(by) => setIndex(step(index, by, PLACES.length))} />
      </div>
      <p className="hint">Click a place to visit it.</p>
    </Window>
  );
}
