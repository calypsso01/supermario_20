@namespace
class SpriteKind:
    vidas = SpriteKind.create()

#crear checkPoint

# Pantalla intro
titulo_img = sprites.create(assets.image("""
    titulo
    """), SpriteKind.player)
titulo_img.set_position(80, 60)
game.show_long_text("Presiona 'A' para continuar", DialogLayout.BOTTOM)
# Esperar a que el jugador presione A (sin usar el evento global)
while not (controller.A.is_pressed()):
    pause(100)
# Ocultar (no destruir) la pantalla de intro
titulo_img.set_flag(SpriteFlag.INVISIBLE, True)

# Funcion Fosas-Vacio
def fosas(mario, location):
    # Detiene su movimiento
    controller.move_sprite(mario, 0, 0)
    mario.vx = 0
    mario.vy = 0
    # animación
    mario.set_image(assets.image("""muerte"""))
    pause(500)
    # Animación de salto y caída
    mario.vy = -120
    # pequeño salto hacia arriba
    pause(400)
    mario.vy = 220
    # cae hacia abajo
    pause(700)
    # efecto sonido de muerte
    # quite una vida
    info.change_life_by(-1)
    # teleporte al inicio o checkPoint
    tiles.place_on_tile(mario, tiles.get_tile_location(0, 12))
    # Restaura la animacion
    mario.set_image(assets.image("""mario2"""))
    pause(200)
    # Reactiva control
    controller.move_sprite(mario, 100, 0)
    mario.ay = 300
scene.on_overlap_tile(SpriteKind.player,assets.tile("""vacio"""),fosas)

# def start_nivel1():
# Crear a los enemigos
def creaEnemigos(col: number, fil: number, vx: number):
    global goomba
    goomba = sprites.create(assets.image("""
        Goomba
        """), SpriteKind.enemy)
    tiles.place_on_tile(goomba, tiles.get_tile_location(col, fil))
    goomba.set_velocity(vx, 0)
    pause(1000)
    goomba.ay = 150
    goomba.set_bounce_on_wall(True)

# funcion tubería
def teleportar(mario2, location2):
    if controller.down.is_pressed() and mario2.tile_kind_at(TileDirection.BOTTOM, assets.tile("""Tubo""")):
        # animacion entrada al Tubo
        animation.run_image_animation(mario2,
            assets.animation("""entraTubo"""),250,True)
        # Efecto sonido entra a tuberia
        pause(700)
        tiles.set_current_tilemap(tilemap("""nivelSub"""))
        animation.run_image_animation(mario2, assets.animation("""Parado"""), 300, False)
        tiles.place_on_tile(mario2, tiles.get_tile_location(1, 0))
    elif controller.right.is_pressed() and mario2.tile_kind_at(TileDirection.RIGHT, assets.tile("""
        tubo2""")):
        pause(200)
        animation.run_image_animation(mario2,
            assets.animation("""TuboEscape"""),200,True)
        pause(400)
        # efecto de sonido de tuberia
        tiles.set_current_tilemap(tilemap("""nivel1"""))
        animation.run_image_animation(mario2, assets.animation("""Parado"""), 300, False)
        tiles.place_on_tile(mario2, tiles.get_tile_location(21, 3))
scene.on_hit_wall(SpriteKind.player, teleportar)

# Cuando Liberamos boton abajo
def on_down_released():
    mario4.set_image(assets.image("""
        mario2
        """))
controller.down.on_event(ControllerButtonEvent.RELEASED, on_down_released)

# Mario aplasta enemigos
def on_on_overlap(sprite2, otherSprite):
    if sprite2.vy > 10:
        sprites.destroy(otherSprite, effects.trail, 500)
        otherSprite.set_image(assets.image("""
            GoombaM
            """))
        info.change_score_by(3)
    else:
        # Efecto de sonido aplastado
        # Efecto sonido que nos hace daño
        # generar daño a Mario
        info.change_life_by(-1)
        scene.camera_shake(4, 500)
        pause(1000)
sprites.on_overlap(SpriteKind.player, SpriteKind.enemy, on_on_overlap)

# Cuando boton der es presionado
def on_right_pressed():
    animation.run_image_animation(mario4,
        assets.animation("""caminandoD"""),300,True)
controller.right.on_event(ControllerButtonEvent.PRESSED, on_right_pressed)

# Cuando boton izq es presionado
def on_left_pressed():
    mario4.set_image(assets.image("""mario1"""))
    animation.run_image_animation(mario4,
        assets.animation("""caminandoIz"""),300,True)
controller.left.on_event(ControllerButtonEvent.PRESSED, on_left_pressed)

