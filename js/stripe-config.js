/**
 * Configuration Stripe Marteder Textile (chargée AVANT js/main.js).
 *
 * - Sur Netlify (prod ou deploy preview) : laisser vide pour utiliser
 *   la function locale `/.netlify/functions/create-checkout-session`
 *   (indispensable pour que la preview teste le catalogue de la branche).
 * - Sur GitHub Pages : URL absolue du site Netlify Marteder.
 */
(function () {
  if (window.MARTEDER_STRIPE_CHECKOUT_URL) return;

  var host = '';
  try {
    host = String(window.location.hostname || '');
  } catch (e) {
    host = '';
  }

  var isGitHubPages = /\.github\.io$/i.test(host);
  var isNetlify = /\.netlify\.app$/i.test(host);

  window.MARTEDER_STRIPE_CHECKOUT_URL = isGitHubPages && !isNetlify
    ? 'https://boisterous-twilight-47b574.netlify.app/.netlify/functions/create-checkout-session'
    : '';
})();
