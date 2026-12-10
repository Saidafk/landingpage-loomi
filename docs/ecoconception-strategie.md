# Écoconception : ce qu'il reste à faire pour atteindre 80 %

Document de travail de l'équipe. Il prépare les critères RGESN qui ne sont pas encore validés dans la [déclaration d'écoconception](../footer/ecoconception.html).

Chaque section indique :
- **Pour valider :** ce que demande le référentiel, résumé du moyen de test officiel.
- **Texte proposé :** à reprendre dans la déclaration une fois complété. Tout ce qui est entre `[À COMPLÉTER : …]` doit être rempli par l'équipe. Ne publiez pas un critère comme validé tant qu'il reste un trou ou que le test n'a pas été fait.
- **Qui :** la personne ou le rôle qui doit décider ou faire le test.

## Où on en est

Score au 10 décembre 2026 : **50 %**, soit 27 critères validés sur 52 applicables. La partie B (corrections dans le code) est faite.

Le score suit l'outil officiel du RGESN (tableur de l'Arcep). Un critère validé rapporte 1,5 point s'il est prioritaire, 1,25 s'il est recommandé et 1 s'il est modéré. Le score est la somme des points validés divisée par la somme des points applicables. Un critère « non applicable » sort du calcul.

## Le chemin vers 80 %

Score cumulé si chaque étape est faite, dans l'ordre :

| Étape | Critères | Score |
|---|---|---|
| Avant la partie B | | 44 % |
| A. Documents à compléter (partie A ci-dessous) | 1.1, 1.3, 1.4, 2.1, 2.2, 2.3, 2.4, 2.6, 2.7, 2.9, 3.7, 5.8, plus 2.10 et 4.4 qui deviennent non applicables | 69 % |
| B. Trois corrections dans le code (**fait**, le score actuel est donc de 50 %) | 4.6, 4.14, 6.4 | 75 % |
| C1. Publier le code sous licence libre | 1.8 | 77 % |
| C2. Mesurer l'empreinte et fixer des objectifs | 1.5 | 79 % |
| C3. Mode sobre et information sur l'impact | 4.15 | **81 %** |

Il y a une autre voie : changer d'hébergeur pour un hébergeur qui publie ses indicateurs (critères 8.1 à 8.7). Avec les étapes A et B, le score monte alors à environ 90 %, sans passer par C1, C2 et C3. Voir la partie D.

---

## A. Documents à compléter par l'équipe

### 1.1 Utilité du service (prioritaire)

**Pour valider :** expliquer dans la déclaration comment l'utilité du service a été évaluée au regard de ses impacts, par exemple les objectifs de développement durable (ODD) auxquels il répond.

**Texte proposé :**
> Le site présente Loomi et permet de s'inscrire pour être prévenu de son lancement. Son utilité a été évaluée au regard des objectifs de développement durable des Nations unies, en particulier [À COMPLÉTER : par exemple l'ODD 5 « Égalité entre les sexes », cible 5.4 sur le partage des tâches domestiques au sein du foyer]. Loomi vise à répartir la charge mentale liée aux tâches ménagères entre tous les membres du foyer.
> Le site est volontairement limité à une page de présentation : il n'a ni compte utilisateur, ni base de données, ni contenu vidéo. [À COMPLÉTER : autres éléments de l'évaluation, ou étude réalisée]

**Qui :** [À COMPLÉTER : porteur ou porteuse du projet]

### 1.3 Référent écoconception (recommandé)

**Pour valider :** un contact, nominatif ou générique, est indiqué dans la déclaration.

**Texte proposé :**
> Référent écoconception du site : [À COMPLÉTER : prénom nom, rôle], joignable à [À COMPLÉTER : adresse e-mail réelle].

Cela remplacera aussi le `[Prénom Nom]` et le `contact@exemple.fr` encore présents dans la déclaration.

**Qui :** l'équipe

### 1.4 Revues régulières (prioritaire)

**Pour valider :** refaire l'autoévaluation RGESN à intervalle régulier, et faire des audits de performance réguliers. Les deux doivent apparaître dans la déclaration.

