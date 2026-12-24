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
| 5 | The Prime Sieve · Prime Numbers | PHP | [code.golf](https://code.golf/prime-numbers#php) | [day05](day05.prime-numbers-code-golf.md) |
| 6 | The Clerk Who Read Aloud · Look and Say | Ruby | [code.golf](https://code.golf/look-and-say#ruby) | [day06](day06.look-and-say-code-golf.md) |
| 7 | Thirteen Letters · ROT13 | Go | [code.golf](https://code.golf/rot13#go) | [day07](day07.rot13-code-golf.md) |
| 8 | Dots and Dashes · Morse Encoder | Lua | [code.golf](https://code.golf/morse-encoder#lua) | [day08](day08.morse-encoder-code-golf.md) |
| 9 | The Oldest Ledger · Arabic to Roman | Kotlin | [code.golf](https://code.golf/arabic-to-roman#kotlin) | [day09](day09.arabic-to-roman-code-golf.md) |
| 10 | Pictures from Children · Emojify | C++ | [code.golf](https://code.golf/emojify#cpp) | [day10](day10.emojify-code-golf.md) |
| 11 | Words for Numbers · Spelling Numbers | C | [code.golf](https://code.golf/spelling-numbers#c) | [day11](day11.spelling-numbers-code-golf.md) |
| 12 | The Difference Engine · Levenshtein Distance | Swift | [code.golf](https://code.golf/levenshtein-distance#swift) | [day12](day12.levenshtein-distance-code-golf.md) |
| 13 | Three in a Row · Tic-tac-toe | Dart | [code.golf](https://code.golf/tic-tac-toe#dart) | [day13](day13.tic-tac-toe-code-golf.md) |
| 14 | The Matchstick Gambit · Nim | Julia | [code.golf](https://code.golf/nim#julia) | À venir |
| 15 | Four Discs Down · Connect Four | Elixir | [code.golf](https://code.golf/connect-four#elixir) | À venir |
| 16 | The Cardboard Minefield · Minesweeper | Rust | [code.golf](https://code.golf/minesweeper#rust) | À venir |
| 17 | The Silent Grid · Sudoku | Nim | [code.golf](https://code.golf/sudoku#nim) | À venir |
| 18 | The Flickering Windows · Game of Life | Zig | [code.golf](https://code.golf/game-of-life#zig) | À venir |
| 19 | The Star Chart · Pascal’s Triangle | Pascal | [code.golf](https://code.golf/pascals-triangle#pascal) | À venir |
| 20 | Snow in Triangles · Sierpiński Triangle | Perl | [code.golf](https://code.golf/sierpi%C5%84ski-triangle#perl) | À venir |
| 21 | The Spiral Turntable · Number Spiral | R | [code.golf](https://code.golf/number-spiral#r) | À venir |
| 22 | The Infinite Snowflake · Mandelbrot | PowerShell | [code.golf](https://code.golf/mandelbrot#powershell) | À venir |
| 23 | The Trees in the Square · Christmas Trees | Haskell | [code.golf](https://code.golf/christmas-trees#haskell) | À venir |
| 24 | The Song at Midnight · 12 Days of Christmas | COBOL | [code.golf](https://code.golf/12-days-of-christmas#cobol) | À venir |

### Jour 1 · The First Migration

Le tapis qui étiquette les colis a perdu son compteur. Chaque troisième colis reçoit un autocollant `Fizz`, chaque cinquième un `Buzz`, et chaque quinzième les deux. L’imprimante d’étiquettes est branchée directement sur l’EEPROM, donc le programme doit être aussi court que possible.

### Jour 2 · The Pneumatic Router

Le routeur de colis à tubes pneumatiques envoie les colis pairs dans la chute basse et les impairs dans la chute haute. Une vanne capricieuse renvoie tout au point de départ, et les colis tournent en rond dans les mêmes tuyaux. Le contrôleur des vannes est un lecteur de badges industriel qui ne parle que C#. La chute ne se libère que lorsque le compteur de routage atteint exactement un, et il faut le calculer avec le moins d’octets possible.

### Jour 3 · The Tower Stacker

Le robot empileur construit la tour de palettes du quai de chargement avec une seule règle : chaque nouvel étage contient autant de cartons que les deux étages du dessous réunis, en partant d’un carton puis d’un autre. Il tourne sur une très vieille JVM dont la licence a expiré pendant la migration. Elle fonctionne encore, mais refuse tout programme qui dépasse la limite d’octets collée dessus par Greta.

### Jour 4 · Quality Assurance

Le contrôle qualité est passé sur un tableau de bord dans le navigateur, car les scanners sont partis au bowling avec le reste. Le tableau de bord élève au carré chaque chiffre d’un numéro de lot, additionne les carrés, et recommence jusqu’à ce que le nombre se stabilise. Les lots qui se stabilisent sur un sont heureux et partent à l’expédition. Les autres retournent à la peinture, dans le même vert foncé que le sapin de la place. Le tableau de bord ne fait tourner que du JavaScript, et seulement avec les octets que l’EEPROM a déjà remboursés.

### Jour 5 · The Prime Sieve

L’étage de peinture n’accepte que les boîtes dont le numéro de lot est premier. Le tamis qui garde cet étage est bouché par des confettis de l’année dernière, et quand Pip le nettoie, une petite clé en laiton tombe dans le bac. Elle porte un cachet postal et le mot BUNKER. Personne n’a commandé de clé. Greta la retourne deux fois et dit que le bunker n’a pas été ouvert depuis 1974, quand un elfe nommé Punch Card a perdu une dispute avec le comité et a tout scellé à l’intérieur. Le tamis doit pourtant refonctionner avant que quiconque aille quelque part. Le mélangeur de peinture exécute un script PHP que personne n’a touché depuis dix ans. Pip le nettoie, les nombres premiers passent, et la clé finit dans une poche.

### Jour 6 · The Clerk Who Read Aloud

L’employée de l’inventaire ne sait pas lire. Elle lit donc chaque ligne à voix haute et note ce qu’elle entend, et la ligne suivante est ce qu’elle vient de dire. L’équipe d’audit appelle ça une fonctionnalité, et ne travaille pas la nuit. Après la migration, Pip est envoyé recopier ses lignes, car l’EEPROM n’a de place que pour ce qui tient dedans. Plus bas dans la page, les lignes se mettent à former un numéro de rue, une rue, puis le mot MAILROOM. L’employée continue de lire, Pip continue d’écrire, et le script du jour est en Ruby. Les lignes disent que quelqu’un attend sous la salle du courrier depuis très longtemps.

### Jour 7 · Thirteen Letters

La salle du courrier garde quarante ans de lettres d’enfants, et chacune est décalée de treize places dans l’alphabet. Pip les remet à l’endroit à la main jusqu’à ce que la première soit lisible. Le sapin a besoin d’une étoile. La lettre suivante dit que l’étoile a été prise. La troisième s’arrête au milieu d’une phrase. Après 1974, les lettres deviennent des notes de service. Elles parlent du noyau de guidage descendu par l’escalier un mardi, et d’une porte dont la fente n’accepte que le code du jour, décalé de treize. La vieille roue de codage est au mur, et les notes sont en Go. Pip tourne la roue, et la fente s’allume pour la première fois depuis cinquante ans.

### Jour 8 · Dots and Dashes

Sous la salle du courrier, un palier abrite un vieux télégraphe qui cliquette depuis la migration. Pip y tape la phrase, lettre après lettre. La réponse revient vite, en morse, et épelle `BRING THE LEDGER TO THE BUNKER`, puis le télégraphe se tait. La porte du bunker veut cette phrase encodée avant même de considérer la clé. Le télégraphe n’accepte que du Lua. Pip écrit l’encodeur avec le moins d’octets possible, et la lampe au-dessus du palier passe au vert.

### Jour 9 · The Oldest Ledger

Le bunker tient ses comptes comme en 1959. Le grand registre posé sur le pupitre de lecture est écrit en chiffres romains, chaque entrée, chaque compte de fusibles, chaque réparation de bouilloire. Le comité qui a scellé les lieux pensait que les chiffres latins étaient plus sûrs. Il avait tort, mais il était minutieux. Pip traduit les entrées une à une pendant que Greta tient la lampe. Tout est consigné jusqu’à une date précise, où l’encre s’arrête. L’entrée suivante, cinquante ans plus tard, est d’une autre main. Elle dit que le noyau est en sécurité et que la porte ne l’est pas. Le pupitre tourne sous Kotlin, pour des raisons que le registre n’explique pas. Pip convertit les chiffres avec le plus petit programme que le pupitre accepte, et la date manquante est la dernière chose qu’il affiche.

### Jour 10 · Pictures from Children

La dernière étagère de la salle du courrier ne contient pas de lettres. Des enfants y ont glissé des dessins à la place : un sapin, la place du village, et une étoile posée sur une forme haute et étroite. Pip épingle les dessins au mur et recopie la forme haute au dos du registre. Greta la reconnaît tout de suite : c’est le mât d’antenne du toit du bunker, dessiné par un enfant qui n’y est jamais descendu. L’épreuve est en C++, et il faut traduire des mots dans la même langue d’images que celle des enfants. Le mât est toujours debout, et quelqu’un l’entretient.

### Jour 11 · Words for Numbers

Certaines enveloppes écrivent l’adresse en toutes lettres, car à certaines époques les elfes postiers se méfiaient des chiffres par principe. « Twenty six Candles Row, cellar two. » Le bunker est au bout de Candles Row, seul le numéro de cave compte, et il est épelé. Pip transforme les mots en chiffres pendant que le télégraphe cliquette des encouragements depuis le sous-sol. L’épreuve est en C, ce qui convient, car le bunker a été construit par des gens qui faisaient confiance au C et à rien d’autre. L’adresse se résout : le bunker n’est pas sous la salle du courrier, il est sous la place. Cela veut dire que cinquante ans de courrier ont été livrés un étage au-dessus de ce que tout le monde cherchait.

### Jour 12 · The Difference Engine

Deux listes sont accrochées devant la porte du bunker : le tableau de service de 1974 et une copie retapée à la hâte. Le verrou veut connaître le nombre minimal de lettres à ajouter, supprimer ou remplacer pour passer de l’une à l’autre. À l’œil, Greta ne trouve jamais deux fois le même résultat. Pip confie le calcul au terminal Swift, et les goupilles de la serrure commencent à bouger.

### Jour 13 · Three in a Row

Derrière la porte du bunker, un escalier descend jusqu’à un coffre protégé par trois verrous. Le premier ne demande ni clé ni mot de passe : il faut reconnaître un alignement sur une grille de morpion. Le mécanisme tourne en Dart, par choix du plus jeune membre du comité de 1974. Pip trouve les trois marques alignées et le premier verrou cède. Quelque chose bouge derrière la porte. Greta rappelle qu’un coffre n’est pas censé faire ça.

### Jour 14 · The Matchstick Gambit

Le deuxième verrou du coffre ressemble à un jeu de veillée : un plateau, quelques allumettes et une règle qui prend Pip de court. Celui qui ramasse la dernière perd. Pip tend la main, mais Greta lui fait signe d’attendre. Le terminal ne comprend que le Julia, et le comité de 1974 avait manifestement une drôle d’idée de la victoire. De l’autre côté de la porte, le poids bouge encore.

### Jour 15 · Four Discs Down

Le troisième verrou du coffre glaciaire est un Puissance 4 : des jetons de laiton tombent dans une grille, et il faut en aligner quatre pour libérer la porte. Pip suit l’ordre indiqué dans le registre pendant que le verrou, programmé en Elixir, laisse tomber les jetons un à un. Au dernier alignement, le verrou cède et la porte du coffre s’ouvre sur une salle qui n’est pas vide.

### Jour 16 · The Cardboard Minefield

Derrière la porte du coffre glaciaire, le comité de sécurité a laissé un démineur grandeur nature, version carton. Greta lit les chiffres depuis le seuil pendant que Pip avance d’une dalle à l’autre. L’épreuve se joue en Rust : au comité, on tenait à ce que le programme ne plante pas sous les pieds de quelqu’un. Au fond de la salle, deux caisses attendent Pip. La plus petite devait rester fermée jusqu’à Noël ; quelqu’un l’a déjà ouverte et elle est vide.

### Jour 17 · The Silent Grid

La grande caisse n’a pas de couvercle, mais une console qui ne veut rien savoir tant que son sudoku n’est pas rempli. Une erreur, et il faudra attendre cinquante ans de plus. Greta sourit en découvrant que la console tourne en Nim : en 1974, le comité aurait dû attendre des décennies rien que pour se plaindre du langage. Pip complète la grille. La caisse s’ouvre sur un souffle d’air rassis, mais le noyau, lui, est encore chaud.

### Jour 18 · The Flickering Windows

Le noyau s’allume et, à chaque génération, des cases apparaissent ou s’éteignent sur sa console. Pip croit à un faux contact jusqu’à ce que les fenêtres de l’atelier se mettent à clignoter au même rythme. L’épreuve tourne en Zig : le noyau veut dessiner le sapin de la place sur la façade. Greta repose son fusible de secours. Cette fois, le problème n’est pas électrique.

### Jour 19 · The Star Chart

Le noyau est réveillé, mais le traîneau ne décolle pas sans carte du ciel. Greta rallume le vieil ordinateur de la tour : depuis la migration, plus personne ne l’entretient, et il ne parle que Pascal. Pip lui confie le triangle de Pascal. Les étoiles gagnent la coupole et, dans le hangar, les patins se soulèvent un instant avant de retomber. C’est le premier signe que le traîneau peut encore voler.

### Jour 20 · Snow in Triangles

Sur la place, Greta lève les yeux : les flocons dessinent des triangles emboîtés qui reproduisent la carte du ciel de la coupole. Ce n’est pas une drôle de météo, c’est le pôle Nord qui étalonne le traîneau avant le départ. Pip doit faire tenir la routine en Perl dans les derniers octets de l’EEPROM. Sans elle, le traîneau ne saura pas où est le haut.

### Jour 21 · The Spiral Turntable

Sur le toit de l’atelier, une spirale de nombres a presque disparu sous la neige. Greta dégage les dalles du plateau pendant que Pip interroge le contrôleur en R. Sans le bon numéro, le traîneau reste de travers et le plateau refuse de tourner. Quand le verrou s’enclenche enfin, on l’entend jusque sur la place.

### Jour 22 · The Infinite Snowflake

Le plan de vol est prêt, mais le noyau réclame encore un dessin. Dans une vieille fenêtre PowerShell, Pip regarde se former un flocon dont chaque bord semble en cacher un autre. Il s’arrête juste à temps pour que la console affiche « PRE-FLIGHT OK ». Greta sent le plancher vibrer sous ses bottes : le traîneau est prêt pour la suite.

### Jour 23 · The Trees in the Square

À la tombée du jour, l’atelier ramène l’étoile sur la place et décore les sapins du plus petit au plus grand. Le contrôleur des guirlandes tourne en Haskell, vestige d’un elfe parti pêcher après avoir prouvé que tout fonctionnerait. Pip lui fournit les hauteurs des arbres, l’étoile retrouve sa place au sommet du plus grand et, sous la neige, le noyau se tait enfin.

### Jour 24 · The Song at Midnight

À minuit, on n’entend plus que le claquement du lecteur de cartes dans l’ancien hall des serveurs. Le gros ordinateur a échappé à la migration parce qu’il ne passait pas la porte. Il lui manque pourtant une carte pour chanter ses douze couplets en COBOL. Punch Card, qui tenait les comptes depuis le premier jour, la rend enfin à Pip. Le sapin s’allume sur la place et Greta ferme son registre : personne ne doit un octet à janvier.

## Scores du 24 décembre

Tailles des variantes documentées, pas des records du classement. Les minima en octets et en caractères peuvent provenir de variantes différentes. Aucun nouveau code source n’est publié dans ce bilan.

| Jour | Épreuve | Langage | Octets | Caractères |
| ---: | --- | --- | ---: | ---: |
| 1 | Fizz Buzz | Python | 58 | 53 |
| 6 | Look and Say | Ruby | 53 | 51 |
| 8 | Morse Encoder | Lua | 156 | — |
| 14 | Nim | Julia | 72 | — |
| 15 | Connect Four | Elixir | 210 | — |
| 16 | Minesweeper | Rust | 174 | — |
| 17 | Sudoku | Nim | 395 | — |
| 18 | Game of Life | Zig | 197 | — |
| 19 | Pascal’s Triangle | Pascal | 111 | — |
| 20 | Sierpiński Triangle | Perl | 43 | 41 |
| 21 | Number Spiral | R | 56 | — |
| 22 | Mandelbrot | PowerShell | 109 | 105 |
