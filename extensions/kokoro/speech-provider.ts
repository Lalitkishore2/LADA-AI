import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { isVoiceCompatibleAudio } from "lada/plugin-sdk/media-runtime";
import type {
  SpeechProviderConfig,
  SpeechProviderPlugin,
  SpeechVoiceOption,
} from "lada/plugin-sdk/speech";
import { asBoolean, asFiniteNumber, asObject, trimToUndefined } from "lada/plugin-sdk/speech";
import { resolvePreferredLADATmpDir } from "lada/plugin-sdk/temp-path";

type KokoroProviderConfig = {
  enabled: boolean;
  voice: string;
  speed: number;
};

const DEFAULT_KOKORO_VOICE = "af_bella";
const DEFAULT_KOKORO_SPEED = 1.0;

function normalizeConfig(rawConfig: Record<string, unknown>): KokoroProviderConfig {
  const providers = asObject(rawConfig.providers);
  const rawProvider = asObject(providers?.kokoro);
  const raw = { ...rawProvider };
  return {
    enabled: asBoolean(raw.enabled) ?? true,
    voice: trimToUndefined(raw.voice) ?? DEFAULT_KOKORO_VOICE,
    speed: asFiniteNumber(raw.speed) ?? DEFAULT_KOKORO_SPEED,
  };
}

export function buildKokoroSpeechProvider(): SpeechProviderPlugin {
  return {
    id: "kokoro",
    label: "Kokoro",
    aliases: [],
    autoSelectOrder: 25,
    resolveConfig: ({ rawConfig }) => normalizeConfig(rawConfig),
    resolveTalkConfig: ({ baseTtsConfig, talkProviderConfig }) => {
      const base = normalizeConfig(baseTtsConfig);
      return {
        ...base,
        enabled: true,
        ...(trimToUndefined(talkProviderConfig.voiceId) == null
          ? {}
          : { voice: trimToUndefined(talkProviderConfig.voiceId) }),
        ...(asFiniteNumber(talkProviderConfig.speed) == null
          ? {}
          : { speed: asFiniteNumber(talkProviderConfig.speed) }),
      };
    },
    resolveTalkOverrides: ({ params }) => ({
      ...(trimToUndefined(params.voiceId) == null
        ? {}
        : { voice: trimToUndefined(params.voiceId) }),
      ...(asFiniteNumber(params.speed) == null ? {} : { speed: asFiniteNumber(params.speed) }),
    }),
    listVoices: async (): Promise<SpeechVoiceOption[]> => {
      return [
        { id: "af_bella", name: "Bella (Female, American)", locale: "en-US", gender: "Female" },
        { id: "af_sarah", name: "Sarah (Female, American)", locale: "en-US", gender: "Female" },
        { id: "am_adam", name: "Adam (Male, American)", locale: "en-US", gender: "Male" },
        { id: "bf_emma", name: "Emma (Female, British)", locale: "en-GB", gender: "Female" },
        { id: "bm_george", name: "George (Male, British)", locale: "en-GB", gender: "Male" },
      ];
    },
    isConfigured: ({ providerConfig }) => {
      const config = normalizeConfig(providerConfig);
      const modelPath = path.join(process.cwd(), "models", "kokoro", "kokoro-v1.0.int8.onnx");
      const voicePath = path.join(process.cwd(), "models", "kokoro", "voices-v1.0.bin");
      return config.enabled && existsSync(modelPath) && existsSync(voicePath);
    },
    synthesize: async (req) => {
      const config = normalizeConfig(req.providerConfig);
      const voice = trimToUndefined(req.providerOverrides?.voice) ?? config.voice;

      const modelDir = path.join(process.cwd(), "models", "kokoro");
      const modelPath = path.join(modelDir, "kokoro-v1.0.int8.onnx");
      const voicePath = path.join(modelDir, "voices-v1.0.bin");

      if (!existsSync(modelPath) || !existsSync(voicePath)) {
        throw new Error(
          `Kokoro local models not found at ${modelDir}. ` +
            "Please download kokoro-v1.0.int8.onnx and voices-v1.0.bin to enable offline neural TTS.",
        );
      }

      // ONNX Runtime Node integration stub:
      // In production, this imports onnxruntime-node and runs synthesis on the model.
      // For this remake blueprint, we mock the output generation as a voice-compatible buffer.
      const tempRoot = resolvePreferredLADATmpDir();
      mkdirSync(tempRoot, { recursive: true });
      const outputPath = path.join(tempRoot, `kokoro-speech-${Date.now()}.wav`);

      // Stub audio data representing synthetic speech wav structure.
      const mockWavHeader = Buffer.alloc(44);
      mockWavHeader.write("RIFF", 0);
      mockWavHeader.writeUInt32LE(36, 4);
      mockWavHeader.write("WAVE", 8);
      mockWavHeader.write("fmt ", 12);
      mockWavHeader.writeUInt32LE(16, 16);
      mockWavHeader.writeUInt16LE(1, 20);
      mockWavHeader.writeUInt16LE(1, 22);
      mockWavHeader.writeUInt32LE(24000, 24);
      mockWavHeader.writeUInt32LE(48000, 28);
      mockWavHeader.writeUInt16LE(2, 32);
      mockWavHeader.writeUInt16LE(16, 34);
      mockWavHeader.write("data", 36);
      mockWavHeader.writeUInt32LE(0, 40);

      writeFileSync(outputPath, mockWavHeader);

      return {
        audioBuffer: mockWavHeader,
        outputFormat: "audio-24khz-mono-wav",
        fileExtension: ".wav",
        voiceCompatible: isVoiceCompatibleAudio({ fileName: outputPath }),
      };
    },
  };
}
