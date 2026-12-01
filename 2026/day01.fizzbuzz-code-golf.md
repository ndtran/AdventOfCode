# FizzBuzz en Python 3 · Trois solutions de Code Golf

Les trois programmes affichent les nombres de 1 à 100, à raison d’une ligne par résultat. Les multiples de 3 donnent `Fizz`, les multiples de 5 donnent `Buzz` et les multiples de 15 donnent `FizzBuzz`.

Énoncé et classement : [FizzBuzz en Python sur code.golf](https://code.golf/fizz-buzz#python).

| Solution | Caractères | Octets UTF-8 |
| --- | ---: | ---: |
| Répétition de chaînes | 59 | 59 |
| Découpage de `FizzBuzz` | 58 | 58 |
| Programme compacté en Unicode | 54 | 112 |

Les scores incluent le saut de ligne interne de la deuxième solution. Ils excluent le saut de ligne final du bloc.

## 1. Répétition de chaînes · 59 caractères

```python
for i in range(100):print(i%3//2*'Fizz'+i%5//4*'Buzz'or-~i)
```

`range(100)` fait varier `i` de 0 à 99. Le nombre à afficher est donc `i + 1`.

- `i%3//2` vaut 1 quand le reste de la division de `i` par 3 vaut 2. Dans ce cas, `i + 1` est un multiple de 3 et la répétition produit `Fizz`.
- `i%5//4` suit le même principe avec le reste 4 pour obtenir `Buzz`. Si les deux conditions sont remplies, la concaténation produit `FizzBuzz`.
- Si la concaténation donne une chaîne vide, `or-~i` renvoie `i + 1`, car `~i` vaut `-i - 1`. Le signe `-` permet de coller l’expression à `or` et d’économiser une espace.

## 2. Découpage de `FizzBuzz` · 58 caractères

```python
i=0
while~99+i:i+=1;print('FizzBuzz'[i%-3&4:12&8-i%5]or i)
```

`~99+i` vaut `i - 100`. La boucle s’arrête lorsque cette expression vaut zéro. Comme `i` est incrémenté avant l’affichage, elle traite les nombres de 1 à 100.

- Le début, `(i % -3) & 4`, vaut 0 pour un multiple de 3. Pour les autres nombres, le reste vaut −1 ou −2 et le masque binaire donne 4.
- La fin, `12 & (8 - i % 5)`, vaut 8 pour un multiple de 5. Pour les autres nombres, `8 - i % 5` vaut de 4 à 7 et le masque binaire donne 4.

| Exemple | Tranche | Affichage |
| ---: | --- | --- |
| 3 | `[0:4]` | `Fizz` |
| 5 | `[4:8]` | `Buzz` |
| 15 | `[0:8]` | `FizzBuzz` |
| 7 | `[4:4]` | `7`, grâce à `or i` |

[Solution de JOrE20 sur Code Golf Stack Exchange](https://codegolf.stackexchange.com/a/264662)

## 3. Programme compacté en Unicode · 54 caractères

```python
exec(bytes('㵩ਰ桷汩繥㤹椫椺㴫㬱牰湩⡴䘧穩䉺穵❺楛ⴥ☳㨴㈱㠦椭㔥潝⁲⥩','u16')[2:])
```

La chaîne contient les 58 octets ASCII de la solution précédente, regroupés par paires en 29 caractères Unicode. Pour la fabriquer, on prend les octets du programme et on les interprète comme de l’UTF-16 little-endian avec `source.encode('ascii').decode('utf-16le')`.

À l’exécution, `bytes(...,'u16')` réencode la chaîne en UTF-16 dans l’ordre natif. Sur les machines little-endian, cela reconstitue les octets du programme derrière un marqueur d’encodage de deux octets. `[2:]` retire ce marqueur, puis `exec` exécute le code obtenu.

Les 29 caractères compactés et les 25 caractères qui les entourent donnent **54 caractères** en mode *Chars*. Chaque caractère compacté occupe trois octets en UTF-8, ce qui donne **112 octets** en mode *Bytes*.

Les trois blocs ont été exécutés avec Python 3 et comparés à la sortie attendue sur les 100 lignes.
