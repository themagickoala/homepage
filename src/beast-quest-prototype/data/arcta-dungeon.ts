// ============================================
// Arcta's Dark Jungle Dungeon Map Data
// ============================================
// The third dungeon - Arcta the Mountain Giant's ancient jungle

import { DungeonFloor, DungeonRoom, TileType, EncounterZone } from '../types'
import { registerFloor } from './floor-registry'

// Helper to create a tile grid from string representation
function parseTileMap(map: string[]): TileType[][] {
  const tileMap: Record<string, TileType> = {
    '.': 'floor',
    '#': 'wall',
    '~': 'water',
    'L': 'lava',
    'O': 'pit',
    'D': 'door',
    'C': 'chest',
    'S': 'switch',
    '^': 'stairs_up',
    'v': 'stairs_down',
    '*': 'healing_pool',
    'E': 'exit',
  }

  return map.map((row) =>
    row.split('').map((char) => tileMap[char] || 'floor')
  )
}

// --- Room 1: Jungle Entrance (Entry) ---
const JUNGLE_ENTRANCE_MAP = [
  '##########',
  '#........#',
  '#........#',
  '#...*....#',
  'E........#',
  '#........#',
  '#........D',
  '#........#',
  '#........#',
  '##########',
]

const jungleEntranceRoom: DungeonRoom = {
  id: 'jungle_entrance',
  name: 'Jungle Entrance',
  width: 10,
  height: 10,
  tiles: parseTileMap(JUNGLE_ENTRANCE_MAP),
  entities: [
    {
      id: 'npc_ranger',
      type: 'npc',
      position: { col: 3, row: 3 },
      sprite: 'npc_ranger',
      direction: 'south',
      interactable: true,
      metadata: { dialogueId: 'ranger_intro' },
    },
  ],
  encounters: [
    {
      bounds: { minCol: 1, minRow: 4, maxCol: 8, maxRow: 8 },
      encounterRate: 0.08,
      possibleEncounters: [
        { enemies: ['forest_spider'], weight: 35 },
        { enemies: ['forest_spider', 'forest_spider'], weight: 25 },
        { enemies: ['jungle_troll'], weight: 25 },
        { enemies: ['forest_spider', 'jungle_troll'], weight: 15 },
      ],
    },
  ],
  connections: [
    {
      direction: 'east',
      targetRoomId: 'ancient_ruins',
      targetPosition: { col: 1, row: 5 },
    },
  ],
}

// --- Room 2: Ancient Ruins ---
const ANCIENT_RUINS_MAP = [
  '##############',
  '#............#',
  '#............#',
  '#............#',
  '#............#',
  'D............D',
  '#............#',
  '#............#',
  '#............#',
  '#............#',
  '#............#',
  '##############',
]

const ancientRuinsRoom: DungeonRoom = {
  id: 'ancient_ruins',
  name: 'Ancient Ruins',
  width: 14,
  height: 12,
  tiles: parseTileMap(ANCIENT_RUINS_MAP),
  entities: [
    {
      id: 'ancient_ruins_chest_1',
      type: 'chest',
      position: { col: 3, row: 3 },
      sprite: 'chest',
      direction: 'south',
      interactable: true,
      metadata: {},
    },
    {
      id: 'ancient_ruins_chest_2',
      type: 'chest',
      position: { col: 10, row: 7 },
      sprite: 'chest',
      direction: 'south',
      interactable: true,
      metadata: {},
    },
    {
      id: 'npc_spirit',
      type: 'npc',
      position: { col: 7, row: 2 },
      sprite: 'npc_spirit',
      direction: 'south',
      interactable: true,
      metadata: { dialogueId: 'spirit_warning' },
    },
  ],
  encounters: [
    {
      bounds: { minCol: 1, minRow: 1, maxCol: 12, maxRow: 10 },
      encounterRate: 0.1,
      possibleEncounters: [
        { enemies: ['jungle_troll', 'jungle_troll'], weight: 25 },
        { enemies: ['vine_lurker', 'forest_spider'], weight: 25 },
        { enemies: ['stone_golem_jungle'], weight: 25 },
        { enemies: ['jungle_troll', 'vine_lurker'], weight: 25 },
      ],
    },
  ],
  connections: [
    {
      direction: 'west',
      targetRoomId: 'jungle_entrance',
      targetPosition: { col: 8, row: 6 },
    },
    {
      direction: 'east',
      targetRoomId: 'vine_crossing',
      targetPosition: { col: 1, row: 5 },
    },
  ],
}

