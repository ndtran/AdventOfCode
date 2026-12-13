# Spelling Numbers en C · Code Golf

Le programme reçoit en arguments les 1001 entiers de 0 à 1000, dans un ordre aléatoire. Il affiche chacun en toutes lettres anglaises, un par ligne : `748` donne `seven hundred and forty-eight`, `1000` donne `one thousand`, `0` donne `zero`.

Énoncé et classement : [Spelling Numbers en C sur code.golf](https://code.golf/spelling-numbers#c).

| Solution | Octets |
| --- | ---: |
| Dictionnaire commun aux mots et aux séparateurs, marqueurs modulo 22 | 320 |
| Une branche pour unités et teens, `p(c>999)`, état de boucle `c/=-13` | 334 |
| Chiffre des centaines lu dans l’argument, état de boucle `c=-5` | 342 |
| Table à marqueurs, boucle par morceaux, `p(c)*0` | 352 |
| Table à capitales, boucle par morceaux | 354 |
| Tampon et récursion | 405 |

## Solution · 320 octets

```c
p(i){for(char*s=" hUNdReD ThOUSAND- ANd\0TYTWenThIrfOrTeenzeRoONETWoThReEfOUrfIVESIXSeVeneIghtNINETeneleVenTWelVEThIrfOUrfIFSIXSeVeneIgHNINE";~i;i-=*s++%22<7)i||putchar(*s|32);}d;main(c,v)char**v;{for(;*++v;puts(""))for(c=atoi(*v);c>19?d=c>99,p(d?**v-39:c/10+11^8),p(d?c>999:4),(c%=10+90*d)&&p(d+2),c:(p(c+9),c/=-13););}
```

### Les idées

- **Un seul dictionnaire pour les mots et les séparateurs.** `p(i)` repère chaque fin de fragment avec `*s++%22<7`. Le tiret et ` and ` passent par la même fonction que les racines et les suffixes, sans `printf`.
- **Une boucle commune aux dizaines et aux centaines.** `d` vaut 1 pour les centaines. Le reste se calcule donc avec `10+90*d`, et `p(d+2)` choisit le tiret ou ` and `.
- **Vérification.** Les 1 001 sorties correspondent exactement à la référence avec TinyCC 0.9.27, dans quatre ordres. Le code compte 320 octets sans saut de ligne final.

## Solution · 334 octets

```c
p(i){for(char*s=" hundred thousand-TyTeenZeroOneTwoThreeFourFiveSixSevenEightNineTenElevenTwelveTwenThirForFifSixSevenEighNine";*s;s++)i-=*s<91,~i||putchar(*s|32);}
main(c,v)char**v;{for(;*++v;puts(""))for(c=atoi(*v);c>99?p(**v-43),p(c>999),(c%=100)&&printf(" and "):c>19?p(c/10+16),p(3),(c%=10)&&p(2),c:(p(c^14?c+c/13+5:9),c/=-13););}
```

### Les idées

- **Une seule chaîne, sans séparateur.** Une entrée commence à tout caractère inférieur à 91 : capitale, espace ou tiret. `p(i)` parcourt la chaîne, décrémente `i` à chaque marqueur et imprime, en minuscules (`|32`), l’entrée numéro `i`.
- **Racines et suffixes.** `Twen Thir For Fif Six Seven Eigh Nine` servent pour les dizaines (`+Ty`) et pour les « teen » (`+teen`), au lieu des mots complets.
- **Entrées spéciales en tête.** ` hundred`, ` thousand`, `-`, `Ty` et `Teen` sont aux indices 0 à 4, les unités à `c+5`, les racines à `chiffre+16`. Donc `p(c>999)` choisit centaine ou millier.
- **Boucle par morceaux.** Chaque branche imprime un morceau et vaut le reste du nombre : un reste non nul relance la boucle. `printf(" and ")` renvoie 5, donc sert de valeur de boucle.
- **Chiffre des centaines lu dans l’argument.** `p(**v-43)` : le premier caractère est le chiffre des centaines, et `'1'` pour `1000`, sans cas particulier.
- **Une branche pour unités et teens.** `p(c^14?c+c/13+5:9)` : `c/13` décale l’indice vers les racines pour treize à dix-neuf, et `Four` (indice 9) remplace `For` pour quatorze.
- **« teen » par l’état de boucle.** `c/=-13` vaut -1 pour les teens et 0 sinon ; avec -1, l’itération suivante imprime l’entrée 4, `Teen`.

### Ce que code.golf accepte en C

- Le compilateur de code.golf est TinyCC : les déclarations implicites ne sont que des avertissements, `main(c,v)char**v;` à l’ancienne passe, et `?:` sans milieu aussi.
- Les espaces en fin de ligne sont tolérés, pas ceux en début de ligne ni les doubles.
- Une fonction sans `return` ne renvoie pas 0 de façon fiable : une version qui s’y fiait a dépassé le temps. D’où `p(c+5)*0`.
- Il y a une seule exécution, avec les 1001 arguments.
