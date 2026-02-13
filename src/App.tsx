import { Map } from "react-map-gl/maplibre";

const INITIAL_VIEW = {
  longitude: -3.4,
  latitude: 55.3,
  zoom: 5.5,
};

export default function App() {
  return (
    <div className="w-full h-full relative">
      <Map
        initialViewState={INITIAL_VIEW}
        mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
        style={{ width: "100%", height: "100%" }}
      />

      <div className="absolute top-4 left-4 bg-gray-900/90 text-white rounded-lg p-4 backdrop-blur-sm max-w-xs">
        <h1 className="text-lg font-semibold">EV Charger Deserts</h1>
        <p className="text-sm text-gray-400 mt-1">
          Mapping public charging coverage across the UK
        </p>
      </div>
    </div>
  );
}
