import type { PresetSet } from "../src/core/web/lib/presetSets.ts";

/** A copy of a set with every Picture Profile value removed (pp, ppOn, ppBanks, bankIds, recipeId) and its own id.
 *  The bundled data has no set without PP values, so tests derive one from ZV-E10 Hybrid. */
export function withoutPp(set: PresetSet): PresetSet {
  const slots = set.slots.map((slot) => {
    const settings = { ...slot.settings };
    delete settings.pp;
    delete settings.ppOn;
    delete settings.ppBanks;
    delete settings.bankIds;
    delete settings.recipeId;
    return { ...slot, settings };
  });
  return { ...set, id: `${set.id}-no-pp`, slots: slots as PresetSet["slots"] };
}
