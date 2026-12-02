# Collatz en C# · Code Golf

Le programme affiche le temps d’arrêt de Collatz de chaque nombre de 1 à 1000, à raison d’une ligne par nombre. Le temps d’arrêt est le nombre d’étapes nécessaires pour atteindre 1, en divisant par 2 les nombres pairs et en remplaçant les impairs par `3n + 1`.

Énoncé et classement : [Collatz en C# sur code.golf](https://code.golf/collatz#c-sharp).

| Solution | Octets |
| --- | ---: |
| Pas combiné avec XOR | 82 |
| Variante avec compteur `~n\|-2` | 82 |
| Variante où `s` démarre à `i` | 82 |
| Boucle classique | 83 |

Toutes les solutions reposent sur la même structure de boucles :

- **Pas de `class` ni de `Main`.** C# accepte les instructions de premier niveau, donc le programme commence directement par la boucle.
- **Pas de `System.`.** code.golf compile avec les `using` implicites de .NET, qui importent déjà `System`. `Console` suffit, ce qui économise 7 octets.
- **`i++<1e3`.** `1e3` vaut 1000 en un caractère de moins. Comme `i` part de 0 et est incrémenté dans la condition, la boucle traite les nombres de 1 à 1000.
- **L’affichage est dans l’incrément du `for` extérieur.** `WriteLine(s)` s’exécute après chaque calcul, ce qui évite des accolades.
- **La boucle intérieure** part de `n=i` et `s=0`, puis applique la règle jusqu’à `n=1` en comptant les étapes dans `s`.
- **Des entiers suffisent.** La plus grande valeur atteinte pour n ≤ 1000 est 250 504.

## 1. Pas combiné avec XOR · 82 octets

```csharp
for(int i=0,n,s;i++<1e3;Console.WriteLine(s))for(n=i,s=0;n>1;n-=n/2^-n%2)s+=1+n%2;
```

Après un pas impair, le nombre `3n + 1` est toujours pair, donc le pas suivant est forcément une division par 2. On peut faire les deux d’un coup : un nombre impair passe directement à `(3n+1)/2`.

`n-=n/2^-n%2` réalise ce pas combiné en 11 caractères :

- `-n%2` vaut `0` si `n` est pair et `-1` s’il est impair, car en C# le reste prend le signe de `-n`.
- **`n` pair** : `n/2 ^ 0` vaut `n/2`, donc `n -= n/2` donne `n/2`.
- **`n` impair** : un XOR avec `-1` inverse tous les bits, donc `n/2 ^ -1` vaut `-(n/2) - 1`. `n -= …` donne alors `n + n/2 + 1`, c’est-à-dire `(3n+1)/2`.

| `n` | `-n%2` | `n/2^-n%2` | Nouveau `n` |
| ---: | ---: | ---: | ---: |
| 10 | 0 | 5 | 5 |
| 5 | −1 | −3 | 8 |
| 16 | 0 | 8 | 8 |

Un tour de boucle sur un nombre impair représente deux étapes de Collatz. Le compteur `s+=1+n%2` ajoute donc 2 pour un impair et 1 pour un pair. Le corps de la boucle lit `n` avant sa mise à jour, puisque l’incrément du `for` s’exécute après.

Cette expression a été trouvée par une recherche exhaustive des expressions C# courtes avec `n`, des constantes et les opérateurs arithmétiques et binaires, sans `?:`. Dans ce cadre, aucun pas combiné de moins de 11 caractères ni aucun compteur plus court que `s+=1+n%2` n’existe.

### Variante avec compteur `~n|-2` · 82 octets

```csharp
for(int i=0,n,s;i<1e3;Console.WriteLine(s))for(n=++i,s=0;n>1;n-=n/2^-n%2)s-=~n|-2;
```

Deux échanges de même coût par rapport à la solution 1 :

- **`i<1e3` et `n=++i`** remplacent `i++<1e3` et `n=i`. L’incrément passe de la boucle extérieure à l’initialisation de la boucle intérieure : 2 caractères de moins d’un côté, 2 de plus de l’autre.
- **`s-=~n|-2`** remplace `s+=1+n%2`, avec la même longueur. `~n` vaut `-n-1` et `-2` a tous ses bits à 1 sauf le dernier, donc `~n|-2` vaut `-1` si `~n` est impair et `-2` s’il est pair.

| `n` | `~n` | `~n\|-2` | Effet sur `s` |
| --- | --- | ---: | --- |
| pair, par exemple 10 | −11, impair | −1 | `s += 1` |
| impair, par exemple 5 | −6, pair | −2 | `s += 2` |

### Variante où `s` démarre à `i` · 82 octets

```csharp
for(int i=0,n,s;i<1e3;Console.WriteLine(s-i))for(n=s=++i;n>1;n-=n/2^-n%2)s-=~n|-2;
```

- **`n=s=++i`** initialise `n` et `s` en une seule affectation chaînée, au lieu de `n=++i,s=0`. Cela économise 2 caractères.
- `s` ne part plus de 0 mais de `i`. À la fin de la boucle, il vaut `i` plus le nombre d’étapes.
- **`WriteLine(s-i)`** retire ce décalage à l’affichage, ce qui coûte les 2 caractères gagnés.

Le score reste de 82 octets, mais cette forme montre une autre façon d’éviter la remise à zéro du compteur.

## 2. Boucle classique · 83 octets

```csharp
for(int i=0,n,s;i++<1e3;Console.WriteLine(s))for(n=i,s=0;n>1;s++)n=n%2>0?3*n+1:n/2;
```

- Chaque tour de boucle applique une seule étape de Collatz et ajoute 1 à `s`.
- **`n%2>0?3*n+1:n/2`.** En C#, un `int` ne peut pas servir de booléen, d’où le `>0`.

## Pistes essayées sans gain

| Variante | Octets |
| --- | ---: |
| Pas combiné `n=n%2*n-~n/2` avec `s+=1+n%2` | 83 |
| `n=++i` déplacé dans la condition de la boucle extérieure | 84 |
| Fonction récursive avec pas combiné et `n%2-~f(…)` | 84 |
| Fonction récursive classique | 86 |

Toutes les solutions ont été exécutées avec .NET 8, `using` implicites activés, et comparées à la sortie attendue sur les 1000 lignes.
