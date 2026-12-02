type Win = { open: (url: string, target: string) => { opener: unknown } | null; location: { href: string } };

/** Opens a URL in a new tab; if a popup blocker refuses, navigates the current tab instead. */
export function openExternal(url: string, win: Win = window as unknown as Win) {
  const tab = win.open(url, "_blank");
  if (tab) tab.opener = null;
  else win.location.href = url;
}
