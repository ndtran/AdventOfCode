# Emojify en C++ · Code Golf

Le programme reçoit en arguments des émoticônes ASCII (`:-D`, `X-P`, `}:-(`, …), parmi 25 possibles. Il affiche pour chacune l’emoji Unicode correspondant, un par ligne, dans l’ordre des arguments.

Énoncé et classement : [Emojify en C++ sur code.golf](https://code.golf/emojify#cpp).

| Solution | Octets |
| --- | ---: |
| Produit non signé `*6600u%27`, table de 27 cases sans caractères invisibles | 146 |
| `2[*v]` à la place de `v[0][2]`, `:-` en case 0, table stable au collage | 150 |
| `setlocale` et `%C`, table de `cp^128615` | 152 |
| Lecture de 4 octets en `int`, `%669435%31`, `:-` à part | 159 |
| Hachage `c*87u^ch` depuis 55, `%33u`, table décalée de 33 | 165 |
| Hachage `(c+ch)*14829`, table `char16_t` de 31 cases, `c` réutilisé | 171 |
| Même idée, boucle `for` à accolades, variable `t` | 182 |
| Hachage `h*71144+ch` en `unsigned`, table de 31 cases | 187 |

## Ce que code.golf accepte en C++

- Le code est compilé par clang en C++26. `main` doit déclarer son type : `main(){}` est une erreur (`a type specifier is required`).
- `__builtin_printf` marche sans aucun `#include`. Il coûte 16 octets, contre 23 pour `#include<cstdio>` suivi de `printf`.
- La locale par défaut est « C » : `printf("%lc",0x1F600)` n’affiche rien. Après `setlocale(0,"")` elle est en UTF-8 et `%C` affiche le point de code.
- Il y a 3 exécutions par soumission : les 25 émoticônes en ordre aléatoire, puis deux moitiés (12 et 13). Chaque émoticône apparaît une fois.
- `":-"` est une émoticône à part entière (😶), de 2 caractères. Lire `p[3]` pour elle sortirait de la chaîne : le hachage parcourt donc les chaînes jusqu’au zéro final.

## Solution · 146 octets

```cpp
#import<ios>
int main(int,char**v){for(setlocale(0,"");*++v;)printf("%C\n",u"Rv1ȌhdལE|@{usnzQo}f..cq]`t2"[2[*v]?*(int*)*v*6600u%27:7]^128627);}
```

- **Un produit à la place du double modulo.** Le `u` de `6600u` force le calcul en non signé sur 32 bits : le produit est ramené modulo 2³² avant `%27`. Les 24 émoticônes d’au moins 3 caractères tombent dans 24 cases distinctes. `:-`, seule chaîne de 2 caractères, prend la case libre 7 sans lecture sur 4 octets.
- **Une table de 27 caractères**, contre 30 dans la version 150. Elle garde le même XOR (`128627`) et ne contient aucun caractère de contrôle.

Les 25 cas ont été vérifiés localement avec Clang 19.1.7 : 250 ordres aléatoires, chacun testé en entier et en deux moitiés, soit 750 exécutions. Score compté en UTF-8, sans saut de ligne final. Pas de soumission sur code.golf pour cette version.

## Solution · 150 octets

```cpp
#import<ios>
int main(int,char**v){for(setlocale(0,"");*++v;)printf("%C\n",u"E|f2u1z.sQdȌ.}tལ.]`.@nhocRvq.{"[2[*v]?*(int*)*v%124276%31:0]^128627);}
```

Le fichier commence par la ligne `#import<ios>`, puis `int main…` sur la ligne suivante. La table fait 30 caractères, dont deux hors ASCII (`U+020C` et `U+0F63`). Aucun des deux n’est modifié par une normalisation NFC ou NFKC : pas de piège au collage (voir « La constante `128627` » plus bas).

### Les idées

- **`setlocale(0,"")` puis `%C`.** `setlocale(0,"")` (catégorie 0, `LC_CTYPE`) reprend la locale de l’environnement, qui est en UTF-8 sur code.golf. `printf("%C",cp)` (synonyme de `%lc`) écrit alors le point de code directement en UTF-8. Tout le calcul des octets `F0 9F b3 b4` des versions précédentes disparaît. Sans `setlocale`, `%lc` n’écrit rien : c’est ce que montrait notre premier essai.
- **`#import<ios>`** fournit `setlocale` et `printf` sans autre ligne. Cela compile sur code.golf (testé) ; on n’a pas cherché pourquoi ces deux fonctions sont visibles.
- **La table contient `cp^N`**, avec `N = 128627 = 0x1F673`. Les points de code des emoji sont voisins de `0x1F600` : le ou exclusif les ramène à de petits nombres, de l’ASCII pour la plupart. Le programme refait le même `^N` après la lecture.
- **Hachage `*(int*)*v%124276%31`** : lecture des 4 premiers octets de l’argument en entier, deux modulos. Les 24 émoticônes de 3 ou 4 caractères tombent dans 24 cases distinctes, et la table fait 30 caractères.
- **`2[*v]` à la place de `v[0][2]`.** En C++, `a[b]` est `*(a+b)`, donc `2[*v]` est le 3ᵉ caractère de l’argument, en 5 caractères au lieu de 7. C’est le test qui écarte `:-`, la seule chaîne de 2 caractères : son 4ᵉ octet lu serait celui de l’argument suivant. Gain de 2 octets sur la 152.
- **`:-` en case 0.** Une case libre de la table suffit pour 😶 : la case 0 s’écrit avec un seul chiffre (`:0`), comme la case 7 de la 152, et la case 7 devient un caractère de remplissage.
- **`for(setlocale(0,"");*++v;)`** : l’appel est dans l’initialisation du `for`, ce qui économise un `;`. Et `main(int,char**v)` n’a pas besoin de nommer `argc`.

### La constante `128627`

La 152 utilisait `128615 = 0x1F667`. Le ou exclusif avec `0x1F600 + n` garde en ASCII imprimable les 23 emoji de `U+1F600` à `U+1F642` pour 13 valeurs de `n` seulement (97, 101, 102, 103, 105, 107, 109, 110, 115, 116, 117, 123 et 124), sans `"` ni `\` dans la table. `n = 103` donne la 152 : `🤐` devient alors `U+0F77`, qu’une normalisation NFKC réécrit en deux caractères, et `👿` devient `U+0218`. Avec `n = 115` (`128627`), ces deux emoji deviennent `U+0F63` (lettre tibétaine LA) et `U+020C` (`Ȍ`), tous deux stables en NFC et NFKC. La constante a toujours 6 chiffres : la longueur ne change pas.

Les sections qui suivent (de « Version 159 octets » à « Réutiliser `c` ») décrivent les versions précédentes, qui écrivaient l’UTF-8 octet par octet.

## Version 159 octets (avant `%C`)

```cpp
int main(int c,char**v){while(*++v)c=u"CĢ怒Wa(&aa461'ģ*80B#a)/ఱaT!O><="[v[0][2]?*(int*)*v%669435%31:3],__builtin_printf("\360\237%c%c\n",c/256+152,c+95);}
```

Même table et même affichage que la 165 (`b4 = c+95`, `b3 = c/256+152`), mais la table est rangée dans un autre ordre, car le hachage change. Le 3ᵉ caractère de la table est `U+F960` (idéogramme de compatibilité) : un collage le normalise en `U+6012` et l’emoji de `}:-(` devient faux. Les autres caractères hors ASCII sont `U+0122`, `U+0123` et `U+0C31`.

### Le hachage de la 159

`*(int*)*v` lit les 4 premiers octets de l’argument comme un entier. Les chaînes de 3 caractères ont un zéro en 4ᵉ octet, celles de 4 caractères ont leurs 4 octets : tout est déterministe. Seule `:-` (2 caractères) lirait un octet hors de sa chaîne : `v[0][2]?…:3` l’écarte, son indice est fixé à 3. Pour les 24 autres, `%669435%31` donne 24 cases distinctes, et la table fait 30 caractères. Plus de boucle de hachage ni de `for` imbriqué : un `while` suffit.

### L’idée

Un emoji de ce jeu est le code point `U+1F600` plus un petit décalage `o`. Son UTF-8 tient en quatre octets : `F0 9F b3 b4`, avec `b3 = 0x98 + (o>>6)` et `b4 = 0x80 + (o&63)`. Les 21 emoji de `😀` à `😶` ont `o` entre 0 et 54 et le même `b3 = 0x98`. Quatre sont à part :

| Emoji | Émoticône | `o` | `b3` |
| --- | --- | ---: | ---: |
| 🙁 | `:-(` | 65 | `0x99` |
| 🙂 | `:-)` | 66 | `0x99` |
| 🤐 | `:-#` | 784 | `0xA4` |
| 👿 | `}:-(` | −385 | `0x91` |

Le programme calcule donc `b3` et `b4` à partir d’un seul nombre `t` lu dans une table, avec `t = 256·m + 33 + l`, où `l = o&63` et `m = (o>>6)&255`.

- `b4 = c+95` : `t` vaut `33+l` modulo 256, donc `t+95` vaut `128+l`. `%c` ne garde que l’octet bas, la partie `256·m` disparaît.
- `b3 = c/256+152` : on retrouve `m`, et `152 = 0x98`. Pour 👿, `m = 249` et `249+152 = 401`, dont l’octet bas est `0x91` : le décalage négatif passe sans cas particulier, grâce à la troncature de `%c`.
- La table est une chaîne `u"…"` de `char16_t` : les 21 cas courants sont de l’ASCII (1 octet, de `!` à `W`, sans barre oblique inverse), les quatre autres coûtent 2 ou 3 octets dans le fichier.

### Le hachage

`for(c=55;**v;)c=c*87u^*(*v)++;` parcourt l’argument en consommant le pointeur lui-même (`*(*v)++`, donc pas de variable `p`) et calcule `h = h*87 ^ ch`, en partant de 55. Le `u` de `87u` rend le calcul non signé : `c` repasse en `int` à l’affectation, mais l’indice `c%33u` est lui aussi non signé, donc jamais négatif. Pas de décalage ni de masque : un simple modulo 33.

Les 25 émoticônes tombent dans 25 cases distinctes parmi 33 ; la plus haute est la 30, donc la table fait 31 caractères et les 6 cases libres sont remplies par `A`. La forme `h*K^ch` avec un départ et un modulo libres a trois constantes à régler (87, 55 et 33) : c’est ce qui permet une constante à 2 chiffres au lieu de 5, et le modulo non signé remplace `>>9&31`.

### Réutiliser `c`

`c` (le nombre d’arguments, devenu inutile) sert à tout : accumulateur du hachage, puis valeur `t` lue dans la table. Il est remis à 55 au début de chaque hachage, sinon la première émoticône verrait `argc` et les suivantes l’ancienne valeur de la table. Les deux dernières étapes sont dans la troisième partie du `for` extérieur : `c=u"…"[c%33u]` puis `__builtin_printf`. Cela évite les accolades et le `int t=` de la version 182.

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

### 165 octets · constante à 2 chiffres et modulo non signé

Version apportée par un lecteur, d’après la 171 : le hachage `(c+ch)*14829` devient `c*87u^ch` avec départ à 55, et `c>>9&31` devient `c%33u`. La table passe de la base 64 à la base 33 (`b4 = c+95`) pour que les 21 caractères courants restent sans barre oblique inverse. `\xF0\x9F` devient `\360\237`, de même longueur.

### 159 octets · lecture d’un `int` à la place de la boucle

Version apportée par un lecteur, d’après la 165. La boucle `for(c=55;**v;)c=c*87u^*(*v)++` (30 octets) est remplacée par `*(int*)*v%669435%31`, avec `:-` traité à part. L’ancienne piste « lire 4 octets en `int` » était écartée à tort : il suffisait d’exclure la chaîne de 2 caractères.

### 152 octets · `setlocale` et `%C`

Version apportée par un lecteur, d’après la 159. Le préfixe `\360\237` et le calcul de `b3` et `b4` disparaissent : la table ne garde qu’un ou exclusif du point de code.

```cpp
#import<ios>
int main(int,char**v){for(setlocale(0,"");*++v;)printf("%C\n",u".hr&a%nQgEpȘ.i`ཷ.It.Tz|{wFbe.o"[v[0][2]?*(int*)*v%124276%31:7]^128615);}
```

### 150 octets · `2[*v]`, `:-` en case 0, constante stable

Trois changements sur la 152. `2[*v]` remplace `v[0][2]` (−2 octets). `:-` passe de la case 7 à la case 0, au même prix. La constante `^128615` devient `^128627` pour que les deux caractères hors ASCII de la table survivent à une normalisation NFKC, sans changer la longueur. La table est refaite avec le même hachage `%124276%31`.

Le hachage lui-même n’a pas bougé : une recherche exhaustive (voir plus bas) montre qu’aucun autre couple `A`, `B` ne fait mieux.

## Pistes écartées

- **Hachage linéaire `(a·x + b·y + c·z + d·w) % M`** sur les quatre premiers caractères : aucun parfait jusqu’à `M=34`.
- **Hachage polynomial `h*K+c` avec `%M`** : au mieux 31 cases, avec `K=71144` (sans départ ni modulo libres).
- **Sommes ou xor de carrés des caractères**, qui ne dépendent pas de l’ordre : aucun hachage parfait dans 32 cases pour `K` jusqu’à 3 millions.
- **Dictionnaire `valeur+clé` dans une chaîne, avec `strstr`** : environ 106 caractères.
- **`setlocale` puis `%lc` avec `#include<locale.h>`** : environ 20 octets de plus, avant de trouver `#import<ios>` et `%C`.
- **Table de 25 emoji écrits en clair** (4 octets chacun) : environ 215 octets.
- **Recherche exhaustive de `A`, `B` et de la case de `:-`** pour `2[*v]?*(int*)*v%A%B:K`, avec `A` jusqu’à 700 millions (au-delà, `%A` ne change plus rien : les entiers lus sont plus petits) et `B` de 25 à 40. On minimise chiffres de `A` + chiffres de `B` + chiffres de `K` + longueur de table. Le minimum est 39, atteint par `A=124276`, `B=31`, `K=0`, table de 30 (et par quelques autres `A`, comme 669435). Rien de mieux.
- **Faire tomber `:-` en case 0 sans test, par un produit** : `*(int*)*v%A*2[*v]%B` donne 0 pour `:-` car son 3ᵉ caractère est nul, et supprime le test (−2 octets). Mais le produit abîme le hachage : environ 16 cases distinctes sur 24 en moyenne, contre 18 sans produit. Aucune solution à coût inférieur ou égal à 42 pour `A` jusqu’à 16,8 millions ; la meilleure fait 47 (`A=488`, `B=47`, table de 42).
- **Supprimer le test sans rien changer** : sans `2[*v]?`, le 4ᵉ octet de `:-` est celui de l’argument suivant, ou `H` de `HOME=` pour le dernier. Il y a donc 8 valeurs possibles, et les 8 cases correspondantes doivent être libres (on y met 😶). Aucune solution de coût inférieur ou égal à 46 pour `A` jusqu’à 700 millions, alors qu’il en faudrait une à 45 au plus pour gagner un octet.
- **`A` écrit en constante de caractères** (`'abc'` vaut `0x616263`, 5 octets pour un nombre à 7 chiffres) : le meilleur coût est 40 (`'+4$'`, `B=33`, table de 32), donc pas de gain.
- **Ne pas écrire le dernier caractère de la table** (le zéro final fournit la valeur 0) : cela demande une constante `N` telle que l’émoji de la dernière case soit `N`, alors que les autres entrées doivent rester de l’ASCII imprimable. Aucune des 13 constantes qui gardent la table imprimable ne donne une entrée nulle.
- **Un hachage multiplicatif `x*K>>27`**, sans test et avec une lecture en `unsigned` : au mieux 32 cases, avec une constante de 10 chiffres (`2092945501`). L’indice fait 29 caractères et la table 32, soit 61 contre 57 pour la 150.

## Limites

- Le programme suppose que les arguments sont exactement les 25 émoticônes de l’énoncé : une autre chaîne tombe dans une case quelconque de la table et affiche un emoji faux.
- Le record du classement est de 137 octets : la 150 n’y arrive pas. La structure (`#import<ios>` + `setlocale` + `printf` + table de 30 cases + hachage avec test) coûte 90 octets fixes, 33 pour la table et 27 pour l’indice. Atteindre 137 demande une autre idée.
- La table contient `U+020C` et `U+0F63` : stables en NFC et NFKC, mais `U+020C` serait décomposé par une normalisation NFD ou NFKD. Aucun collage ordinaire ne fait cela.

## Tests

La version 150 a été exécutée sur l’environnement C++ de code.golf, avec le bouton de test du site depuis le navigateur du panneau, sans enregistrement au classement. Elle a passé les 3 exécutions officielles, à chacun de 6 envois successifs (ordres d’arguments différents). Elle a aussi été compilée avec clang en local et comparée à la table des 25 emoji sur 200 tirages aléatoires d’arguments, sans aucune différence.
