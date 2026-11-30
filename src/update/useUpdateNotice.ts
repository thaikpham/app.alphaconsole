// Checks once per app launch whether a newer Android APK is published. Android app only: the web console is always the
// site's current build, and iOS has no release yet. A failed check (offline, site down) shows nothing.
import { useEffect, useState } from "react";
import { Linking, Platform } from "react-native";
import Constants from "expo-constants";

import { DOWNLOAD_URL, RELEASE_URL, newerRelease, parseRelease, type AndroidRelease } from "./release";

let check: Promise<AndroidRelease | null> | null = null;
/** "Để sau" hides the notice until the app is started again. */
let dismissedCode: number | null = null;

function checkOnce(): Promise<AndroidRelease | null> {
  check ??= fetch(RELEASE_URL, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((json) => newerRelease(parseRelease(json), Constants.expoConfig?.android?.versionCode))
    .catch(() => null);
  return check;
}

export function useUpdateNotice() {
  const [release, setRelease] = useState<AndroidRelease | null>(null);

  useEffect(() => {
    if (Platform.OS !== "android") return;
    let alive = true;
    void checkOnce().then((r) => {
      if (alive && r && r.versionCode !== dismissedCode) setRelease(r);
    });
    return () => {
      alive = false;
    };
  }, []);

  return {
    release,
    update: () => void Linking.openURL(DOWNLOAD_URL),
    later: () => {
      dismissedCode = release?.versionCode ?? null;
      setRelease(null);
    },
  };
}
