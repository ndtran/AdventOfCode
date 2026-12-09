# Arabic to Roman en Kotlin · Code Golf

Le programme reçoit en arguments des nombres de 1 à 3999 en chiffres arabes. Il affiche chacun d’eux en chiffres romains, un par ligne.

Énoncé et classement : [Arabic to Roman en Kotlin sur code.golf](https://code.golf/arabic-to-roman#kotlin).

| Solution | Octets |
| --- | ---: |
| Table lue comme un nombre décimal, indice `k+d-g` | 116 |
| Table décalée par le chiffre lui-même (`-c`), base 6 | 117 |
| Base 6 sans repère de fin, saut de ligne dans la chaîne des symboles | 119 |
| Base 5 avec repère de fin, `IXCMVLD` | 120 |
| Saut de ligne dans la chaîne des symboles, base 3 | 122 |
| Motif d’un chiffre codé en base 3 dans un caractère, `println()` | 126 |
| Même codage, mais un décalage de 2 à retrancher | 127 |
| Table de motifs découpée sur les espaces, `fold` sur les chiffres | 136 |
| Table de motifs, `mapIndexed`, rang par `s.length-i` | 139 |
| Table de motifs, `.map{print}` avec un compteur `k` | 141 |
| Table de motifs, boucles `for` imbriquées avec un compteur `k` | 144 |

## Ce que code.golf accepte en Kotlin

- Le code est exécuté comme un **script Kotlin** (`script.kts`), pas comme un programme. Une `fun main` serait définie mais jamais appelée : les instructions s’écrivent directement et les arguments sont dans `args`.
- Un script affiche la valeur de sa **dernière expression**. Finir par `args.map{…}` imprime donc `[kotlin.Unit, …]` à la suite de la sortie, et le test échoue. Une boucle `for` est une instruction : elle n’affiche rien de plus.
- Il y a 2 exécutions par soumission, chacune avec 2000 arguments.
- Le score est le nombre d’octets UTF-8 : les caractères de la table de la solution coûtent 1, 2 ou 3 octets.

## Solution · 116 octets

```kotlin
for(s in args)(s+1).fold(s.length){k,c->"${"10ը4֘㩠ÿ"[c-'0']-c}".drop(1).map{print("\nIXCMVLD"[c-it+k])};k-1}
```

Le fichier contient trois caractères de contrôle invisibles dans la table (U+001C deux fois, U+000C une fois). Ils comptent chacun 1 octet. Si on copie le code depuis un éditeur ou un navigateur qui les supprime, le programme plante : le plus sûr est de le prendre dans le fichier ou de le recopier avec les séquences `\u001c` et `\u000c` pour tester.

Un nombre romain s’écrit chiffre décimal par chiffre, de gauche à droite. Chaque chiffre utilise trois symboles selon son rang : un petit, un du milieu et un grand.

| Rang | Petit | Milieu | Grand |
| --- | --- | --- | --- |
| Unités | `I` | `V` | `X` |
| Dizaines | `X` | `L` | `C` |
| Centaines | `C` | `D` | `M` |
| Milliers | `M` | | |

### Les symboles dans `"\nIXCMVLD"`

Le grand symbole d’un rang est le petit symbole du rang suivant. Les petits symboles `I X C M` se suivent donc dans la chaîne, d’une case par rang, et les symboles du milieu `V L D` viennent après. Le saut de ligne est en case 0, `I` en case 1. Pour un chiffre de rang `k` (1 pour les unités, 4 pour les milliers), les symboles sont aux cases suivantes :

| Symbole | Case | Décalage depuis `k` |
| --- | --- | --- |
| Petit | `k` | 0 |
| Grand | `k+1` | 1 |
| Milieu | `k+4` | 4 |

### Le rang

`(s+1).fold(s.length){k,c->…;k-1}` parcourt les chiffres `c` de gauche à droite avec un compteur `k`. Il vaut le nombre de chiffres restants : 4 pour le premier chiffre d’un nombre à 4 chiffres, puis 3, 2, 1. Le fold renvoie `k-1` pour passer au chiffre suivant.

### Le motif d’un chiffre : un caractère, lu comme un nombre décimal

C’est le gain de cette version, et l’idée de départ vient d’un lecteur. Chaque chiffre `d` de 0 à 9 est un caractère de la table. On calcule `table[c-'0']-c`, soit le code du caractère moins le code du chiffre : un entier `N`, que `"${…}"` transforme en texte décimal. On jette son premier caractère avec `.drop(1)` : c’est soit le `-` d’un nombre négatif, soit un `1` de tête qui protège les zéros. Il reste une suite de chiffres, un par symbole à afficher, dans l’ordre d’affichage.

Pour chaque chiffre `g` de cette suite, l’indice affiché est `c-it+k`. `c` et `it` sont deux caractères-chiffres, et la différence de deux caractères est un entier : `c-it` vaut `d-g`. L’indice est donc `k+d-g`, et pour viser le décalage `o` d’un symbole (0, 1 ou 4) il faut `g = d-o`.

| Chiffre `d` | Symboles | Décalages | Chiffres `g=d-o` | `N` | Caractère (code `N+48+d`) |
| ---: | --- | --- | --- | ---: | --- |
| 0 | (vide) | | (rien) | 1 | `1` |
| 1 | petit | 0 | `1` | -1 | `0` |
| 2 | petit ×2 | 0, 0 | `22` | -22 | U+001C |
| 3 | petit ×3 | 0, 0, 0 | `333` | 1333 | `ը` (2 octets) |
| 4 | petit, milieu | 0, 4 | `40` | -40 | U+000C |
| 5 | milieu | 4 | `1` | -1 | `4` |
| 6 | milieu, petit | 4, 0 | `26` | -26 | U+001C |
| 7 | milieu, petit ×2 | 4, 0, 0 | `377` | 1377 | `֘` (2 octets) |
| 8 | milieu, petit ×3 | 4, 0, 0, 0 | `4888` | 14888 | `㩠` (3 octets) |
| 9 | petit, grand | 0, 1 | `98` | 198 | `ÿ` (2 octets) |

Un `N` négatif est utilisé dès que le caractère existe (code au moins 0) : le `-` sert alors de caractère jeté, et la table reste sur 1 octet. Sinon on écrit `N` positif avec un `1` de tête, ce qui donne un caractère plus loin dans Unicode.

Exemple : le chiffre 4 des unités de `14` arrive avec `k=1`. Son caractère est U+000C (code 12), le chiffre `c` est `4` (code 52) : `N = 12-52 = -40`, le texte `"-40"` devient `"40"`. Premier chiffre `4` : `c-it = 52-52 = 0`, case `0+1 = 1`, soit `I`. Deuxième chiffre `0` : `52-48 = 4`, case `4+1 = 5`, soit `V`. Résultat : `IV`.

### Le saut de ligne

Le saut de ligne n’est pas un `println()` : on ajoute un faux chiffre à la fin du nombre (`s+1`) et la chaîne de symboles contient `\n` à la case 0. Après le dernier vrai chiffre, `k` vaut 0. Le faux chiffre `1` est un petit symbole, de décalage 0 : il affiche la case `0+0`, soit le saut de ligne. La boucle `for` n’a plus besoin d’accolades ni de `;println()`.

## Les étapes

### 144 octets · compteur `k`

La table `" 0 00 000 01 1 10 100 1000 02"` est coupée sur les espaces, et ses codes `0`, `1`, `2` (petit, milieu, grand) sont changés en lettres par `"IVXLCDM"[x-'0'+k*2]`. Deux boucles `for` imbriquées, avec un compteur `k` qui commence à `s.length` et décroît à chaque chiffre.

### 141 octets · `.map{print}`

`for(x in …)print(…)` devient `….map{print(…)}`. Le `map` coûte 4 octets de moins que le `for`, et `it` au lieu de `x` en ajoute 1 : 3 octets gagnés.

### 139 octets · `mapIndexed`

`s.mapIndexed{i,c->` remplace `var k=s.length;for(c in s){k--;` (13 octets de moins). Il force à calculer le rang par `(s.length-i)*2` au lieu de `k*2` (11 de plus), d’où 2 octets gagnés. La table utilise alors `it-'2'` pour que le décalage se compense.

### 136 octets · `fold`

`s.fold(s.length*2){k,c->…;k-2}` porte le rang dans l’accumulateur : plus besoin de `(s.length-i)*2`, 3 octets gagnés.

### 127 octets · un caractère par motif

La table de 29 caractères disparaît : chaque motif est un nombre en base 3 rangé dans un seul caractère. En lecture « petit = 0, milieu = 1, grand = 2 », le rang doit encore être décalé de 2, ce qui coûte `-2` sur le départ du `fold`.

### 126 octets · chiffres inversés

Avec petit = 2, milieu = 1 et grand = 0, l’indice devient `k-v%3` au lieu de `k+v%3`, et le départ du `fold` n’a plus besoin du `-2`. Le chiffre 8 passe alors de 82 à 160 et sort des caractères d’un octet : `Â` coûte 1 octet de plus, mais le `-2` en coûtait 2.

### 122 octets · saut de ligne dans la chaîne

Le `;println()` (10 octets) disparaît : un faux chiffre `5` (milieu) est ajouté à la fin du nombre, et la chaîne `"\nIVXLCDM"` contient le saut de ligne. Il faut `+1` au départ du `fold` et `\n` dans la chaîne, mais la boucle `for` perd ses accolades : 4 octets de moins.

### 120 octets · pas de 1 par rang

Les symboles sont rangés `IXCM` puis `VLD` : la case avance de 1 par rang au lieu de 2. Le `fold` démarre alors à `s.length` (8 octets au lieu de 12) et le saut de ligne tombe en case 0. En contrepartie, les décalages valent 0, 1 et 4 : il faut la base 5, et trois caractères de la table passent sur 2 octets.

### 117 octets · décalage par le chiffre lui-même

L’idée vient d’un lecteur : au lieu de retrancher la constante `' '` (4 octets), on retranche `c`, le caractère du chiffre déjà sous la main (2 octets). Chaque caractère de la table vaut alors son nombre `v` plus le code de son chiffre (chiffre 0 : `0` ; chiffre 1 : code 49 + 1, soit `2` ; chiffre 2 : 50 + 7, soit `9` ; etc.). Les valeurs de `v` ne changent pas : 0, 1, 7, 43, 31, 5, 11, 47, 263, 13.

### 116 octets · la table lue comme un nombre décimal

Au lieu d’extraire les chiffres de `v` en base 6 avec `while(v>0){…;v%6;v/=6}`, on lit les chiffres du texte décimal de `N`. Le `var v`, la boucle `while` et la division disparaissent, et le chiffre `c` sert de décalage dans l’indice : plus de base, plus de décalage de 1, plus d’espace de tête dans la chaîne des symboles (8 caractères au lieu de 9). Un chiffre 0 au milieu du texte est permis, car le premier caractère est jeté de toute façon. Idée apportée par un lecteur.

### 119 octets · base 6, sans repère de fin

Un espace de tête dans la chaîne des symboles porte les décalages à 1, 2 et 5, tous non nuls. Le repère de fin devient inutile : un seul caractère de la table, celui du chiffre 8, reste sur 2 octets au lieu de trois.

## Pistes écartées

- **`args.map{s->…}` à la place de `for`** : échoue, car la valeur de la dernière expression est imprimée (voir plus haut).
- **`args.forEach{…}`** avec `it` : 2 octets de plus que `for(s in args)`, car `it` est écrit deux fois.
- **Fonction récursive sur le nombre** (`f(n/10,k+2)` avant l’affichage, le rang monte tout seul) : environ 150 octets, estimé sans le tester.
- **Rang par `padStart(4,'0')`** : le remplissage coûte 16 octets contre 8 pour `s.length`.
- **Pas de 2 par rang (`IVXLCDM`) avec le saut de ligne dans la chaîne** : tous les caractères de la table tiennent sur 1 octet (base 4), mais la chaîne et le départ du `fold` coûtent 2 octets de plus. 121 octets, calculé, non testé.
- **Indice négatif** (`v` négatif, `v%6` négatif) pour éviter l’espace de tête : il faut `s.length+1` au départ, plus cher que l’espace.
- **`for(;v>0;v/=6)`** : Kotlin n’a pas de `for` à la C (erreur de syntaxe).
- **Une seule boucle sur tous les arguments** (séparateur au lieu de `for`) : le rang d’un chiffre dépend du nombre de chiffres qui le suivent, donc de la longueur du nombre.
- **Motif par arithmétique** (`d%5`, `d/5`, `repeat`) : plus long que le caractère unique.
- **Chaîne de `replace` sur `"I".repeat(n)`** (`IIIII`→`V`, `IIII`→`IV`, `VIV`→`IX`, etc.) : estimée à plus de 160 octets, non mesurée.
- **Glouton sur 13 paires valeur/symbole** : estimé à près de 200 octets, non mesuré.
- **Normalisation Unicode** (`Ⅷ` devient `VIII` en NFKC) : l’appel Java à `Normalizer` coûte à lui seul une soixantaine d’octets (estimation).

## Limites

- Les nombres doivent être entre 1 et 3999. Avec un nombre à 5 chiffres ou plus, `"IVXLCDM"` n’a plus assez de cases et le programme plante.
- Les arguments sont supposés sans zéros en tête, ni signe, ni espaces.

## Tests

La version 116 a été exécutée sur l’environnement Kotlin de code.golf, avec le bouton de test du site depuis le navigateur du panneau, sans enregistrement au classement. Elle a passé les 2 exécutions officielles de 2000 arguments chacune. Son codage (table et chaîne des symboles) a de plus été reproduit en Python et comparé à un algorithme glouton classique pour tous les nombres de 1 à 3999, sans aucune différence.
