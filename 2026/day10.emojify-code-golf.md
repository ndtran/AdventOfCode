# Emojify en C++ · Code Golf

Le programme reçoit en arguments des émoticônes ASCII (`:-D`, `X-P`, `}:-(`, …), parmi 25 possibles. Il affiche pour chacune l’emoji Unicode correspondant, un par ligne, dans l’ordre des arguments.

Énoncé et classement : [Emojify en C++ sur code.golf](https://code.golf/emojify#cpp).

| Solution | Octets |
| --- | ---: |
| Hachage `(c+ch)*14829`, table `char16_t` de 31 cases, `c` réutilisé | 171 |
| Même idée, boucle `for` à accolades, variable `t` | 182 |
| Hachage `h*71144+ch` en `unsigned`, table de 31 cases | 187 |

## Ce que code.golf accepte en C++

- Le code est compilé par clang en C++26. `main` doit déclarer son type : `main(){}` est une erreur (`a type specifier is required`).
- `__builtin_printf` marche sans aucun `#include`. Il coûte 16 octets, contre 23 pour `#include<cstdio>` suivi de `printf`.
- Il n’y a pas de locale : `printf("%lc",0x1F600)` n’affiche rien. L’UTF-8 doit donc être écrit octet par octet.
- Il y a 3 exécutions par soumission : les 25 émoticônes en ordre aléatoire, puis deux moitiés (12 et 13). Chaque émoticône apparaît une fois.
- `":-"` est une émoticône à part entière (😶), de 2 caractères. Lire `p[3]` pour elle sortirait de la chaîne : le hachage parcourt donc les chaînes jusqu’au zéro final.

## Solution · 171 octets

```cpp
int main(int c,char**v){for(;*++v;c=u"AbA]aOHWA勵łIAŁPUSAG[v\\nN@sFE౐AB"[c>>9&31],__builtin_printf("\xF0\x9F%c%c\n",c/256+152,c+64))for(c=0;**v;)c=(c+*(*v)++)*14829;}
```

Les caractères de la table sont à copier tels quels : quatre sont hors ASCII (`U+F97F`, `U+0142`, `U+0141`, `U+0C50`, soit 3, 2, 2 et 3 octets) et la barre oblique inverse est doublée (`\\`).

### L’idée

Un emoji de ce jeu est le code point `U+1F600` plus un petit décalage `o`. Son UTF-8 tient en quatre octets : `F0 9F b3 b4`, avec `b3 = 0x98 + (o>>6)` et `b4 = 0x80 + (o&63)`. Les 21 emoji de `😀` à `😶` ont `o` entre 0 et 54 et le même `b3 = 0x98`. Quatre sont à part :

| Emoji | Émoticône | `o` | `b3` |
| --- | --- | ---: | ---: |
| 🙁 | `:-(` | 65 | `0x99` |
| 🙂 | `:-)` | 66 | `0x99` |
| 🤐 | `:-#` | 784 | `0xA4` |
| 👿 | `}:-(` | −385 | `0x91` |

Le programme calcule donc `b3` et `b4` à partir d’un seul nombre `t` lu dans une table, avec `t = 256·m + 64 + l`, où `l = o&63` et `m = (o>>6)&255`.

- `b4 = c+64` : `t` vaut `64+l` modulo 256, donc `t+64` vaut `128+l`. `%c` ne garde que l’octet bas, la partie `256·m` disparaît.
- `b3 = c/256+152` : on retrouve `m`, et `152 = 0x98`. Pour 👿, `m = 249` et `249+152 = 401`, dont l’octet bas est `0x91` : le décalage négatif passe sans cas particulier, grâce à la troncature de `%c`.
- La table est une chaîne `u"…"` de `char16_t` : les 21 cas courants sont de l’ASCII (1 octet), les quatre autres coûtent 2 ou 3 octets dans le fichier.

### Le hachage

`for(c=0;**v;)c=(c+*(*v)++)*14829;` parcourt l’argument en consommant le pointeur lui-même (`*(*v)++`, donc pas de variable `p`) et calcule `h = (h+ch)*14829` sur un `int` qui déborde. L’indice est `c>>9&31` : 5 bits, soit 32 cases, la dernière inutilisée, donc 31 caractères dans la table. Les 25 émoticônes tombent dans 25 cases distinctes ; les 6 autres cases sont remplies par `A`.

La constante `14829` et le décalage `9` viennent d’une recherche exhaustive en C sur les multiplicateurs jusqu’à 20 millions, avec le coût total `chiffres de K + longueur de table`. C’est le meilleur compromis trouvé : 5 chiffres pour 31 cases.

### Réutiliser `c`

`c` (le nombre d’arguments, devenu inutile) sert à tout : accumulateur du hachage, puis valeur `t` lue dans la table. Il est remis à zéro au début de chaque hachage, sinon la première émoticône verrait `argc` et les suivantes l’ancienne valeur de la table. Les deux dernières étapes sont dans la troisième partie du `for` extérieur : `c=u"…"[c>>9&31]` puis `__builtin_printf`. Cela évite les accolades et le `int t=` de la version 182.

## Les étapes

### 187 octets · version de départ

`auto h=0u;for(char*p=*v;*p;)h=h*71144+*p++;` calcule le hachage, `int t=u"…"[h%31];` lit la table, `printf` écrit les quatre octets. Une recherche de `K` en `unsigned` avec `%M` donnait au mieux 31 cases, pour `K=71144`.

### 182 octets · on consomme le pointeur

`*(*v)++` à la place de `p` supprime `auto h=0u`, `char*p=*v` et le `unsigned` : `c` sert d’accumulateur, ce qui impose un indice par décalage et masque (`c>>14&31`) puisque `c` signé peut être négatif.

### 171 octets · `c` réutilisé, `for` sans accolades, nouvelle formule

- `c=u"…"[…]` remplace `int t=u"…"[…];` : 4 octets de moins.
- Les deux instructions passent dans la troisième partie du `for` : les accolades disparaissent.
- Hachage `(c+ch)*14829` et décalage 9 : 31 cases pour 5 chiffres, au lieu de 32 cases et `61229`.
- Table à base `64+l`, pour que `b4` soit `c+64` (4 octets) au lieu de `c%64+128` (8), au prix de `b3 = c/256+152` (9 octets au lieu de 8).

## Pistes écartées

- **Hachage linéaire `(a·x + b·y + c·z + d·w) % M`** sur les quatre premiers caractères : aucun parfait jusqu’à `M=34`.
- **Hachage polynomial `h*K+c` avec `%M`** : au mieux 31 cases, avec `K=71144`.
- **Sommes ou xor de carrés des caractères**, qui ne dépendent pas de l’ordre : aucun hachage parfait dans 32 cases pour `K` jusqu’à 3 millions.
- **Dictionnaire `valeur+clé` dans une chaîne, avec `strstr`** : environ 106 caractères.
- **`setlocale` puis `%lc`** : il faut `#include<locale.h>` et l’appel, environ 20 octets de plus.
- **Table de 25 emoji écrits en clair** (4 octets chacun) : environ 215 octets.
- **Lire les quatre premiers octets en `int`** : l’émoticône `:-` ferait lire un octet hors de sa chaîne, qui change d’une exécution à l’autre.

## Limites

- Le programme suppose que les arguments sont exactement les 25 émoticônes de l’énoncé : une autre chaîne tombe dans une case quelconque de la table et affiche un emoji faux.
- Le record du classement est de 142 octets : cette version n’y arrive pas, il manque une astuce sur le hachage ou sur l’écriture de l’UTF-8.

## Tests

La version 171 a été exécutée sur l’environnement C++ de code.golf, avec le bouton de test du site depuis le navigateur du panneau, sans enregistrement au classement. Elle a passé les 3 exécutions officielles. Elle a aussi été compilée avec clang en local et comparée à la table des 25 emoji sur 200 tirages aléatoires d’arguments, sans aucune différence.
