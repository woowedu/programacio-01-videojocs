# Sessió 1 · El cranc de la platja

### @explicitHints true

## Benvinguda @showdialog

Avui crearàs el teu **primer videojoc**: un cranc que recull petxines a la platja abans que s'acabi el temps. 🦀🐚

Al final de la sessió podràs jugar-hi i ensenyar-lo a casa.

## Pas 1 · Coneix l'editor @showdialog

L'editor té quatre zones:

- 📖 **Esquerra**: aquestes instruccions.
- 🧰 **Centre**: els calaixos amb els blocs.
- 🧩 **Dreta**: l'espai de treball on construeixes el programa.
- 🎮 **A baix a la dreta**: la consola on proves el joc.

El bloc ``||loops(noclick):en iniciar||`` ja hi és: tot el que hi posis passa **quan comença el joc**.

## Pas 2 · Pinta la sorra

- 🖌️ Obre el calaix ``||scene:Escena||`` i arrossega ``||scene:posa el color de fons a [ ]||`` **dins** de ``||loops(noclick):en iniciar||``.
- 🎨 Fes clic al quadradet de color i tria un color de **sorra**.

#### ~ tutorialhint

```blocks
// @highlight
scene.setBackgroundColor(13)
```

## Pas 3 · Crea el cranc

- 🦀 Obre ``||sprites:Sprites||`` i arrossega ``||variables(sprites):assigna [cranc] a sprite [ ] de tipus [Player]||`` **al final** de ``||loops(noclick):en iniciar||``.

~hint Què és un sprite? 💡

---

Un **sprite** és qualsevol personatge o objecte del joc: el protagonista, una moneda, un enemic...

Cada sprite té una imatge, una posició i un **tipus** (jugador, menjar, enemic...).

hint~

~hint I què és «cranc»? 🏷️

---

``||variables:cranc||`` és una **variable**: una etiqueta amb un nom per poder parlar del sprite més endavant.

hint~

```blockconfig.local
let cranc = sprites.create(img`
`, SpriteKind.Player)
```

#### ~ tutorialhint

```blocks
let cranc: Sprite = null
scene.setBackgroundColor(13)
// @highlight
cranc = sprites.create(img`.`, SpriteKind.Player)
```

## Pas 4 · Dibuixa el cranc

- 🖱️ Fes clic al quadrat gris del bloc del cranc per obrir l'**editor d'imatges**.
- ✏️ Dibuixa el teu cranc (o el personatge que vulguis!) i prem **Fet**.

💡 _No cal que sigui perfecte: és el teu personatge._

```blockconfig.local
let cranc = sprites.create(img`
`, SpriteKind.Player)
```

#### ~ tutorialhint

```blocks
let cranc: Sprite = null
scene.setBackgroundColor(13)
// @highlight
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
```

## Pas 5 · Mou el cranc

- 🎮 Obre ``||controller:Controlador||`` i arrossega ``||controller:mou [cranc] amb els botons||`` **al final** de ``||loops(noclick):en iniciar||``.
- 🔎 Prova-ho a la consola: mou el cranc amb les **fletxes** del teclat.

```blockconfig.local
let cranc = sprites.create(img`
`, SpriteKind.Player)
controller.moveSprite(cranc)
```

#### ~ tutorialhint

```blocks
let cranc: Sprite = null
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
// @highlight
controller.moveSprite(cranc)
```

## Pas 6 · Que no s'escapi!

Si el cranc va massa lluny, desapareix de la pantalla. Ho arreglem:

