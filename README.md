# I Have Notions

A reading app for an Enneagram knowledge base kept in Notion. A small Express server talks to the Notion API, and a Vue 3 + Vuetify frontend turns the database's pages into browsable lists and clean, phone-friendly reading pages.

![Screenshot of the Tipos list grouped by Enneagram type](docs/images/type-list.png)

## Why I built this

A therapist I work with keeps detailed notes on the Enneagram types, in Portuguese, in a Notion database. She wanted to share them with other people, but sharing Notion itself would have meant giving them access to her account, and Notion's pages aren't built for quick reading on a phone. I Have Notions gives anyone with the link a clean, mobile-friendly reading view of that content, while the Notion account stays private.

[Visit Live Site](https://i-have-notions.netlify.app/)

## Features

- **Browse by category:** Types, Subtypes, Wings (Asa) and a Glossary, each pulled live from one Notion database and filtered by its `Hierarquia` property.
- **Grouped by type:** pages are sorted into E1–E9 so related notes sit together.
- **Reading view for each page:** the page's text properties appear as expandable sections, followed by the page body.
- **Mobile-first navigation:** an app bar and a bottom navigation bar with back, home and forward buttons.
- **Light and dark themes** that follow the system setting.

## How it works

```
Vue app (Vite, port 5173)  ──/api──▶  Express server (port 5000)  ──▶  Notion API
```

The Notion integration key stays on the server; the browser never sees it. The server also reshapes Notion's deeply nested responses into small, flat JSON objects, so the frontend components only deal with titles and text.

| Endpoint | What it returns |
| --- | --- |
| `GET /api/data/query-data/:database_id` | Database pages grouped by type (E1–E9) |
| `GET /api/data/query-glossary/:database_id` | Glossary pages as a flat list of titles |
| `GET /api/agg/:id` | One page's properties and body text in a single response |
| `GET /api/page/:page_id` | One page's properties |
| `GET /api/block/:block_id` | One page's body text |

Each list endpoint accepts `?Hierarquia=<value>` to filter by category.

## Stack

- **Frontend:** Vue 3, Vue Router, Vuetify 3, Vite, Axios
- **Backend:** Node.js, Express 5, the official Notion SDK (`@notionhq/client`)

## Running it locally

You need Node.js, a [Notion integration](https://www.notion.so/my-integrations) with access to your database, and the database's ID.

1. Create `backend/.env`:

   ```
   NOTION_KEY=your_integration_secret
   PORT=5000
   ```

2. Create `frontend/.env`:

   ```
   VITE_BASE_URI=http://localhost:5000
   VITE_DATABASE_ID=your_database_id
   ```

3. Install dependencies and start both servers:

   ```sh
   (cd backend && npm install)
   (cd frontend && npm install)
   ./scripts/start_fe_be.sh
   ```

   Open http://localhost:5173. The dev server also listens on your local network, so you can test it on your phone.

In production, the backend runs on Netlify's free plan, which is plenty for the app's light traffic.

The app expects the database's title property to be called `Nome`, a select property called `Hierarquia`, and page titles that contain the type (e.g. `E4`).

## What I'd do differently

- **Test the data layer.** The hardest part was working out the shape of the data that different Notion endpoints return; the documentation was missing or out of date in places. I worked it out by trial and error. Today I'd save real API responses as fixtures and write unit tests for the formatting functions in `backend/utils/`, so the expected shape is written down and a change in Notion's API fails a test instead of breaking the page.
- **Render more block types.** Only paragraph blocks are shown right now; headings, lists and toggles are skipped.
- **Make it reusable.** Property names like `Nome` and `Hierarquia` and the E1–E9 types are hard-coded for one database. Moving them into configuration would let the same app serve other Notion knowledge bases.

## License

MIT