// --- Room 3: Vine Crossing (Puzzle Room) ---
const VINE_CROSSING_MAP = [
  '############',
  '#..........#',
  '#..........#',
  '#..........#',
  'D..........#',
  '#..........#',
  '#..........#',
  '#..........#',
  '#..........#',
  '#..........D',
  '#..........#',
  '############',
]

const vineCrossingRoom: DungeonRoom = {
  id: 'vine_crossing',
  name: 'Vine Crossing',
  width: 12,
  height: 12,
  tiles: parseTileMap(VINE_CROSSING_MAP),
  entities: [
    {
      id: 'vine_switch_1',
      type: 'switch',
      position: { col: 2, row: 2 },
      sprite: 'switch_off',
      direction: 'south',
      interactable: true,
      metadata: { activated: false, targetId: 'vine_gate' },
    },
    {
      id: 'vine_switch_2',
      type: 'switch',
      position: { col: 9, row: 5 },
      sprite: 'switch_off',
      direction: 'south',
      interactable: true,
      metadata: { activated: false, targetId: 'vine_gate' },
    },
    {
      id: 'vine_switch_3',
      type: 'switch',
      position: { col: 4, row: 9 },
      sprite: 'switch_off',
      direction: 'south',
      interactable: true,
      metadata: { activated: false, targetId: 'vine_gate' },
    },
  ],
  encounters: [
    {
      bounds: { minCol: 1, minRow: 1, maxCol: 10, maxRow: 10 },
      encounterRate: 0.08,
      possibleEncounters: [
        { enemies: ['vine_lurker', 'vine_lurker'], weight: 30 },
        { enemies: ['forest_guardian'], weight: 25 },
        { enemies: ['vine_lurker', 'forest_spider'], weight: 30 },
        { enemies: ['stone_golem_jungle', 'vine_lurker'], weight: 15 },
      ],
    },
  ],
  connections: [
    {
      direction: 'west',
      targetRoomId: 'ancient_ruins',
      targetPosition: { col: 12, row: 5 },
    },
    {
      direction: 'east',
      targetRoomId: 'stone_ridge',
      targetPosition: { col: 1, row: 5 },
      requiredPuzzle: 'vine_bridges',
    },
  ],
}

// --- Room 4: Stone Ridge ---
const STONE_RIDGE_MAP = [
  '################',
  '#..............#',
  '#..............#',
  '#..............#',
  '#..............#',
  'D..............D',
  '#..............#',
  '#..............#',
  '#...*..........#',
  '#..............#',
  '#..............#',
  '################',
]

const stoneRidgeRoom: DungeonRoom = {
  id: 'stone_ridge',
  name: 'Stone Ridge',
  width: 16,
  height: 12,
  tiles: parseTileMap(STONE_RIDGE_MAP),
  entities: [
    {
      id: 'stone_ridge_chest',
      type: 'chest',
      position: { col: 12, row: 2 },
      sprite: 'chest',
      direction: 'south',
      interactable: true,
      metadata: {},
    },
  ],
  encounters: [
    {
      bounds: { minCol: 1, minRow: 1, maxCol: 14, maxRow: 10 },
      encounterRate: 0.12,
      possibleEncounters: [
        { enemies: ['forest_guardian', 'vine_lurker'], weight: 25 },
        { enemies: ['giant_ape'], weight: 20 },
        { enemies: ['stone_golem_jungle', 'forest_guardian'], weight: 25 },
        { enemies: ['giant_ape', 'forest_spider'], weight: 30 },
      ],
    },
  ],
  connections: [
    {
      direction: 'west',
      targetRoomId: 'vine_crossing',
      targetPosition: { col: 10, row: 9 },
    },
    {
      direction: 'east',
      targetRoomId: 'arcta_domain',
      targetPosition: { col: 1, row: 6 },
    },
  ],
}

