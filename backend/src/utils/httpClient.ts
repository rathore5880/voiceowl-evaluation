import axios from "axios";
import { env } from "../config/env";

export const downloadWithRetry = async (url: string) => {
  let lastErr: any;

  for (let i = 0; i < env.download.maxRetries; i++) {
    try {
      await axios.get(url, { responseType: "stream" });
      return;
    } catch (err) {
      lastErr = err;

      const isLast = i === env.download.maxRetries - 1;
      if (isLast) break;

      await new Promise((r) => setTimeout(r, env.download.retryDelayMs));
    }
  }

  throw new Error(`Failed to download audio: ${lastErr}`);
};
