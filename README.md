# Heal with Prana

A React and Vite website for Heal with Prana.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run build` to create a production build. Configure your hosting provider to serve `index.html` for client-side routes.

The booking form opens a pre-filled WhatsApp message; the visitor must send it, and the form does not store submissions or confirm appointments. The WhatsApp number and separate call number are configured in `src/main.jsx`. The supplied images are stored locally, and fonts are hosted by Google Fonts.

The health-concern directory follows the shared reference's categories and concern counts. Some names and descriptions are phrased differently to avoid implying that a wellness session treats a medical condition. Category links can be shared using their URL.
