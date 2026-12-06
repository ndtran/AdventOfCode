# Look and Say en Ruby · Code Golf

Le programme affiche les 20 premiers termes de la suite « Look and Say », un par ligne. La suite commence par `1`. Chaque terme décrit le précédent en comptant les chiffres identiques consécutifs : `111221` se lit « trois 1, deux 2, un 1 » et donne `312211`.

Énoncé et classement : [Look and Say en Ruby sur code.golf](https://code.golf/look-and-say#ruby).

| Solution | Octets |
| --- | ---: |
| `gsub` avec réaffectation | 57 |
| `gsub!` en place | 56 |
| `eval` répété 20 fois, `_1` | 55 |

## Solution · 55 octets

```ruby
eval'puts s=s&.gsub(/(.)\1*/){_1.size.to_s+$1}||?1;'*20
```

- **`eval'…'*20`** : la chaîne de code est répétée 20 fois puis évaluée. Cela remplace `20.times{…}` et son `s=?1;`, et il n'y a plus de variable à initialiser à part.
- **`s=s&.gsub(…)||?1`** : au premier passage, `s` n'a pas encore de valeur (`nil`). `&.` évite l'erreur et renvoie `nil`, et `||?1` donne alors `"1"`. Ensuite `s` contient le terme précédent et `gsub` produit le suivant.
- **`puts s=…`** : affiche le nouveau terme au moment où on l'affecte, donc le premier tour affiche `1`.
- **`_1`** : paramètre numéroté du bloc, c'est la série trouvée par `gsub`. Il remplace `$&` d'un caractère de moins. Il demande Ruby 2.7 ou plus.
- **`;` final** : sépare les copies de la chaîne répétée.

## Solution précédente · 56 octets

```ruby
s=?1;20.times{puts s;s.gsub!(/(.)\1*/){$&.size.to_s+$1}}
```

- **`s=?1`** : `?1` est le littéral du caractère `"1"`, un octet de moins que `"1"`.
- **`20.times{…}`** : un tour par terme. On affiche `s` puis on le transforme, donc le premier tour affiche `1`.
- **`/(.)\1*/`** : un chiffre suivi de ses répétitions. `$&` est toute la série, `$1` le chiffre.
- **`$&.size.to_s+$1`** : la longueur de la série suivie du chiffre. `"#{$&.size}#$1"` fait aussi 15 caractères.
- **`gsub!`** : modifie `s` sur place, ce qui évite `s=`. Il renvoie `nil` quand rien ne change, mais ici chaque terme change.

## Tests

La version 56 a été exécutée avec Ruby 2.6.10, la version 55 avec Ruby 4.0.1 (le `_1` n'existe pas en 2.6). Les deux donnent exactement la même sortie. Il affiche 20 lignes, de `1` à un terme de 302 chiffres (20ᵉ terme). Le format exact attendu (séparateur, saut de ligne final) n'est pas écrit sur la page de l'énoncé : le choix d'un terme par ligne suit les jours précédents. Non essayé sur code.golf.
