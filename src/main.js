import Alpine from "alpinejs";
import { CONSENT_STORAGE_KEY, loadAnalytics, unloadAnalytics } from "./analytics.js";

Alpine.store("consent", {
  reset() {
    try {
      localStorage.removeItem(CONSENT_STORAGE_KEY);
      unloadAnalytics();
      window.location.reload();
    } catch {
      /* storage blocked: there is no saved choice to reset */
    }
  },
});

Alpine.data("cookieBanner", () => ({
  visible: false,

  init() {
    let stored = null;
    try {
      stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    } catch {
      /* storage blocked: ask again */
    }
    if (!stored) {
      this.visible = true;
      return;
    }
    try {
      if (JSON.parse(stored).value === "accepted") loadAnalytics();
    } catch {
      /* ignore malformed */
    }
  },

  decide(value) {
    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({ value, date: new Date().toISOString() }),
      );
    } catch {
      /* storage blocked: the choice lasts for this page only */
    }
    if (value === "accepted") loadAnalytics();
    else unloadAnalytics();
    this.visible = false;
  },
}));

const words = ["in Tours", "in Bristol", "on the train", "in parallel"];
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

Alpine.data("typewriter", () => ({
  text: "",

  async init() {
    for (let i = 0; ; i = (i + 1) % words.length) {
      for (const char of words[i]) {
        await wait(75);
        this.text += char;
      }
      await wait(2300);
      while (this.text) {
        await wait(40);
        this.text = this.text.slice(0, -1);
      }
    }
  },
}));

Alpine.start();
