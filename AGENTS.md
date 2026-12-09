
## Maps & pricing
- Maps use Leaflet/react-leaflet with OpenStreetMap tiles, routing via public OSRM, geocoding via Nominatim — keyless, no API cost.
- Ride fares live only in src/lib/pricing.ts (computeFare); UI never computes prices itself so the grid stays single-sourced and tested.
- Bénin/West Africa geo data is generated into src/data/geo/*.ts from the user's localites-benin.js/geo.js; regenerate, don't hand-edit.
