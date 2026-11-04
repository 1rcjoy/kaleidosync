import { ref, watch } from "vue";
import { useSketches, storage } from "@wearesage/vue";

const STORAGE_KEY = "autoShuffleVisuals";
const envInterval = Number(import.meta.env.VITE_SHUFFLE_INTERVAL_MS);
export const SHUFFLE_INTERVAL_MS = Number.isFinite(envInterval) && envInterval > 0 ? envInterval : 60_000;

// Module-scope singleton: Menu.vue unmounts on every menu auto-hide and
// visualizer.vue unmounts on route change, so neither can own this state.
const enabled = ref<boolean>(storage.get(STORAGE_KEY) === true);
const paused = ref(false);
const active = ref(false);
const interval = ref<any>(null);

function shuffleNow() {
  if (paused.value) return;
  const sketches = useSketches();
  const count = sketches.iterations.length;
  if (count < 2) return;
  const cur = sketches.index; // -1 when the current shader no longer matches a sketch
  let i = Math.floor(Math.random() * (cur === -1 ? count : count - 1));
  if (cur !== -1 && i >= cur) i += 1;
  sketches.selectSketchByIndex(i);
}

function startTimer() {
  clearInterval(interval.value);
  interval.value = setInterval(shuffleNow, SHUFFLE_INTERVAL_MS);
}

function stopTimer() {
  clearInterval(interval.value);
  interval.value = null;
}

function resetTimer() {
  if (enabled.value && active.value) startTimer();
}

function toggle() {
  enabled.value = !enabled.value;
}

function activate() {
  active.value = true;
  if (enabled.value) startTimer();
}

function deactivate() {
  active.value = false;
  stopTimer();
}

watch(enabled, val => {
  storage.set(STORAGE_KEY, val);
  if (val && active.value) {
    startTimer();
  } else {
    stopTimer();
  }
});

export function useAutoShuffle() {
  return { enabled, paused, toggle, activate, deactivate, resetTimer };
}
