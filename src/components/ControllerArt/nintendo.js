// Product ids of Nintendo Switch controllers, Chrome ("Vendor: 057e Product:
// 2006") and Firefox ("057e-2006-"). Chrome joins two Joy-Cons into one gamepad.
const PRODUCTS = { "200e": "pair", 2006: "left", 2007: "right", 2009: "pro" };

export function getNintendoModel(id = "") {
  const name = id.toLowerCase();
  if (name.includes("joy-con l+r")) return "pair";
  const match = name.match(/vendor: 057e product: ([0-9a-f]{4})|^057e-([0-9a-f]{4})-/);
  return PRODUCTS[match?.[1] || match?.[2]] || null;
}

// A single Joy-Con is read as held sideways (SL and SR on top). Its drawing is
// made from the upright pair and then turned, so the buttons and the stick are
// first translated to what they are on the upright Joy-Con.
const PAIR_INDEX = {
  left: { 0: 14, 1: 13, 2: 12, 3: 15, 4: 18, 5: 19, 6: 6, 8: 4, 9: 8, 10: 10, 16: 17 },
  right: { 0: 1, 1: 3, 2: 0, 3: 2, 4: 20, 5: 21, 7: 7, 8: 5, 9: 9, 10: 11, 16: 16 },
};

// Gamepad state as the upright drawing needs it
export function toDrawingState({ buttons, axes }, model) {
  const map = PAIR_INDEX[model];
  if (!map) return { buttons, axes };

  const upright = [];
  Object.entries(map).forEach(([from, to]) => {
    upright[to] = buttons[from];
  });
  const [x = 0, y = 0] = axes;

  return {
    buttons: upright,
    axes: model === "left" ? [-y, x, 0, 0] : [0, 0, y, -x],
  };
}
