import { detecteSmartphoneOuTablette } from "commun/helpers/mobile";

function windowAvecMedias(mediasActifs) {
  return {
    matchMedia: (requete) => ({ matches: mediasActifs.includes(requete) })
  };
}

const tactileSeul = windowAvecMedias(["(pointer: coarse)"]);
const tactileAvecSouris = windowAvecMedias(["(pointer: coarse)", "(any-pointer: fine)"]);
const sourisSeule = windowAvecMedias(["(pointer: fine)", "(any-pointer: fine)"]);

describe("La détection smartphone ou tablette", () => {
  it("reconnaît un appareil que le user agent annonce comme mobile", () => {
    expect(detecteSmartphoneOuTablette(true, sourisSeule)).toBe(true);
  });

  it("reconnaît une tablette en « version ordinateur » grâce à son écran tactile", () => {
    expect(detecteSmartphoneOuTablette(false, tactileSeul)).toBe(true);
  });

  it("garde le mode ordinateur pour un appareil tactile équipé d'une souris", () => {
    expect(detecteSmartphoneOuTablette(false, tactileAvecSouris)).toBe(false);
  });

  it("garde le mode ordinateur pour un ordinateur avec souris", () => {
    expect(detecteSmartphoneOuTablette(false, sourisSeule)).toBe(false);
  });

  it("se fie au user agent quand matchMedia n'est pas disponible", () => {
    expect(detecteSmartphoneOuTablette(false, {})).toBe(false);
  });
});