**Texte proposé :**
> L'équipe refait l'évaluation RGESN du site [À COMPLÉTER : par exemple à chaque nouvelle section ajoutée, et au moins tous les 6 mois]. Le poids de la page et le nombre de requêtes sont mesurés à chaque mise en ligne et comparés au budget par écran (moins de 500 Ko, moins de 20 requêtes, EcoIndex A ou B). Prochaine revue prévue : [À COMPLÉTER : date].

**Qui :** référent écoconception

### 2.1 Profil de matériel minimal (prioritaire)

**Pour valider :** la déclaration affiche le matériel minimal supporté, choisi aussi ancien que possible.

**Texte proposé** (à confirmer par le test du 2.2) :
> Matériel minimal :
> - téléphone : [À COMPLÉTER : par exemple un smartphone sorti en 2017 avec 2 Go de mémoire vive] ;
> - ordinateur : [À COMPLÉTER : par exemple un ordinateur portable avec un processeur de 2014 et 4 Go de mémoire vive].
>
> La page reste utilisable sans l'objet 3D : sur un appareil qui n'arrive pas à l'afficher, une image fixe le remplace.
> Évolution prévue du profil minimal : [À COMPLÉTER : aucune d'ici à JJ/MM/AAAA].

**Qui :** dev front

### 2.2 Test sur un ancien appareil (prioritaire)

**Pour valider :** les fonctions essentielles marchent sur un ordinateur portable dont le processeur est sorti il y a 10 ans ou plus, ou sur un téléphone sorti il y a 7 ans ou plus si c'est le terminal principal des visiteurs. Les caractéristiques de l'appareil testé sont indiquées dans la déclaration.

**À tester :** lire toute la page, faire défiler la section de l'objet, ouvrir la FAQ, aller sur les pages du pied de page, remplir le formulaire.

**Texte proposé :**
> Le site a été testé le [À COMPLÉTER : date] sur [À COMPLÉTER : modèle, année de sortie, processeur, mémoire, système et navigateur]. Toutes les fonctions essentielles sont utilisables.

**Qui :** [À COMPLÉTER]

### 2.3 Connexion bas débit (recommandé)

**Pour valider :** tester avec une connexion lente (3G sur mobile, 512 kbit/s sur fixe) et indiquer le débit minimal dans la déclaration.

**À tester :** dans Chrome, ouvrez les outils de développement, onglet Réseau, et choisissez le profil « 3G ». Rechargez la page et chronométrez l'affichage du texte. Activez aussi l'option « Économiseur de données » du navigateur : l'objet 3D ne doit pas se charger.

**Texte proposé :**
> Le site est utilisable avec une connexion de 512 kbit/s ou une connexion 3G : la page d'accueil pèse environ 140 Ko au chargement. Sur une connexion lente, ou quand l'économiseur de données est activé, l'objet 3D n'est pas chargé et une image fixe de 10 Ko le remplace. Test réalisé le [À COMPLÉTER : date], texte lisible après [À COMPLÉTER : N] secondes.

**Qui :** dev front

### 2.4 Anciens navigateurs (prioritaire)

**Pour valider :** les fonctions essentielles marchent sur les principaux navigateurs dans une version d'au moins 2 ans. La déclaration liste les versions minimales.

**Analyse du code** (faite le 10 décembre 2026, à confirmer par un test réel) :
- **Le texte, la navigation, la FAQ et les pages du pied de page** n'utilisent que du HTML et du CSS courants. Ils restent lisibles sans JavaScript.
- **Le défilement de la section de l'objet** utilise un JavaScript standard, pris en charge depuis 2018 environ.
- **L'objet 3D** demande les « import maps » : Chrome 89 (2021), Firefox 108 (2022), Safari 16.4 (2023). Sur un navigateur plus ancien, le chargement échoue sans bloquer la page et l'image fixe reste affichée.
- **Le halo coloré** derrière l'objet utilise la fonction CSS `color-mix` : Chrome 111, Firefox 113 et Safari 16.2 (2023). Sur un navigateur plus ancien, le halo n'apparaît pas. C'est seulement décoratif.

Toutes ces versions ont plus de 2 ans. Le critère devrait donc passer, mais il faut le confirmer par un test.

**Texte proposé :**
> Le site est utilisable sur Chrome, Edge et Firefox dans leurs versions de 2021 et suivantes, et sur Safari 15 et suivantes. L'objet 3D s'affiche à partir de Chrome 89, Firefox 108 et Safari 16.4. Avant ces versions, une image fixe le remplace. Test réalisé le [À COMPLÉTER : date] sur [À COMPLÉTER : navigateurs et versions testés].

**Qui :** dev front

### 2.6 Revue de conception et revue de code (recommandé)

**Pour valider :**
- une revue de conception qui liste, pour chaque fonctionnalité, ses impacts directs et indirects ;
- une revue de code qui vise à réduire le coût environnemental ;
- les deux sont mentionnées dans la déclaration.

**Proposition :** ajouter une case à cocher dans chaque demande de fusion (pull request). Par exemple :
- [ ] La page reste sous le budget (moins de 500 Ko, moins de 20 requêtes).
- [ ] Aucun nouveau service tiers, ou son ajout est justifié.
- [ ] Les nouvelles images sont en WebP et à la taille d'affichage.
- [ ] Les nouvelles animations sont utiles, et désactivées si le visiteur réduit les animations.

**Texte proposé :**
> Chaque fonctionnalité est revue avant sa conception au regard de ses impacts, [À COMPLÉTER : par exemple lors d'un point d'équipe]. Chaque modification du code passe par une relecture qui vérifie le budget par écran, l'absence de nouveau service tiers et le poids des images.

**Qui :** les deux devs

### 2.7 Maintenance et fin de vie (prioritaire)

**Pour valider :**
- lister les fonctionnalités, les composants et les environnements actifs ;
- prévoir une date de rappel pour retirer ce qui ne sert plus ;
- prévoir la fin de vie du site ;
- documenter le tout dans la déclaration.

**Inventaire actuel :**
- **Pages :** accueil, mentions légales, accessibilité, écoconception.
- **Composants :**
  - feuille de style générée (Tailwind) ;
  - deux polices ;
  - bibliothèque 3D three.js en version 0.160 ;
  - image fixe de l'objet ;
  - image du haut de page.
- **Environnements :**
  - le projet Vercel et ses déploiements de prévisualisation ;
  - le dépôt GitHub.

**Texte proposé :**
> Le site est une page de présentation temporaire, prévue jusqu'au lancement de Loomi. Les composants et fichiers sont revus [À COMPLÉTER : à chaque revue RGESN] et ceux qui ne servent plus sont supprimés.
> Fin de vie : à la date du [À COMPLÉTER : date ou événement, par exemple trois mois après le lancement], le site sera [À COMPLÉTER : remplacé par le site définitif / supprimé]. Les déploiements Vercel, le nom de domaine et les éventuelles adresses e-mail collectées seront alors supprimés.

**Qui :** porteur ou porteuse du projet

### 2.9 Composants prêts à l'emploi (modéré)

**Pour valider :** les composants prêts à l'emploi qui sont utilisés sont majoritairement sobres, et leur choix est documenté.

**Texte proposé :**
> Le site n'utilise pas de bibliothèque de composants d'interface. Il s'appuie sur :
> - Tailwind CSS, qui ne génère que les styles utilisés (6 Ko) ;
> - les icônes Material Symbols, intégrées en SVG (7 icônes, une fraction de kilo-octet chacune) ;
> - three.js, en version réduite, chargée seulement à l'approche de l'objet 3D et jamais pour les visiteurs qui économisent leurs données.

**Qui :** dev front, pour relire et valider

### 3.7 Environnements de développement et de test (modéré)

**Pour valider :** les environnements de développement, de préproduction et de test sont mutualisés, ou éteints quand ils ne servent pas. Les choix sont indiqués dans la déclaration.

**Texte proposé** (à confirmer selon votre usage de Vercel) :
> Le site est statique. Le développement se fait sur les postes des développeurs, sans serveur dédié. Les prévisualisations Vercel sont des fichiers statiques, sans serveur qui tourne en permanence. [À COMPLÉTER : les anciens déploiements de prévisualisation sont supprimés tous les …]

**Qui :** dev back

### 5.8 Archivage et suppression des contenus (recommandé)

**Pour valider :** une stratégie claire pour supprimer ou archiver les contenus obsolètes, avec des actions manuelles ou automatiques.

**Ménage à faire tout de suite :**
- `img/fondu.webp` n'est utilisé par aucune page.
- `img/logo.svg` et `img/logo complet couleur&noir.svg` ne sont pas utilisés et ne sont pas suivis par git. Le second pèse 8,8 Mo : il ne doit pas être commité.
- `img/logo-loomi-blanc.svg` n'est référencé par aucune page. [À COMPLÉTER : le garder ou le retirer]

**Texte proposé :**
> À chaque revue RGESN, l'équipe vérifie que chaque fichier publié est utilisé par une page et supprime les autres. Les textes datés, comme les prix et les dates de lancement, sont relus [À COMPLÉTER : fréquence]. Le site ne stocke aucune donnée d'utilisateur.

**Qui :** les deux devs

### 2.10 et 4.4 Services tiers : deviennent non applicables

Depuis le 10 décembre 2026, le site ne charge plus aucun service tiers. Les polices, les styles et three.js sont servis par le site lui-même. Les deux critères suivants ne s'appliquent donc plus :
- **2.10** (prioritaire) : impact des services tiers choisis ;
- **4.4** (recommandé) : l'utilisateur décide d'activer un service tiers. Il est aujourd'hui compté comme validé.

L'hébergement est traité à part, dans les critères 8.x. La ligne à ajouter dans la déclaration, dans la liste des critères non applicables :
> 2.10 et 4.4 : le site ne fait appel à aucun service tiers ; toutes ses ressources sont servies par son hébergeur.

Si un service tiers est ajouté un jour, par exemple pour l'envoi des e-mails d'inscription, ces deux critères redeviennent applicables.

---

## B. À corriger dans le code (fait le 10 décembre 2026)

| Critère | Problème | Correction proposée |
|---|---|---|
| 4.6 Animations porteuses d'information (recommandé) | Les apparitions au défilement et plusieurs effets au survol sont décoratifs. | Retirer les apparitions au défilement. Garder la rotation de l'objet, qui montre sa forme, et les retours visuels des boutons. |
| 4.14 Pas de procédé manipulatoire (recommandé) | Le formulaire affiche « C'est noté » alors qu'il n'enregistre rien. La description de la page dit « Réservez le vôtre », alors qu'aucune réservation n'est possible. | Faire dire au formulaire ce qu'il fait vraiment, ou le brancher sur un vrai envoi. Remplacer « Réservez » par « Soyez prévenu du lancement ». |
| 6.4 Images à la taille d'affichage (recommandé) | L'image du haut de page fait 1 800 px de large pour environ 1 100 px affichés. | La proposer en deux tailles, 1 100 et 2 200 px, avec `image-set()`. |

---

## C. Décisions plus lourdes

### 1.8 Code en open source (recommandé)

**Pour valider :** le code est publié sous licence libre, ou les choix faits sont justifiés dans la déclaration.

**Décision :** [À COMPLÉTER : rendre le dépôt GitHub public sous licence libre, par exemple MIT, ou expliquer pourquoi ce n'est pas fait].

**Texte proposé si le dépôt est publié :**
> Le code du site est publié sous licence [À COMPLÉTER : MIT] à l'adresse [À COMPLÉTER : lien du dépôt].

### 1.5 Mesure de l'empreinte et objectifs de réduction (prioritaire)

**Pour valider :**
- l'empreinte du service est évaluée avec une méthode reconnue, si possible une analyse de cycle de vie ;
- des objectifs de réduction sont fixés ;
- un suivi régulier est fait et publié.

**Proposition :** mesurer la page avec l'outil public [EcoIndex](https://www.ecoindex.fr). Il donne une estimation des gaz à effet de serre et de l'eau consommés par visite. Fixer ensuite des objectifs chiffrés et les suivre à chaque revue (critère 1.4).

**Attention :** EcoIndex ne fait pas d'analyse de cycle de vie. Il faut écrire dans la déclaration que c'est une estimation, et dire pourquoi une analyse complète n'a pas été faite (par exemple, la taille du projet).

**Texte proposé :**
> L'empreinte de la page d'accueil a été estimée le [À COMPLÉTER : date] avec EcoIndex : [À COMPLÉTER : N] g éq. CO₂ et [À COMPLÉTER : N] cl d'eau par visite, EcoIndex [À COMPLÉTER : note]. Objectifs : [À COMPLÉTER : par exemple, rester en note A et sous 100 Ko au chargement à chaque nouvelle version]. Ces valeurs sont remesurées à chaque revue.

**Qui :** référent écoconception

### 4.15 Information et mode sobre pour l'utilisateur (recommandé)

**Pour valider** (les deux conditions sont obligatoires) :
- informer le visiteur de l'empreinte de son usage ;
- proposer un mode sobre, par défaut ou à activer, et expliquer ce qu'il change.

**Proposition :**
- Ajouter dans le pied de page un interrupteur « Version légère ». Il désactive l'objet 3D et les animations, et le choix est mémorisé.
- Le mode sobre existe déjà en partie : il s'active automatiquement pour les visiteurs qui réduisent les animations ou économisent leurs données.
- Afficher à côté le poids de la page avec et sans 3D. C'est une petite modification de code.

**Décision :** [À COMPLÉTER : oui / non]

### 2.8 Exigences envers les fournisseurs (prioritaire)

**Pour valider :** les caractéristiques environnementales des fournisseurs sont prises en compte dans le choix du prestataire et documentées.

Le seul fournisseur est l'hébergeur. Ce critère va donc avec la partie D.

---

## D. Hébergement (8.1 à 8.7)

Le site est hébergé par Vercel (États-Unis). Pour valider ces critères, l'hébergeur doit publier :

| Critère | Ce qu'il faut |
|---|---|
| 8.1 (prioritaire) | des engagements de réduction de son empreinte (gaz à effet de serre, énergie, eau, ressources), idéalement la signature du Code de conduite européen sur les centres de données |
| 8.2 (prioritaire) | une politique de gestion durable des équipements : durée de vie, achats, fin de vie |
| 8.3 (prioritaire) | un PUE réel inférieur à 1,5 |
| 8.4 | un WUE suivi, idéalement 0,4 L/kWh ou moins |
| 8.5 | une électricité documentée et majoritairement renouvelable |
| 8.6 | un pays d'hébergement dont l'électricité émet moins de 100 g éq. CO₂/kWh |
| 8.7 | la récupération de la chaleur des serveurs, ou un PUE réel inférieur à 1,3 |

**À faire :** vérifier ce que Vercel publie sur ces points. [À COMPLÉTER : résultat de la recherche, avec les liens.]

Si les informations n'existent pas, l'autre option est un hébergeur de site statique en France ou dans un pays à électricité peu carbonée, qui publie ces indicateurs. Le site étant statique, le déménagement est simple. Ça validerait aussi le 2.8, et réglerait le transfert de données hors de l'Union européenne mentionné dans les mentions légales.

**Décision :** [À COMPLÉTER : garder Vercel et documenter / changer d'hébergeur]

---

## Après avoir complété ce document

Pour chaque critère complété et testé :
1. Coller le texte dans la déclaration [footer/ecoconception.html](../footer/ecoconception.html).
2. Déplacer le critère de la liste « non validés » à la liste « validés », ou vers « non applicables » pour 2.10 et 4.4.
3. Recalculer le score avec l'outil officiel de l'Arcep, ou demander à Claude de le faire.
4. Mettre à jour le score dans la déclaration et dans le pied de page des 4 pages (« Écoconception : N % »).
