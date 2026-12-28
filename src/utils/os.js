// Android also says "Linux" in its user agent
export const isDesktopLinux = () =>
  typeof navigator !== "undefined" &&
  /Linux/.test(navigator.userAgent) &&
  !/Android/.test(navigator.userAgent);
