export function isSupportedImageSrc(
  src: string | undefined,
  allowedHostnames?: readonly string[],
): src is string {
  if (!src) {
    return false;
  }

  if (src.startsWith('/')) {
    return true;
  }

  try {
    const parsed = new URL(src);
    if (parsed.protocol !== 'https:') {
      return false;
    }

    return allowedHostnames
      ? allowedHostnames.includes(parsed.hostname)
      : true;
  } catch {
    return false;
  }
}
