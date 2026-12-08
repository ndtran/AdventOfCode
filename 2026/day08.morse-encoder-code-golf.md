# Morse Encoder en Lua · Code Golf

Le programme reçoit en argument une phrase faite de lettres majuscules, de chiffres et d’espaces simples, et l’affiche en morse. Un point s’écrit `▄`, un trait `▄▄▄`. Il y a 1 espace entre deux symboles d’une lettre, 3 entre deux lettres et 10 entre deux mots.

Énoncé et classement : [Morse Encoder en Lua sur code.golf](https://code.golf/morse-encoder#lua).

| Solution | Octets |
| --- | ---: |
| `find` dans l’arbre morse, polarité inversée (30 caractères) | 161 |
| `find` dans l’arbre morse, chiffres par formule | 162 |
| Table d’octets, boucle « mise à jour d’abord », défaut `or 2` | 169 |
| Table d’octets, boucle « mise à jour d’abord », bit libre | 170 |
| Table d’octets, hash `&95` | 172 |
| Version de départ | 182 |

## Ce que code.golf accepte en Lua

- Le programme est du Lua 5.5. L’argument est dans `...` (donc `(...)` et `#...` fonctionnent).
- Le score est le nombre d’octets UTF-8 : `▄` en coûte 3.
- La sortie est comparée sans les espaces en fin de ligne, mais les espaces en tête font échouer le test.
- Il y a 2 exécutions par soumission, chacune avec un argument de 36 caractères.

## Solution · 161 octets

```lua
for c in(...):gmatch"."do n=(" ETINAMSDRGUKWOHBLZFCP?VX?Q?YJ"):find(c)or 64-2^c%33
repeat io.write(("▄"):rep(3&n+3-2%-n),(" "):rep(1|6//n))n=n//2 until n<2 end
```

Chaque caractère devient un nombre `n`, son code morse. Une boucle lit ce nombre symbole par symbole.

### Le code morse comme nombre

On lit le code du premier symbole au dernier. Un point vaut le bit 0, un trait le bit 1, le premier symbole étant le bit de poids faible. On ajoute un bit 1 au-dessus du dernier symbole, qui sert de repère de fin. Exemples : `E` (`.`) donne `10` en binaire, soit 2. `A` (`.-`) donne `110`, soit 6.

La chaîne `" ETINAMSDRGUKWOHBLZFCP?VX?Q?YJ"` range chaque lettre à la position égale à son code. `find(c)` renvoie donc directement ce nombre, sans table de hash ni octets de données.

- Les `?` sont des cases de remplissage : des codes qu’aucune lettre n’utilise (23, 26 et 28).
- L’espace est en position 1. Son code est « vide » : aucun symbole.
- La chaîne fait 30 caractères parce que le plus grand code d’une lettre est 30 (`J`).

### Les chiffres par formule

Les chiffres ne sont pas dans la chaîne : `find` ne les trouve pas et renvoie `nil`, donc `or` prend la formule `64-2^c%33`.

Les codes morse des chiffres sont symétriques : celui de `d+5` est le complément de celui de `d` (`1` est `.----`, `6` est `-....`). Or 2⁵ = 32 ≡ −1 (mod 33). Les puissances de 2 modulo 33 reproduisent donc exactement cette symétrie, et le code du chiffre `d` vaut `64 - (2^d mod 33)`.

| Chiffre | `2^d mod 33` | Code `64-…` | Morse |
| ---: | ---: | ---: | --- |
| 0 | 1 | 63 | `-----` |
| 1 | 2 | 62 | `.----` |
| 5 | 32 | 32 | `.....` |
| 6 | 31 | 33 | `-....` |
| 9 | 17 | 47 | `----.` |

`c` est ici la chaîne `"7"`, par exemple : l’opérateur `^` la convertit en nombre. Le résultat est un flottant, ce que `rep` et les opérateurs bit à bit acceptent quand la valeur est entière.

### La boucle

`repeat … n=n//2 until n<2` écrit un symbole, puis retire le premier en divisant `n` par 2. Elle s’arrête quand il ne reste que le bit de fin.

- **Le symbole** : `3&n+3-2%-n` vaut 1 pour un point (`n` pair), 3 pour un trait (`n` impair) et 0 pour `n=1`. En Lua, `2%-1` vaut 0 (le reste prend le signe du diviseur), alors que `2%-n` vaut `2-n` dès que `n≥2`. Seul l’espace, de code 1, n’affiche donc aucun `▄`.
- **Les espaces** : `1|6//n` vaut 7 pour `n=1` (l’espace, qui complète les 3 de la lettre précédente pour faire 10), 3 pour `n` égal à 2 ou 3 (dernier symbole d’une lettre) et 1 sinon (entre deux symboles).

## Les étapes

### 182 octets · table d’octets

Une chaîne de 36 octets, un par caractère : le code morse sous forme de nombre. Le hash `(c&95)` ramène chiffres et lettres dans une même fenêtre, et l’espace tombe hors de la chaîne. Les octets 10, 13, 34 et 92 demandent un échappement (`\n`, `\r`, `\"`, `\\`).

### 172 octets · hash et expressions trouvés par recherche

Le hash `((c&95)-53)` (chiffres en indices négatifs, lettres en indices positifs) et les expressions du symbole et de l’espacement ont été cherchés par un énumérateur écrit en C. Il teste toutes les expressions Lua jusqu’à une longueur donnée, sur les états réellement parcourus par la boucle.

### 170 octets · boucle « mise à jour d’abord »

`repeat n=n//2 … until n<4` : le bit 0 de l’octet est jeté avant tout affichage. Il devient donc un bit libre, choisi pour éviter les octets 10, 13, 34 et 92. Plus aucun échappement.

### 169 octets · défaut `or 2`

L’espace sort de la chaîne et prend la valeur par défaut 2. Cela permet un espacement de 6 caractères, `1|6//n`, au prix d’un symbole de 10 caractères.

### 162 octets · `find` dans l’arbre morse

Au lieu de chercher dans une table d’octets, on cherche la lettre dans une chaîne rangée selon son code (`find`). Plus de hash, plus d’octets de données ni d’échappements. Cette idée avait été écartée plus tôt, car mettre aussi les chiffres dans la chaîne la faisait monter à 63 caractères. La formule `2^c%33+31` des chiffres l’a rendue gagnante.

### 161 octets · polarité inversée

Point = 0 et trait = 1 (au lieu de l’inverse) raccourcit la chaîne d’un caractère. Le symbole devient `3&n+3-2%-n`, trouvé à la main, et les chiffres `64-2^c%33`.

## Pistes écartées

- **Formules plus courtes** : aucun symbole de 9 caractères ou moins en polarité 0, aucun espacement de 5 caractères ou moins, aucune formule de chiffres de 8 caractères ou moins (énumération exhaustive avec `^` inclus).
- **Table d’octets avec chiffres et espace par formule** : il aurait fallu une formule de 13 caractères ou moins. Aucune trouvée.
- **`gsub` qui renvoie la chaîne, ou `print`** : de +1 à +18 octets.
- **`for` à nombre fixe d’itérations** : l’espace ne peut pas y être traité.
- **Morceaux choisis par `sub(i,j)`** : +11.
- **Découpe en mots avec captures** : +25.
- **Arbre rangé du premier au dernier symbole en poids fort** : l’espacement ne peut plus savoir s’il s’agit du dernier symbole.
- **Espaces avant chaque symbole** : un espace en tête de sortie fait échouer le test.
- **Alias `w=io.write`** : +4.

## Limites

- Seules les majuscules, les chiffres et les espaces simples sont gérés : `find` distingue les majuscules des minuscules.
- Les espaces multiples ou en tête ne sont pas gérés (l’énoncé n’en prévoit pas).
- La formule des chiffres repose sur la conversion d’une chaîne en nombre par `^`. Les opérateurs bit à bit sur des chaînes échouent en Lua 5.4 et plus.

## Tests

La version 161 a été exécutée sur l’environnement Lua 5.5 de code.golf, avec le bouton de test du site depuis le navigateur du panneau, sans enregistrement au classement. Elle a passé les 2 exécutions officielles, 1002 entrées aléatoires de 1 à 40 caractères comparées à une référence écrite à part en JavaScript, et 48 cas ciblés (les 36 caractères seuls, tous les chiffres, un pangramme, des paires avec un espace). Aucune différence.
