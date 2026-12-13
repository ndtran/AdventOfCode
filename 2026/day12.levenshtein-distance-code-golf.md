# Levenshtein Distance en Swift · Code Golf

Pour chaque paire de mots passée en argument, le programme affiche le nombre minimal d’insertions, de suppressions et de substitutions nécessaires pour transformer le premier mot en second.

Énoncé et classement : [Levenshtein Distance en Swift sur code.golf](https://code.golf/levenshtein-distance#swift).

| Solution | Octets |
| --- | ---: |
| Séparateurs auxiliaires et `CollectionDifference` | 111 |

## Solution · 111 octets

```swift
CommandLine.arguments.map{$0.flatMap{"\($0)!"}.split{$0<"!"}.min{print($0.difference(from:"!"+$1).count/2)<()}}
```

### Les idées

- **Encoder les mots avant de les comparer.** Le programme insère un `!` après chaque caractère et sépare les deux mots sur l’espace de l’argument.
- **Décaler les séparateurs.** Le `!` ajouté devant le second mot déphase ses marqueurs. L’encodage permet de compter les substitutions via la différence de collections, qui ne renvoie que des insertions et des suppressions.
- **Réutiliser une comparaison.** Pour les deux mots d’une paire, la fermeture passée à `min` imprime le nombre de changements divisé par deux. L’argument qui contient le nom du programme ne forme pas de paire.

Le compte d’octets n’inclut pas de saut de ligne final.
