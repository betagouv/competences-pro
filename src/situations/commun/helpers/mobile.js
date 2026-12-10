import { isMobile, isIOS, isAndroid, isMobileOnly } from "mobile-device-detect";

// En mode « version pour ordinateur », le user agent d'une tablette Android
// se fait passer pour un ordinateur. On se fie alors au moyen de saisie :
// un écran tactile sans souris ni pavé tactile est traité comme une tablette.
function aUnEcranTactileSansPointeurPrecis(window) {
  if (typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(pointer: coarse)").matches
    && !window.matchMedia("(any-pointer: fine)").matches;
}

export function detecteSmartphoneOuTablette(userAgentMobile, window) {
  return userAgentMobile || aUnEcranTactileSansPointeurPrecis(window);
}

const estSmartphoneOuTablette = detecteSmartphoneOuTablette(isMobile || isIOS || isAndroid, window);
const estSmartphone = isMobileOnly;

export { estSmartphoneOuTablette, estSmartphone };