# Cuando boton izq es soltado
def on_left_released():
    animation.run_image_animation(mario4,
        assets.animation("""ParadoIzq"""),100,False)
controller.left.on_event(ControllerButtonEvent.RELEASED, on_left_released)

# evento de salto
def on_a_pressed():
    if mario4.is_hitting_tile(CollisionDirection.BOTTOM):
        mario4.vy += -180
        mario4.set_image(assets.image("""marioSaltoDer"""))
controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)

# Funcion de luckyBlocks
def on_overlap_tile2(sprite, location3):
    if sprite.tile_kind_at(TileDirection.TOP, assets.tile("""lucky""")):
        tiles.set_tile_at(location3, assets.tile("""luckyDes"""))
        # generar sonido monedas
        tiles.set_wall_at(location3, True)
        coin = sprites.create(assets.image("""moneda"""), SpriteKind.food)
        music.play(music.melody_playable(music.ba_ding),
            music.PlaybackMode.UNTIL_DONE)
        tiles.place_on_tile(coin, location3)
        coin.y += -15
        pause(800)
        sprites.destroy(coin, effects.rings, 500)
        info.change_score_by(1)
    else:
        tiles.set_wall_at(location3, True)
scene.on_overlap_tile(SpriteKind.player,assets.tile("""lucky"""),
    on_overlap_tile2)

# Cuando presionamos boton abajo
def on_down_pressed():
    mario4.set_image(assets.image("""
        agachado
        """))
controller.down.on_event(ControllerButtonEvent.PRESSED, on_down_pressed)

# Cuando A es soltado
def on_a_released():
    mario4.set_image(assets.image("""
        mario2
        """))
controller.A.on_event(ControllerButtonEvent.RELEASED, on_a_released)

# Funcion Champi
def on_overlap_tile3(sprite3, location4):
    if sprite3.tile_kind_at(TileDirection.TOP, assets.tile("""
        honguito
        """)):
        tiles.set_tile_at(location4, assets.tile("""
            luckyDes
            """))
        # Efecto de sonido
        tiles.set_wall_at(location4, True)
        # Generar champis
        champ = sprites.create(assets.image("""
            champi
            """), SpriteKind.vidas)
        tiles.place_on_tile(champ, location4)
        # muevelo hacia arriba
        # champ.y += -15
        champ.vy += -40
        # pause(1500)
        pause(400)
        champ.vy = 0
        # darle velocidad aleatoria
        # champ.set_velocity(20, 0)
        if randint(0, 1) == 0:
            champ.vx = 40
        else:
            champ.vx = -40
        # permitir que se mueva por el suelo
        champ.ay = 200
    else:
        # permitir que rebote con paredes
        # champ.set_bounce_on_wall(True)
        tiles.set_wall_at(location4, True)
scene.on_overlap_tile(SpriteKind.player,assets.tile("""honguito"""),on_overlap_tile3)

def creaEnemigosA(col2: number, fil2: number, vx2: number):
    global goombaA
    goombaA = sprites.create(assets.image("""
        GoombaAlasA
        """), SpriteKind.enemy)
    tiles.place_on_tile(goombaA, tiles.get_tile_location(col2, fil2))
    goombaA.set_velocity(vx2, 0)
    pause(1000)
    goombaA.ay = 150
    goombaA.set_bounce_on_wall(True)

# Cuando Mario toca luckyChampi
def on_on_overlap2(mario3, champ2):
    # efecto sonido
    # Recupera vidas
    info.change_life_by(1)
    # Destruye el otherSprite
    sprites.destroy(champ2, effects.spray, 500)
sprites.on_overlap(SpriteKind.player, SpriteKind.vidas, on_on_overlap2)

# Cuando boton der en soltado
def on_right_released():
    animation.run_image_animation(mario4, assets.animation("""
        Parado
        """), 100, False)
controller.right.on_event(ControllerButtonEvent.RELEASED, on_right_released)

goombaA: Sprite = None
goomba: Sprite = None
mario4: Sprite = None


# Configurar escenario
scene.set_background_color(9)
tiles.set_current_tilemap(tilemap("""
    nivel1
    """))
info.set_life(3)
info.set_score(0)
# Crear a Mario
mario4 = sprites.create(assets.image("""
    mario2
    """), SpriteKind.player)
controller.move_sprite(mario4, 100, 0)
# Darle gravedad al mario
mario4.ay = 300
scene.camera_follow_sprite(mario4)
tiles.place_on_tile(mario4, tiles.get_tile_location(0, 12))
# llamando enemigos
for index in range(4):
    creaEnemigos(13, 12, -10)
    pause(2000)
    for index2 in range(2):
        creaEnemigosA(14, 11, 10)
        pause(2000)