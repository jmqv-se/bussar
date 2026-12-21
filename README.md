# Bussar

Hemskärmsapp (PWA) som visar Länstrafiken Kronobergs bussar på en karta i realtid.

Data: GTFS Regional från [Trafiklab](https://www.trafiklab.se/api/gtfs-datasets/gtfs-regional/) (operatör `krono`). API-nycklarna ligger inte i koden; appen frågar efter dem och sparar dem i telefonen. Karta: OpenStreetMap via [Leaflet](https://leafletjs.com) (BSD-2).
