import { definePluginEntry } from "lada/plugin-sdk/plugin-entry";
import { buildKokoroSpeechProvider } from "./speech-provider.js";

export default definePluginEntry({
  id: "kokoro",
  name: "Kokoro Speech",
  description: "Bundled Kokoro local offline speech provider",
  register(api) {
    api.registerSpeechProvider(buildKokoroSpeechProvider());
  },
});
