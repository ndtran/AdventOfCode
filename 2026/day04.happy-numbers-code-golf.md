# Happy Numbers en JavaScript · Code Golf

Le programme affiche tous les nombres heureux de 1 à 200, un par ligne. Un nombre est heureux si, en remplaçant le nombre par la somme des carrés de ses chiffres et en recommençant, on finit par atteindre 1. Sinon, la suite tourne dans un cycle sans fin. Il y a 32 nombres heureux dans cet intervalle, de 1 à 193.

Énoncé et classement : [Happy Numbers en JavaScript sur code.golf](https://code.golf/happy-numbers#javascript).

| Solution | Octets |
| --- | ---: |
| Trois boucles imbriquées | 66 |
| Boucle intérieure en `while`, copie et borne dans la condition | 65 |
| Une seule boucle, `print` dans le ternaire (`n^1`) | 62 |
| Une seule boucle, `print` dans la 3ᵉ clause (variante) | 62 |

## Ce que code.golf accepte en JavaScript

- **`print(x)`** affiche une ligne. Il n'y a pas de `console.log`.
- Les variables globales n'ont pas besoin de `let` ni de `var`. Les lire avant de les avoir affectées lève en revanche une erreur, d'où les initialisations `i=0` ou `i=n=1`.

## Les idées communes aux quatre versions

- **Condition d'arrêt `n>4`.** Toute suite malheureuse finit dans le cycle 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4. Elle passe donc forcément par 4. On calcule tant que `n>4`. À la fin, `n` vaut 1, 2, 3 ou 4, et le nombre est heureux seulement si `n` vaut 1. Les valeurs 2 et 3 ne sont jamais heureuses, car 2 → 4 et 3 → 9 → … → 4.
- **Somme des carrés avec `for(c of n+[n=0])n+=c*c`.** Voir plus bas.
- **Borne 200.** Le nombre 200 n'est pas heureux (200 → 4), et le suivant 203 est trop loin. On peut donc s'arrêter à 199 ou à 200 sans changer la sortie.

### L'astuce `n+[n=0]`

`n+[n=0]` fait deux choses en 7 caractères :

1. `n+[…]` additionne un nombre et un tableau. Le tableau `[0]` devient la chaîne `"0"`, donc le résultat est la chaîne des chiffres de `n`, suivie d'un 0 (`19` donne `"190"`). Le 0 en plus ne change pas la somme des carrés.
2. `[n=0]` remet `n` à 0 au passage. JavaScript évalue de gauche à droite : `n` est lu avant d'être remis à 0.

`for(c of "190")` parcourt ensuite les caractères. `c*c` convertit le caractère en nombre et le met au carré, et `n+=c*c` accumule la somme dans `n`, qui vient d'être remis à 0. Il n'y a donc ni variable temporaire ni `parseInt`.

## 1. Trois boucles imbriquées · 66 octets

```js
for(i=0;i++<200;n<2&&print(i))for(n=i;n>4;)for(c of n+[n=0])n+=c*c
```

- **Boucle 1** : `i` parcourt 1 à 200. La condition `i++<200` incrémente `i` au passage.
- **Boucle 2** : `for(n=i;n>4;)` copie `i` dans `n`, puis répète la boucle 3 tant que `n>4`. Elle n'a pas de 3ᵉ clause : le corps fait tout.
- **Boucle 3** : `for(c of n+[n=0])n+=c*c` remplace `n` par la somme des carrés de ses chiffres.
- **Affichage** : `n<2&&print(i)` est dans la 3ᵉ clause de la boucle 1. Elle s'exécute à la fin de chaque tour, quand la suite est terminée. `&&` n'appelle `print` que si `n` vaut 1.

## 2. Boucle intérieure en `while` · 65 octets

```js
for(i=0;n=++i%200;n-1||print(i))while(n>4)for(c of n+[n=0])n+=c*c
```

Il y a deux changements par rapport à la version 66 :

- **La condition de la boucle 1 fait trois choses à la fois.** `n=++i%200` incrémente `i`, copie le résultat dans `n` (ce qui remplace le `n=i` de la boucle 2) et sert de test. `++i%200` vaut 0 quand `i` atteint 200, donc la boucle s'arrête avant de traiter 200, qui n'est pas heureux. Le test `i++<200` disparaît.
- **La boucle 2 devient `while(n>4)`.** Sans le `n=i;` ni la 3ᵉ clause vide, elle est plus courte : `while(n>4)` (10 caractères) remplace `for(n=i;n>4;)` (13).

Le test d'affichage devient `n-1||print(i)`. `n-1` vaut 0 si `n` est 1, et `||` appelle alors `print`. Il fait la même longueur que `n<2&&print(i)`. Le gain net est de 1 octet.

## 3. Une seule boucle avec `print` dans le ternaire · 62 octets

```js
for(i=n=1;i<200;)for(c of(n>4?n:n^1?++i:print(i))+[n=0])n+=c*c
```

La version précédente avait encore une boucle par nombre (boucle 1) et une boucle par étape (boucle 2). Ici, il ne reste que la boucle des chiffres. Le programme fait **un pas par tour de boucle**, et c'est la valeur à découper en chiffres qui décide de ce qu'on fait :

- **`n>4`** : la suite continue. On découpe `n` en chiffres, comme avant.
- **`n^1` non nul** (donc `n` vaut 2, 3 ou 4) : la suite est finie et le nombre est malheureux. Le ternaire renvoie `++i`, et le tour suivant calcule la somme des carrés du candidat suivant.
- **`n^1` vaut 0** (donc `n` vaut 1) : le nombre est heureux. Le ternaire appelle `print(i)`.

Ce qui rend l'astuce possible, c'est ce qui se passe après `print(i)` :

1. `print` renvoie `undefined`, donc la valeur découpée en chiffres est `undefined+[n=0]`, c'est-à-dire la chaîne `"undefined0"`.
2. Dès le premier caractère `"u"`, `c*c` vaut `NaN`, donc `n` devient `NaN`.
3. Au tour suivant, `NaN>4` est faux. Puis `NaN^1` vaut `1` : l'opérateur `^` convertit d'abord `NaN` en entier 0. Le résultat est non nul, donc on passe à `++i`.

C'est là que `n^1` fait mieux que `n-1`. Avec `n-1`, `NaN-1` reste `NaN`, qui est faux : le programme afficherait le même nombre en boucle.

Les autres économies :

- **Plus de condition d'arrêt à part ni de copie.** L'état est `(i, n)` et `i<200` suffit comme test. `i=n=1` initialise les deux variables : `n=1` déclenche `print(1)` au premier tour, puis `n=NaN` fait passer à 2.
- **Plus de 3ᵉ clause.** L'affichage est dans le ternaire.

## 3 bis. Variante : l'affichage dans la 3ᵉ clause · 62 octets

```js
for(i=n=0;i<201;n<2&&print(i))for(c of(n>4?n:++i)+[n=0])n+=c*c
```

Même idée d'une seule boucle, avec un autre partage du travail :

- **Le ternaire** `n>4?n:++i` ne fait que choisir : on poursuit la suite en cours, ou on démarre le candidat suivant. Comme `n` vaut au plus 4 au départ, `i=n=0` démarre sur 1.
- **La 3ᵉ clause** `n<2&&print(i)` s'exécute après chaque pas. Elle affiche `i` dès que `n` vaut 1. Elle ne peut pas afficher deux fois, car le tour suivant repart sur `++i`.
- **La borne** est `i<201` : le dernier pas calculé est celui de 201, et son résultat (5) n'affiche rien.

## Comment on passe de 66 à 62

| Étape | Gain | Idée |
| --- | ---: | --- |
| 66 → 65 | 1 | Le test `n=++i%200` copie, incrémente et borne. `while(n>4)` remplace `for(n=i;n>4;)`. |
| 65 → 62 | 3 | Une seule boucle. L'état de la suite et le choix du candidat suivant passent dans le ternaire. `print` renvoie `undefined`, et `NaN^1` fait passer au suivant. |

## Tests

Les quatre versions ont été exécutées avec Node 22, en définissant `print=console.log`, et comparées aux 32 lignes attendues. La syntaxe n'a pas été essayée avec le moteur JavaScript de code.golf.
