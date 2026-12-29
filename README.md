# Athenian Petralona Suite
[English](https://athenian-petralona-suite-preview.andreas-8e1.workers.dev/) · [Ελληνικά](https://athenian-petralona-suite-preview.andreas-8e1.workers.dev/el/) · [Sanity Studio](https://athenian-petralona-suite.sanity.studio/)

Run `node build.mjs` with Node 22+ for a static snapshot in dist and a self-contained Cloudflare module in dist/worker.mjs. Use `python3 -m http.server 8149 -b 127.0.0.1 -d dist` for local preview.

Upload dist/worker.mjs as the ES module entry point of athenian-petralona-suite-preview (compatibility date 2025-08-01). This branch has no automatic deploy. Keep gh-pages unchanged. Remove the noindex meta tag before production launch.

Edit the existing Suite record in Sanity and publish. The Worker reads the public production dataset with the Sanity CDN and a one-minute browser cache. The X-Content-Source response header reports sanity or snapshot. Update content.json to refresh the offline data after substantive changes. Images require the Sanity CDN. Schema declaration is in schema.txt.

First five photos form the slideshow. The second appears in the suite section, and the last is the neighbourhood. Keep these positions when replacing images. Booking links open external sites.

## Visitor guide
The Worker provides /weather via MET Norway Locationforecast. Local static previews display the fallback link. The map uses Leaflet 1.9.4 and OpenStreetMap tiles. Distances are approximate straight-line estimates. Update points and coordinates in app.js.

Edit the FAQ and seasonal offers in Sanity. Keep the four seasons in spring, summer, autumn, winter order. Arrival month controls the season. Run `node test.mjs` to check all months. A visitor sends the prepared WhatsApp message themselves. No offers are automatically applied.

## Bookings and navigation
The direct field in Sanity is the RoomPanda property URL. The bilingual date and adult forms send GET requests to its rooms page. The provider handles availability, prices and checkout. Keep the static HTML fallback in sync if changing properties.

The POI coordinates in app.js are derived from © OpenStreetMap contributors (https://www.openstreetmap.org/copyright, ODbL 1.0) and the original visitor guide. The coordinates are approximate and the list is curated, not a live business directory. Refresh addresses before launch. The arrival map uses separate departure points. Google Maps computes routes.

Season photos and licence links are in seasonalImages in app.js and shown under the quote form. Keep attribution when changing photos. The house rules and arrival summary read the stable keys faq1, faq3 and faq4. Edit these FAQ entries in place.
