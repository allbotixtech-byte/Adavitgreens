/**
 * Routes whose hero fills the viewport and therefore sits *behind* the fixed
 * header — the header renders transparent over them until you scroll, and
 * <main> takes no top offset.
 *
 * Both Header and ConditionalLayout read from here.
 *
 * Currently empty: every public page now uses a solid header with a
 * contained hero (homepage slider) or <PageBanner /> (inner pages), so all
 * pages take the normal top offset. Add a route here only if it gets a
 * full-viewport hero designed to sit under a transparent header again.
 */
const FULL_HERO_ROUTES = new Set([]);

export function hasFullHero(pathname) {
  if (!pathname) return false;
  return FULL_HERO_ROUTES.has(pathname);
}
