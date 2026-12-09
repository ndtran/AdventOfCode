# Arabic to Roman en Kotlin · Code Golf

Le programme reçoit en arguments des nombres de 1 à 3999 en chiffres arabes. Il affiche chacun d’eux en chiffres romains, un par ligne.

Énoncé et classement : [Arabic to Roman en Kotlin sur code.golf](https://code.golf/arabic-to-roman#kotlin).

| Solution | Octets |
| --- | ---: |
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
- Le score est le nombre d’octets UTF-8 : le `ħ` de la solution en coûte 2.

## Solution · 117 octets

```kotlin
for(s in args)(s+1).fold(s.length){k,c->var v="029^S:AfĿF"[c-'0']-c;while(v>0){print(" \nIXCMVLD"[k+v%6]);v/=6};k-1}
```

Un nombre romain s’écrit chiffre décimal par chiffre, de gauche à droite. Chaque chiffre utilise trois symboles selon son rang : un petit, un du milieu et un grand.

| Rang | Petit | Milieu | Grand |
| --- | --- | --- | --- |
| Unités | `I` | `V` | `X` |
| Dizaines | `X` | `L` | `C` |
| Centaines | `C` | `D` | `M` |
| Milliers | `M` | | |

### Les symboles dans `" \nIXCMVLD"`

Le grand symbole d’un rang est le petit symbole du rang suivant. Les petits symboles `I X C M` se suivent donc dans la chaîne, d’une case par rang, et les symboles du milieu `V L D` viennent après. Pour le rang `r` (1 pour les unités, 4 pour les milliers), à partir de la case 1 :

| Symbole | Case dans `IXCMVLD` | Décalage depuis la case `r` |
| --- | --- | --- |
| Petit | `r` | 0 |
| Grand | `r+1` | 1 |
| Milieu | `r+4` | 4 |

La chaîne commence par deux caractères de plus, un espace puis un saut de ligne : on y revient plus bas. Leurs cases 0 et 1 décalent tout d’une case, donc les décalages réels sont 1 (petit), 2 (grand) et 5 (milieu).

### Le rang

`(s+1).fold(s.length){k,c->…;k-1}` parcourt les chiffres `c` de gauche à droite avec un compteur `k`. Il vaut le nombre de chiffres restants : 4 pour le premier chiffre d’un nombre à 4 chiffres, puis 3, 2, 1. Le fold renvoie `k-1` pour passer au chiffre suivant.

### Le motif d’un chiffre dans un seul caractère

Chaque chiffre de 0 à 9 est un caractère de `"029^S:AfĿF"`. Son code moins le code du chiffre lui-même (le `c` de la boucle, donc `-c`) donne un nombre `v` qui contient tout le motif en base 6 : donne un nombre `v` qui contient tout le motif en base 6 :

- les chiffres de `v`, du poids faible au poids fort, sont les symboles dans l’ordre d’affichage ;
- un symbole vaut `1` s’il est petit, `2` s’il est grand et `5` s’il est au milieu ;
- aucun chiffre ne vaut 0, donc le nombre s’épuise exactement à la fin du motif : pas besoin de repère de fin.

| Chiffre | Motif | `v` en base 6 | `v` | Caractère |
| ---: | --- | --- | ---: | --- |
| 0 | (vide) | | 0 | ` ` |
| 1 | petit | `1` | 1 | `!` |
| 4 | petit, milieu | `51` | 31 | `?` |
| 5 | milieu | `5` | 5 | `%` |
| 8 | milieu, petit ×3 | `1115` | 263 | `ħ` |
| 9 | petit, grand | `21` | 13 | `-` |

La boucle `while(v>0){print(…[k+v%6]);v/=6}` lit le dernier chiffre de `v` (`v%6`), affiche le symbole à la case `k+v%6`, puis jette ce chiffre. Pour le chiffre 0, `v` vaut déjà 0 et rien ne s’affiche. Retrancher `c` plutôt que `' '` coûte 2 octets de moins et garde les caractères de la table imprimables, puisque chacun est décalé du code de son propre chiffre. Le chiffre 8 vaut 263 et son caractère `Ŀ` est le seul sur 2 octets.

Exemple : le chiffre 4 des unités de `14` arrive avec `k=1`. Son caractère est `?` (code 63), donc `v = 63-32 = 31`. Premier tour : `31%6 = 1`, on affiche la case `1+1 = 2`, soit `I`. Deuxième tour : `v = 5`, `5%6 = 5`, on affiche la case `1+5 = 6`, soit `V`. Il reste `v = 0` et la boucle s’arrête : `IV`.

### Le saut de ligne

Le saut de ligne n’est pas un `println()` : on ajoute un faux chiffre à la fin du nombre (`s+1`) et la chaîne de symboles contient `\n` à la case 1. Après le dernier vrai chiffre, `k` vaut 0. Le faux chiffre `1` est un petit symbole, de décalage 1 : il affiche la case `0+1`, soit le saut de ligne. La case 0 ne sert à rien : c’est l’espace de tête, qui évite de retrancher 1 à chaque calcul de case. La boucle `for` n’a plus besoin d’accolades ni de `;println()`.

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

### 119 octets · base 6, sans repère de fin

Un espace de tête dans la chaîne des symboles porte les décalages à 1, 2 et 5, tous non nuls. Le repère de fin devient inutile : un seul caractère de la table, celui du chiffre 8, reste sur 2 octets au lieu de trois.

## Pistes écartées

- **`args.map{s->…}` à la place de `for`** : échoue, car la valeur de la dernière expression est imprimée (voir plus haut).
- **`args.forEach{…}`** avec `it` : 2 octets de plus que `for(s in args)`, car `it` est écrit deux fois.
- **Fonction récursive sur le nombre** (`f(n/10,k+2)` avant l’affichage, le rang monte tout seul) : environ 150 octets, estimé sans le tester.
- **Rang par `padStart(4,'0')`** : le remplissage coûte 16 octets contre 8 pour `s.length`.
- **Pas de 2 par rang (`IVXLCDM`) avec le saut de ligne dans la chaîne** : tous les caractères de la table tiennent sur 1 octet (base 4), mais la chaîne et le départ du `fold` coûtent 2 octets de plus. 121 octets, calculé, non testé.
- **Indice négatif** (`v` négatif, `v%6` négatif) pour éviter l’espace de tête : il faut `s.length+1` au départ, plus cher que l’espace.
- **Table directement en codes bruts** (caractères de contrôle, sans le `-' '`) : 4 octets de moins sur le papier, mais les caractères de contrôle ne se copient pas de façon fiable dans l’éditeur. Non testé.
- **Une seule boucle sur tous les arguments** (séparateur au lieu de `for`) : le rang d’un chiffre dépend du nombre de chiffres qui le suivent, donc de la longueur du nombre.
- **Motif par arithmétique** (`d%5`, `d/5`, `repeat`) : plus long que le caractère unique.
- **Chaîne de `replace` sur `"I".repeat(n)`** (`IIIII`→`V`, `IIII`→`IV`, `VIV`→`IX`, etc.) : estimée à plus de 160 octets, non mesurée.
- **Glouton sur 13 paires valeur/symbole** : estimé à près de 200 octets, non mesuré.
- **Normalisation Unicode** (`Ⅷ` devient `VIII` en NFKC) : l’appel Java à `Normalizer` coûte à lui seul une soixantaine d’octets (estimation).

## Limites

- Les nombres doivent être entre 1 et 3999. Avec un nombre à 5 chiffres ou plus, `"IVXLCDM"` n’a plus assez de cases et le programme plante.
- Les arguments sont supposés sans zéros en tête, ni signe, ni espaces.

## Tests

La version 117 a été exécutée sur l’environnement Kotlin de code.golf, avec le bouton de test du site depuis le navigateur du panneau, sans enregistrement au classement. Elle a passé les 2 exécutions officielles de 2000 arguments chacune. Son codage et la chaîne des symboles ont de plus été reproduits en JavaScript et comparé à un algorithme glouton classique pour tous les nombres de 1 à 3999, sans aucune différence.
