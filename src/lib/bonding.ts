export type BondAtom = { id: number; element: string; x: number; y: number };
export type BondEdge = { id: number; from: number; to: number; type: string; order: number };

export type BondMetalLigandsOptions = {
  /** Whether an element should be treated as a coordination-metal center. */
  isMetal: (element: string) => boolean;
  /** Elements that can donate a lone pair to a metal center (coordinate bond). */
  donorElements?: Set<string>;
  /** Maximum coordinate bonds to add to a single metal center. */
  maxBondsPerMetal?: number;
};

const defaultCapacity = (element: string): number => {
  if (element === "H" || ["F", "Cl", "Br", "I"].includes(element)) return 1;
  if (element === "Be") return 2;
  if (element === "B" || element === "N") return 3;
  if (element === "O") return 2;
  if (element === "C") return 4;
  if (element === "P") return 5;
  if (element === "S") return 6;
  return 4;
};

// Normal covalent valence used by an atom, ignoring ionic bonds (metal-ligand
// electrostatic bonds don't consume the covalent coordination sites here).
const covalentUsed = (id: number, atomsById: Map<number, BondAtom>, bonds: BondEdge[]): number =>
  bonds
    .filter((bond) => (bond.from === id || bond.to === id) && bond.type === "covalent")
    .reduce((sum, bond) => sum + bond.order, 0);

export function bondMetalLigands(
  atoms: BondAtom[],
  bonds: BondEdge[],
  options: BondMetalLigandsOptions,
): BondEdge[] {
  const { isMetal, donorElements = new Set(["N", "O", "S", "P"]), maxBondsPerMetal = 4 } = options;
  const byId = new Map(atoms.map((atom) => [atom.id, atom]));

  const adjacency = new Map<number, Set<number>>();
  const touch = (id: number) => {
    if (!adjacency.has(id)) adjacency.set(id, new Set());
    return adjacency.get(id)!;
  };
  atoms.forEach((atom) => touch(atom.id));
  bonds.forEach((bond) => {
    touch(bond.from).add(bond.to);
    touch(bond.to).add(bond.from);
  });

  const visited = new Set<number>();
  const components: number[][] = [];
  for (const atom of atoms) {
    if (visited.has(atom.id)) continue;
    const component: number[] = [];
    const stack = [atom.id];
    while (stack.length) {
      const id = stack.pop()!;
      if (visited.has(id)) continue;
      visited.add(id);
      component.push(id);
      (adjacency.get(id) ?? []).forEach((next) => {
        if (!visited.has(next)) stack.push(next);
      });
    }
    components.push(component);
  }
  if (components.length <= 1) return bonds;

  const compIndex = new Map<number, number>();
  components.forEach((component, index) => component.forEach((id) => compIndex.set(id, index)));

  const metalBondCount = new Map<number, number>();
  const usedDonor = new Set<number>();
  const nextBonds = [...bonds];
  let nextBondId = Math.max(0, ...bonds.map((bond) => bond.id)) + 1;

  for (const component of components) {
    const metalIds = component.filter((id) => isMetal(byId.get(id)!.element));
    if (metalIds.length === 0) continue;
    const metal = byId.get(metalIds[0])!;
    if ((metalBondCount.get(metal.id) ?? 0) >= maxBondsPerMetal) continue;

    const metalCapacity = defaultCapacity(metal.element) - covalentUsed(metal.id, byId, nextBonds);
    if (metalCapacity <= 0) continue;

    for (const other of components) {
      if (compIndex.get(metal.id) === compIndex.get(other[0]!)) continue;
      if ((metalBondCount.get(metal.id) ?? 0) >= maxBondsPerMetal) break;
      if (metalCapacity <= 0) break;

      const donors = other
        .filter((id) => {
          const atom = byId.get(id)!;
          return (
            donorElements.has(atom.element) &&
            !usedDonor.has(id) &&
            defaultCapacity(atom.element) + 1 - covalentUsed(id, byId, nextBonds) > 0
          );
        })
        .sort(
          (a, b) =>
            Math.hypot(byId.get(a)!.x - metal.x, byId.get(a)!.y - metal.y) -
            Math.hypot(byId.get(b)!.x - metal.x, byId.get(b)!.y - metal.y),
        );

      const donor = byId.get(donors[0]!);
      if (!donor) continue;

      nextBonds.push({
        id: nextBondId++,
        from: metal.id,
        to: donor.id,
        type: "covalent",
        order: 1,
      });
      usedDonor.add(donor.id);
      metalBondCount.set(metal.id, (metalBondCount.get(metal.id) ?? 0) + 1);
    }
  }

  return nextBonds;
}
