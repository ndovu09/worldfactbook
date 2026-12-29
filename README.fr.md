# World Factbook 2026

[English](README.md) · **Français** · [Deutsch](README.de.md) · [Lëtzebuergesch](README.lb.md)

Un factbook des pays du monde, gratuit et open source, pour les élèves, en anglais, français, allemand et luxembourgeois.

**À utiliser ici : [worldfactbook.ovh](https://worldfactbook.ovh)**

## Pourquoi ce projet existe

Pendant des dizaines d'années, les enseignants et les élèves ont utilisé *The World Factbook* de la CIA comme référence gratuite et fiable sur les pays du monde. Le public y a eu accès en version imprimée à partir de 1975 et en ligne à partir de 1997. Le 4 février 2026, la CIA l'a [fermé](https://www.cia.gov/stories/story/spotlighting-the-world-factbook-as-we-bid-a-fond-farewell/) sans donner de raison.

Ce projet a été créé après cette fermeture. Son but est simple : les élèves doivent garder un endroit gratuit et fiable où se renseigner sur un pays.

C'est un projet scolaire indépendant. Il n'a aucun lien avec la CIA.

## Ce que « fiable » veut dire ici

- **Les sources sont nommées.** La page « À propos » indique d'où vient chaque type de chiffre et de quand il date.
- **Les estimations sont signalées comme telles.** Certains chiffres sont des estimations arrondies qui doivent encore être vérifiées auprès d'une source officielle. Le site le dit, et la liste ci-dessous précise lesquels.
- **Tout le monde peut vérifier et corriger les données.** Les données, et l'outil qui les produit, se trouvent dans ce dépôt.
- **Pas de publicité, pas de suivi, pas de compte.** Le site ne dépose aucun cookie et ne charge rien depuis d'autres entreprises. Une carte est chargée depuis OpenStreetMap seulement quand l'élève appuie sur « Afficher la carte ».

## Ce qu'il propose

- Les fiches de 195 pays : gouvernement, dirigeants, population, énergie, émissions, forêts, etc.
- La comparaison de deux pays côte à côte
- Des filtres pour l'UE et pour chaque continent
- Un glossaire de 15 termes, écrit pour les enfants
- Un quiz (monde, Europe ou UE)
- Le téléchargement des données au format CSV
- Un fonctionnement hors ligne et l'installation comme application
- Le tout en quatre langues

## Les contributions et les suggestions sont les bienvenues

Pas besoin de savoir programmer. Enseignants, élèves, parents, traducteurs et vérificateurs de données sont tous les bienvenus.

- **Une erreur dans un fait ?** [Ouvrez un ticket](https://github.com/ndovu09/worldfactbook/issues/new/choose) et indiquez une source que nous pouvons vérifier.
- **Une idée de leçon ou de fonction ?** Ouvrez un ticket et dites-nous comment vous l'utiliseriez en classe.
- **Vous parlez luxembourgeois, français ou allemand ?** Aidez-nous à relire les traductions. Le luxembourgeois a le plus besoin d'un locuteur natif.
- **Vous voulez modifier le code ou les données vous-même ?** Lisez [CONTRIBUTING.md](CONTRIBUTING.md) (en anglais) et envoyez une « pull request ».

Vous pouvez écrire en anglais, en français, en allemand ou en luxembourgeois. Si vous préférez ne pas utiliser GitHub, écrivez à j.dyson@orange.fr.

### Aide recherchée en ce moment

- Une relecture du texte luxembourgeois par un locuteur natif
- La vérification des estimations arrondies auprès de sources officielles : population, indice de Gini, écart de salaire entre femmes et hommes hors UE, navires, poules et chats
- La vérification des chefs d'État et de gouvernement à chaque trimestre (actuellement à la date du 27 novembre 2026)
- Les retours d'élèves et d'enseignants qui utilisent un lecteur d'écran ou seulement le clavier

## D'où viennent les données

| Données | Source |
|---|---|
| Chefs d'État et de gouvernement | Liste Wikipédia des chefs d'État et de gouvernement actuels, changements récents vérifiés dans la presse (27 novembre 2026) |
| Indice de perception de la corruption | Transparency International, IPC 2025 |
| Mix électrique des pays ayant du nucléaire, ainsi que du Luxembourg, de la Pologne et de l'Estonie | Ember / Our World in Data, vers 2024, arrondi |
| Noms des pays en quatre langues | Unicode CLDR |
| Autres chiffres (population, émissions, Gini, écart de salaire, navires, forêts, animaux) | Estimations arrondies, en cours de vérification |

## Comment il est construit

Le site est fait de HTML, CSS et JavaScript simples, sans étape de compilation et sans code extérieur. Le site web est publié à partir de la branche `main` de ce dépôt. Les fichiers sont décrits dans le [README anglais](README.md#how-it-is-built).

Pour l'essayer sur votre ordinateur :

```bash
git clone https://github.com/ndovu09/worldfactbook.git
cd worldfactbook
python3 -m http.server 8000
```

Ouvrez ensuite http://localhost:8000.

## Confidentialité

La [politique de confidentialité et les mentions légales](https://ndovu.org.uk/soundbrief/privacy.html) couvrent ce site. Il est hébergé par OVHcloud au Canada.

## Licence

Copyright © 2026 James Dyson (Dyson-Fereday Education).

Le code, les textes et les traductions sont open source, sous la [Licence publique de l'Union européenne 1.2](LICENSE) (EUPL-1.2). Vous pouvez les utiliser, les modifier et les partager, y compris dans votre école, selon les termes de cette licence.

Les chiffres proviennent des sources indiquées ci-dessus, qui ont leurs propres conditions. Vérifiez-les avant de réutiliser les données seules.
