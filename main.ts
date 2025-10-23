namespace SpriteKind {
    export const vidas = SpriteKind.create()
}

// crear checkPoint
//  Pantalla intro
let titulo_img = sprites.create(assets.image`
    titulo
    `, SpriteKind.Player)
titulo_img.setPosition(80, 60)
game.showLongText("Presiona 'A' para continuar", DialogLayout.Bottom)
//  Esperar a que el jugador presione A (sin usar el evento global)
while (!controller.A.isPressed()) {
    pause(100)
}
//  Ocultar (no destruir) la pantalla de intro
titulo_img.setFlag(SpriteFlag.Invisible, true)
//  Funcion Fosas-Vacio
scene.onOverlapTile(SpriteKind.Player, assets.tile`vacio`, function fosas(mario: Sprite, location: tiles.Location) {
    //  Detiene su movimiento
    controller.moveSprite(mario, 0, 0)
    mario.vx = 0
    mario.vy = 0
    //  animación
    mario.setImage(assets.image`muerte`)
    pause(500)
    //  Animación de salto y caída
    mario.vy = -120
    //  pequeño salto hacia arriba
    pause(400)
    mario.vy = 220
    //  cae hacia abajo
    pause(700)
    //  efecto sonido de muerte
    //  quite una vida
    info.changeLifeBy(-1)
    //  teleporte al inicio o checkPoint
    tiles.placeOnTile(mario, tiles.getTileLocation(0, 12))
    //  Restaura la animacion
    mario.setImage(assets.image`mario2`)
    pause(200)
    //  Reactiva control
    controller.moveSprite(mario, 100, 0)
    mario.ay = 300
})
//  def start_nivel1():
//  Crear a los enemigos
function creaEnemigos(col: number, fil: number, vx: number) {
    
    goomba = sprites.create(assets.image`
        Goomba
        `, SpriteKind.Enemy)
    tiles.placeOnTile(goomba, tiles.getTileLocation(col, fil))
    goomba.setVelocity(vx, 0)
    pause(1000)
    goomba.ay = 150
    goomba.setBounceOnWall(true)
}