- 🦀 Obre ``||sprites:Sprites||`` i arrossega ``||sprites:posa [cranc] [queda't a la pantalla] a [activat]||`` **al final** de ``||loops(noclick):en iniciar||``.

```blockconfig.local
let cranc = sprites.create(img`
`, SpriteKind.Player)
cranc.setStayInScreen(true)
```

#### ~ tutorialhint

```blocks
let cranc: Sprite = null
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
// @highlight
cranc.setStayInScreen(true)
```

## Pas 7 · Afegeix una petxina

- 🐚 Obre ``||sprites:Sprites||`` i arrossega ``||variables(sprites):assigna [petxina] a sprite [ ] de tipus [Player]||`` **al final** de ``||loops(noclick):en iniciar||``.
- 🔁 Canvia **Player** per **Food** (menjar).
- ✏️ Dibuixa una petxina al quadrat gris.

~hint Per què «Food»? 🤔

---

El **tipus** diu al joc què és cada sprite. Així podrem dir: «quan el **jugador** toqui el **menjar**, suma un punt».

hint~

```blockconfig.local
let petxina = sprites.create(img`
`, SpriteKind.Player)
```

#### ~ tutorialhint

```blocks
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
// @highlight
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
```

## Pas 8 · Amaga la petxina

Ara la petxina surt just a sobre del cranc. La posarem en un **lloc a l'atzar**.

- 🎲 Obre ``||sprites:Sprites||`` i arrossega ``||sprites:posa [petxina] a la posició x [0] y [0]||`` **al final** de ``||loops(noclick):en iniciar||``.
- 🔢 Obre ``||math:Matemàtiques||`` i posa ``||math:escull a l'atzar de [0] a [10]||`` a la **x** i a la **y**.
- ✍️ Escriu de **10** a **150** per a la x, i de **10** a **110** per a la y.

~hint Què vol dir «a l'atzar»? 🎲

---

És com tirar un dau: l'ordinador tria un número i no saps quin sortirà.

La pantalla fa **160** de ample i **120** d'alt. Per això triem números dins d'aquests límits.

hint~

```blockconfig.local
let petxina: Sprite = null
petxina.setPosition(0, 0)
```

#### ~ tutorialhint

```blocks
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
// @highlight
petxina.setPosition(randint(10, 150), randint(10, 110))
```

## Pas 9 · Quan el cranc toca la petxina...

- 🤝 Obre ``||sprites:Sprites||`` i arrossega el contenidor ``||sprites:quan [sprite] de tipus [Player] se superposa amb [otherSprite] de tipus [Food]||`` a un **espai buit** de l'espai de treball.

~hint Un bloc que no va dins d'«en iniciar»? 🧐

---

Aquest bloc és un **esdeveniment**: no passa al principi, sinó **cada cop que** dos sprites es toquen.

hint~

#### ~ tutorialhint

```blocks
// @highlight
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
})
```

## Pas 10 · ... suma un punt!

- ⭐ Obre ``||info:Info||`` i arrossega ``||info:canvia la puntuació en [1]||`` **dins** del contenidor que acabes de posar.

#### ~ tutorialhint

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    // @highlight
    info.changeScoreBy(1)
})
```

## Pas 11 · Prova-ho @showhint

🔎 Juga una mica. Què passa quan el cranc toca la petxina?

Guanyes **molts** punts de cop, perquè la petxina no es mou! Ho arreglem al pas següent.

## Pas 12 · La petxina salta a un altre lloc

- 🎲 Arrossega ``||sprites:posa [petxina] a la posició x [ ] y [ ]||`` **dins** del contenidor de la superposició, sota de la puntuació.
- 🔢 Posa-hi dos ``||math:escull a l'atzar||``, igual que al **Pas 8**.

⚠️ **No** afegeixis cap bloc de crear sprite aquí: només movem la petxina que ja existeix.

```blockconfig.local
let petxina: Sprite = null
petxina.setPosition(0, 0)
```

#### ~ tutorialhint

```blocks
let petxina: Sprite = null
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    // @highlight
    petxina.setPosition(randint(10, 150), randint(10, 110))
})
```

## Pas 13 · Contra rellotge

Ara posarem un **temps límit** de 30 segons.

- ⏱️ Obre ``||info:Info||`` i arrossega ``||info:comença el compte enrere [10] (s)||`` **al final** de ``||loops(noclick):en iniciar||``.
- ✍️ Canvia el **10** per **30**.

#### ~ tutorialhint

```blocks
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
// @highlight
info.startCountdown(30)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    petxina.setPosition(randint(10, 150), randint(10, 110))
})
```

## Enhorabona! @showdialog

🏆 Has creat el teu **primer videojoc**!

Juga-hi i intenta superar el teu rècord. Quantes petxines aconsegueixes en 30 segons?

Avisa el formador: té un **repte extra** per a tu. 🚀
