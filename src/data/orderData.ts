import { GameState, OrderBranchType, SkillElement } from '../types/game';
import { hasTerravoraUnlocked } from './gameData';

export interface OrderClueRequirement {
  id: string;
  label: string;
  check: (state: GameState) => boolean;
}

export type OrderActTag = 'Act I' | 'Act II' | 'Act III' | 'Beyond';

export interface OrderNodeDef {
  id: string;
  branch: OrderBranchType;
  slotIndex: number;
  actTag: OrderActTag;
  alsoActTag?: OrderActTag;
  maskedName: string;
  revealedName: string;
  title: string;
  regionLabel: string;
  continentNum: number; // 1..8
  element: SkillElement | 'Chaos';
  enemyLevel?: number;
  recommendedCp?: number;
  bossPortraitId?: string;
  parentGodId?: string;
  clusterIndex?: 1 | 2 | 3;
  playableInCh1: boolean;
  mapTargetId?: string;
  isStoryRevealed?: (state: GameState) => boolean;
  isSneakPeeked?: (state: GameState) => boolean;
  isEscaped?: (state: GameState) => boolean;
  huntActionKind?: 'solstice' | 'harbinger_water' | 'malakor_envoy' | 'harbinger_earth';
  loreMasked: string;
  loreRevealed: string;
  loreEscaped?: string;
  clues: OrderClueRequirement[];
  isDefeated: (state: GameState) => boolean;
}

export const CHAOS_GOD_NODES: OrderNodeDef[] = [
  {
    id: 'god_nyxor',
    branch: 'chaos_god',
    slotIndex: 1,
    actTag: 'Act III',
    maskedName: 'Chaos God I · Veiled',
    revealedName: 'Nyxor',
    title: 'Weaver of the Abyssal Veil',
    regionLabel: 'Upper Web · Aetheris Horizon',
    continentNum: 3,
    element: 'Chaos',
    playableInCh1: false,
    mapTargetId: 'air',
    isSneakPeeked: (s) =>
      s.reclaimedContinents.includes('earth') ||
      s.currentContinentId === 'air' ||
      s.reclaimedContinents.includes('air'),
    isStoryRevealed: (s) =>
      s.reclaimedContinents.includes('air') ||
      (s.revealedOrderNodes ?? []).includes('god_nyxor'),
    loreMasked:
      'A primordial eye spinning threads above the Demon King. Pierces the veil as Act III nears.',
    loreRevealed:
      'First Chaos God revealed above Astralis—its abyssal gaze tethered Thalassa, Malakor, and the fallen skies of Aetheris.',
    clues: [
      {
        id: 'clue_nyxor_1',
        label: 'Unmask Thalassa & Trace Malakor',
        check: (s) =>
          s.reclaimedContinents.includes('water') &&
          ((s.escapedOrderNodes ?? []).includes('harb_malakor') ||
            (s.defeatedOrderNodes ?? []).includes('harb_malakor')),
      },
      {
        id: 'clue_nyxor_2',
        label: 'Shatter Bramok & Corner Act II',
        check: (s) => s.reclaimedContinents.includes('earth'),
      },
      {
        id: 'clue_nyxor_3',
        label: 'Pierce the Veil in Act III · Aetheris',
        check: (s) =>
          s.reclaimedContinents.includes('air') ||
          (s.revealedOrderNodes ?? []).includes('god_nyxor'),
      },
    ],
    isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes('god_nyxor'),
  },
  {
    id: 'god_aetherion',
    branch: 'chaos_god',
    slotIndex: 2,
    actTag: 'Beyond',
    maskedName: 'Chaos God II · Veiled',
    revealedName: 'Aetherion',
    title: 'Architect of Ruin',
    regionLabel: 'Cosmic Apex · Astralis',
    continentNum: 6,
    element: 'Chaos',
    playableInCh1: false,
    mapTargetId: 'chaos',
    isStoryRevealed: (s) => s.reclaimedContinents.length >= 5,
    loreMasked:
      'Pulls the central threads behind the Demon King’s outer dominions.',
    loreRevealed:
      'Forged the obsidian shards binding Darkness Generals across central Astralis.',
    clues: [
      {
        id: 'clue_aeth_1',
        label: 'Break the Generals of Pelagos & Terravora',
        check: (s) =>
          s.liberatedNodes.includes('solstice_harbor') &&
          s.reclaimedContinents.includes('earth'),
      },
      {
        id: 'clue_aeth_2',
        label: 'Unveil Central Astralis Harbingers',
        check: (s) => (s.revealedOrderNodes ?? []).includes('god_aetherion'),
      },
    ],
    isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes('god_aetherion'),
  },
  {
    id: 'god_khaos_vorn',
    branch: 'chaos_god',
    slotIndex: 3,
    actTag: 'Beyond',
    maskedName: 'Chaos God III · Veiled',
    revealedName: 'Khaos-Vorn',
    title: 'Maw of Entropy',
    regionLabel: 'Hidden Eclipse Spire · Astralis',
    continentNum: 8,
    element: 'Chaos',
    playableInCh1: false,
    mapTargetId: 'chaos',
    isStoryRevealed: (s) => s.reclaimedContinents.length >= 7,
    loreMasked:
      'Sits at the highest shadow throne above Darkness itself.',
    loreRevealed:
      'Consumes fallen realms to feed the Eclipse; awaits beyond the final continent of Astralis.',
    clues: [
      {
        id: 'clue_kv_1',
        label: 'Breach Obsidian Eclipse Citadel',
        check: (s) =>
          (s.raidSuppressionUntil?.darkness ?? 0) > 0 ||
          s.completedContracts.includes('contract_eclipse_hq'),
      },
      {
        id: 'clue_kv_2',
        label: 'Reclaim all 8 Continents of Astralis',
        check: (s) => s.reclaimedContinents.length >= 8,
      },
    ],
    isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes('god_khaos_vorn'),
  },
];

