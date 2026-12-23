import type { SessionConfig } from "@elevenlabs/client";
import { readAnalyticsConsent, trackAnalyticsEvent } from "@/lib/analytics";

export const elisDemoSectionId = "talk-to-elis";

function positiveInteger(value: string | undefined, fallback: number) {
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : fallback;
}

export const elisDemo = {
  agentId: import.meta.env.VITE_ELIS_AGENT_ID?.trim() || "agent_2301maj3wmqbfdkvshtphjyaaf8z",
  sessionEndpoint: import.meta.env.VITE_ELIS_SESSION_ENDPOINT?.trim(),
  maxDurationSeconds: positiveInteger(import.meta.env.VITE_ELIS_MAX_DURATION_SECONDS, 120),
  maxAttempts: positiveInteger(import.meta.env.VITE_ELIS_MAX_ATTEMPTS, 3),
  rateWindowSeconds: positiveInteger(import.meta.env.VITE_ELIS_RATE_WINDOW_SECONDS, 600),
};

const attemptKey = "axioware-elis-demo-attempts";
let attempts: number[] = [];

export function reserveElisAttempt() {
  const now = Date.now();
  const earliest = now - elisDemo.rateWindowSeconds * 1000;
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(attemptKey) ?? "null");
    if (Array.isArray(saved)) attempts = saved;
  } catch {
    // The in-memory limit still applies when browser storage is unavailable.
  }
  attempts = attempts.filter((time) => typeof time === "number" && time > earliest && time <= now);
  if (attempts.length >= elisDemo.maxAttempts) return false;
  attempts.push(now);
  try {
    localStorage.setItem(attemptKey, JSON.stringify(attempts));
  } catch {
    // Keep the in-memory window.
  }
  return true;
}

export class ElisSessionError extends Error {}

export async function getElisSession(signal: AbortSignal): Promise<SessionConfig> {
  if (elisDemo.sessionEndpoint) {
    const response = await fetch(elisDemo.sessionEndpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal,
    });
    if (response.status === 429) {
      throw new ElisSessionError("The live demo is busy. Please try again in a few minutes.");
    }
    if (!response.ok) throw new ElisSessionError("Elis couldn’t connect. Please try again.");
    const payload: { token?: unknown } = await response.json();
    if (typeof payload?.token !== "string" || !payload.token.trim()) {
      throw new ElisSessionError("Elis couldn’t connect. Please try again.");
    }
    return { conversationToken: payload.token, connectionType: "webrtc" };
  }
  if (!elisDemo.agentId) throw new ElisSessionError("The live demo is currently unavailable.");
  return { agentId: elisDemo.agentId, connectionType: "webrtc" };
}

export function trackElisEvent(
  name: "elis_call_accepted" | "elis_call_connected" | "elis_call_completed" | "elis_demo_cta_clicked",
  parameters: Record<string, string | number> = {},
) {
  if (readAnalyticsConsent()?.analytics) trackAnalyticsEvent(name, parameters);
}
