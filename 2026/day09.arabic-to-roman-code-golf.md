# Arabic to Roman en Kotlin · Code Golf

Le programme reçoit en arguments des nombres de 1 à 3999 en chiffres arabes. Il affiche chacun d’eux en chiffres romains, un par ligne.

Énoncé et classement : [Arabic to Roman en Kotlin sur code.golf](https://code.golf/arabic-to-roman#kotlin).

| Solution | Octets |
| --- | ---: |
| `mapIndexed`, rang calculé par `s.length-i` | 139 |
| `.map{print}` avec un compteur `k` | 141 |
| Boucles `for` imbriquées avec un compteur `k` | 144 |

## Ce que code.golf accepte en Kotlin

- Le code est exécuté comme un **script Kotlin** (`script.kts`), pas comme un programme. Une `fun main` serait définie mais jamais appelée : les instructions s’écrivent directement et les arguments sont dans `args`.
- Un script affiche la valeur de sa **dernière expression**. Finir par `args.map{…}` imprime donc `[kotlin.Unit, …]` à la suite de la sortie, et le test échoue. Une boucle `for` est une instruction : elle n’affiche rien de plus.
- Il y a 2 exécutions par soumission, chacune avec 2000 arguments.

## Solution · 139 octets

```kotlin
for(s in args){s.mapIndexed{i,c->" 0 00 000 01 1 10 100 1000 02".split(" ")[c-'0'].map{print("IVXLCDM"[it-'2'+(s.length-i)*2])}};println()}
```

Un nombre romain s’écrit chiffre décimal par chiffre, de gauche à droite. Chaque chiffre utilise trois symboles selon son rang :

| Rang | Petit | Milieu | Grand |
| --- | --- | --- | --- |
| Unités | `I` | `V` | `X` |
| Dizaines | `X` | `L` | `C` |
| Centaines | `C` | `D` | `M` |
| Milliers | `M` | | |

### Le motif d’un chiffre

La chaîne `" 0 00 000 01 1 10 100 1000 02"`, coupée sur les espaces, donne les dix motifs des chiffres 0 à 9. Un motif est écrit avec trois codes : `0` pour le petit symbole, `1` pour celui du milieu, `2` pour le grand.

| Chiffre | Motif | Unités | Centaines |
| ---: | --- | --- | --- |
| 0 | (vide) | | |
| 3 | `000` | `III` | `CCC` |
| 4 | `01` | `IV` | `CD` |
| 5 | `1` | `V` | `D` |
| 8 | `1000` | `VIII` | `DCCC` |
| 9 | `02` | `IX` | `CM` |

L’espace en tête de la chaîne produit le motif vide du chiffre 0.

### Le rang

`mapIndexed` donne l’indice `i` de chaque chiffre, de gauche à droite. Le rang du chiffre est `s.length-i` : 1 pour les unités, 2 pour les dizaines, et ainsi de suite. Chaque rang décale de 2 cases dans `"IVXLCDM"`.

La case du symbole est donc `code + 2*(rang-1)`. Plutôt que de retrancher 2, on retranche `'2'` au code au lieu de `'0'` : `it-'2'` vaut −2, −1 ou 0, et `+(s.length-i)*2` complète la différence. Pour les unités, `s.length-i` vaut 1 et on retombe sur les cases 0, 1, 2 (`I`, `V`, `X`).

Exemple : pour `1994`, le chiffre 9 est à `i=1`, le rang est 3 et le décalage vaut 6. Le motif `02` donne les cases `-2+6 = 4` pour le code `0` (`C`) et `0+6 = 6` pour le code `2` (`M`), donc `CM`.

### L’affichage

`.map{print(…)}` écrit chaque symbole sans retour à la ligne. Le `;println()` termine la ligne une fois tous les chiffres du nombre traités.

## Les étapes

### 144 octets · compteur `k`

Deux boucles `for` imbriquées, avec un compteur `k` qui commence à `s.length` et décroît à chaque chiffre. Le symbole est `"IVXLCDM"[x-'0'+k*2]`.

### 141 octets · `.map{print}`

`for(x in …)print(…)` devient `….map{print(…)}`. Le `map` coûte 4 octets de moins que le `for`, et `it` au lieu de `x` en ajoute 1 : 3 octets gagnés au total.

### 139 octets · `mapIndexed`

`s.mapIndexed{i,c->` remplace `var k=s.length;for(c in s){k--;`, plus long de 13 octets. Il force à calculer le rang par `(s.length-i)*2` au lieu de `k*2`, 11 octets de plus, d’où 2 octets gagnés au total.

## Pistes écartées

- **`args.map{s->…}` à la place de `for`** : 136 octets, mais ça échoue. La valeur de la dernière expression est imprimée (voir plus haut).
- **`args.forEach{s->…}`** : 1 octet de plus que `for(s in args){`.
- **Rang par `padStart(4,'0')`** : le rang devient `6-i*2`, mais le remplissage coûte 16 octets contre 8 pour `s.length`. Perte nette estimée à 7 octets.
- **Motif d’un chiffre par `substring`** de `"010002"` avec des bornes calculées : il faut deux formules (début et longueur) au lieu de 29 octets de table. Plus long.
- **Motif par arithmétique** (`d%5`, `d/5`, `repeat`) : plus long que la table.
- **Chaîne de `replace` sur `"I".repeat(n)`** (`IIIII`→`V`, `IIII`→`IV`, `VIV`→`IX`, etc.) : estimée à plus de 160 octets, non mesurée.
- **Décalage cumulé de gauche à droite** (`R = décalage(R) + motif`) avec `fold` : estimé à plus de 160 octets, non mesuré.
- **Glouton sur 13 paires valeur/symbole** : estimé à près de 200 octets, non mesuré.
- **Normalisation Unicode** (`Ⅷ` devient `VIII` en NFKC) : l’appel Java à `Normalizer` coûte à lui seul une soixantaine d’octets (estimation).

## Limites

- Les nombres doivent être entre 1 et 3999. Avec un nombre à 5 chiffres ou plus, `"IVXLCDM"` n’a plus assez de cases et le programme plante.
- Les arguments sont supposés sans zéros en tête, ni signe, ni espaces.

## Tests

La version 139 a été exécutée sur l’environnement Kotlin de code.golf, avec le bouton de test du site depuis le navigateur du panneau, sans enregistrement au classement. Elle a passé les 2 exécutions officielles de 2000 arguments chacune. La logique a de plus été reproduite en JavaScript et comparée à un algorithme glouton classique pour tous les nombres de 1 à 3999, sans aucune différence.