export const DEMON_KING_NODE: OrderNodeDef = {
  id: 'demon_king_sovereign',
  branch: 'demon_king',
  slotIndex: 1,
  actTag: 'Beyond',
  maskedName: 'The Demon King · Veiled',
  revealedName: 'The Demon King',
  title: 'Sovereign of Darkness',
  regionLabel: 'Obsidian Throne · Astralis',
  continentNum: 8,
  element: 'Void',
  enemyLevel: 95,
  recommendedCp: 48000,
  playableInCh1: false,
  mapTargetId: 'chaos',
  isStoryRevealed: (s) => s.reclaimedContinents.length >= 7,
  loreMasked:
    'Supreme commander of the Darkness Generals—yet older silk threads coil above his crown.',
  loreRevealed:
    'Supreme warlord commanding Darkness across Astralis—steered from above by Nyxor, Aetherion, and Khaos-Vorn.',
  clues: [
    {
      id: 'clue_dk_1',
      label: 'Expose Pyra (Act I · Pelagos)',
      check: (s) =>
        s.liberatedNodes.includes('solstice_harbor') ||
        (s.revealedOrderNodes ?? []).includes('gen_pyra'),
    },
    {
      id: 'clue_dk_2',
      label: 'Expose Act II & Act III Generals',
      check: (s) =>
        s.reclaimedContinents.includes('earth') && s.reclaimedContinents.includes('air'),
    },
    {
      id: 'clue_dk_3',
      label: 'Reclaim the Outer Continents of Astralis',
      check: (s) => s.reclaimedContinents.length >= 8,
    },
  ],
  isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes('demon_king_sovereign'),
};

/**
 * Main Order General distribution:
 * - Act I (Pelagos): 1 General (Pyra)
 * - Act II (Terravora): 1 General (General II · Iron Bastion)
 * - Act III (Aetheris): 2 Generals (General III & General IV)
 * - Beyond (Acts IV+): Generals V–VIII
 */
