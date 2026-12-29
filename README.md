# Athenian Petralona Suite
[English](https://athenian-petralona-suite-preview.andreas-8e1.workers.dev/) · [Ελληνικά](https://athenian-petralona-suite-preview.andreas-8e1.workers.dev/el/) · [Sanity Studio](https://athenian-petralona-suite.sanity.studio/)

Run `node build.mjs` with Node 22+ for a static snapshot in dist and a self-contained Cloudflare module in dist/worker.mjs. Use `python3 -m http.server 8149 -b 127.0.0.1 -d dist` for local preview.

Upload dist/worker.mjs as the ES module entry point of athenian-petralona-suite-preview (compatibility date 2025-08-01). This branch has no automatic deploy. Keep gh-pages unchanged. Remove the noindex meta tag before production launch.

Edit the existing Suite record in Sanity and publish. The Worker reads the public production dataset with the Sanity CDN and a one-minute browser cache. The X-Content-Source response header reports sanity or snapshot. Update content.json to refresh the offline data after substantive changes. Images require the Sanity CDN. Schema declaration is in schema.txt.

First five photos form the slideshow. The second appears in the suite section, and the last is the neighbourhood. Keep these positions when replacing images. Booking links open external sites.
