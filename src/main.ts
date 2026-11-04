import { createApp } from "@wearesage/vue";
import * as generatedRoutes from "./routes.generated";
import App from "./App.vue";

// Spotify is no longer supported, but @wearesage/vue's sources store auto-selects it
// whenever a token from a previous session is left in localStorage. Clear it before
// the stores are created.
function clearLegacySpotifySession() {
  try {
    localStorage.removeItem("spotify_access_token");
    localStorage.removeItem("spotify_refresh_token");
  } catch {}
}

async function initializeApp() {
  clearLegacySpotifySession();
  const { app, router, pinia } = await createApp(App, { routes: generatedRoutes });

  return { app, router, pinia };
}

initializeApp().catch(console.error);
