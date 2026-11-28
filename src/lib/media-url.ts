import stairsImage from "@/assets/metal-stairs.jpg";

const LEGACY_R2_PUBLIC_URL =
  "https://pub-1089741a53bb4ca8be7545910f70ec71.r2.dev";
const LOCAL_MEDIA_PATHS = ["/brand/", "/projects/", "/services/", "/assets/"];
const STATIC_MEDIA_OVERRIDES: Record<string, string> = {
  "/assets/metal-stairs.jpg": stairsImage.src,
};
const LEGACY_MEDIA_OVERRIDES: Record<string, string> = {
  "/media/2026-11-27/0ff8d36d-fa94-4de1-a34c-a5841c94bdc9.webp":
    "/services/ozel-metal-imalat/atolye-kaynak-imalat.webp",
};

export function publicMediaUrl(value: string) {
  const legacyPath = value.startsWith(LEGACY_R2_PUBLIC_URL)
    ? value.slice(LEGACY_R2_PUBLIC_URL.length)
    : value;
  const override =
    STATIC_MEDIA_OVERRIDES[legacyPath] || LEGACY_MEDIA_OVERRIDES[legacyPath];
  if (override) return override;

  const localValue = legacyPath;

  if (
    localValue === "/favicon.ico" ||
    LOCAL_MEDIA_PATHS.some((path) => localValue.startsWith(path))
  ) {
    return localValue;
  }

  return value;
}
