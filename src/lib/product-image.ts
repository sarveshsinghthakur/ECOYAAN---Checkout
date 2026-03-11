const LOCAL_PLACEHOLDER_IMAGE = "/product-placeholder.svg";

export function resolveProductImage(rawImage: string): string {
  if (!rawImage?.trim()) {
    return LOCAL_PLACEHOLDER_IMAGE;
  }

  const normalizedImage = rawImage.startsWith("http://") || rawImage.startsWith("https://")
    ? rawImage
    : `https://${rawImage}`;

  try {
    const { hostname } = new URL(normalizedImage);

    if (hostname === "via.placeholder.com") {
      return LOCAL_PLACEHOLDER_IMAGE;
    }

    return normalizedImage;
  } catch {
    return LOCAL_PLACEHOLDER_IMAGE;
  }
}
