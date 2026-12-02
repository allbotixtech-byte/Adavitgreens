"use client";

import { useSyncExternalStore } from "react";
import { ADMIN_AUTH_EVENT } from "@/lib/adminApi";

function subscribe(cb) {
  window.addEventListener("storage", cb);
  window.addEventListener(ADMIN_AUTH_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(ADMIN_AUTH_EVENT, cb);
  };
}

function getSnapshot() {
  try {
    return !!localStorage.getItem("admin_token");
  } catch {
    return false;
  }
}

/**
 * Whether an admin token is stored. `null` during server render / hydration,
 * then true/false - and it re-renders on login (ADMIN_AUTH_EVENT) and on
 * logout in another tab ("storage").
 */
export default function useAdminAuth() {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
