import * as projectImages from "../../projectImages";
import rgbast1 from "../../../public/rgbast/rgbast-1.webp";
import rgbast2 from "../../../public/rgbast/rgbast-2.webp";
import rgbast3 from "../../../public/rgbast/rgbast-3.webp";
import rgbast4 from "../../../public/rgbast/rgbast-4.webp";
import rgbast5 from "../../../public/rgbast/rgbast-5.webp";
import rgbast6 from "../../../public/rgbast/rgbast-6.webp";
import rgbast7 from "../../../public/rgbast/rgbast-7.webp";
import rgbast8 from "../../../public/rgbast/rgbast-8.webp";
import rgbast9 from "../../../public/rgbast/rgbast-9.webp";
import rgbast10 from "../../../public/rgbast/rgbast-10.webp";
import rgbast11 from "../../../public/rgbast/rgbast-11.webp";
import rgbast12 from "../../../public/rgbast/rgbast-12.webp";
import rgbast13 from "../../../public/rgbast/rgbast-13.webp";
import rgbast14 from "../../../public/rgbast/rgbast-14.webp";
import rgbast15 from "../../../public/rgbast/rgbast-15.webp";
import rgbast16 from "../../../public/rgbast/rgbast-16.webp";
import rgbast17 from "../../../public/rgbast/rgbast-17.webp";
import rgbast18 from "../../../public/rgbast/rgbast-18.webp";
import bunchofcards1 from "../../../public/bunchofcards/bunchofcards-1.webp";
import bunchofcards2 from "../../../public/bunchofcards/bunchofcards-2.webp";
import bunchofcards3 from "../../../public/bunchofcards/bunchofcards-3.webp";
import bunchofcards4 from "../../../public/bunchofcards/bunchofcards-4.webp";
import bunchofcards5 from "../../../public/bunchofcards/bunchofcards-5.webp";
import bunchofcards6 from "../../../public/bunchofcards/bunchofcards-6.webp";
import type { ProjectData, ProjectStoryBlock } from "./types";

type ProjectCardCopyItem = Partial<
  Pick<ProjectData, "description" | "details" | "linkText">
> & {
  story?: Record<string, Partial<ProjectStoryBlock>>;
};
type ProjectCardCopy = Record<string, ProjectCardCopyItem>;

