import { defineConfig } from "vite";
import { createSageConfig } from "@wearesage/vue/vite";
import { config } from "dotenv";

config();

// Pure magic - one function call!
export default defineConfig(async () => {
  const baseConfig = await createSageConfig({
    router: true
  });

  // Fix dayjs ES module issue from AppKit - merge configs properly
  return {
    ...baseConfig,
    optimizeDeps: {
      ...baseConfig.optimizeDeps,
      include: [...(baseConfig.optimizeDeps?.include || []), "dayjs", "dayjs/locale/en", "dayjs/esm/locale/en", "music-metadata"],
      // These packages ship raw source with .vue files; letting the dep optimizer
      // bundle their .ts while externalizing their .vue creates two copies of the
      // router/store modules in dev (main.ts uses the bundled copy, components use
      // source), which breaks route matching (404 on every page).
      exclude: [...(baseConfig.optimizeDeps?.exclude || []), "@wearesage/vue", "@wearesage/editor"]
    }
  };
});
