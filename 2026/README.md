# Advent of Code.Golf 2026

Source : [Advent of Code.Golf · ELCA](https://advent-of-golf.ch/elca-05d5c13e-28d1-44c9-a84a-8eecdf6504b7/#the-first-migration)

## L’histoire

Le 1er décembre, le pôle Nord termine sa migration *serverless*. Il n’y a plus de serveurs, et la seule sauvegarde restante est une EEPROM avec quatre kilo-octets libres. Greta, la plus ancienne elfe de l’IT, ressort un vieux calendrier de guilde. Il contient vingt-quatre épreuves, une derrière chaque porte, et chacune doit être écrite dans un langage différent.

La règle est simple : résoudre l’épreuve avec le moins d’octets possible. Chaque octet en trop se paie en heures supplémentaires en janvier. Quelque part sous la neige, une machine appelée Punch Card tient les comptes.

## Épreuves

| Jour | Épreuve | Langage | Énoncé | Solution |
| ---: | --- | --- | --- | --- |
| 1 | The First Migration · Fizz Buzz | Python | [code.golf](https://code.golf/fizz-buzz#python) | [day01](day01.fizzbuzz-code-golf.md) |
| 2 | The Pneumatic Router · Collatz | C# | [code.golf](https://code.golf/collatz#c-sharp) | [day02](day02.collatz-code-golf.md) |
| 3 | The Tower Stacker · Fibonacci | Java | [code.golf](https://code.golf/fibonacci#java) | [day03](day03.fibonacci-code-golf.md) |
| 4 | Quality Assurance · Happy Numbers | JavaScript | [code.golf](https://code.golf/happy-numbers#javascript) | [day04](day04.happy-numbers-code-golf.md) |

### Jour 1 · The First Migration

Le tapis qui étiquette les colis a perdu son compteur. Chaque troisième colis reçoit un autocollant `Fizz`, chaque cinquième un `Buzz`, et chaque quinzième les deux. L’imprimante d’étiquettes est branchée directement sur l’EEPROM, donc le programme doit être aussi court que possible.

### Jour 2 · The Pneumatic Router

Le routeur de colis à tubes pneumatiques envoie les colis pairs dans la chute basse et les impairs dans la chute haute. Une vanne capricieuse renvoie tout au point de départ, et les colis tournent en rond dans les mêmes tuyaux. Le contrôleur des vannes est un lecteur de badges industriel qui ne parle que C#. La chute ne se libère que lorsque le compteur de routage atteint exactement un, et il faut le calculer avec le moins d’octets possible.

### Jour 3 · The Tower Stacker

Le robot empileur construit la tour de palettes du quai de chargement avec une seule règle : chaque nouvel étage contient autant de cartons que les deux étages du dessous réunis, en partant d’un carton puis d’un autre. Il tourne sur une très vieille JVM dont la licence a expiré pendant la migration. Elle fonctionne encore, mais refuse tout programme qui dépasse la limite d’octets collée dessus par Greta.

### Jour 4 · Quality Assurance

Le contrôle qualité est passé sur un tableau de bord dans le navigateur, car les scanners sont partis au bowling avec le reste. Le tableau de bord élève au carré chaque chiffre d’un numéro de lot, additionne les carrés, et recommence jusqu’à ce que le nombre se stabilise. Les lots qui se stabilisent sur un sont heureux et partent à l’expédition. Les autres retournent à la peinture, dans le même vert foncé que le sapin de la place. Le tableau de bord ne fait tourner que du JavaScript, et seulement avec les octets que l’EEPROM a déjà remboursés.