/* ─── 4 projects ──────────────────────────────── */
const WEB_PROJECTS: ProjectData[] = [
    {
        id: "rgbast",
        title: "RGBast",
        fullTitle: "RGBast",
        titleSvg: "/rgbast/rgbast.svg",
        description:
            "Application web de versionning et génération de palettes de couleurs pour designers et développeurs.",
        details:
            "Frontend Vue 3 + Vite · Backend FastAPI + SQLAlchemy + Alembic · VPS Ubuntu + CI/CD GitHub Actions · reverse proxy Nginx + Docker.",
        bgColor: "#E9E9E9",
        accentColor: "#B410CC",
        isDark: false,
        iconType: "circles",
        techStack: [
            "Vue 3",
            "Vite",
            "FastAPI",
            "SQLAlchemy",
            "Docker",
            "GitHub Actions",
            "Nginx",
        ],
        screenshots: [
            rgbast1.src,
            rgbast2.src,
            rgbast3.src,
            rgbast4.src,
            rgbast5.src,
            rgbast6.src,
            rgbast7.src,
            rgbast8.src,
            rgbast9.src,
            rgbast10.src,
            rgbast11.src,
            rgbast12.src,
            rgbast13.src,
            rgbast14.src,
            rgbast15.src,
            rgbast16.src,
            rgbast17.src,
            rgbast18.src,
        ],
        story: [
            {
                id: "rgbast-story-1",
                layout: "text",
                title: "Contexte",
                text: "J’utilisais souvent Coolors, application web de génération et visualisation de **palettes**, en outil pour réaliser les chartes graphiques de mes projets d’études. Mais ce site a certains défauts qui me gênaient. Outre les fonctionnalités qui sont **payantes**, ce qui est déjà très limitant, on ne peut pas modifier une **palette** enregistrée : l’ouvrir dans le générateur et la sauvegarder en crée une autre. Et le générateur de palettes est très linéaire, on ne peut pas choisir de **couleurs** à garder, ou de types d’harmonies, c’est complètement aléatoire.<br/><br/>À l’origine je voulais simplement créer un meilleur système de sauvegarde de palette… Puis j’ai eu une meilleure idée : **Git**.",
            },
            {
                id: "rgbast-story-2",
                layout: "split-right-image",
                title: "Fonctionnalités",
                text: "Sur RGBAST, on peut créer des palettes avec 1 à 15 couleurs, chacune avec son label personnalisé. Chaque sauvegarde crée un **Snapshot** avec des changements liés à celui-ci. Au-delà du snapshot initial, SEULS les changements sont stockés : **Addition**, **Modification** (code hexadécimal ou label), **déplacement**, **suppression**). Cela permet de ne stocker que les informations nécessaires sans duplication de données, reproduisant l’essence de Git.",
                image: rgbast4.src,
                imageAlt: "Section avec en parallèle l’image rgbast-4",
            },
            {
                id: "rgbast-story-3",
                layout: "text",
                text: "J’ai également implémenté un système de **branches**, qui ici servent de brouillons pour explorer des variantes de couleurs. Un **Merge** peut être effectué d’une branche vers la palette principale afin de valider des changements. Mais si la version la plus récente de la palette ne vous convient plus, il est toujours possible d’effectuer un **Revert**, ce qui fait revenir une branche à un ancien snapshot.",
            },
            {
                id: "rgbast-story-4",
                layout: "text",
                text: "Pour l’indexation des couleurs, afin de conserver leur ordre sans devoir réindexer chaque élément en cas d’une insertion au début, RGBAST utilise un **Classement Lexicographique**, avec des lettres à la place de chiffres.<br/> [Lexicographic order - Wikipedia](https://en.wikipedia.org/wiki/Lexicographic_order)<br/><br/>Seul l’élément déplacé ou inséré est modifié, aucun changement supplémentaire ne doit être stocké.",
            },
            {
                id: "rgbast-story-5",
                layout: "text",
                text: "En restant dans le thème du dépôt de code, un système de dossiers est présent, pour ranger ses palettes, et pour générer des URLs plus pertinentes :<br/><br/>[https://www.rgbast.com/users/thameiu/projets/ErgoSix](https://www.rgbast.com/users/thameiu/projets/ErgoSix)",
            },
            {
                id: "rgbast-story-projects",
                layout: "text",
                title: "Projets",
                text: "Les **Projets** permettent de regrouper plusieurs palettes et favoris (bookmarks) au même endroit et de collaborer sur des palettes avec des collègues. La **résolution des conflits** est intégrée lors de la fusion des modifications, à la manière de **Git**.",
            },
            {
                id: "rgbast-story-6",
                layout: "split-left-image",
                text: "Pour la génération de palettes, un choix d’**harmonies** est disponible, permettant par exemple d’avoir des couleurs opposées, ou plutôt des nuances proches, et surtout permet de générer des palettes autour d’1 à 3 couleurs, si une vous tient à cœur. Ou alors, si une image est inspirante, il est possible d’en extraire les **couleurs dominantes**.",
                image: projectImages.rgbastGeneration.src,
                imageAlt: "Section avec en parallèle l’image rgbast-generation",
            },
            {
                id: "rgbast-story-7",
                layout: "text",
                text: "Un export en PDF, PNG, SVG et même en variables CSS/SCSS est également disponible pour la portabilité maximale de la palette.",
            },
            {
                id: "rgbast-story-8",
                layout: "text",
                text: "Afin de compléter l’application, un **sélecteur de couleur** est disponible, donnant toutes les informations pertinentes d’une couleur, comme les conversions, son nom approximatif, son contraste sur du noir, blanc, ou une autre couleur, ses équivalences avec différents types de daltonisme, et surtout l’**Indice de BAST**. Il mesure, de 0 à 100, l’**entropie de nommage** d’une couleur dans l’espace **OKLab** : plus l’indice est élevé, plus le nom de la couleur est ambigu. Les centroïdes de couleur utilisés comme références sont établis à partir du [Color Survey de XKCD](https://blog.xkcd.com/2010/05/03/color-survey-results/). C’est de là que RGBAST tient son nom, même si un jeu de mot avec “Past” existe aussi.",
            },
            {
                id: "rgbast-story-9",
                layout: "text",
                text: "Dans le contexte de cet ajout, je suis tombé sur une autre problématique. Je voulais trouver un moyen d’afficher un sélecteur affichant l’intégralité des couleurs RGB en une image… mais c’est impossible, si l’on veut un résultat lisible, car le système RGB est en 3 dimensions. C’est en faisant mes recherches que je suis tombé sur le concept de **visualisateur RGB 3D** : Sous la forme d’un cube, sur lequel les axes x, y et z correspondent à des valeurs, de 0 à 255, de rouge, vert, bleu.",
            },
            {
                id: "rgbast-story-10",
                layout: "split-right-image",
                text: "J’ai donc implémenté ce sélecteur, en le rendant le plus intuitif et maniable possible : avec des **sliders** pour chaque axe, permettant de “trancher” le cube pour accéder aux valeurs en son centre, et un 4ème slider optionnel pour limiter le nombre de valeurs par axe. Vous devez vous dire : à quoi sert un sélecteur 3D de couleurs ? … Ça sert à rien, j’avoue. Mais si jamais quelqu’un en a besoin, ça existe. C’est toute l’essence de RGBAST.",
                image: projectImages.rgbastCube.src,
                imageAlt: "Section avec en parallèle rgbast-cube",
            },
            {
                id: "rgbast-story-11",
                layout: "text",
                title: "Stack Technique",
                text: "Côté stack, RGBAST repose sur **Vue.js** pour le frontend, **FastAPI** pour l’API, **PostgreSQL** en tant que SGBDR et **Docker** pour conteneuriser le Back. Celui-ci est déployé sur un **VPS Ubuntu IONOS**, exposé via **Nginx** en reverse proxy. J’ai aussi mis en place **SMTP IONOS** pour les emails (inscription et réinitialisation de mot de passe), ainsi qu’un pipeline **GitHub Actions** pour le déploiement du backend et les migrations automatiques.<br/><br/>Ce projet m’a permis de travailler sur tous les aspects du développement - **architecture backend**, **conceptualisation BDD 4NF**, **web design & UX** - tout en m’amusant.",
            },
        ],
        link: "https://rgbast.com",
        linkText: "voir RGBAST",
    },
    {
        id: "2clock",
        title: "2Clock",
        fullTitle: "2Clock",
        titleSvg: "/2clock/2Clock.svg",
        description:
            "Application web de pointage horodaté et d'analyse de KPI en entreprise avec sécurité avancée.",
        details:
            "Architecture microservices Next.js + Express · codes TOTP éphémères WebSocket · CI/CD Jenkins · Docker + Nginx + SSL.",
        bgColor: "#27314F",
        accentColor: "#FF4422",
        isDark: true,
        iconType: "clock",
        techStack: [
            "Next.js",
            "Express",
            "TypeScript",
            "Supabase",
            "Docker",
            "Jenkins",
            "Jest",
        ],
        screenshots: [
            projectImages.twoClock1.src,
            projectImages.twoClock2.src,
            projectImages.twoClock3.src,
            projectImages.twoClock4.src,
            projectImages.twoClock5.src,
            projectImages.twoClock6.src,
            projectImages.twoClock7.src,
            projectImages.twoClock8.src,
            projectImages.twoClock9.src,
            projectImages.twoClock10.src,
            projectImages.twoClock11.src,
            projectImages.twoClock12.src,
            projectImages.twoClock13.src,
            projectImages.twoClock14.src,
            projectImages.twoClock15.src,
        ],
        story: [
            {
                id: "2clock-story-1",
                layout: "text",
                title: "Contexte",
                text: "Au début de ma 1ère année de Master of Science Technique à Epitech, j’ai dû réaliser un projet de développement d’une application de pointage horodaté, permettant de visualiser au moins 2 types de **KPI**.<br/><br/>Avec mon équipe de projet, nous l’avons appelée **2Clock**, symbolisant l’aspect “binaire” du pointage, et sa simplicité sur cette application : 2 pointages, et c’est tout. C’est également un jeu de mot sur le terme anglais “To clock in/out”, signifiant “pointer”.<br/><br/>2Clock est conçu pour être ultra-flexible et solide. Une fois votre accès créé, vous pouvez gérer vos différentes équipes, et vous pouvez également faire partie des employés d’une autre équipe.",
            },
            {
                id: "2clock-story-2",
                layout: "split-right-image",
                text: "Chaque employé hérite par défaut du **Planning** général, mais peut également avoir son propre emploi du temps hebdomadaire, avec des jours de repos, des horaires précis de début et de fin, fonctionnant aussi avec les horaires nocturnes.",
                image: projectImages.twoClockPlanning.src,
                imageAlt: "Planning hebdomadaire dans 2Clock",
            },
            {
                id: "2clock-story-3",
                layout: "split-right-image",
                text: "L’application étant uniquement numérique (sans système de badges physiques), afin de sécuriser le pointage, il s’effectue avec un code **éphémère** à 6 chiffres, s’actualisant toutes les 30 secondes, accessible uniquement par un responsable de l’équipe.",
                image: projectImages.twoClockClock.src,
                imageAlt: "Code de pointage éphémère dans 2Clock",
            },
            {
                id: "2clock-story-4",
                layout: "text",
                text: "Chaque équipe a son propre fuseau horaire, afin de calculer correctement les heures d’arrivée et de départ. L’UX pour les employés est conçue pour être le plus droit au but possible : vous tapez le code, vous validez, et c’est tout.<br/><br/>Les managers, quant à eux, ont accès à des pages de statistiques par employé, permettant de connaître leur ponctualité d’arrivée et de départ (avance, retard, heures supplémentaires…) sur une plage de dates ou de jours passés, et leurs absences, qui peuvent être corrigées en cas d’oubli de pointage ou d’imprévu. Les KPI sont également conçus pour être intuitifs, faciles à comprendre et à manipuler.",
            },
            {
                id: "2clock-story-5",
                layout: "full-image",
                image: projectImages.twoClockKpi.src,
                imageAlt: "Dashboard KPI de 2Clock",
            },
            {
                id: "2clock-story-6",
                layout: "text",
                title: "Côté technique",
                text: "Pour rendre l’application la plus flexible, solide et durable, l’aspect le plus important de ce projet était la conception de la base de données.<br/><br/>Nous avons réussi à créer un modèle compact, **4NF**, permettant à chaque donnée d’être techniquement “définitive”.",
            },
            {
                id: "2clock-story-7",
                layout: "full-image",
                image: projectImages.twoClockDb.src,
                imageAlt: "Schéma de base de données de 2Clock",
            },
            {
                id: "2clock-story-8",
                layout: "text",
                text: "Chaque **Clock**, ou pointage, contient l’heure d’arrivée et de départ, définissant donc une journée de travail. Celui-ci est toujours lié à un planning hebdomadaire, soit celui de l’équipe (par défaut), soit celui de l’utilisateur, au sein de l’équipe (en cas de différence d’emploi du temps).<br/><br/>Pour éviter les colonnes vides et la redondance de données, un planning rassemble 1 à 7 **Schedule**, emplois du temps quotidiens, avec le jour de la semaine (lundi, mardi…) et les horaires. Si un employé ne travaille que le lundi, seules les données du lundi existeront en base. Lorsqu’un planning est modifié, 2Clock en crée un nouveau, tout en conservant le précédent. Un pointage sera alors définitivement lié à un emploi du temps, ce qui donne aux KPI et statistiques une immunité aux incohérences et données erronées.<br/><br/>Pour la fonctionnalité du pointage protégé, nous sommes passés par un **WebSocket**, canal de communication entre le client et le serveur, fonctionnant par signaux émis et reçus. Cela permet d’avoir un code identique pour toute l’équipe, et de l’actualiser automatiquement toutes les 30 secondes sur l’écran du responsable, avec le décompte.",
            },
            {
                id: "2clock-story-9",
                layout: "text",
                title: "Stack Technique",
                text: "Le backend de ce projet a été réalisé en **Express.js**, et est protégé par différents **Middlewares** empêchant les injections, attaques, spams, et vérifiant les permissions et rôles d’équipes, en plus de l’authentification. Le frontend est en **Next.js**, conteneurisé avec le backend via **Docker**, et nous sommes passés par **Supabase** pour créer la base de données, afin d’avoir des données de test partagées. Hébergé, pendant le projet, sur un serveur **OVHCloud**, nous avons utilisé **Jenkins** pour mettre en place un pipeline **CI/CD**, vérifiant le formatage du code, les tests unitaires, et déployant en production.",
            },
        ],
        link: "https://github.com/abakar-oumar-abdallah/T-DEV-700",
        linkText: "voir le dépôt",
    },
    {
        id: "pathfinder",
        title: "Pathfinder",
        fullTitle: "Pathfinder (Miratlas)",
        titleSvg: "/pathfinder/pathfinder.svg",
        description:
            "Application web de cartographie de perturbations atmosphériques pour communications optiques en espace libre.",
        details:
            "Leaflet interactif · traitement pixel-par-pixel des images nuageuses · graphiques Recharts · back-office gestion utilisateurs et datasets",
        bgColor: "#D4DADC",
        accentColor: "#2A7A1A",
        isDark: false,
        iconType: "satellite",
        techStack: [
            "Next.js",
            "Laravel",
            "Leaflet",
            "Docker",
            "TypeScript",
            "PHP",
            "PostgreSQL",
        ],
        screenshots: [
            projectImages.pathfinder1.src,
            projectImages.pathfinder2.src,
            projectImages.pathfinder3.src,
            projectImages.pathfinder4.src,
            projectImages.pathfinder5.src,
        ],
        story: [
            {
                id: "pathfinder-story-0",
                layout: "text",
                title: "Contexte",
                text: "Dans le cadre de ma **3ème année** de **BUT Informatique**, j’ai réalisé une alternance chez **Miratlas**.<br/><br/>**Miratlas** est une entreprise française qui fournit aux opérateurs télécoms, institutions spatiales et acteurs de la défense des mesures atmosphériques précises pour garantir la fiabilité des communications optiques, en continu. Pour cela, ils conçoivent et déploient des instruments et des services permettant de mesurer en temps réel l’ensemble des paramètres qui impactent la propagation de la lumière dans l’atmosphère, notamment la **turbulence**, la **couverture nuageuse**, et l’**absorption** de lumière.",
            },
            {
                id: "pathfinder-story-0b",
                layout: "text",
                text: "Leur outil principal : le **Sky Monitor**, outil compact d’analyse de perturbations atmosphériques, dont les images et données sont accessibles via une **API**. Il permet de mesurer les conditions pour assurer une communication optique **sol-espace** de la plus haute qualité.",
            },
            {
                id: "pathfinder-story-0c",
                layout: "split-right-image",
                text: "Le **Sky Monitor** se démarque particulièrement par sa petite taille, sa facilité d’installation, et son prix réduit, en comparaison aux autres solutions. Malgré cela, il ne permet pas directement de décider de la localisation d’une station optique. C’est là que **Pathfinder** intervient.",
                image: projectImages.pathinderSkymonitor.src,
                imageAlt: "Sky Monitor de Miratlas",
            },
            {
                id: "pathfinder-story-1",
                layout: "text",
                title: "Pathfinder 1.0",
                text: "**Pathfinder** est un outil logiciel d’analyse et de simulation qui aide à sélectionner les sites les plus performants pour les stations **OGS** et à optimiser les liens optiques. Il prend la forme d’une application web en **Next.js** avec une carte, où l’on peut visualiser ses points d’intérêts, chacun ayant des graphiques de perturbations atmosphériques (**histogrammes**, **séries temporelles**).",
            },
            {
                id: "pathfinder-story-2",
                layout: "split-right-image",
                text: "Il permet également de voir les taux moyens de couverture nuageuse et de turbulence, par semestre et période de la journée, dans toute la planète, avec des layers de carte. Le taux de **TCC** (**Total Cloud Cover**) est visualisé à travers un spectre de couleurs de **1** (couverture totale) à **0** (absence de nuages), et il en va de même pour le **r0**, représentant le diamètre moyen d’une zone sans turbulence, de **0,01 m** à **0,15 m**. Ces images sont conçues de façon intuitive : plus les valeurs sont élevées, plus les couleurs sont chaudes et claires, représentant des conditions optimales pour les communications optiques.",
                image: projectImages.pathfinderDemo.src,
                imageAlt: "Démonstration de Pathfinder 1.0",
            },
            {
                id: "pathfinder-story-3",
                layout: "text",
                text: "À mon arrivée, **Pathfinder** n’était pas très scalable : il utilisait **Appwrite** pour stocker les utilisateurs et images de graphiques, générées en amont via **Matplotlib**. Les gestions d’accès n’étaient pas très solides, se basant principalement sur le DNS de l’adresse e-mail de l’utilisateur, ce qui bloquait particulièrement la gestion des accès. Bien que fonctionnel et déployé, il était surtout à l’état de **POC**.",
            },
            {
                id: "pathfinder-story-4",
                layout: "text",
                text: "En tant qu’alternant chez **Miratlas**, ma mission était de faire une version **2.0** de **Pathfinder**, sans **Appwrite**, en conceptualisant et réalisant un backend **Laravel** et une **BDD**, de zéro.",
            },
            {
                id: "pathfinder-story-5",
                layout: "text",
                title: "Pathfinder 2.0",
                text: "La première étape était de modéliser un schéma de données solide et **4NF**. La base gère désormais les données ainsi :<br/><br/>Les **utilisateurs (Users)** font désormais partie d’**équipes (Teams & Memberships)**, et les **accès** des équipes aux **points d’intérêts géolocalisés (Sites)** se font à travers des **catégories (Categories & Accesses)**.",
            },
            {
                id: "pathfinder-story-6",
                layout: "text",
                text: "Les sites ont tous **10 graphiques**, visualisant des données de **r0**, **theta0**, **tau0**, **TCC** et de l’**indice de Rytov**. Ils ont **5 histogrammes (Histograms)**, qui représentent **50 intervalles** (`[0;0.2]`, `[0.2;0.4]` … `[0.98;1]`) avec le nombre de valeurs trouvées dans chacun, et **5 cartes de chaleur**, ou **séries temporelles (Timeseries)**, qui représentent pour chaque jour de l’année (abscisses) et toutes les **3 heures** (ordonnées) le taux de chaque perturbation (couleur, sur un spectre). Chaque ligne va donc avoir l’identifiant du site, et les données nécessaires, séparées atomiquement en plusieurs colonnes.<br/><br/>Grâce à ce format de stockage, les données sont faciles à maintenir, importables en **CSV** (ou archive de **CSV**, pour un import en masse), et visualisées dynamiquement sur le frontend grâce aux librairies **Recharts** et **heatmap-grid**.",
            },
            {
                id: "pathfinder-story-6b",
                layout: "full-image",
                image: projectImages.pathfinderHistograms.src,
                imageAlt: "Histogrammes de Pathfinder 2.0",
                imageSecondary: projectImages.pathfinderTimeseries.src,
                imageSecondaryAlt: "Séries temporelles de Pathfinder 2.0",
            },
            {
                id: "pathfinder-story-7",
                layout: "text",
                title: "Seuils de valeurs",
                text: "Les images overlay, affichant la couverture nuageuse ou la turbulence moyenne à travers la planète, sont désormais stockées dans un dossier public du backend afin de les rendre accessibles via l’**API**. Cette fonctionnalité avait également **2 axes d’amélioration** : la possibilité d’appliquer des **seuils de transparence**, pour cacher des valeurs en dessous d’un minimum ou supérieures à un maximum, et l’option de changer la **colormap** utilisée, car ces images étaient toutes générées via **Matplotlib** avec le spectre **viridis** (violet - jaune fluo).",
            },
            {
                id: "pathfinder-story-8",
                layout: "text",
                text: "Ma première idée était de dynamiser les fonds de carte, similairement aux graphiques.<br/><br/>En stockant toutes les valeurs, utilisées pour générer les fonds de carte, au sein de la base de données, il serait possible de les récupérer sur le frontend et de calculer la couleur des zones selon leurs valeurs. Mais cette méthode est loin d’être optimale.<br/><br/>Il faut prendre en compte que ces images visualisent des valeurs tous les **0,3** de latitude et longitude, ce qui fait donc :<br/><br/>(90 x 2 / 0,3) x (180 x 2 / 0,3) = **600 x 1200 valeurs** au sein des tableaux utilisés pour générer les fonds de carte, ou, au sein d’une éventuelle table de la base de données, **720 000 valeurs**, pour une seule carte. Cela ferait **21 600 000** de lignes au sein de la base de données, pour remplacer des images.<br/><br/>Dans ces conditions, l’utilisation d’images reste optimale, car **Leaflet** permet de les afficher en tant que « couche » de la carte, et cette fonctionnalité est déjà assez optimisée. Alors pour implémenter les fonctionnalités de seuils et de changement de palette, la solution n’était pas de dynamiser les fonds de carte, mais de directement les modifier, côté client, via l’**imagerie numérique**.",
            },
            {
                id: "pathfinder-story-9",
                layout: "text",
                text: "J’ai eu la chance de trouver une librairie **JavaScript** de niche sur **GitHub**, intitulée **js-colormaps**, qui introduit toutes les **colormaps** de **Matplotlib** en JavaScript, avec une fonction permettant de trouver la couleur au sein d’un spectre avec une valeur entre **0** et **1**.",
            },
            {
                id: "pathfinder-story-9b",
                layout: "split-right-image",
                text: "Grâce aux données des colormaps, et à une fonction que j’ai réalisée qui trouve le placement d’une couleur, entre **0** et **1**, au sein d’un spectre, j’ai pu créer un **contrôleur de seuils**. Celui-ci va permettre de manipuler les seuils minimal et maximal des images, affichant des zones grises opaques sous le minimum, et de la transparence au-dessus du maximum. Il peut également ajuster le spectre aux seuils, ce qui va recalculer tous les pixels pour augmenter la lisibilité et le contraste.",
                image: projectImages.pathfinderThresholds.src,
                imageAlt: "Controleur de seuils pour les overlays Pathfinder",
            },
            {
                id: "pathfinder-story-9c",
                layout: "text",
                text: "Par exemple, là où une valeur de **TCC** à **0.5** afficherait normalement une couleur verte, si le seuil minimal est à **0.5**, les pixels avec cette valeur extraite seront désormais violets.",
            },
            {
                id: "pathfinder-story-10",
                layout: "full-image",
                image: projectImages.pathfinder3.src,
                imageAlt:
                    "Vue Pathfinder avec overlays et controleur de seuils",
            },
            {
                id: "pathfinder-story-11",
                layout: "text",
                title: "Bilan",
                text: "**Pathfinder**, suite à ces améliorations et aux travaux des chercheurs qui ont permis un large dataset de perturbations atmosphériques, est désormais une application unique en son genre, permettant aux décideurs des communications optiques de choisir facilement leurs sites d’installation.<br/><br/>Ce projet m’a particulièrement plu, non seulement grâce à son aspect technique complexe qui m’a demandé beaucoup de réflexion, mais aussi grâce aux connaissances que j’ai pu apprendre, dans le domaine des communications optiques sol-espace et des perturbations atmosphériques.",
            },
        ],
        link: "https://miratlas.com",
        linkText: "voir Miratlas",
    },
    {
        id: "ggps",
        title: "GGPS",
        fullTitle: "GGPS - Gamer's Global Positionning System",
        titleSvg: "/ggps/ggps.svg",
        description:
            "Application web de localisation d'événements du jeu vidéo avec chatrooms temps réel.",
        details:
            "NestJS + WebSockets Socket.io · géolocalisation Leaflet · système de permissions par rôles · authentification JWT.",
        bgColor: "#0A0A0A",
        accentColor: "#980000",
        isDark: true,
        iconType: "controller",
        techStack: [
            "Next.js",
            "NestJS",
            "Leaflet",
            "Socket.io",
            "TypeScript",
            "Docker",
        ],
        screenshots: [
            projectImages.ggps1.src,
            projectImages.ggps2.src,
            projectImages.ggps3.src,
            projectImages.ggps4.src,
            projectImages.ggps5.src,
            projectImages.ggps6.src,
            projectImages.ggps7.src,
        ],
        story: [
            {
                id: "ggps-story-1",
                layout: "text",
                title: "Contexte",
                text: "En 3ème année de **BUT Informatique**, nous devions chacun réaliser un projet individuel mettant en œuvre les compétences de développement développées à travers notre formation, avec un sujet libre.<br/><br/>Voulant lier mon projet à mon alternance, mon objectif était d’utiliser une structure similaire : un frontend utilisant du **React**, communiquant avec une **API REST**, et utilisant **Leaflet** pour visualiser des éléments sur une carte. Mais étant donné que je ne connaissais absolument rien aux communications optiques en espace libre, j’ai eu l’idée de créer une application de localisation et création d’événements du jeu vidéo, que j’ai intitulée **Global Gamer’s Positionning System**, ou plus simplement, **GGPS**.",
            },
            {
                id: "ggps-story-1b",
                layout: "text",
                title: "Fonctionnalités",
                text: "**GGPS** vous permet, par le biais d’une carte, de localiser des tournois, LAN, ou encore des conventions créés sur la plateforme, et de vous y inscrire en un clic. Si celui-ci est privé, le créateur ou un administrateur de l’événement doit accepter votre demande, et vous aurez suite à cela accès à des **chatrooms** de communication.<br/><br/>Celles-ci permettent de discuter avec les participants, et les administrateurs du chat peuvent épingler des messages, mettre des membres en silencieux ou timeout, ou les bannir du chat.<br/><br/>Sur la page d’un événement, tout est instantané : les messages, les acceptations d’inscription, les bans de l’event ou du chat, les messages épinglés, etc.<br/><br/>Une fois votre e-mail vérifié, vous pouvez également créer votre propre événement, directement sur la carte. Il suffit de renseigner les informations (Nom, description, dates, privé) et de cliquer sur la carte, ce qui détectera automatiquement l’adresse, qui peut évidemment être corrigée si nécessaire.<br/><br/>L’application utilise également un système de **cookies** local : si vous recherchez beaucoup un type d’événement ou un thème (ex : **Super Smash Bros.**), les événements affichés sur la carte s’en rapprocheront en priorité.",
            },
            {
                id: "ggps-story-2",
                layout: "text",
                title: "Aspect technique",
                text: "L’application utilise, comme mentionné précédemment, **Next.js** pour le frontend, avec **Leaflet**, et des appels API à **OpenStreetMap** pour détecter l’adresse pointée lors de la création d’un événement.<br/><br/>Le backend a été réalisé en **Nest.js**, framework qui a été pratique vis-à-vis d’une librairie en commun avec le frontend : **Socket.io**.<br/><br/>Afin d’avoir une communication quasi-instantanée au sein des chatrooms, j’ai dû mettre en place un **WebSocket** côté client et serveur, qui est un canal de communication se basant sur le principe de signaux émis et reçus. Des signaux sont partagés à chaque envoi, épingle ou suppression de message, mais aussi lorsqu’une demande d’accès est acceptée, un rôle est modifié ou un participant est banni.<br/><br/>En plus d’éviter des requêtes répétitives, ce canal améliore beaucoup l’**UX**, surtout pour les accès (il n’oblige pas l’utilisateur à recharger la page en boucle).<br/><br/>L’API et la base de données **PostgreSQL** sont conteneurisées avec **Docker** pour faciliter la maintenance.",
            },
            {
                id: "ggps-story-3",
                layout: "text",
                title: "Bilan",
                text: "Ce projet était ma 1ère application web **API-first** complète, et j’ai beaucoup apprécié la réaliser. Bien que son code me semble un peu chaotique aujourd’hui, **GGPS** mérite largement sa place au sein de mon **Portfolio**.",
            },
        ],
    },
];


