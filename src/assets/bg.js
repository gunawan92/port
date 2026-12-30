/**
 * Build the hero background style from a Vue-imported image asset.
 *
 * The previous bg.js was a minified React runtime bundle and could not be
 * used by this Vue application. Keeping this helper small makes the asset
 * explicit and avoids loading another framework at runtime.
 */
export function getHeroBackgroundStyle(imageUrl) {
  if (!imageUrl) return {};

  const safeUrl = String(imageUrl).replace(/"/g, '\\"');

  return {
    '--hero-image': `url("${safeUrl}")`,
  };
}

export default getHeroBackgroundStyle;
