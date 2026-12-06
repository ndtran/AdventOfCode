# Look and Say en Ruby · Code Golf

Le programme affiche les 20 premiers termes de la suite « Look and Say », un par ligne. La suite commence par `1`. Chaque terme décrit le précédent en comptant les chiffres identiques consécutifs : `111221` se lit « trois 1, deux 2, un 1 » et donne `312211`.

Énoncé et classement : [Look and Say en Ruby sur code.golf](https://code.golf/look-and-say#ruby).

| Solution | Octets |
| --- | ---: |
| `gsub` avec réaffectation | 57 |
| `gsub!` en place | 56 |
| `eval` répété 20 fois, `_1` | 55 |
| `$0` comme valeur de départ | 53 |

## Solution · 53 octets

```ruby
20.times{puts$0=$0.gsub(/-|(.)\1*/){"#{$&.size}#$1"}}
```

L'astuce : on supprime l'initialisation `s=?1` en utilisant une variable qui contient déjà quelque chose.

- **`$0`** : sur code.golf, Ruby est lancé avec `ruby -`, le programme arrive par l'entrée standard. `$0` (le nom du script) vaut donc `"-"` au départ. C'est une chaîne déjà prête, sans rien écrire pour l'initialiser.
- **`/-|(.)\1*/`** : la première branche `-` reconnaît ce caractère de départ. La seconde, `(.)\1*`, reconnaît une série de chiffres identiques.
- **Premier tour** : `-` est reconnu. `$&.size` vaut 1 et `$1` est vide (`nil` s'interpole en chaîne vide). Le remplacement est donc `"1"`, et `$0` devient `1`. C'est le premier terme.
- **Tours suivants** : il n'y a plus de `-`, seule la branche `(.)\1*` agit, par exemple `111` donne `31`.
- **`puts$0=…`** : affiche la valeur affectée, sans espace entre `puts` et `$0`. Comme `puts` affiche les chaînes telles quelles, il n'y a pas de guillemets (c'est `p` qui en ajoute).
- **`"#{$&.size}#$1"`** : la longueur de la série suivie du chiffre. `$&.size.to_s+$1` fait la même longueur.

## Solution précédente · 55 octets

```ruby
eval'puts s=s&.gsub(/(.)\1*/){_1.size.to_s+$1}||?1;'*20
```

- **`eval'…'*20`** : la chaîne de code est répétée 20 fois puis évaluée. Cela remplace `20.times{…}` et son `s=?1;`.
- **`s=s&.gsub(…)||?1`** : au premier passage, `s` vaut `nil`. `&.` évite l'erreur et `||?1` donne alors `"1"`. Ensuite `s` contient le terme précédent.
- **`_1`** : paramètre numéroté du bloc, la série trouvée par `gsub`. Il fait la même longueur que `$&`. Il demande Ruby 2.7 ou plus.
- **`;` final** : sépare les copies de la chaîne répétée.

## Version de départ · 56 octets

```ruby
s=?1;20.times{puts s;s.gsub!(/(.)\1*/){$&.size.to_s+$1}}
```

`?1` est le littéral du caractère `"1"`. `gsub!` modifie `s` sur place, ce qui évite `s=`.

## Tests

La version 53 a été exécutée avec `ruby -` (code lu sur l'entrée standard, comme sur code.golf) en Ruby 4.0.1. La version 55 a aussi tourné en 4.0.1, la 56 en 2.6.10. Toutes donnent exactement la même sortie : 20 lignes, de `1` à un terme de 302 chiffres (20ᵉ terme).

Le code source de code.golf (`hole/play.go`, `hole/judges.go`) montre que la sortie est comparée après suppression des espaces en fin de ligne et des sauts de ligne finaux. Un seul terme par ligne suffit donc. Le serveur lance Ruby 4.0.10. Non essayé sur le site lui-même.