const OTHER_PROJECTS_BASE: ProjectData[] = [
    {
        id: "bunchofcards",
        title: "bunchofcards",
        fullTitle: "bunchofcards",
        titleSvg: "/bunchofcards/bunchofcards.svg",
        description: "classeur web de ma collection de cartes diverses.",
        details:
            "Expérience web rétro inspirée de Windows XP et du moteur Source · cartes scrollables orientées vers le curseur · visualisation 3D recto-verso.",
        techStack: ["React", "Vite", "TypeScript", "Three.js"],
        bgColor: "#FAF9FA",
        accentColor: "#C41BD4",
        isDark: false,
        iconType: "cubegrid",
        screenshots: [
            bunchofcards1.src,
            bunchofcards2.src,
            bunchofcards3.src,
            bunchofcards4.src,
            bunchofcards5.src,
            bunchofcards6.src,
        ],
        link: "https://cards.mathieu-hernandez.fr/",
        linkText: "voir bunchofcards",
        story: [
            {
                id: "bunchofcards-story-1",
                layout: "text",
                title: "Contexte",
                text: "Depuis de nombreuses années, je collectionne des **cartes** aléatoires, de restaurants où je mange, d’artistes que je rencontre, de boutiques que je visite… J’en ai tellement accumulé que mon portefeuille de l’époque commençait à se déchirer.<br/><br/>Je voulais faire quelque chose de ces cartes, et éventuellement, j’ai eu l’idée d’en faire un **classeur digital**, que j’ai appelé “**bunchofcards**”.",
            },
            {
                id: "bunchofcards-story-2",
                layout: "text",
                title: "Projet",
                text: "**bunchofcards** contient des dizaines de cartes que j’ai manuellement **scannées** et **éditées**, pour qu’elles soient correctement rognées et toutes à la même échelle. Il les présente via une liste **scrollable**, où toutes les cartes **s’orientent** constamment vers le curseur, ou alors sur une grille répétant les cartes à **l’infini**. Cliquer sur une carte permet de la visualiser en **3D, recto-verso**, et d’obtenir une description de celle-ci.<br/><br/>Sur ce projet, j’ai voulu reproduire une esthétique rétro, inspirée de **Windows XP**, notamment de sa **taskbar**, ainsi que du moteur de jeu **Source** (à travers les fonds quadrillés rose et noir, et un easter egg).<br/><br/>Ces cartes que je collectionne représentent des instants ou **expériences** de ma vie. D’autres détails et fonctionnalités les utilisant sont présents sur le site.",
            },
        ],
    },
    {
        id: "glproject",
        title: "GLProject",
        fullTitle: "GLProject",
        titleSvg: "/glproject/glproject.svg",
        description: "Moteur de visualisation 3D pédagogique (OpenGL).",
        details:
            "Programmation bas-niveau C++ et GPU, shaders GLSL (Phong, Blinn-Phong, flou Gaussien), projections planaires/sphériques/cylindriques/cubiques, chargement .obj, caméra et lumières dynamiques.",
        techStack: ["C++", "OpenGL", "CMake"],
        bgColor: "#191919",
        accentColor: "#2889A9",
        isDark: true,
        iconType: "cubegrid",
        screenshots: [
            projectImages.glproject1.src,
            projectImages.glproject2.src,
        ],
        story: [
            {
                id: "glproject-story-1",
                layout: "text",
                title: "Contexte",
                text: "Durant ma 3ème année de **BUT Informatique**, nous avons appris la **3D**, plus précisément son fonctionnement **bas niveau** : vertices, edges, textures et shaders, tout à la main.<br/><br/>L’objectif de ce TP était de créer un projet pédagogique, qui présente les fonctionnalités de la librairie graphique bas niveau **OpenGL**.<br/><br/>**GLProject**, nom temporaire - et définitif - que j’ai donné à ce projet à cause d’un manque d’inspiration, permet de visualiser des modèles 3D **.obj**, de leur appliquer une texture, de manipuler la caméra et surtout la lumière : intensité, couleur de la lumière et des réflexions, angle, liaison possible avec la caméra, choix de shader (**Phong**, **Blinn-Phong**, **Gaussian**). Il permet aussi d’appliquer une texture sur le modèle avec des images, en projection plane, cylindrique, cubique ou sphérique.",
            },
            {
                id: "glproject-story-2",
                layout: "text",
                title: "Aspect technique",
                text: "Nous avons réalisé ce projet en **C++**, avec **OpenGL**, qui est une librairie graphique de bas niveau. Ici, nous devions tout gérer : envoi des vertices et edges au **GPU**, calcul des shaders (que nous devions écrire), optimisation, manipulation de la caméra, mise à jour en temps réel de la lumière, etc.",
            },
            {
                id: "glproject-story-3",
                layout: "text",
                title: "Bilan",
                text: "Ce projet était extrêmement complexe, probablement l’un des plus difficiles de ma formation, mais il était cela dit très intéressant. Il n’y a pas de meilleure façon de comprendre le fonctionnement de la **3D** (ou de n’importe quelle autre forme d’informatique, cela dit) qu’en commençant par le **bas niveau**, en se rapprochant le plus possible des composants de l’ordinateur.<br/><br/>Il fait partie d’une catégorie de projets qui est tellement complexe, que la frustration n’est pas l’émotion finale que l’on ressent, mais plutôt la satisfaction d’avoir réussi.",
            },
        ],
    },
];


export type ProjectCardGroups = {
  web: ProjectData[];
  others: ProjectData[];
};

function applyProjectCopy(project: ProjectData, copy?: ProjectCardCopy): ProjectData {
  const projectCopy = copy?.[project.id as keyof ProjectCardCopy];
  if (!projectCopy) return project;

  return {
    ...project,
    ...projectCopy,
    story: project.story?.map((block) => ({
      ...block,
      ...projectCopy.story?.[block.id],
    })),
  };
}

export const PROJECTS = WEB_PROJECTS;
export const OTHER_PROJECTS = OTHER_PROJECTS_BASE;

export function getProjectCardGroups(copy?: ProjectCardCopy): ProjectCardGroups {
  return {
    web: WEB_PROJECTS.map((project) => applyProjectCopy(project, copy)),
    others: OTHER_PROJECTS_BASE.map((project) => applyProjectCopy(project, copy)),
  };
}