export const DARKNESS_GENERAL_NODES: OrderNodeDef[] = [
  {
    id: 'gen_pyra',
    branch: 'darkness_general',
    slotIndex: 1,
    actTag: 'Act I',
    maskedName: 'Act I General · Veiled',
    revealedName: 'Pyra',
    title: 'Cinder Warlord',
    regionLabel: 'Act I · Pelagos · Solstice Harbor',
    continentNum: 1,
    element: 'Ash',
    enemyLevel: 30,
    recommendedCp: 26000,
    bossPortraitId: 'solstice_harbor',
    playableInCh1: true,
    mapTargetId: 'solstice_harbor',
    isStoryRevealed: (s) =>
      (s.highestStage ?? 1) >= 41 ||
      s.liberatedNodes.includes('lumenbrook') ||
      s.liberatedNodes.includes('amberfin_pier') ||
      s.liberatedNodes.includes('saltwind_reach') ||
      s.clearedOutposts.includes('outpost_gloomwake') ||
      s.liberatedNodes.includes('solstice_harbor'),
    huntActionKind: 'solstice',
    loreMasked:
      'Sole Darkness General commanding the Pelagos invasion. Breach eastern ports or Gloomwake Bastion to trace her banner.',
    loreRevealed:
      'Act I’s sole Darkness General—forged an ash-iron blockade at Solstice Harbor while searching Pelagos for a drowned seal.',
    clues: [
      {
        id: 'clue_pyra_1',
        label: 'Liberate Amberfin Pier or Saltwind Reach',
        check: (s) =>
          s.liberatedNodes.includes('amberfin_pier') ||
          s.liberatedNodes.includes('saltwind_reach') ||
          s.reclaimedContinents.includes('water'),
      },
      {
        id: 'clue_pyra_2',
        label: 'Purge Gloomwake Bastion',
        check: (s) =>
          s.clearedOutposts.includes('outpost_gloomwake') ||
          s.liberatedNodes.includes('solstice_harbor'),
      },
      {
        id: 'clue_pyra_3',
        label: 'Breach Solstice Harbor (Pelagos I-13)',
        check: (s) =>
          s.liberatedNodes.includes('solstice_harbor') ||
          (s.revealedOrderNodes ?? []).includes('gen_pyra'),
      },
    ],
    isDefeated: (s) =>
      s.liberatedNodes.includes('solstice_harbor') ||
      s.reclaimedContinents.includes('water') ||
      (s.defeatedOrderNodes ?? []).includes('gen_pyra'),
  },
  {
    id: 'gen_2',
    branch: 'darkness_general',
    slotIndex: 2,
    actTag: 'Act II',
    maskedName: 'Act II General · Veiled',
    revealedName: 'Stone Marshal',
    title: 'General of Terravora',
    regionLabel: 'Act II · Terravora · Iron Bastion',
    continentNum: 2,
    element: 'Earth',
    playableInCh1: false,
    mapTargetId: 'ironroot_bastion',
    isStoryRevealed: (s) =>
      hasTerravoraUnlocked(s) &&
      (s.liberatedNodes.includes('canyon_ward') ||
        s.liberatedNodes.includes('ironroot_bastion') ||
        s.reclaimedContinents.includes('earth')),
    loreMasked: 'Commands Terravora’s stone bastions across the Amberfin Strait.',
    loreRevealed:
      'Sole Darkness General of Terravora—fortified the concentric stone rings of Iron Bastion.',
    clues: [
      {
        id: 'clue_gen2_1',
        label: 'Cross the Storm-Wall into Terravora',
        check: (s) => hasTerravoraUnlocked(s) || s.reclaimedContinents.includes('earth'),
      },
      {
        id: 'clue_gen2_2',
        label: 'Break Iron Bastion (Terravora II-15)',
        check: (s) =>
          s.liberatedNodes.includes('ironroot_bastion') ||
          s.reclaimedContinents.includes('earth') ||
          (s.defeatedOrderNodes ?? []).includes('gen_2'),
      },
    ],
    isDefeated: (s) =>
      s.liberatedNodes.includes('ironroot_bastion') ||
      s.reclaimedContinents.includes('earth') ||
      (s.defeatedOrderNodes ?? []).includes('gen_2'),
  },
  {
    id: 'gen_3',
    branch: 'darkness_general',
    slotIndex: 3,
    actTag: 'Act III',
    maskedName: 'Act III General I · Veiled',
    revealedName: 'Gale-Warden',
    title: 'First General of Aetheris',
    regionLabel: 'Act III · Aetheris · Cloudspire',
    continentNum: 3,
    element: 'Air',
    playableInCh1: false,
    mapTargetId: 'air',
    isStoryRevealed: (s) =>
      s.reclaimedContinents.includes('earth') || s.reclaimedContinents.includes('air'),
    loreMasked: 'First of two Darkness Generals holding the shattered skies of Aetheris.',
    loreRevealed: 'Commands Cloudspire’s brass sky-locks in Aetheris.',
    clues: [
      {
        id: 'clue_gen3_1',
        label: 'Reclaim Terravora to reach Act III',
        check: (s) => s.reclaimedContinents.includes('earth'),
      },
    ],
    isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes('gen_3'),
  },
  {
    id: 'gen_4',
    branch: 'darkness_general',
    slotIndex: 4,
    actTag: 'Act III',
    maskedName: 'Act III General II · Veiled',
    revealedName: 'Storm Arbitrator',
    title: 'Second General of Aetheris',
    regionLabel: 'Act III · Aetheris · Halcyon Crown',
    continentNum: 3,
    element: 'Void',
    playableInCh1: false,
    mapTargetId: 'air',
    isStoryRevealed: (s) => s.reclaimedContinents.includes('air'),
    loreMasked: 'Second Darkness General of Aetheris, presiding over the upper gale-citadels.',
    loreRevealed: 'Executes Nyxor’s aerial decrees across Halcyon Crown.',
    clues: [
      {
        id: 'clue_gen4_1',
        label: 'Ascend to Aetheris (Act III)',
        check: (s) => s.reclaimedContinents.includes('air') || (s.defeatedOrderNodes ?? []).includes('gen_4'),
      },
    ],
    isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes('gen_4'),
  },
  {
    id: 'gen_5',
    branch: 'darkness_general',
    slotIndex: 5,
    actTag: 'Beyond',
    maskedName: 'Darkness General V · Veiled',
    revealedName: 'General V',
    title: 'Warden of Continent IV',
    regionLabel: 'Continent 4 of Astralis',
    continentNum: 4,
    element: 'Shadow',
    playableInCh1: false,
    loreMasked: 'Commands the outer fire-and-ash frontiers beyond Aetheris.',
    loreRevealed: 'Awaits beyond Act III.',
    clues: [
      {
        id: 'clue_gen5_1',
        label: 'Advance beyond Act III',
        check: (s) => (s.defeatedOrderNodes ?? []).includes('gen_5'),
      },
    ],
    isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes('gen_5'),
  },
  {
    id: 'gen_6',
    branch: 'darkness_general',
    slotIndex: 6,
    actTag: 'Beyond',
    maskedName: 'Darkness General VI · Veiled',
    revealedName: 'General VI',
    title: 'Warden of Continent V',
    regionLabel: 'Continent 5 of Astralis',
    continentNum: 5,
    element: 'Shadow',
    playableInCh1: false,
    loreMasked: 'Governs the thorn-shrouded catacombs of Continent V.',
    loreRevealed: 'Awaits beyond Continent IV.',
    clues: [
      {
        id: 'clue_gen6_1',
        label: 'Advance past Continent IV',
        check: (s) => (s.defeatedOrderNodes ?? []).includes('gen_6'),
      },
    ],
    isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes('gen_6'),
  },
  {
    id: 'gen_7',
    branch: 'darkness_general',
    slotIndex: 7,
    actTag: 'Beyond',
    maskedName: 'Darkness General VII · Veiled',
    revealedName: 'General VII',
    title: 'Warden of Continent VI',
    regionLabel: 'Continent 6 of Astralis',
    continentNum: 6,
    element: 'Void',
    playableInCh1: false,
    loreMasked: 'Directs the iron legions of Astralis’ sixth realm.',
    loreRevealed: 'Awaits beyond Continent V.',
    clues: [
      {
        id: 'clue_gen7_1',
        label: 'Advance past Continent V',
        check: (s) => (s.defeatedOrderNodes ?? []).includes('gen_7'),
      },
    ],
    isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes('gen_7'),
  },
  {
    id: 'gen_8',
    branch: 'darkness_general',
    slotIndex: 8,
    actTag: 'Beyond',
    maskedName: 'Darkness General VIII · Veiled',
    revealedName: 'General VIII',
    title: 'Shield of the Obsidian Throne',
    regionLabel: 'Continents VII–VIII of Astralis',
    continentNum: 7,
    element: 'Void',
    playableInCh1: false,
    loreMasked: 'Personal shield-marshal guarding the Demon King’s outer gates.',
    loreRevealed: 'Awaits at the threshold of the Obsidian Throne.',
    clues: [
      {
        id: 'clue_gen8_1',
        label: 'Advance past Continent VI',
        check: (s) => (s.defeatedOrderNodes ?? []).includes('gen_8'),
      },
    ],
    isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes('gen_8'),
  },
];

