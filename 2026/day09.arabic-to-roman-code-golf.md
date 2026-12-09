# Arabic to Roman en Kotlin · Code Golf

Le programme reçoit en arguments des nombres de 1 à 3999 en chiffres arabes. Il affiche chacun d’eux en chiffres romains, un par ligne.

Énoncé et classement : [Arabic to Roman en Kotlin sur code.golf](https://code.golf/arabic-to-roman#kotlin).

| Solution | Octets |
| --- | ---: |
| Motif d’un chiffre codé en base 3 dans un caractère, avec repère de fin | 126 |
| Même codage, mais un décalage de 2 à retrancher | 127 |
| Table de motifs découpée sur les espaces, `fold` sur les chiffres | 136 |
| Table de motifs, `mapIndexed`, rang par `s.length-i` | 139 |
| Table de motifs, `.map{print}` avec un compteur `k` | 141 |
| Table de motifs, boucles `for` imbriquées avec un compteur `k` | 144 |

## Ce que code.golf accepte en Kotlin

- Le code est exécuté comme un **script Kotlin** (`script.kts`), pas comme un programme. Une `fun main` serait définie mais jamais appelée : les instructions s’écrivent directement et les arguments sont dans `args`.
- Un script affiche la valeur de sa **dernière expression**. Finir par `args.map{…}` imprime donc `[kotlin.Unit, …]` à la suite de la sortie, et le test échoue. Une boucle `for` est une instruction : elle n’affiche rien de plus.
- Il y a 2 exécutions par soumission, chacune avec 2000 arguments.
- Le score est le nombre d’octets UTF-8 : le `Â` de la solution en coûte 2.

## Solution · 126 octets

```kotlin
for(s in args){s.fold(s.length*2){k,c->var v="#'3W0&2VÂ-"[c-'0']-'"';while(v>1){print("IVXLCDM"[k-v%3]);v/=3};k-2};println()}
```

Un nombre romain s’écrit chiffre décimal par chiffre, de gauche à droite. Chaque chiffre utilise trois symboles selon son rang :

| Rang | Petit | Milieu | Grand |
| --- | --- | --- | --- |
| Unités | `I` | `V` | `X` |
| Dizaines | `X` | `L` | `C` |
| Centaines | `C` | `D` | `M` |
| Milliers | `M` | | |

Ces symboles se suivent dans la chaîne `"IVXLCDM"`, deux cases de plus à chaque rang.

### Le rang

`s.fold(s.length*2){k,c->…;k-2}` parcourt les chiffres `c` de gauche à droite avec un compteur `k`. Il vaut `2 × (nombre de chiffres restants)` : 8 pour le premier chiffre d’un nombre à 4 chiffres, puis 6, 4, 2. Le petit symbole du chiffre est donc à la case `k-2` de `"IVXLCDM"`, le symbole du milieu à `k-1` et le grand à `k`. Le fold renvoie `k-2` pour passer au chiffre suivant.

### Le motif d’un chiffre dans un seul caractère

Au lieu d’une table de chaînes, chaque chiffre de 0 à 9 est un caractère de `"#'3W0&2VÂ-"`. Son code, moins 34 (le code de `"`, écrit `'"'`), donne un nombre `v` qui contient tout le motif en base 3 :

- les chiffres de `v`, du poids faible au poids fort, sont les symboles dans l’ordre d’affichage ;
- un symbole vaut `2` s’il est petit, `1` s’il est au milieu, `0` s’il est grand ;
- un `1` est ajouté au-dessus du dernier symbole : c’est le repère de fin.

| Chiffre | Motif | `v` en base 3 | `v` | Caractère |
| ---: | --- | --- | ---: | --- |
| 0 | (vide) | `1` | 1 | `#` |
| 1 | petit | `12` | 5 | `'` |
| 4 | petit, milieu | `112` ⇒ `2`,`1` | 14 | `0` |
| 5 | milieu | `11` | 4 | `&` |
| 8 | milieu, petit ×3 | `12221` | 160 | `Â` |
| 9 | petit, grand | `102` ⇒ `2`,`0` | 11 | `-` |

La boucle `while(v>1){print("IVXLCDM"[k-v%3]);v/=3}` lit le dernier chiffre de `v` (`v%3`), affiche le symbole à la case `k-v%3`, puis jette ce chiffre. Elle s’arrête quand il ne reste que le repère de fin. Pour le chiffre 0, `v` vaut déjà 1 et rien ne s’affiche.

Exemple : le chiffre 4 des unités de `14` arrive avec `k=2`. Son caractère est `0` (code 48), donc `v = 48-34 = 14`. Premier tour : `14%3 = 2`, on affiche la case `2-2 = 0`, soit `I`. Deuxième tour : `v = 4`, `4%3 = 1`, on affiche la case `2-1 = 1`, soit `V`. Il reste `v = 1` et la boucle s’arrête : `IV`.

Le décalage de 34 sert à garder des caractères imprimables (`v` valant 1 pour le chiffre 0, son code seul serait un caractère de contrôle). La valeur 160 du chiffre 8 dépasse 126 : c’est le seul caractère de la table sur 2 octets.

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

## Pistes écartées

- **`args.map{s->…}` à la place de `for`** : 136 octets avec la table, mais ça échoue. La valeur de la dernière expression est imprimée (voir plus haut).
- **`args.forEach{…}`** avec `it` : même taille que `for(s in args){`.
- **Fonction récursive sur le nombre** (`f(n/10,k+2)` avant l’affichage, le rang monte tout seul) : environ 150 octets, estimé sans le tester.
- **Rang par `padStart(4,'0')`** : le remplissage coûte 16 octets contre 8 pour `s.length`.
- **Disposition `"IXCMVLD"`** (pas de 1 par rang au lieu de 2) : 7 symboles, mais les chiffres vont de 0 à 4, donc base 5. Les motifs de 3 et 4 symboles dépassent alors 126 : au moins 3 caractères sur 2 octets, ce qui efface le gain. Calculé, non testé.
- **Sans repère de fin, en base 4** (chiffres 1 à 3) : le départ du `fold` doit être décalé, 2 octets de plus.
- **Table directement en codes bruts** (caractères de contrôle, sans le `-'"'`) : 1 octet de moins sur le papier, mais les caractères de contrôle ne se copient pas de façon fiable dans l’éditeur. Non testé.
- **Motif par arithmétique** (`d%5`, `d/5`, `repeat`) : plus long que le caractère unique.
- **Chaîne de `replace` sur `"I".repeat(n)`** (`IIIII`→`V`, `IIII`→`IV`, `VIV`→`IX`, etc.) : estimée à plus de 160 octets, non mesurée.
- **Glouton sur 13 paires valeur/symbole** : estimé à près de 200 octets, non mesuré.
- **Normalisation Unicode** (`Ⅷ` devient `VIII` en NFKC) : l’appel Java à `Normalizer` coûte à lui seul une soixantaine d’octets (estimation).

## Limites

- Les nombres doivent être entre 1 et 3999. Avec un nombre à 5 chiffres ou plus, `"IVXLCDM"` n’a plus assez de cases et le programme plante.
- Les arguments sont supposés sans zéros en tête, ni signe, ni espaces.

## Tests

La version 126 a été exécutée sur l’environnement Kotlin de code.golf, avec le bouton de test du site depuis le navigateur du panneau, sans enregistrement au classement. Elle a passé les 2 exécutions officielles de 2000 arguments chacune. Son codage a de plus été reproduit en JavaScript et comparé à un algorithme glouton classique pour tous les nombres de 1 à 3999, sans aucune différence.