//  funcion tubería
scene.onHitWall(SpriteKind.Player, function teleportar(mario2: Sprite, location2: tiles.Location) {
    if (controller.down.isPressed() && mario2.tileKindAt(TileDirection.Bottom, assets.tile`Tubo`)) {
        //  animacion entrada al Tubo
        animation.runImageAnimation(mario2, assets.animation`entraTubo`, 250, true)
        //  Efecto sonido entra a tuberia
        pause(700)
        tiles.setCurrentTilemap(tilemap`nivelSub`)
        animation.runImageAnimation(mario2, assets.animation`Parado`, 300, false)
        tiles.placeOnTile(mario2, tiles.getTileLocation(1, 0))
    } else if (controller.right.isPressed() && mario2.tileKindAt(TileDirection.Right, assets.tile`
        tubo2`)) {
        pause(200)
        animation.runImageAnimation(mario2, assets.animation`TuboEscape`, 200, true)
        pause(400)
        //  efecto de sonido de tuberia
        tiles.setCurrentTilemap(tilemap`nivel1`)
        animation.runImageAnimation(mario2, assets.animation`Parado`, 300, false)
        tiles.placeOnTile(mario2, tiles.getTileLocation(21, 3))
    }
    
})
//  Cuando Liberamos boton abajo
controller.down.onEvent(ControllerButtonEvent.Released, function on_down_released() {
    mario4.setImage(assets.image`
        mario2
        `)
})
//  Mario aplasta enemigos
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function on_on_overlap(sprite2: Sprite, otherSprite: Sprite) {
    if (sprite2.vy > 10) {
        sprites.destroy(otherSprite, effects.trail, 500)
        otherSprite.setImage(assets.image`
            GoombaM
            `)
        info.changeScoreBy(3)
    } else {
        //  Efecto de sonido aplastado
        //  Efecto sonido que nos hace daño
        //  generar daño a Mario
        info.changeLifeBy(-1)
        scene.cameraShake(4, 500)
        pause(1000)
    }
    
})
//  Cuando boton der es presionado
controller.right.onEvent(ControllerButtonEvent.Pressed, function on_right_pressed() {
    animation.runImageAnimation(mario4, assets.animation`caminandoD`, 300, true)
})
//  Cuando boton izq es presionado
controller.left.onEvent(ControllerButtonEvent.Pressed, function on_left_pressed() {
    mario4.setImage(assets.image`mario1`)
    animation.runImageAnimation(mario4, assets.animation`caminandoIz`, 300, true)
})
//  Cuando boton izq es soltado
controller.left.onEvent(ControllerButtonEvent.Released, function on_left_released() {
    animation.runImageAnimation(mario4, assets.animation`ParadoIzq`, 100, false)
})
//  evento de salto
controller.A.onEvent(ControllerButtonEvent.Pressed, function on_a_pressed() {
    if (mario4.isHittingTile(CollisionDirection.Bottom)) {
        mario4.vy += -180
        mario4.setImage(assets.image`marioSaltoDer`)
    }
    
})
//  Funcion de luckyBlocks
scene.onOverlapTile(SpriteKind.Player, assets.tile`lucky`, function on_overlap_tile2(sprite: Sprite, location3: tiles.Location) {
    let coin: Sprite;
    if (sprite.tileKindAt(TileDirection.Top, assets.tile`lucky`)) {
        tiles.setTileAt(location3, assets.tile`luckyDes`)
        //  generar sonido monedas
        tiles.setWallAt(location3, true)
        coin = sprites.create(assets.image`moneda`, SpriteKind.Food)
        music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
        tiles.placeOnTile(coin, location3)
        coin.y += -15
        pause(800)
        sprites.destroy(coin, effects.rings, 500)
        info.changeScoreBy(1)
    } else {
        tiles.setWallAt(location3, true)
    }
    
})
//  Cuando presionamos boton abajo
controller.down.onEvent(ControllerButtonEvent.Pressed, function on_down_pressed() {
    mario4.setImage(assets.image`
        agachado
        `)
})
//  Cuando A es soltado
controller.A.onEvent(ControllerButtonEvent.Released, function on_a_released() {
    mario4.setImage(assets.image`
        mario2
        `)
})
//  Funcion Champi
scene.onOverlapTile(SpriteKind.Player, assets.tile`honguito`, function on_overlap_tile3(sprite3: Sprite, location4: tiles.Location) {
    let champ: Sprite;
    if (sprite3.tileKindAt(TileDirection.Top, assets.tile`
        honguito
        `)) {
        tiles.setTileAt(location4, assets.tile`
            luckyDes
            `)
        //  Efecto de sonido
        tiles.setWallAt(location4, true)
        //  Generar champis
        champ = sprites.create(assets.image`
            champi
            `, SpriteKind.vidas)
        tiles.placeOnTile(champ, location4)
        //  muevelo hacia arriba
        //  champ.y += -15
        champ.vy += -40
        //  pause(1500)
        pause(400)
        champ.vy = 0
        //  darle velocidad aleatoria
        //  champ.set_velocity(20, 0)
        if (randint(0, 1) == 0) {
            champ.vx = 40
        } else {
            champ.vx = -40
        }
        
        //  permitir que se mueva por el suelo
        champ.ay = 200
    } else {
        //  permitir que rebote con paredes
        //  champ.set_bounce_on_wall(True)
        tiles.setWallAt(location4, true)
    }
    
})
function creaEnemigosA(col2: number, fil2: number, vx2: number) {
    
    goombaA = sprites.create(assets.image`
        GoombaAlasA
        `, SpriteKind.Enemy)
    tiles.placeOnTile(goombaA, tiles.getTileLocation(col2, fil2))
    goombaA.setVelocity(vx2, 0)
    pause(1000)
    goombaA.ay = 150
    goombaA.setBounceOnWall(true)
}

//  Cuando Mario toca luckyChampi
sprites.onOverlap(SpriteKind.Player, SpriteKind.vidas, function on_on_overlap2(mario3: Sprite, champ2: Sprite) {
    //  efecto sonido
    //  Recupera vidas
    info.changeLifeBy(1)
    //  Destruye el otherSprite
    sprites.destroy(champ2, effects.spray, 500)
})
//  Cuando boton der en soltado
controller.right.onEvent(ControllerButtonEvent.Released, function on_right_released() {
    animation.runImageAnimation(mario4, assets.animation`
        Parado
        `, 100, false)
})
let goombaA : Sprite = null
let goomba : Sprite = null
let mario4 : Sprite = null
//  Configurar escenario
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`
    nivel1
    `)
info.setLife(3)
info.setScore(0)
//  Crear a Mario
mario4 = sprites.create(assets.image`
    mario2
    `, SpriteKind.Player)
controller.moveSprite(mario4, 100, 0)
//  Darle gravedad al mario
mario4.ay = 300
scene.cameraFollowSprite(mario4)
tiles.placeOnTile(mario4, tiles.getTileLocation(0, 12))
//  llamando enemigos
for (let index = 0; index < 4; index++) {
    creaEnemigos(13, 12, -10)
    pause(2000)
    for (let index2 = 0; index2 < 2; index2++) {
        creaEnemigosA(14, 11, 10)
        pause(2000)
    }
}
