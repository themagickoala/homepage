import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

const PLAYER_SPEED = 160
const TILE_SIZE = 16
const ZOOM = 3
const MAP_W = 60
const MAP_H = 40

// Tile indices (0-based) from roguelikeSheet_transparent.png
// Sheet: 57 cols × 31 rows, 16×16 tiles, 1px spacing
const TILE = {
  GRASS: 62,
  GRASS_ALT_1: 5,
  GRASS_ALT_2: 402,
  STEPS_RIGHT: 1039,
  DIRT: 63,
  DIRT_ALT_1: 6,
}

type MapTheme = 'grass' | 'dirt'
type Direction = 'south' | 'north' | 'east' | 'west'

class GameScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Image
  private dragon!: Phaser.GameObjects.Image
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys
  private ground!: Phaser.Tilemaps.TilemapLayer
  private stepsX = 0
  private stepsY = 0
  private currentTheme: MapTheme = 'grass'
  private wasOnSteps = false
  private playerDir: Direction = 'south'

  constructor() {
    super({ key: 'GameScene' })
  }

  preload() {
    this.load.image('roguelike', '/assets/roguelike.png')
    this.load.spritesheet('tiny-dungeon', '/assets/tiny-dungeon.png', {
      frameWidth: TILE_SIZE,
      frameHeight: TILE_SIZE,
    })

    // Hero Boy — 4 directional sprites (48×48 each)
    this.load.image('hero-south', '/assets/hero/south.png')
    this.load.image('hero-north', '/assets/hero/north.png')
    this.load.image('hero-east', '/assets/hero/east.png')
    this.load.image('hero-west', '/assets/hero/west.png')

    // Red Dragon — 4 directional sprites (48×48 each)
    this.load.image('dragon-south', '/assets/dragon/south.png')
    this.load.image('dragon-north', '/assets/dragon/north.png')
    this.load.image('dragon-east', '/assets/dragon/east.png')
    this.load.image('dragon-west', '/assets/dragon/west.png')
  }

  create() {
    // --- Tilemap ---
    const map = this.make.tilemap({
      tileWidth: TILE_SIZE,
      tileHeight: TILE_SIZE,
      width: MAP_W,
      height: MAP_H,
    })

    const tileset = map.addTilesetImage('roguelike', 'roguelike', TILE_SIZE, TILE_SIZE, 0, 1)!
    this.ground = map.createBlankLayer('ground', tileset)!

    this.generateMap('grass')

    // --- Player ---
    const mapCentreX = (MAP_W * TILE_SIZE) / 2
    const mapCentreY = (MAP_H * TILE_SIZE) / 2

    this.player = this.physics.add.image(mapCentreX, mapCentreY, 'hero-south')
    this.player.setCollideWorldBounds(true)
    // Hitbox covers the lower half of the 48px sprite
    this.player.setBodySize(20, 20)
    this.player.setOffset(14, 26)
    this.player.setDepth(1)

    // --- Dragon (hidden until dirt level) ---
    this.dragon = this.add.image(0, 0, 'dragon-south')
    this.dragon.setDepth(1)
    this.dragon.setVisible(false)

    // --- Camera ---
    const mapPixelW = MAP_W * TILE_SIZE
    const mapPixelH = MAP_H * TILE_SIZE

    this.physics.world.setBounds(0, 0, mapPixelW, mapPixelH)
    this.cameras.main.setZoom(ZOOM)
    this.cameras.main.setRoundPixels(true)
    this.cameras.main.setBounds(0, 0, mapPixelW, mapPixelH)
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1)

    this.cursors = this.input.keyboard!.createCursorKeys()
  }

  private generateMap(theme: MapTheme) {
    this.currentTheme = theme

    if (theme === 'grass') {
      this.ground.fill(TILE.GRASS)
      this.scatterTiles(this.ground, TILE.GRASS_ALT_1, 0.05)
      this.scatterTiles(this.ground, TILE.GRASS_ALT_2, 0.02)
      this.dragon?.setVisible(false)
    } else {
      this.ground.fill(TILE.DIRT)
      this.scatterTiles(this.ground, TILE.DIRT_ALT_1, 0.06)

      // Place dragon at a random location, away from edges and steps
      const dragonX = Phaser.Math.Between(5, MAP_W - 6) * TILE_SIZE + TILE_SIZE / 2
      const dragonY = Phaser.Math.Between(5, MAP_H - 6) * TILE_SIZE + TILE_SIZE / 2
      this.dragon.setPosition(dragonX, dragonY)
      this.dragon.setTexture('dragon-south')
      this.dragon.setVisible(true)
    }

    this.stepsX = Phaser.Math.Between(2, MAP_W - 3)
    this.stepsY = Phaser.Math.Between(2, MAP_H - 3)
    this.ground.putTileAt(TILE.STEPS_RIGHT, this.stepsX, this.stepsY)
  }

  private scatterTiles(layer: Phaser.Tilemaps.TilemapLayer, index: number, density: number) {
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        if (Math.random() < density) {
          layer.putTileAt(index, x, y)
        }
      }
    }
  }

  private updatePlayerDirection(vx: number, vy: number) {
    let dir: Direction
    if (Math.abs(vx) >= Math.abs(vy)) {
      dir = vx > 0 ? 'east' : 'west'
    } else {
      dir = vy > 0 ? 'south' : 'north'
    }
    if (dir !== this.playerDir) {
      this.playerDir = dir
      this.player.setTexture(`hero-${dir}`)
    }
  }

  update() {
    const { left, right, up, down } = this.cursors

    this.player.setVelocity(0)

    if (left.isDown) this.player.setVelocityX(-PLAYER_SPEED)
    else if (right.isDown) this.player.setVelocityX(PLAYER_SPEED)

    if (up.isDown) this.player.setVelocityY(-PLAYER_SPEED)
    else if (down.isDown) this.player.setVelocityY(PLAYER_SPEED)

    const body = this.player.body as Phaser.Physics.Arcade.Body
    if (body.velocity.x !== 0 && body.velocity.y !== 0) {
      body.velocity.normalize().scale(PLAYER_SPEED)
    }

    // Update facing direction when moving
    if (body.velocity.x !== 0 || body.velocity.y !== 0) {
      this.updatePlayerDirection(body.velocity.x, body.velocity.y)
    }

    // Check if player stepped onto the steps tile (rising edge only)
    const playerTileX = Math.floor(this.player.x / TILE_SIZE)
    const playerTileY = Math.floor(this.player.y / TILE_SIZE)
    const onSteps = playerTileX === this.stepsX && playerTileY === this.stepsY

    if (onSteps && !this.wasOnSteps) {
      const nextTheme: MapTheme = this.currentTheme === 'grass' ? 'dirt' : 'grass'
      this.generateMap(nextTheme)
      this.player.setPosition((MAP_W * TILE_SIZE) / 2, (MAP_H * TILE_SIZE) / 2)
    }

    this.wasOnSteps = onSteps
  }
}

export function Game() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      backgroundColor: '#000000',
      parent: containerRef.current,
      pixelArt: true,
      antialias: false,
      roundPixels: true,
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { x: 0, y: 0 },
          debug: false,
        },
      },
      scale: {
        mode: Phaser.Scale.RESIZE,
      },
      scene: GameScene,
    })

    return () => {
      game.destroy(true)
    }
  }, [])

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
}
