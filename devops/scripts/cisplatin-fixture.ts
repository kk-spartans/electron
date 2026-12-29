import { bondMetalLigands } from "../../src/lib/bonding";

// Mimic what spawnFormula builds from PubChem CID 5702198 (the record returned for
// the name "cisplatin"): separated 2x NH3 + PtCl2, with NO Pt-N bonds. N donors are
// placed far from Pt to prove bonding is driven by connected components, not by
// proximity.
const atoms = [
  { id: 1, element: "Pt", x: 0, y: 0 },
  { id: 2, element: "Cl", x: 1, y: 0 },
  { id: 3, element: "Cl", x: -1, y: 0 },
  { id: 4, element: "N", x: 5, y: 0 },
  { id: 5, element: "N", x: 5, y: 5 },
  { id: 6, element: "H", x: 5.4, y: 0.4 },
  { id: 7, element: "H", x: 4.7, y: -0.4 },
  { id: 8, element: "H", x: 5, y: 1 },
  { id: 9, element: "H", x: 5.4, y: 5.4 },
  { id: 10, element: "H", x: 4.7, y: 4.6 },
  { id: 11, element: "H", x: 5, y: 6 },
];
const bonds = [
  { id: 1, from: 1, to: 2, type: "ionic", order: 1 },
  { id: 2, from: 1, to: 3, type: "ionic", order: 1 },
  { id: 3, from: 4, to: 6, type: "covalent", order: 1 },
  { id: 4, from: 4, to: 7, type: "covalent", order: 1 },
  { id: 5, from: 4, to: 8, type: "covalent", order: 1 },
  { id: 6, from: 5, to: 9, type: "covalent", order: 1 },
  { id: 7, from: 5, to: 10, type: "covalent", order: 1 },
  { id: 8, from: 5, to: 11, type: "covalent", order: 1 },
];

const connected = bondMetalLigands(atoms, bonds, {
  isMetal: (el) => el === "Pt",
});

let failures = 0;
function check(name: string, cond: boolean) {
  console.log(`${cond ? "PASS" : "FAIL"}: ${name}`);
  if (!cond) failures++;
}

// Pt should be bonded to both N donors (one per ammonia fragment).
const ptN = connected.filter(
  (b) =>
    b.type === "covalent" &&
    b.order === 1 &&
    ((b.from === 1 && b.to >= 4) || (b.to === 1 && b.from >= 4)),
);
check("Pt bonded to both N donors", ptN.length === 2);

// The whole structure must become a single connected molecule reachable from Pt.
const adj = new Map<number, number[]>();
for (const b of connected) {
  if (!adj.has(b.from)) adj.set(b.from, []);
  if (!adj.has(b.to)) adj.set(b.to, []);
  adj.get(b.from)!.push(b.to);
  adj.get(b.to)!.push(b.from);
}
const seen = new Set([1]);
const stack = [1];
while (stack.length) {
  const id = stack.pop()!;
  for (const nb of adj.get(id) ?? []) {
    if (!seen.has(nb)) {
      seen.add(nb);
      stack.push(nb);
    }
  }
}
check("All 11 atoms reachable from Pt (single connected molecule)", seen.size === 11);

// Existing Pt-Cl bonds preserved, no duplicate bond ids.
const ptCl = connected.filter(
  (b) => (b.from === 1 || b.to === 1) && (b.from === 2 || b.to === 2 || b.from === 3 || b.to === 3),
);
check("Pt-Cl bonds preserved", ptCl.length === 2);
const ids = connected.map((b) => b.id);
check("Bond ids unique", new Set(ids).size === ids.length);

// A genuinely connected structure (e.g. water) is left untouched.
const water = bondMetalLigands(
  [
    { id: 1, element: "O", x: 0, y: 0 },
    { id: 2, element: "H", x: 1, y: 0 },
    { id: 3, element: "H", x: -1, y: 0 },
  ],
  [
    { id: 1, from: 1, to: 2, type: "covalent", order: 1 },
    { id: 2, from: 1, to: 3, type: "covalent", order: 1 },
  ],
  { isMetal: () => false },
);
check("Connected structure with no metal is unchanged", water.length === 2);

console.log(
  failures === 0 ? "\nAll cisplatin fixture checks passed" : `\n${failures} check(s) failed`,
);
process.exit(failures === 0 ? 0 : 1);
