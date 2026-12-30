export type BondAtom = { id: number; element: string; x: number; y: number };
export type BondEdge = { id: number; from: number; to: number; type: string; order: number };

export type BondMetalLigandsOptions = {
  /** Whether an element should be treated as a coordination-metal center. */
  isMetal: (element: string) => boolean;
  /** Elements that can donate a lone pair to a metal center (coordinate bond). */
  donorElements?: Set<string>;
  /** Elements that form ionic metal–halide salts (e.g. Cl in MgCl2). */
  halideElements?: Set<string>;
  /** Maximum bonds added to a single metal center. */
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

// Covalent bond order already consumed by an atom (ionic bonds are electrostatic
// and don't consume the same coordination/covalent sites here).
const covalentUsed = (id: number, atomsById: Map<number, BondAtom>, bonds: BondEdge[]): number =>
  bonds
    .filter((bond) => (bond.from === id || bond.to === id) && bond.type === "covalent")
    .reduce((sum, bond) => sum + bond.order, 0);

const dist = (id: number, byId: Map<number, BondAtom>, metal: BondAtom) => {
  const atom = byId.get(id)!;
  return Math.hypot(atom.x - metal.x, atom.y - metal.y);
};

export function bondMetalLigands(
  atoms: BondAtom[],
  bonds: BondEdge[],
  options: BondMetalLigandsOptions,
): BondEdge[] {
  const {
    isMetal,
    donorElements = new Set(["N", "O", "S", "P"]),
    halideElements = new Set(["F", "Cl", "Br", "I"]),
    maxBondsPerMetal = 4,
  } = options;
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

  // A component "has bonds" if at least one PubChem bond stays inside it.
  const compHasBond = new Map<number, boolean>();
  components.forEach((component, index) => {
    const memberIds = new Set(component);
    compHasBond.set(
      index,
      bonds.some((bond) => memberIds.has(bond.from) && memberIds.has(bond.to)),
    );
  });

  const componentHasMetal = new Map<number, boolean>();
  components.forEach((component, index) =>
    componentHasMetal.set(
      index,
      component.some((id) => isMetal(byId.get(id)!.element)),
    ),
  );

  const metalBondCount = new Map<number, number>();
  const usedDonor = new Set<number>();
  const nextBonds = [...bonds];
  let nextBondId = Math.max(0, ...bonds.map((bond) => bond.id)) + 1;

  const addBond = (from: number, to: number, type: BondEdge["type"]) => {
    nextBonds.push({ id: nextBondId++, from, to, type, order: 1 });
    usedDonor.add(to);
    metalBondCount.set(from, (metalBondCount.get(from) ?? 0) + 1);
  };

  // Pass 1: coordinate covalent bonds from a metal center to a lone-pair donor
  // (N/O/S/P) in a disconnected, non-metal component. The "donor component has no
  // metal" gate keeps counterions (e.g. K+ in K4[Fe(CN)6]) from bonding into a
  // different complex and keeps separate complexes from bonding to each other.
  for (const component of components) {
    const metalIds = component.filter((id) => isMetal(byId.get(id)!.element));
    if (metalIds.length === 0) continue;

    for (const metalId of metalIds) {
      const metal = byId.get(metalId)!;
      if ((metalBondCount.get(metalId) ?? 0) >= maxBondsPerMetal) continue;
      const metalCapacity = defaultCapacity(metal.element) - covalentUsed(metalId, byId, nextBonds);
      if (metalCapacity <= 0) continue;

      for (const other of components) {
        if (compIndex.get(metalId) === compIndex.get(other[0]!)) continue;
        if ((metalBondCount.get(metalId) ?? 0) >= maxBondsPerMetal) break;
        if (metalCapacity <= 0) break;
        if (componentHasMetal.get(compIndex.get(other[0]!)!)) continue; // donor component is its own complex

        const donors = other
          .filter((id) => {
            const atom = byId.get(id)!;
            return (
              donorElements.has(atom.element) &&
              !usedDonor.has(id) &&
              defaultCapacity(atom.element) + 1 - covalentUsed(id, byId, nextBonds) > 0
            );
          })
          .sort((a, b) => dist(a, byId, metal) - dist(b, byId, metal));

        const donor = byId.get(donors[0]!);
        if (!donor) continue;
        addBond(metalId, donor.id, "covalent");
      }
    }
  }

  // Pass 2: ionic metal–halide bonds for simple salts whose PubChem record ships
  // with no bonds at all (e.g. MgCl2 -> Mg + Cl + Cl, all disconnected).
  // Only metals in components without existing bonds qualify, so coordination
  // centers already handled in pass 1 (or already bonded) are not re-bonded.
  for (const component of components) {
    const metalIds = component.filter((id) => isMetal(byId.get(id)!.element));
    if (metalIds.length === 0) continue;
    if (compHasBond.get(compIndex.get(component[0]!)!)) continue;

    for (const metalId of metalIds) {
      const metal = byId.get(metalId)!;
      if ((metalBondCount.get(metalId) ?? 0) >= maxBondsPerMetal) continue;

      for (const other of components) {
        if (compIndex.get(metalId) === compIndex.get(other[0]!)) continue;
        if ((metalBondCount.get(metalId) ?? 0) >= maxBondsPerMetal) break;
        if (componentHasMetal.get(compIndex.get(other[0]!)!)) continue;
        if (!other.some((id) => halideElements.has(byId.get(id)!.element))) continue;

        const halides = other
          .filter((id) => halideElements.has(byId.get(id)!.element) && !usedDonor.has(id))
          .sort((a, b) => dist(a, byId, metal) - dist(b, byId, metal));
        const halide = byId.get(halides[0]!);
        if (!halide) continue;
        addBond(metalId, halide.id, "ionic");
      }
    }
  }

  return nextBonds;
}
