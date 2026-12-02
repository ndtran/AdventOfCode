# Fibonacci en Java · Code Golf

Le programme affiche les 31 premiers nombres de Fibonacci, de F0 = 0 à F30 = 832040, à raison d’une ligne par nombre.

Énoncé et classement : [Fibonacci en Java sur code.golf](https://code.golf/fibonacci#java).

| Solution | Octets |
| --- | ---: |
| Champs et mise à jour `b+=a=b-a` | 57 |
| Champs et échange `b=a+(a=b)` | 58 |
| Variables locales | 59 |

## Ce que code.golf accepte en Java

code.golf utilise une version récente de Java, avec deux nouveautés qui raccourcissent beaucoup le code :

- **Une méthode `void main()` sans classe ni `static`.** Le fichier est une classe implicite, comme le montre l’exemple fourni par code.golf.
- **`IO.println`** au lieu de `System.out.println`, ce qui économise 8 octets.

## 1. Champs et mise à jour `b+=a=b-a` · 57 octets

```java
int a,b=1;void main(){for(;a<1e6;b+=a=b-a)IO.println(a);}
```

- **`int a,b=1;`** déclare deux champs de la classe implicite. Un champ `int` vaut 0 par défaut, donc `a` n’a pas besoin de `=0`, et le `for` n’a pas besoin de déclarations.
- **`a<1e6`** remplace un compteur. F30 vaut 832 040, sous 1 000 000, et F31 vaut 1 346 269, au-dessus. La boucle s’arrête donc juste après F30.
- **`b+=a=b-a`** fait avancer la suite en 8 caractères. Java évalue d’abord l’ancienne valeur de `b`, puis l’affectation `a=b-a`, et additionne les deux :
  - nouveau `a` = `b - a` ;
  - nouveau `b` = ancien `b` + nouveau `a` = `2b - a`.

Avec ce calcul, `b` n’est pas le nombre suivant de la suite, mais celui d’après : le couple `(a, b)` vaut `(Fn, Fn+2)`. En effet `Fn+2 - Fn = Fn+1`, et `2·Fn+2 - Fn = Fn+2 + Fn+1 = Fn+3`. En partant de `a = 0 = F0` et `b = 1 = F2`, `a` parcourt donc toute la suite.

| Tour | `a` affiché | `b` |
| ---: | ---: | ---: |
| 0 | 0 | 1 |
| 1 | 1 | 2 |
| 2 | 1 | 3 |
| 3 | 2 | 5 |
| 4 | 3 | 8 |

## 2. Champs et échange `b=a+(a=b)` · 58 octets

```java
int a,b=1;void main(){for(;a<1e6;b=a+(a=b))IO.println(a);}
```

`b=a+(a=b)` est l’échange classique en une expression. Java lit d’abord l’ancien `a`, puis `(a=b)` place l’ancien `b` dans `a` et renvoie cette valeur. Le nouveau `b` vaut donc `a + b`. Cette version fait un caractère de plus que la solution 1.

## 3. Variables locales · 59 octets

```java
void main(){for(int a=0,b=1;a<1e6;b=a+(a=b))IO.println(a);}
```

Les variables locales doivent être initialisées, d’où `a=0`, et le `for` doit les déclarer avec `int`. Les champs de la solution 2 évitent ce coût.

## Tests

La logique des trois solutions a été vérifiée avec Java 17 et comparée aux 31 lignes attendues. Java 17 n’accepte ni `void main()` sans classe ni `IO.println` : le test place donc le même code dans une classe, avec une petite classe `IO` qui appelle `System.out.println`. La syntaxe exacte n’a pas été exécutée avec la version de Java de code.golf.
