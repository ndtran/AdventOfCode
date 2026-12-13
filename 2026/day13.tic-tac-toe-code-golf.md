# Tic-tac-toe en Dart · Code Golf

Chaque argument contient une grille de morpion terminée, sur trois lignes. Le programme affiche `X` ou `O` si ce symbole remplit une ligne, une colonne ou une diagonale, et `-` s’il n’y a pas de gagnant.

Énoncé et classement : [Tic-tac-toe en Dart sur code.golf](https://code.golf/tic-tac-toe#dart).

| Solution | Octets |
| --- | ---: |
| Interpolation et indice du premier alignement | 93 |
| Concaténation et indice du premier alignement | 95 |
| Réutilisation de l’argument de boucle et capture regex | 96 |
| Capture regex et variable de boucle dédiée | 100 |

## Solution · 93 octets

```dart
main(a){for(a in a)print('-$a'[a.indexOf(RegExp(r'(\w)(?s:\1|..(\1|.\1.|..\1..)..)\1'))+1]);}
```

### Les idées

- **Garder les sauts de ligne.** Les pas entre les cases gagnantes sont 1 en horizontal, 4 en vertical et 3 ou 5 en diagonale. Les sauts de ligne et les cases vides ne peuvent pas être capturés par `\w`.
- **Factoriser les trois espacements.** `(?s:…)` permet aux points du motif de traverser les sauts de ligne. Les deux points communs de part et d’autre de la capture du milieu évitent d’écrire chaque espacement en entier.
- **Faire du nul un indice valide.** `indexOf` retourne `-1` sans alignement. L’ajout de 1 donne 0, l’indice du tiret ajouté devant la grille par l’interpolation.
- **Réutiliser le paramètre.** Dans `for(a in a)`, Dart évalue la liste d’arguments avant de réaffecter `a` à chaque grille.

Vérifié sous Dart 3.13.4 sur les 958 cas officiels et les 19 371 grilles contenant au plus un gagnant distinct. Le compte d’octets n’inclut pas de saut de ligne final.
