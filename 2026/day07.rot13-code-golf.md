# ROT13 en Go · Code Golf

Le programme reçoit des arguments de ligne de commande, faits de caractères ASCII imprimables aléatoires. Il affiche chacun d’eux après un décalage de 13 places des lettres, une ligne par argument. Les autres caractères restent inchangés.

Énoncé et classement : [ROT13 en Go sur code.golf](https://code.golf/rot13#go).

| Solution | Octets |
| --- | ---: |
| Test de lettre et décalage par division | 128 |
| Test de lettre explicite | 142 |

## Ce que code.golf accepte en Go

- Le fichier doit commencer par `package main` et définir `func main()`.
- Les arguments sont dans `os.Args`, le premier élément étant le nom du programme.
- `println` écrit sur la sortie d’erreur : l’affichage passe par `fmt`.

## Les idées communes

- **`import(."fmt";."os")`.** Un import avec un point met les noms du paquet dans l’espace courant. On écrit `Printf` et `Args` au lieu de `fmt.Printf` et `os.Args`.
- **`range a+"\n"`.** On parcourt les caractères de l’argument suivis d’un saut de ligne. Le saut de ligne n’est pas une lettre, donc il est affiché tel quel, ce qui évite un `Println()` par argument. La version 128 le fait avec un littéral entre accents graves qui contient un vrai retour à la ligne, ce qui coûte 1 octet au lieu de 2 pour `\n`.
- **`Printf("%c",c)`.** Affiche un caractère à partir de son code, sans conversion en chaîne.
- **Un caractère à la fois.** Pas de tableau d’octets ni de `strings.Map` : la boucle sur la chaîne donne des `rune`, que `%c` sait afficher.

## 1. Test de lettre et décalage par division · 128 octets

```go
package main
import(."fmt";."os")
func main(){for _,a:=range Args[1:]{for _,c:=range a+`
`{Printf("%c",c+1/(11-c&95/13*2)*13)}}}
```

Tout le travail est dans `c+1/(11-c&95/13*2)*13`. Le programme n’a ni `if` ni test explicite : la division entière fait le tri.

**Le décalage vaut +13, −13 ou 0.** L’expression ajoute à `c` la quantité `1/(11-k)*13`, avec `k = c&95/13*2`. En Go, `&`, `/` et `*` ont la même priorité et s’évaluent de gauche à droite, donc `k = ((c&95)/13)*2`.

- `c&95` met à zéro le bit des minuscules (32). Les majuscules et les minuscules d’une même lettre donnent donc la même valeur, de 65 à 90.
- `/13` donne 5 pour 65 à 77 (de A à M) et 6 pour 78 à 90 (de N à Z).
- `*2` donne `k = 10` pour A à M et `k = 12` pour N à Z.
- `11-k` vaut donc `1` pour A à M et `-1` pour N à Z.
- `1/(11-k)` vaut `1` ou `-1`, et multiplié par 13 il donne le décalage `+13` ou `-13`.

**Les caractères qui ne sont pas des lettres ne bougent pas.** Pour eux, `k` ne vaut ni 10 ni 12, donc `11-k` est un entier impair d’au moins 3 en valeur absolue, et `1/(11-k)` est 0 : la division entière tronque vers 0. Comme `k` est toujours pair, `11-k` n’est jamais nul : il n’y a pas de division par zéro.

| Caractère | `c&95` | `k` | `11-k` | `1/(11-k)` | Décalage |
| --- | ---: | ---: | ---: | ---: | ---: |
| `H` (72) | 72 | 10 | 1 | 1 | +13 |
| `n` (110) | 78 | 12 | −1 | −1 | −13 |
| `5` (53) | 21 | 2 | 9 | 0 | 0 |
| espace (32) | 0 | 0 | 11 | 0 | 0 |
| `[` (91) | 91 | 14 | −3 | 0 | 0 |

`c&95` met à zéro le bit 32 de tous les caractères, pas seulement des lettres. Seuls les codes 65 à 90 et 97 à 122 ramènent à 65 à 90, donc aucun autre caractère ne tombe dans la plage des lettres.

## 2. Test de lettre explicite · 142 octets

```go
package main
import(."fmt";."os")
func main(){for _,a:=range Args[1:]{for _,c:=range a+"\n"{if(c|32)%97<26{c+=13-c&31/14*26};Printf("%c",c)}}}
```

- **`(c|32)%97<26`** est vrai pour les lettres. `c|32` force le bit des minuscules, donc `A` et `a` donnent 97. Le reste de la division par 97 est la position de la lettre de 0 à 25. Pour les autres caractères, il est d’au moins 26.
- **`c+=13-c&31/14*26`** décale la lettre. `c&31` est sa position de 1 à 26. `/14` vaut 1 à partir de N et 0 avant. Le décalage est donc `13` pour A à M et `13-26 = -13` pour N à Z.

La version 128 gagne 14 octets en remplaçant le `if` et le test de lettre par la seule expression `1/(11-k)`.

## Tests

Les deux solutions ont été exécutées sur l’environnement Go de code.golf, avec le bouton de test du site depuis le navigateur du panneau, sans enregistrement au classement. Elles ont passé les tests (128 et 142 octets).
