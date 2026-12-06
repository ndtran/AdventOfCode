# Prime Numbers en PHP · Code Golf

Le programme affiche tous les nombres premiers de 1 à 100, un par ligne. Il y en a 25, de 2 à 97.

Énoncé et classement : [Prime Numbers en PHP sur code.golf](https://code.golf/prime-numbers#php).

| Solution | Octets |
| --- | ---: |
| Test de Fermat en base 2 avec `fmod` | 50 |
| Division par essais | 55 |

Dans les deux solutions, le saut de ligne est écrit directement dans la chaîne, entre les guillemets : il compte pour 1 octet, contre 2 pour `\n`. Avec `\n`, les versions font 51 et 56 octets.

## Ce que code.golf propose en PHP

Relevé en exécutant du code sur code.golf :

- **Version :** PHP 8.6.0.
- **Extensions :** Core, date, pcre, hash, json, lexbor, OPcache, random, Reflection, uri, SPL, standard. Il n'y a ni GMP ni bcmath : `gmp_nextprime` ou `bcpowmod` n'existent pas.
- **Shell :** `shell_exec` ne renvoie rien, donc aucune commande externe.
- **Erreurs :** elles vont sur stderr. Un avertissement, par exemple pour une variable non initialisée, ne change pas la sortie.
- **Pas de `<?php`.** Le code commence directement par les instructions.

## 1. Test de Fermat en base 2 · 50 octets

```php
for(;$n++<100;fmod(2**$n,$n)-2&&$n-2||print"$n
");
```

L'idée vient de la page de conseils du wiki de code.golf, qui renvoie à l'« hypothèse chinoise » : si n est premier, n divise 2ⁿ − 2. La réciproque est fausse, mais le premier contre-exemple est 341. Le test est donc exact sur 1 à 100.

- **`fmod(2**$n,$n)-2`** vaut 0 pour tout nombre premier impair, car 2ⁿ mod n = 2.
- **Pourquoi `fmod` et pas `%`.** 2ⁿ dépasse un entier PHP dès n = 63. Le résultat devient un flottant, et `%` le reconvertit en entier avec un dépassement : `2**$n%$n` donne 0 dès n = 64, ce qui fausse le test. 2ⁿ reste exact en flottant, car c'est une puissance de 2, et `fmod` calcule le reste exactement.
- **`&&$n-2`** sert à afficher aussi 2. Pour n = 2, `fmod(4,2)-2` vaut −2, donc le test seul rejetterait 2. Le facteur `$n-2` est nul pour n = 2 et non nul pour tous les autres nombres que le test rejette.
- **`$n` n'est pas initialisé.** Le premier test vaut `$n++<100` avec `$n` à `null` : la comparaison est vraie et `$n` passe à 1. Le premier tour teste n = 1 : `fmod(2,1)-2` vaut −2 et `$n-2` vaut −1, donc 1 n'est pas affiché.
- **L'affichage est dans la 3ᵉ clause du `for`.** `A||print"$n\n"` n'affiche que si `A` est faux, c'est-à-dire si le nombre est premier. Le corps de la boucle est vide, d'où le `;` final.

| `n` | `fmod(2**$n,$n)` | `-2` | `&&$n-2` | Affiché |
| ---: | ---: | ---: | ---: | --- |
| 1 | 0 | −2 | −1 | non |
| 2 | 0 | −2 | 0 | oui |
| 7 | 2 | 0 | | oui |
| 9 | 8 | 6 | 7 | non |
| 97 | 2 | 0 | | oui |

## 2. Division par essais · 55 octets

```php
for($n=1;$n++<100;$i<2&&print"$n
")for($i=$n;$n%--$i;);
```

Cette version n'utilise aucune propriété arithmétique particulière.

- **`for($i=$n;$n%--$i;);`** décrémente `$i` à partir de `$n` jusqu'à trouver un diviseur. `$i` vaut alors 1 si `$n` est premier, et son plus grand diviseur propre sinon.
- **`$i<2&&print"$n\n"`** affiche `$n` quand `$i` vaut 1.
- **`$n=1`** est nécessaire : pour n = 1, `--$i` donne 0 et `1%0` lève une division par zéro. Le premier nombre testé est donc 2.

## Tests

Les deux solutions ont été exécutées sur code.golf, sans être connecté, donc rien n'a été enregistré sur le profil. Elles passent toutes les deux, en 50 et 55 octets. Le classement affiche 43 octets en tête pour PHP : je n'ai pas trouvé comment descendre sous 50.