/**
 * Main Harbinger distribution:
 * - Act I (Pelagos): 2 Harbingers (Thalassa [Defeated], Malakor [Escapes to Terravora -> Missing/Escaped])
 * - Act II (Terravora): 2 Harbingers (Malakor [Resurfaces from Act I] + Bramok)
 * - Act III (Aetheris): 3 Harbingers (Zephyria + Harbinger IV + Harbinger V)
 * - Beyond: Harbingers VI–XII
 */
export const CHAOS_HARBINGER_NODES: OrderNodeDef[] = [
  {
    id: 'harb_thalassa',
    branch: 'chaos_harbinger',
    slotIndex: 1,
    clusterIndex: 1,
    parentGodId: 'god_nyxor',
    actTag: 'Act I',
    maskedName: 'Act I Harbinger I · Veiled',
    revealedName: 'Thalassa',
    title: 'The Drowned Siren',
    regionLabel: 'Act I · Pelagos · Maritime Dominion',
    continentNum: 1,
    element: 'Water',
    enemyLevel: 30,
    recommendedCp: 30000,
    bossPortraitId: 'water',
    playableInCh1: true,
    mapTargetId: 'water',
    isStoryRevealed: (s) =>
      (s.highestStage ?? 1) >= 47 ||
      s.liberatedNodes.includes('saltwind_reach') ||
      s.liberatedNodes.includes('solstice_harbor') ||
      s.reclaimedContinents.includes('water'),
    huntActionKind: 'harbinger_water',
    loreMasked:
      'Sovereign Tide Harbinger of Pelagos. Explore Glass-Tide Cathedral or awaken a shrine to trace her current.',
    loreRevealed:
      'Bound to an abyssal voice beneath Pelagos, Thalassa held the eastern sea-wall storms until felled in combat.',
    clues: [
      {
        id: 'clue_thal_1',
        label: 'Explore Glass-Tide Cathedral',
        check: (s) =>
          (s.discoveredLore ?? []).includes('glass_tide_cathedral') ||
          (s.cathedralHighestFloor ?? 0) >= 5,
      },
      {
        id: 'clue_thal_2',
        label: 'Awaken an Ancient Tide Shrine',
        check: (s) => (s.activatedShrines ?? []).length >= 1,
      },
      {
        id: 'clue_thal_3',
        label: 'Slay Pelagos Continent Boss',
        check: (s) =>
          s.reclaimedContinents.includes('water') ||
          (s.revealedOrderNodes ?? []).includes('harb_thalassa'),
      },
    ],
    isDefeated: (s) =>
      s.reclaimedContinents.includes('water') ||
      (s.defeatedOrderNodes ?? []).includes('harb_thalassa'),
  },
  {
    id: 'harb_malakor',
    branch: 'chaos_harbinger',
    slotIndex: 2,
    clusterIndex: 1,
    parentGodId: 'god_nyxor',
    actTag: 'Act I',
    alsoActTag: 'Act II',
    maskedName: 'Act I Harbinger II · Veiled',
    revealedName: 'Malakor',
    title: 'Rift-Mask Envoy',
    regionLabel: 'Act I · Pelagos → Act II · Terravora',
    continentNum: 1,
    element: 'Chaos',
    enemyLevel: 26,
    recommendedCp: 20000,
    playableInCh1: true,
    mapTargetId: 'megacamp_eclipse',
    isStoryRevealed: (s) =>
      (s.highestStage ?? 1) >= 27 ||
      s.liberatedNodes.includes('reef_trade_city') ||
      (s.clearedOutposts ?? []).length >= 2 ||
      (s.cathedralHighestFloor ?? 0) >= 10 ||
      (s.escapedOrderNodes ?? []).includes('harb_malakor'),
    isEscaped: (s) =>
      ((s.escapedOrderNodes ?? []).includes('harb_malakor') ||
        (s.reclaimedContinents.includes('water') &&
          !(s.defeatedOrderNodes ?? []).includes('harb_malakor'))) &&
      !(s.defeatedOrderNodes ?? []).includes('harb_malakor'),
    huntActionKind: 'malakor_envoy',
    loreMasked:
      'A masked Chaos envoy smuggling Void relics into Pelagos. Purge 2 outposts or track Copper Seals to force him into the open.',
    loreRevealed:
      'Slipped across Pelagos rifts to steer Darkness forces—until cornered and forced toward the Amberfin Strait.',
    loreEscaped:
      'Missing / Escaped — Tore open a rift mid-battle in Pelagos and fled east across the storm-wall into Terravora.',
    clues: [
      {
        id: 'clue_mal_1',
        label: 'Purge 2 Pelagos Outposts',
        check: (s) => (s.clearedOutposts ?? []).length >= 2,
      },
      {
        id: 'clue_mal_2',
        label: 'Defeat 3 Copper Seal Mercenaries',
        check: (s) => (s.defeatedMercenaries ?? []).length >= 3,
      },
      {
        id: 'clue_mal_3',
        label: 'Reach Cathedral Floor 10',
        check: (s) =>
          (s.cathedralHighestFloor ?? 0) >= 10 ||
          (s.revealedOrderNodes ?? []).includes('harb_malakor') ||
          (s.escapedOrderNodes ?? []).includes('harb_malakor'),
      },
    ],
    isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes('harb_malakor'),
  },
  {
    id: 'harb_bramok',
    branch: 'chaos_harbinger',
    slotIndex: 3,
    clusterIndex: 1,
    parentGodId: 'god_nyxor',
    actTag: 'Act II',
    maskedName: 'Act II Harbinger · Veiled',
    revealedName: 'Bramok',
    title: 'Titan of the Split Mesa',
    regionLabel: 'Act II · Terravora · Split Mesa Crag',
    continentNum: 2,
    element: 'Earth',
    enemyLevel: 75,
    recommendedCp: 320000,
    bossPortraitId: 'earth',
    playableInCh1: false,
    mapTargetId: 'earth',
    isStoryRevealed: (s) =>
      hasTerravoraUnlocked(s) &&
      ((s.liberatedNodes ?? []).includes('ironroot_bastion') ||
        (s.liberatedNodes ?? []).includes('split_mesa_crag') ||
        s.reclaimedContinents.includes('earth')),
    loreMasked:
      'Colossal stone Harbinger waiting beyond the storm-wall in Terravora, alongside the fugitive from Pelagos.',
    loreRevealed:
      'Second Harbinger of Terravora—cleaved the Split Mesa under Chaos tethers until broken atop the eastern crag.',
    clues: [
      {
        id: 'clue_bramok_1',
        label: 'Unseal Terravora across the Amberfin Strait',
        check: (s) => hasTerravoraUnlocked(s) || s.reclaimedContinents.includes('earth'),
      },
      {
        id: 'clue_bramok_2',
        label: 'Fell Bramok atop Split Mesa Crag',
        check: (s) =>
          s.reclaimedContinents.includes('earth') ||
          (s.defeatedOrderNodes ?? []).includes('harb_bramok'),
      },
    ],
    isDefeated: (s) =>
      s.reclaimedContinents.includes('earth') ||
      (s.defeatedOrderNodes ?? []).includes('harb_bramok'),
  },
  {
    id: 'harb_zephyria',
    branch: 'chaos_harbinger',
    slotIndex: 4,
    clusterIndex: 1,
    parentGodId: 'god_nyxor',
    actTag: 'Act III',
    maskedName: 'Act III Harbinger I · Veiled',
    revealedName: 'Zephyria',
    title: 'Sovereign of the Gale',
    regionLabel: 'Act III · Aetheris · Sky Archipelago',
    continentNum: 3,
    element: 'Air',
    bossPortraitId: 'air',
    playableInCh1: false,
    mapTargetId: 'air',
    isStoryRevealed: (s) =>
      s.reclaimedContinents.includes('earth') || s.reclaimedContinents.includes('air'),
    loreMasked: 'First of three sky-bound Harbingers suspended above the Fallen Crown.',
    loreRevealed: 'Commands the storm rings of Aetheris beneath Nyxor’s opening eye.',
    clues: [
      {
        id: 'clue_zeph_1',
        label: 'Reclaim Terravora to glimpse Act III',
        check: (s) => s.reclaimedContinents.includes('earth'),
      },
    ],
    isDefeated: (s) =>
      s.reclaimedContinents.includes('air') ||
      (s.defeatedOrderNodes ?? []).includes('harb_zephyria'),
  },
  ...[4, 5].map((num): OrderNodeDef => ({
    id: `harb_${num}`,
    branch: 'chaos_harbinger',
    slotIndex: num + 1,
    clusterIndex: 2,
    parentGodId: 'god_nyxor',
    actTag: 'Act III',
    maskedName: `Act III Harbinger ${num === 4 ? 'II' : 'III'} · Veiled`,
    revealedName: `Harbinger ${num}`,
    title: num === 4 ? 'Sky-Rift Herald' : 'Crown-Breaker',
    regionLabel: 'Act III · Aetheris',
    continentNum: 3,
    element: 'Chaos',
    playableInCh1: false,
    mapTargetId: 'air',
    isStoryRevealed: (s) => s.reclaimedContinents.includes('air'),
    loreMasked: 'One of three Act III Harbingers anchored around Aetheris and Nyxor’s veil.',
    loreRevealed: 'Unlocks in Act III · Aetheris.',
    clues: [
      {
        id: `clue_h${num}`,
        label: 'Ascend into Act III · Aetheris',
        check: (s) => (s.defeatedOrderNodes ?? []).includes(`harb_${num}`),
      },
    ],
    isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes(`harb_${num}`),
  })),
  ...[6, 7, 8, 9, 10, 11, 12].map((num): OrderNodeDef => {
    const roman = ['VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][num - 6];
    const cont = Math.min(8, Math.max(4, Math.ceil((num - 3) * 0.65) + 3));
    return {
      id: `harb_${num}`,
      branch: 'chaos_harbinger',
      slotIndex: num + 1,
      clusterIndex: num <= 8 ? 2 : 3,
      parentGodId: num <= 8 ? 'god_aetherion' : 'god_khaos_vorn',
      actTag: 'Beyond',
      maskedName: `Harbinger ${roman} · Veiled`,
      revealedName: `Harbinger ${roman}`,
      title: num <= 8 ? 'Veiled Aetherion Thread' : 'Veiled Khaos-Vorn Thread',
      regionLabel: `Continent ${cont} of Astralis`,
      continentNum: cont,
      element: 'Chaos',
      playableInCh1: false,
      loreMasked: 'Distant Harbinger woven into the outer Astralis web.',
      loreRevealed: 'Unlocks in upcoming Astralis continents.',
      clues: [
        {
          id: `clue_h${num}`,
          label: `Chart Continent ${cont} of Astralis`,
          check: (s) => (s.defeatedOrderNodes ?? []).includes(`harb_${num}`),
        },
      ],
      isDefeated: (s) => (s.defeatedOrderNodes ?? []).includes(`harb_${num}`),
    };
  }),
];

export const ALL_ORDER_NODES: OrderNodeDef[] = [
  ...CHAOS_GOD_NODES,
  DEMON_KING_NODE,
  ...DARKNESS_GENERAL_NODES,
  ...CHAOS_HARBINGER_NODES,
];

export type OrderRevealStatus =
  | 'veiled'
  | 'clues_found'
  | 'sneak_peek'
  | 'revealed'
  | 'escaped'
  | 'defeated';

export function getOrderNodeProgress(node: OrderNodeDef, state: GameState): {
  status: OrderRevealStatus;
  cluesMet: number;
  cluesTotal: number;
  isUnmasked: boolean;
  isSneakPeek: boolean;
  isEscaped: boolean;
} {
  const defeated = node.isDefeated(state);
  const escaped = !defeated && Boolean(node.isEscaped?.(state));
  const cluesMet = node.clues.filter((c) => c.check(state)).length;
  const cluesTotal = node.clues.length;
  const sneakPeek = !defeated && !escaped && Boolean(node.isSneakPeeked?.(state));
  const storyRevealed =
    Boolean(node.isStoryRevealed?.(state)) ||
    (!node.playableInCh1 &&
      node.branch !== 'chaos_god' &&
      node.branch !== 'demon_king' &&
      state.reclaimedContinents.length >= Math.max(1, node.continentNum - 1));
  const isUnmasked =
    defeated ||
    escaped ||
    storyRevealed ||
    (node.playableInCh1 && cluesMet >= cluesTotal);

  const status: OrderRevealStatus = defeated
    ? 'defeated'
    : escaped
    ? 'escaped'
    : isUnmasked
    ? 'revealed'
    : sneakPeek
    ? 'sneak_peek'
    : cluesMet > 0
    ? 'clues_found'
    : 'veiled';

  return {
    status,
    cluesMet,
    cluesTotal,
    isUnmasked,
    isSneakPeek: sneakPeek,
    isEscaped: escaped,
  };
}
