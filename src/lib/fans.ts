export type FanProduct = {
  id: string;
  name: string;
  image: string;
  details: {
    category: "Ceiling Fan";
    finish: string;
    sweep: string;
    motor: string;
  };
};

export const fans: FanProduct[] = [
  ["aura-4-blade", "Aura 4 Blade", "03", "Smoked brown", "1200 mm", "Standard ceiling motor"],
  ["fluido-wave", "Fluido Wave", "04", "Pearl white", "1200 mm", "Decorative ceiling motor"],
  ["nucleoid", "Nucleoid", "05", "Champagne gold", "1200 mm", "High air delivery"],
  ["caio", "Caio", "07", "Wood finish", "1200 mm", "Decorative ceiling motor"],
  ["aura-designer", "Aura Designer", "08", "Blush copper", "1200 mm", "Decorative ceiling motor"],
  ["activbdc", "ActivBDC", "16", "Warm beige", "1200 mm", "BLDC energy saver"],
  ["silentpro-senza", "SilentPro Senza", "31", "Walnut", "1200 mm", "Silent BLDC platform"],
  ["grandis", "Grandis", "32", "Ivory gold", "1200 mm", "Premium decorative motor"],
  ["brown-copper", "Cairo Copper", "33", "Copper brown", "1200 mm", "High air delivery"],
  ["aura-blanc", "Aura Blanc", "37", "Charcoal", "1200 mm", "Decorative ceiling motor"],
  ["avancer-prime", "Avancer Prime", "38", "Rosewood", "1200 mm", "High speed motor"],
  ["aurora-blades", "Aurora Blades", "39", "Silver white", "1200 mm", "High air delivery"],
  ["aura2-designer", "Aura2 Designer", "40", "Champagne", "1200 mm", "Decorative ceiling motor"],
  ["designer-wooden", "Designer Wooden", "41", "Ivory wood", "1200 mm", "Decorative ceiling motor"],
  ["aura-prime", "Aura Prime", "42", "Espresso", "1200 mm", "High speed motor"],
  ["aura-prime-brown", "Aura Prime Brown", "43", "Bronze", "1200 mm", "High speed motor"],
  ["highspeed-blue", "Highspeed Blue", "47", "Royal blue", "1200 mm", "High speed motor"],
  ["surebreeze", "SureBreeze", "56", "Black", "1200 mm", "Reliable air delivery"],
  ["surebreeze-ivory", "SureBreeze Ivory", "57", "Ivory", "1200 mm", "Reliable air delivery"],
  ["surebreeze-brown", "SureBreeze Brown", "58", "Coffee brown", "1200 mm", "Reliable air delivery"],
  ["surebreeze-copper", "SureBreeze Copper", "59", "Copper", "1200 mm", "Reliable air delivery"],
  ["surebreeze-maroon", "SureBreeze Maroon", "62", "Maroon", "1200 mm", "Reliable air delivery"],
  ["surebreeze-walnut", "SureBreeze Walnut", "63", "Walnut", "1200 mm", "Reliable air delivery"],
  ["surebreeze-coral", "SureBreeze Coral", "64", "Coral", "1200 mm", "Reliable air delivery"],
].map(([id, name, imageNumber, finish, sweep, motor]) => ({
  id,
  name,
  image: `/fans/crompton-ceiling-${imageNumber}.png`,
  details: {
    category: "Ceiling Fan",
    finish,
    sweep,
    motor,
  },
}));
