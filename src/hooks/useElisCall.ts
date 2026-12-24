import { useCallback, useEffect, useRef, useState } from "react";
import type { Conversation } from "@elevenlabs/client";
import { elisDemo, ElisSessionError, getElisSession, reserveElisAttempt, trackElisEvent } from "@/lib/elisDemo";

type CallView =
  | { phase: "incoming" }
  | { phase: "connecting" }
  | { phase: "active"; connectedAt: number }
  | { phase: "completed"; title: string; message?: string; duration?: number };

type CallResult = "ended" | "disconnected" | "time_limit" | "cancelled" | "unavailable";

interface CallAttempt {
  controller: AbortController;
  timeout?: number;
  connectedAt?: number;
  session?: Conversation;
}

const connectTimeoutMs = 45_000;
let sessionInProgress = false;

function connectionMessage(error: unknown) {
  if (error instanceof ElisSessionError) return error.message;
  if (error instanceof Error) {
    if (error.name === "NotAllowedError" || error.name === "PermissionDeniedError") {
      return "Allow microphone access in your browser, then call again.";
    }
    if (error.name === "NotFoundError" || error.name === "NotReadableError") {
      return "Check that a microphone is connected and available, then call again.";
    }
  }
  return "Elis couldn’t connect. Please try again.";
}

export function useElisCall() {
  const [view, setView] = useState<CallView>({ phase: "incoming" });
  const [busy, setBusy] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const attempt = useRef<CallAttempt>();
  const mounted = useRef(false);

  const finish = useCallback((call: CallAttempt, result: CallResult, message?: string) => {
    if (call.controller.signal.aborted) return;
    window.clearTimeout(call.timeout);
    call.controller.abort();

    const duration = call.connectedAt === undefined
      ? undefined
      : Math.floor((Date.now() - call.connectedAt) / 1000);
    if (duration !== undefined) {
      trackElisEvent("elis_call_completed", { reason: result, duration_seconds: duration });
    }
    if (mounted.current) {
      setView({
        phase: "completed",
        title: result === "unavailable" ? "Call unavailable" : "Call ended",
        message,
        duration,
      });
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    const stop = () => {
      if (attempt.current) finish(attempt.current, "cancelled");
    };
    window.addEventListener("pagehide", stop);
    return () => {
      mounted.current = false;
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, [finish]);

  const accept = async () => {
    if (attempt.current) return;
    if (!elisDemo.agentId && !elisDemo.sessionEndpoint) {
      setView({ phase: "completed", title: "Call unavailable", message: "The live demo is currently unavailable. You can still book a demo with our team." });
      return;
    }
    if (sessionInProgress) {
      setView({ phase: "completed", title: "Call unavailable", message: "A demo call is already in progress. End that call before starting another." });
      return;
    }

    const call: CallAttempt = { controller: new AbortController() };
    const { signal } = call.controller;
    const stopped = new Promise<void>((resolve) => signal.addEventListener("abort", () => resolve(), { once: true }));
    attempt.current = call;
    sessionInProgress = true;
    setBusy(true);
    setMuted(false);
    setSpeaking(false);
    setView({ phase: "connecting" });

    const connect = async () => {
      if (signal.aborted) return;
      if (!navigator.mediaDevices?.getUserMedia) {
        finish(call, "unavailable", "Microphone access is unavailable in this browser. Open the demo over HTTPS in a supported browser.");
        return;
      }
      if (!reserveElisAttempt()) {
        finish(call, "unavailable", "You’ve reached the live demo limit. Please try again later.");
        return;
      }

      trackElisEvent("elis_call_accepted");
      call.timeout = window.setTimeout(() => finish(call, "unavailable", "Connecting took too long. Check your microphone and connection, then try again."), connectTimeoutMs);

      const permissionStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      permissionStream.getTracks().forEach((track) => track.stop());
      if (signal.aborted) return;

      const [credentials, { Conversation }] = await Promise.all([
        getElisSession(signal),
        import("@elevenlabs/client"),
      ]);
      if (signal.aborted) return;
      const session = await Conversation.startSession({
        ...credentials,
        onModeChange: ({ mode }) => {
          if (!signal.aborted && mounted.current) setSpeaking(mode === "speaking");
        },
        onDisconnect: ({ reason }) => {
          if (call.connectedAt === undefined) {
            finish(call, "unavailable", "The call disconnected before it could start. Please try again.");
          } else if (reason === "error") {
            finish(call, "disconnected", "The connection dropped. You can call again any time.");
          } else {
            finish(call, "ended");
          }
        },
        onError: () => {
          if (call.connectedAt === undefined) {
            finish(call, "unavailable", "Elis couldn’t connect. Please try again.");
          } else {
            finish(call, "disconnected", "The call was interrupted. Please try again.");
          }
        },
      });
      call.session = session;

      try {
        if (signal.aborted) return;
        window.clearTimeout(call.timeout);
        call.connectedAt = Date.now();
        setView({ phase: "active", connectedAt: call.connectedAt });
        trackElisEvent("elis_call_connected");
        call.timeout = window.setTimeout(
          () => finish(call, "time_limit", "This demo reached its time limit. You can call again or book a demo."),
          elisDemo.maxDurationSeconds * 1000,
        );
        await stopped;
      } finally {
        await session.endSession();
      }
    };

    try {
      if (navigator.locks) {
        await navigator.locks.request("axioware-elis-call", { ifAvailable: true }, async (lock) => {
          if (lock) await connect();
          else finish(call, "unavailable", "A demo call is already running in another tab.");
        });
      } else {
        await connect();
      }
    } catch (error) {
      finish(call, "unavailable", connectionMessage(error));
    } finally {
      attempt.current = undefined;
      sessionInProgress = false;
      if (mounted.current) setBusy(false);
    }
  };

  const end = () => {
    const call = attempt.current;
    if (call) finish(call, call.connectedAt === undefined ? "cancelled" : "ended");
  };

  const toggleMute = () => {
    const call = attempt.current;
    if (!call?.session || call.controller.signal.aborted) return;
    call.session.setMicMuted(!muted);
    setMuted(!muted);
  };

  const getLevel = useCallback((output: boolean) => {
    const session = attempt.current?.session;
    if (!session?.isOpen()) return 0;
    return output ? session.getOutputVolume() : session.getInputVolume();
  }, []);

  return {
    view, busy, muted, speaking, accept, end, toggleMute, getLevel,
    decline: () => setView({ phase: "completed", title: "Call declined" }),
  };
}
