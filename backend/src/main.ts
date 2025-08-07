/**
 * Process entrypoint.
 *
 * Starts the HTTP server on the configured port. All dependency wiring is done
 * in `src/composition/index.ts` and mounted by `src/app.ts`.
 */
import { app } from './app';
import { PORT } from './env';

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});



/*
/env.ts – define and validate environment variables → export typed constants.

/composition/ – wire up clients, adapters, use cases, controllers → export routers/middleware.

/features/ – the actual feature code:

  entities/ – plain types representing domain data.

  ports/ – interfaces that express what we need from the outside world.

  usecases/ – business actions, return objects with a verb (e.g., transcribe()).

  adapters/ – translate between ports and real-world services (HTTP, storage, SDKs).

/app.ts – create Express app, attach middleware/routers.

/main.ts – start the HTTP server.

*/