/** Event the Loader listens for: cover the screen, then route to `detail` (an in-site path). */
export const NAV_EVENT = "jab:navigate";

/** Navigate inside the site behind the loading screen (use instead of router.push). */
export function navigate(href: string) {
  window.dispatchEvent(new CustomEvent<string>(NAV_EVENT, { detail: href }));
}
