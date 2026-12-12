// Solució de referència · Sessió 1 · El cranc de la platja
// WooW Noves Tecnologies · CC BY-NC-ND 4.0
let cranc: Sprite = null
let petxina: Sprite = null
scene.setBackgroundColor(13)
cranc = sprites.create(img`
. . . . . . . . . . . . . . . .
. . 2 2 . . . . . . . . 2 2 . .
. 2 . 2 . . . . . . . . 2 . 2 .
. 2 2 2 . . . . . . . . 2 2 2 .
. . 2 . . . 1 . . 1 . . . 2 . .
. . 2 . . . f . . f . . . 2 . .
. . . 2 2 2 2 2 2 2 2 2 2 . . .
. . . 2 2 2 2 2 2 2 2 2 2 . . .
. . 2 2 2 2 2 2 2 2 2 2 2 2 . .
. . 2 2 2 2 2 2 2 2 2 2 2 2 . .
. . . 2 2 2 2 2 2 2 2 2 2 . . .
. . 2 . 2 . . . . . . 2 . 2 . .
. 2 . . 2 . . . . . . 2 . . 2 .
. . . 2 . . . . . . . . 2 . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
`, SpriteKind.Player)
controller.moveSprite(cranc)
cranc.setStayInScreen(true)
petxina = sprites.create(img`
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . 4 4 4 4 . . . . . .
. . . . 4 4 3 4 4 3 4 4 . . . .
. . . 4 3 4 3 4 4 3 4 3 4 . . .
. . 4 3 4 4 3 4 4 3 4 4 3 4 . .
. . 4 3 4 4 3 4 4 3 4 4 3 4 . .
. 4 3 4 4 3 4 4 4 4 3 4 4 3 4 .
. 4 3 4 4 3 4 4 4 4 3 4 4 3 4 .
. 4 3 4 4 3 4 4 4 4 3 4 4 3 4 .
. . 4 4 4 3 4 4 4 4 3 4 4 4 . .
. . . 4 4 4 3 4 4 3 4 4 4 . . .
. . . . . 4 4 4 4 4 4 . . . . .
. . . . . . 4 4 4 4 . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
`, SpriteKind.Food)
petxina.setPosition(randint(10, 150), randint(10, 110))
info.startCountdown(30)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    petxina.setPosition(randint(10, 150), randint(10, 110))
})