// --- Room 5: Arcta's Domain (Boss Room) ---
const ARCTA_DOMAIN_MAP = [
  '##################',
  '#................#',
  '#................#',
  '#................#',
  '#................#',
  '#................#',
  'D................#',
  '#................#',
  '#................#',
  '#................#',
  '#................#',
  '#................#',
  '##################',
]

const arctaDomainRoom: DungeonRoom = {
  id: 'arcta_domain',
  name: "Arcta's Domain",
  width: 18,
  height: 13,
  tiles: parseTileMap(ARCTA_DOMAIN_MAP),
  entities: [
    {
      id: 'boss_arcta',
      type: 'enemy',
      position: { col: 9, row: 6 },
      sprite: 'boss_arcta',
      direction: 'west',
      interactable: true,
      metadata: { enemyId: 'arcta', isBoss: true },
    },
  ],
  encounters: [], // No random encounters in boss room
  connections: [
    {
      direction: 'west',
      targetRoomId: 'stone_ridge',
      targetPosition: { col: 14, row: 5 },
    },
  ],
}

// --- Complete Dungeon Floor ---
export const ARCTA_DUNGEON: DungeonFloor = {
  id: 'dark_jungle',
  name: 'The Dark Jungle',
  rooms: [jungleEntranceRoom, ancientRuinsRoom, vineCrossingRoom, stoneRidgeRoom, arctaDomainRoom],
  startRoomId: 'jungle_entrance',
  startPosition: { col: 5, row: 7 },
}

registerFloor(ARCTA_DUNGEON)

/**
 * Get a room by ID
 */
export function getRoom(roomId: string): DungeonRoom | undefined {
  return ARCTA_DUNGEON.rooms.find((room) => room.id === roomId)
}

/**
 * Get all rooms in the dungeon
 */
export function getAllRooms(): DungeonRoom[] {
  return ARCTA_DUNGEON.rooms
}

/**
 * Check if position is within an encounter zone
 */
export function getEncounterZone(
  room: DungeonRoom,
  position: { col: number; row: number }
): EncounterZone | null {
  for (const zone of room.encounters) {
    if (
      position.col >= zone.bounds.minCol &&
      position.col <= zone.bounds.maxCol &&
      position.row >= zone.bounds.minRow &&
      position.row <= zone.bounds.maxRow
    ) {
      return zone
    }
  }
  return null
}

// --- Chest Contents ---
export const CHEST_CONTENTS: Record<string, string[]> = {
  'ancient_ruins_chest_1': ['potion', 'potion', 'jungle_herb'],
  'ancient_ruins_chest_2': ['ether', 'antidote'],
  'stone_ridge_chest': ['hi_potion', 'ancient_pendant'],
}

// --- Dialogue Data ---
export const DUNGEON_DIALOGUES = {
  ranger_intro: {
    id: 'ranger_intro',
    nodes: [
      {
        id: 'start',
        lines: [
          { speaker: 'Ranger Adara', text: "Turn back, strangers! This jungle belongs to Arcta." },
          { speaker: 'Ranger Adara', text: 'The Mountain Giant has made this place his lair for centuries.' },
          { speaker: 'Ranger Adara', text: 'His roar alone can shatter stone. His fists can level trees.' },
        ],
        nextNodeId: 'advice',
      },
      {
        id: 'advice',
        lines: [
          { speaker: 'Ranger Adara', text: "The deep jungle is sealed by three vine mechanisms." },
          { speaker: 'Ranger Adara', text: 'Trigger all three switches to lower the rope bridges.' },
          { speaker: 'Ranger Adara', text: "Arcta is vulnerable to fire. Use every flame you have!" },
        ],
      },
    ],
    startNodeId: 'start',
  },
  spirit_warning: {
    id: 'spirit_warning',
    nodes: [
      {
        id: 'start',
        lines: [
          { speaker: 'Ancient Spirit', text: "These ruins predate the kingdom of Avantia itself..." },
          { speaker: 'Ancient Spirit', text: "Arcta was once a peaceful guardian of this forest." },
          { speaker: 'Ancient Spirit', text: "Something corrupted him. Free him from the darkness, young hero." },
        ],
      },
    ],
    startNodeId: 'start',
  },
}
