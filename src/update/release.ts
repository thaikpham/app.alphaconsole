// The newest Android release, as the site publishes it (alphacolorlab.com/app-release.json, built from the site's
// data/app-release.json, which `npm run release:android` updates). Pure: no native or React imports, so Node tests load it.

export const RELEASE_URL = "https://alphacolorlab.com/app-release.json";
/** Fixed link that redirects to the newest APK, so the download never points at an old file. */
export const DOWNLOAD_URL = "https://alphacolorlab.com/tai-app/android.apk";

export type AndroidRelease = { version: string; versionCode: number };

/** The android block of the published JSON, or null when it is missing or malformed. Never throws. */
export function parseRelease(json: unknown): AndroidRelease | null {
  if (typeof json !== "object" || json === null) return null;
  const android = (json as { android?: unknown }).android;
  if (typeof android !== "object" || android === null) return null;
  const { version, versionCode } = android as { version?: unknown; versionCode?: unknown };
  if (typeof version !== "string" || version === "") return null;
  if (typeof versionCode !== "number" || !Number.isInteger(versionCode) || versionCode <= 0) return null;
  return { version, versionCode };
}

/** The release when it is newer than the installed build; null when up to date or the installed code is unknown. */
export function newerRelease(release: AndroidRelease | null, installedCode: number | null | undefined): AndroidRelease | null {
  if (!release || typeof installedCode !== "number") return null;
  return release.versionCode > installedCode ? release : null;
}
