import type { PageDoc } from "@/content/types";

const solutions = { name: "Solutions", href: "/solutions" };
const stores = { name: "Stores", href: "/stores" };

export const storePages: PageDoc[] = [
  {
    slug: "stores",
    kind: "hub",
    title: "Stores sur mesure au Maroc | Terrastore",
    description:
      "Stores sur mesure au Maroc : store banne, store ZIP et store enrouleur extérieur dehors ; enrouleur, vénitien et jour et nuit dedans. Le store suit l’usage.",
    h1: "Stores sur mesure au Maroc",
    eyebrow: "Extérieur et intérieur",
    lede: "Le mot store recouvre des ouvrages qui ne résolvent pas le même problème. Dehors, on coupe le soleil sur une terrasse ou devant un vitrage. Dedans, on dose la lumière, l’éblouissement et le vis-à-vis. Mélanger les deux dans un seul catalogue embrouille le choix.",
    primaryQuery: "stores Maroc",
    imageId: "store-banne",
    figuresTitle: "Les stores, en images",
    figures: [
      { imageId: "home-store", href: "/store-banne", label: "Store banne" },
      { imageId: "store-coffre", href: "/store-banne#facade", label: "Coffre de façade" },
      { imageId: "store-zip", href: "/store-zip", label: "Store ZIP" },
      { imageId: "store-zip-guide", href: "/store-zip#vertical", label: "Coulisse" },
      { imageId: "store-zip-pergola", href: "/store-zip#usages-zip", label: "Côté de terrasse" },
      { imageId: "store-enrouleur-hero", href: "/store-enrouleur-exterieur", label: "Store enrouleur extérieur", caption: "Toile guidée devant une baie, coffre aluminium." },
      { imageId: "store-jour-nuit", href: "/stores-interieurs#types", label: "Jour et nuit" },
      { imageId: "store-venitien", href: "/stores-interieurs#pieces", label: "Vénitien" },
    ],
    serviceType: "Stores",
    ctaTitle: "Dire où le soleil gêne",
    ctaText: "Façade, baie ou pièce : une photo et la ville suffisent pour orienter vers un store extérieur ou intérieur.",
    breadcrumbs: [solutions, stores],
    related: [
      { href: "/stores-exterieurs", label: "Stores extérieurs", text: "Terrasse et vitrage, avant d’entrer dans la pièce." },
      { href: "/store-banne", label: "Store banne", text: "Projection depuis la façade." },
      { href: "/store-zip", label: "Store ZIP", text: "Protection verticale guidée." },
      { href: "/store-enrouleur-exterieur", label: "Store enrouleur extérieur", text: "Toile guidée devant la baie, pour les sites abrités." },
      { href: "/stores-interieurs", label: "Stores intérieurs", text: "Lumière, éblouissement, intimité." },
      { href: "/conseils/store-banne-ou-store-zip", label: "Banne ou ZIP", text: "Le critère de l’orientation et du vent." },
    ],
    faqs: [
      { question: "Store banne ou store ZIP ?", answer: "Le banne se déploie à l’horizontale au-dessus d’une terrasse. Le ZIP descend à la verticale devant un vitrage, une pergola ou un côté exposé. L’un ombre le sol de la terrasse, l’autre coupe le soleil rasant et peut limiter le vis-à-vis." },
      { question: "Store intérieur ou extérieur ?", answer: "L’extérieur arrête le rayonnement avant la vitre : la pièce chauffe moins. L’intérieur règle la lumière une fois qu’elle est entrée, et traite l’intimité. Les deux se complètent souvent sur une grande baie." },
      { question: "Quel store extérieur pour une baie qui chauffe ?", answer: "Sur un site abrité, le store enrouleur extérieur arrête la chaleur avant la vitre et garde la vue à travers une toile screen. Si la baie est exposée au vent, le store ZIP tient mieux la toile dans ses coulisses. Si c’est la terrasse devant la baie qu’il faut ombrer, le store banne projette l’ombre depuis la façade." },
      { question: "Motorisation ou manœuvre manuelle ?", answer: "La motorisation se justifie sur une grande largeur, un usage fréquent, ou un store difficile d’accès. Elle n’est pas automatique sur tous les systèmes. On la retient selon le modèle et l’alimentation disponible en façade ou en tableau." },
    ],
    sections: [
      {
        id: "exterieur",
        heading: "Dehors : terrasse ou vitrage",
        blocks: [
          {
            type: "paragraphs",
            items: [
              ["Les stores extérieurs se séparent en trois gestes. Le ", { href: "/store-banne", label: "store banne" }, " projette une toile depuis la façade pour couvrir une terrasse, une devanture ou un balcon profond. Le ", { href: "/store-zip", label: "store ZIP" }, " guide une toile verticalement, utile quand le soleil est bas ou quand un côté de pergola reste ouvert. Le ", { href: "/store-enrouleur-exterieur", label: "store enrouleur extérieur" }, " descend devant la baie, guidé par des coulisses ou des câbles, sur un site abrité."],
              ["La page ", { href: "/stores-exterieurs", label: "stores extérieurs" }, " compare ces deux logiques avant le détail de chacune."],
            ],
          },
        ],
      },
      {
        id: "interieur",
        heading: "Dedans : lumière et vis-à-vis",
        imageId: "store-interior",
        blocks: [
          {
            type: "paragraphs",
            items: [
              ["Les stores intérieurs — enrouleur, vénitien, jour et nuit — travaillent la pièce. Ils ne remplacent pas un store extérieur sur une baie plein sud, mais ils règlent l’éblouissement au bureau, la nuit dans une chambre, ou le regard depuis la rue."],
              ["Le détail des pièces est sur ", { href: "/stores-interieurs", label: "stores intérieurs" }, ", avec le guide ", { href: "/conseils/choisir-un-store-interieur", label: "choisir selon la pièce" }, "."],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "stores-exterieurs",
    kind: "product",
    title: "Stores extérieurs au Maroc | Terrastore",
    description:
      "Stores extérieurs au Maroc : store banne, store ZIP et store enrouleur extérieur. Ombrer la terrasse ou protéger la baie, selon l’exposition et le vent.",
    h1: "Stores extérieurs au Maroc",
    eyebrow: "Façade",
    lede: "Un store extérieur intercepte le soleil avant qu’il ne chauffe la baie ou la terrasse. Trois familles suffisent à décider : la projection horizontale du store banne, la descente verrouillée du store ZIP et la descente guidée du store enrouleur extérieur.",
    primaryQuery: "store extérieur Maroc",
    imageId: "store-banne",
    serviceType: "Store extérieur",
    ctaHref: "/contact?projectType=store-exterieur",
    heroContactLinks: true,
    ctaTitle: "Montrer la façade",
    ctaText: "Une photo de face et une photo de biais indiquent la largeur, les obstacles et le sens du soleil.",
    breadcrumbs: [solutions, stores, { name: "Stores extérieurs", href: "/stores-exterieurs" }],
    related: [
      { href: "/store-banne", label: "Store banne", text: "Couvrir la terrasse depuis le mur." },
      { href: "/store-zip", label: "Store ZIP", text: "Fermer un côté ou un vitrage." },
      { href: "/store-enrouleur-exterieur", label: "Store enrouleur extérieur", text: "Toile guidée devant la baie, pour les sites abrités." },
      { href: "/conseils/store-banne-ou-store-zip", label: "Comparer banne et ZIP", text: "Soleil haut, soleil bas, vent." },
    ],
    faqs: [
      { question: "Le store extérieur suffit-il sans store intérieur ?", answer: "Souvent pour la chaleur. Moins pour l’intimité nocturne ou l’éblouissement résiduel. On le dit pièce par pièce." },
      { question: "Peut-on motoriser un store extérieur ?", answer: "Selon le système retenu et l’arrivée électrique en façade. Ce n’est pas une option à ajouter en silence après la pose si le câble n’a pas été prévu." },
      { question: "Quel store extérieur choisir face au vent ?", answer: "Le store banne se replie quand le vent monte : sa toile sortie offre une grande prise. Le store ZIP, verrouillé dans ses coulisses, est le plus tenu des stores guidés. Le store enrouleur à coulisses ou à câbles convient aux sites abrités, à condition de le remonter quand le vent se lève. La tenue réelle dépend du système retenu après relevé." },
      { question: "Que préparer avant de demander une étude ?", answer: "Une photo de face et une de biais, la largeur approximative de la baie ou de la façade, l’orientation et la ville. Le type de store, la toile et la manœuvre se confirment au relevé." },
    ],
    sections: [
      {
        id: "deux",
        heading: "Projection ou verticale",
        blocks: [
          {
            type: "comparison",
            caption: "Deux stores extérieurs, deux problèmes.",
            columns: ["Store banne", "Store ZIP"],
            rows: [
              { label: "Mouvement", cells: ["Projection horizontale", "Descente verticale guidée"] },
              { label: "Protège", cells: ["La terrasse sous la toile", "Le vitrage ou le côté ouvert"] },
              { label: "Soleil bas", cells: ["Limité en rasant, sauf lambrequin si le système le prévoit", "Plus efficace sur la baie"] },
              { label: "Sol", cells: ["Dégagé", "Dégagé, guides en périphérie"] },
            ],
          },
          {
            type: "paragraphs",
            items: [
              ["On peut poser les deux sur la même maison : banne au-dessus de la terrasse, ZIP sur le pignon ou en fermeture de pergola. Ils ne se remplacent pas."],
            ],
          },
        ],
      },
      {
        id: "enrouleur-exterieur",
        heading: "Et le store enrouleur extérieur ?",
        blocks: [
          {
            type: "paragraphs",
            items: [
              ["Le store enrouleur extérieur descend aussi devant la baie, mais sa toile glisse dans des coulisses ou sur des câbles sans être verrouillée par un zip. Il convient aux sites abrités ; le ZIP prend le relais quand le vent se lève."],
              [{ href: "/store-enrouleur-exterieur", label: "Voir le store enrouleur extérieur" }],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "store-banne",
    kind: "product",
    title: "Store banne au Maroc | Terrastore",
    description:
      "Store banne au Maroc pour terrasse de villa, café ou restaurant. Largeur, projection, coffre et motorisation s’étudient avec la façade.",
    h1: "Store banne au Maroc",
    eyebrow: "Terrasse",
    lede: "Le store banne déploie une toile au-dessus de la terrasse, depuis la façade. Il ombre sans poser de poteau au milieu du passage. La largeur, la projection et la manière dont la toile se range dépendent du mur et de l’exposition.",
    primaryQuery: "store banne Maroc",
    imageId: "store-banne",
    serviceType: "Store banne",
    ctaHref: "/contact?projectType=store-exterieur",
    heroContactLinks: true,
    ctaTitle: "Étudier le store de terrasse",
    ctaText: "Largeur approximative de la façade, profondeur de terrasse à couvrir, et une photo. Le coffre et la manœuvre viennent ensuite.",
    breadcrumbs: [solutions, stores, { name: "Store banne", href: "/store-banne" }],
    related: [
      { href: "/conseils/store-banne-ou-store-zip", label: "Banne ou ZIP", text: "Quand la projection ne suffit plus." },
      { href: "/store-zip", label: "Store ZIP", text: "Le complément vertical." },
      { href: "/store-enrouleur-exterieur", label: "Store enrouleur extérieur", text: "Toile guidée devant une baie, coffre aluminium." },
      { href: "/parasols", label: "Parasols", text: "Si l’ombre ne peut pas partir du mur." },
      { href: "/voile-ombrage", label: "Voile d’ombrage", text: "Quand l’ombre doit partir de plusieurs points, pas seulement de la façade." },
    ],
    faqs: [
      { question: "Coffre, semi-coffre ou store ouvert ?", answer: "Le coffre intégral range toile et bras. Il protège mieux l’étoffe hors saison et donne une ligne plus nette en façade. Le semi-coffre protège surtout la toile. Un système plus ouvert reste plus compact. On ne retient un coffre que si le système proposé le prévoit et si le linteau a la place." },
      { question: "Manuel ou motorisé ?", answer: "La manivelle reste cohérente sur une petite largeur utilisée de temps en temps. La motorisation aide dès que la toile est large, haute, ou ouverte chaque jour. Elle suppose une alimentation. Un capteur de vent, s’il existe sur le système retenu, replie la toile quand les rafales montent." },
      { question: "Le banne coupe-t-il le soleil du soir ?", answer: "Il coupe le soleil qui tombe sur la terrasse sous sa projection. Le soleil très bas, face à la baie, passe parfois sous la toile. Un lambrequin ou un store vertical se discutent alors, seulement s’ils existent sur le système choisi." },
      { question: "Villa ou café ?", answer: "La villa cherche une ligne discrète et une manœuvre simple pour la famille. Le café cherche une largeur de service, une ouverture quotidienne et un repli rapide si le vent tourne. Le principe est le même, les sollicitations non." },
    ],
    sections: [
      {
        id: "facade",
        heading: "La façade décide avant la toile",
        imageId: "store-coffre",
        blocks: [
          {
            type: "paragraphs",
            items: [
              ["Le store se fixe sur un support réel : béton, maçonnerie, linteau, parfois une isolation par l’extérieur. Une belle toile sur une fixation faible ne tient pas la première saison de vent. On regarde aussi les volets, le débord de toit, les appliques et la descente d’eau : tout ce qui vole la place du coffre."],
              ["La projection — la profondeur sortie — se cale sur la terrasse utile, pas sur le maximum d’une fiche. Une toile trop profonde assombrit la pièce derrière et prend plus de vent. Une toile trop courte laisse la table au soleil à 15 h."],
            ],
          },
        ],
      },
      {
        id: "comparer",
        heading: "Store banne et store ZIP",
        blocks: [
          {
            type: "comparison",
            caption: "Même maison, deux questions différentes.",
            columns: ["Store banne", "Store ZIP"],
            rows: [
              { label: "Question", cells: ["Comment ombrer la terrasse ?", "Comment protéger la baie ou le côté ?"] },
              { label: "Fixation", cells: ["En façade, en hauteur", "En tableau ou entre montants"] },
              { label: "Vent", cells: ["La toile sortie prend le vent : elle se replie", "La toile guidée reste plus tenue, dans la limite du système"] },
              { label: "Vue", cells: ["Le ciel reste ouvert sous la rive", "Le vitrage est voilé quand le store est baissé"] },
            ],
          },
          {
            type: "paragraphs",
            items: [
              ["Le développement est dans le guide ", { href: "/conseils/store-banne-ou-store-zip", label: "store banne ou store ZIP" }, "."],
            ],
          },
        ],
      },
      {
        id: "usage",
        heading: "Maison, café, restaurant",
        blocks: [
          {
            type: "paragraphs",
            items: [
              ["Devant une baie de séjour, le banne prolonge la pièce vers l’extérieur aux heures chaudes. Devant un café, il fabrique la terrasse commerciale. Dans les deux cas, la couleur de toile se choisit avec la façade : une toile très sombre absorbe, une toile très claire éblouit par réverbération. On le vérifie sur échantillon, pas sur un écran."],
              ["Aucune largeur maximale n’est affichée ici. Elle dépend du système retenu, du nombre de bras et du support."],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "store-zip",
    kind: "product",
    title: "Store ZIP au Maroc | Terrastore",
    description:
      "Store ZIP au Maroc : store vertical extérieur à toile verrouillée dans ses coulisses, pour baies vitrées, pergolas et terrasses exposées au soleil rasant.",
    h1: "Store ZIP au Maroc",
    eyebrow: "Protection verticale",
    lede: "Le store ZIP descend entre deux guides. La toile reste tenue sur les côtés, devant un vitrage, entre les poteaux d’une pergola ou sur un pignon exposé. Il traite le soleil bas et, selon la toile, une part du vis-à-vis.",
    primaryQuery: "store ZIP Maroc",
    imageId: "store-zip",
    serviceType: "Store ZIP",
    ctaHref: "/contact?projectType=store-exterieur",
    heroContactLinks: true,
    ctaTitle: "Décrire la baie ou le côté ouvert",
    ctaText: "Hauteur et largeur approximatives, plus une photo du vitrage ou de la pergola.",
    breadcrumbs: [solutions, stores, { name: "Store ZIP", href: "/store-zip" }],
    related: [
      { href: "/store-banne", label: "Store banne", text: "L’ombre horizontale de la terrasse." },
      { href: "/pergola-bioclimatique", label: "Pergola", text: "Les ZIP ferment souvent les côtés laissés ouverts." },
      { href: "/conseils/store-banne-ou-store-zip", label: "Banne ou ZIP", text: "Ne pas choisir l’un pour le travail de l’autre." },
    ],
    faqs: [
      { question: "En quoi le ZIP diffère-t-il d’un store banne ?", answer: "Le banne projette l’ombre au-dessus de la tête. Le ZIP couvre un plan vertical. Il n’ombre pas une table éloignée de la façade, sauf si cette table est justement derrière le vitrage qu’il protège." },
      { question: "Protège-t-il du vent ?", answer: "Le guidage latéral tient mieux la toile qu’un store simplement tombant. Cela ne constitue pas une certification de vent publiée ici. Le choix de toile et de pose se fait selon l’exposition du site et le système retenu." },
      { question: "Peut-il fermer une pergola ?", answer: "Oui lorsque les poteaux offrent un tableau propre et que le système est prévu pour cela. On vérifie la hauteur sous poutre et le passage quand le store est relevé." },
    ],
    sections: [
      {
        id: "vertical",
        heading: "Couper le soleil qui entre de côté",
        imageId: "store-zip-guide",
        blocks: [
          {
            type: "paragraphs",
            items: [
              ["Le soleil de fin de journée ne tombe pas du zénith. Il entre sous un banne et derrière une pergola à lames ouvertes. Le store vertical le prend de face, sur le vitrage ou sur le côté ouvert. La pièce ou la terrasse reste utilisable sans fermer un mur."],
              ["Le guidage — le « zip » qui maintient la toile dans les coulisses — limite le battement. C’est le point qui le distingue d’un simple store à descente libre."],
            ],
          },
        ],
      },
      {
        id: "usages-zip",
        heading: "Vitrage, pergola, terrasse",
        imageId: "store-zip-pergola",
        blocks: [
          {
            type: "points",
            items: [
              { title: "Grande baie", text: "On réduit l’apport solaire avant la vitre, surtout à l’ouest." },
              { title: "Pergola", text: "Les côtés restent ouverts l’hiver et se ferment aux heures exposées." },
              { title: "Vis-à-vis", text: "Selon la toile, tamisante ou plus couvrante, on filtre le regard sans éteindre la pièce." },
              { title: "Restaurant", text: "Un côté de terrasse exposé au vent ou au soleil bas se traite sans construire une cloison." },
            ],
          },
        ],
      },
      {
        id: "limite",
        heading: "Ce que le ZIP ne fait pas",
        blocks: [
          {
            type: "paragraphs",
            items: [
              ["Il ne remplace pas une toiture. Il ne couvre pas une cour à lui seul. Il ne devient pas une menuiserie étanche. S’il faut un toit, on regarde la ", { href: "/pergola-bioclimatique", label: "pergola bioclimatique" }, " ou la ", { href: "/pergola-retractable", label: "couverture rétractable" }, ", et le ZIP éventuellement en complément."],
            ],
          },
        ],
      },
      {
        id: "zip-ou-enrouleur",
        heading: "ZIP ou enrouleur à coulisses ?",
        blocks: [
          {
            type: "paragraphs",
            items: [
              ["Le store enrouleur extérieur descend lui aussi devant la baie, sans verrouiller la toile par un zip. Il suffit sur un site abrité. Le ZIP garde l’avantage quand la baie est exposée au vent."],
              [{ href: "/store-enrouleur-exterieur", label: "Voir le store enrouleur extérieur" }],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "store-enrouleur-exterieur",
    kind: "product",
    title: "Store enrouleur extérieur au Maroc | Terrastore",
    description:
      "Store enrouleur extérieur sur mesure au Maroc : toile screen ou occultante, coffre aluminium, manœuvre manuelle ou motorisée. Étude et pose par Terrastore.",
    h1: "Store enrouleur extérieur au Maroc",
    eyebrow: "Stores extérieurs",
    lede: "Le store enrouleur extérieur descend devant la baie, guidé sur les côtés par des coulisses ou des câbles. La toile screen arrête le soleil avant la vitre, garde la vue et laisse entrer la lumière du jour. Coffre aluminium, manœuvre manuelle ou motorisée, fabrication sur mesure.",
    primaryQuery: "store enrouleur extérieur",
    imageId: "store-enrouleur-hero",
    serviceType: "Store enrouleur extérieur",
    ctaLabel: "Demander une étude",
    ctaHref: "/contact?projectType=store-enrouleur",
    heroContactLinks: true,
    ctaTitle: "Décrire la baie à couvrir",
    ctaText: "Largeur et hauteur approximatives, orientation, et une photo de la façade ou de la baie. Le coffre, le guidage et la manœuvre viennent ensuite.",
    breadcrumbs: [solutions, stores, { name: "Store enrouleur extérieur", href: "/store-enrouleur-exterieur" }],
    anchors: { hero: "hero", benefits: "avantages", gallery: "galerie", faq: "faq", related: "voir-aussi", cta: "devis" },
    benefitsTitle: "Pourquoi un store enrouleur extérieur",
    benefitsLede: "Il traite la chaleur à la source, avant qu’elle ne traverse le vitrage.",
    benefits: [
      { icon: "sun", title: "Chaleur arrêtée avant la vitre", text: "Le rayonnement est stoppé à l’extérieur. La pièce chauffe moins qu’avec un store posé derrière le vitrage." },
      { icon: "architecture", title: "Vue conservée", text: "Une toile micro-perforée laisse voir dehors, même baissée. Le séjour ne devient pas une cave." },
      { icon: "fabric", title: "Lumière dosée", text: "Selon l’ouverture du tissu, on garde plus ou moins de jour. Du tamisant à l’occultant, un seul geste." },
      { icon: "store", title: "Intimité de jour", text: "De jour, on distingue mal l’intérieur depuis la rue. La nuit, pièce éclairée, l’effet s’inverse." },
      { icon: "fixing", title: "Coffre qui protège", text: "La toile enroulée reste à l’abri de la poussière et de la pluie, dans un coffre aluminium." },
      { icon: "tools", title: "Manuel ou motorisé", text: "Manivelle, moteur radio ou capteurs de vent et de soleil : la commande suit l’usage." },
    ],
    galleryAfterSection: "etapes",
    galleryTitle: "Deux villas, huit vues",
    galleryLede: "De loin, côté piscine, au plus près du coffre et depuis le séjour. Cliquez pour agrandir.",
    gallery: [
      { imageId: "store-enrouleur-hero", category: "Villas & piscines" },
      { imageId: "store-enrouleur-piscine", category: "Terrasse & piscine" },
      { imageId: "store-enrouleur-detail", category: "Coffre & coulisses" },
      { imageId: "store-enrouleur-salon", category: "Vue de l’intérieur" },
      { imageId: "store-enrouleur-terrasse", category: "Villas & terrasses" },
      { imageId: "store-enrouleur-coffre", category: "Coffre & coulisses" },
      { imageId: "store-enrouleur-interieur", category: "Vue de l’intérieur" },
      { imageId: "store-enrouleur-facade", category: "Façade en perspective" },
    ],
    related: [
      { href: "/store-zip", label: "Store ZIP", text: "Toile verrouillée par un zip, pour les sites exposés." },
      { href: "/store-banne", label: "Store banne", text: "Projection depuis la façade, pour ombrer la terrasse." },
      { href: "/stores-interieurs", label: "Stores intérieurs", text: "Enrouleur, vénitien, jour et nuit : doser la lumière une fois entrée." },
      { href: "/stores-exterieurs", label: "Stores extérieurs", text: "Comparer banne, ZIP et enrouleur." },
      { href: "/conseils/store-banne-ou-store-zip", label: "Guide : store banne ou store ZIP", text: "" },
    ],
    faqs: [
      {
        question: "Quel est le prix d’un store enrouleur extérieur au Maroc ?",
        answer: "Le prix suit la largeur, la hauteur, la taille du coffre, la toile, le guidage et la manœuvre, manuelle ou motorisée. Sans relevé, une grille générique n’a pas de sens. Une photo et des cotes approximatives de la baie donnent une première estimation ; le devis suit l’étude.",
      },
      {
        question: "Quelle différence entre un store enrouleur extérieur et un store ZIP ?",
        answer: "Les deux descendent devant la baie. Le store ZIP verrouille la toile dans la coulisse par une fermeture soudée : il tient mieux le vent, sur un site exposé. Le store enrouleur à coulisses ou à câbles est plus simple et convient à un site abrité : loggia, balcon, cour, terrasse protégée. La page Store ZIP détaille l’autre cas.",
      },
      {
        question: "Un store enrouleur extérieur résiste-t-il au vent ?",
        answer: "Dans la limite de son guidage et de sa taille. À coulisses, il tient correctement sur un site abrité ; à câbles, moins. Plus il est large et haut, plus il prend le vent. On le remonte avant les rafales, ou un capteur de vent le fait à votre place. Terrastore ne publie pas de classe de vent générique : elle dépend du système retenu après relevé.",
      },
      {
        question: "Toile screen ou toile occultante ?",
        answer: "Le screen micro-perforé garde la vue et filtre la lumière : salon, bureau, terrasse. L’occultant ne laisse passer ni vue ni lumière : chambre, salle de projection. Une même villa mélange souvent les deux, baie par baie.",
      },
      {
        question: "Peut-on voir à travers la toile ?",
        answer: "Avec une toile screen, oui : de l’intérieur, on voit dehors même store baissé, surtout avec une teinte foncée. De l’extérieur, de jour, on distingue mal l’intérieur. La nuit, pièce éclairée, l’effet s’inverse : un occultant ou un store intérieur complète alors le dispositif.",
      },
      {
        question: "Manuel, motorisé ou solaire ?",
        answer: "La manivelle reste cohérente sur une petite largeur utilisée de temps en temps. La motorisation aide dès que la toile est large, haute ou baissée chaque jour : moteur filaire, ou radio RTS ou io. Sans câble à proximité, un moteur à batterie rechargeable, parfois avec panneau solaire, existe selon le système. L’arrivée électrique se prévoit avant la pose, pas après.",
      },
      {
        question: "Quelle largeur maximale pour un store enrouleur extérieur ?",
        answer: "Aucun maximum n’est affiché ici. À titre indicatif, un coffre compact couvre en général jusqu’à environ 3 m de large ; les grands coffres montent à 4 ou 5 m, parfois plus selon le système. Au-delà, la prise au vent et le poids de la toile décident. Largeur et hauteur se confirment au relevé.",
      },
      {
        question: "Comment entretenir un store enrouleur extérieur ?",
        answer: "Eau tiède, savon doux et brosse souple, puis rinçage à l’eau claire. Ni solvant ni jet haute pression. Ne remontez pas une toile détrempée : laissez-la sécher baissée. Gardez les coulisses libres de sable et de poussière, et vérifiez les fixations du coffre avant la saison chaude.",
      },
      {
        question: "Quel délai entre la commande et la pose ?",
        answer: "Après validation du relevé, la fabrication et la pose se calent sur la charge atelier et l’accès au chantier. Le délai figure sur le devis. Il n’est pas le même pour trois baies de villa et pour la façade vitrée d’un hôtel en activité.",
      },
    ],
    sections: [
      {
        id: "principe",
        heading: "Une toile qui descend devant la baie",
        imageId: "store-enrouleur-detail",
        layout: "split",
        blocks: [
          {
            type: "paragraphs",
            items: [
              ["Le store enrouleur extérieur — aussi appelé store screen — est une toile technique enroulée dans un coffre au-dessus de la baie. Elle descend à la verticale, tenue sur les côtés par des coulisses aluminium ou des câbles inox, et s’arrête où vous le décidez."],
              ["Au Maroc, il sert surtout trois situations : la grande baie plein sud ou plein ouest qui chauffe le séjour, la terrasse de villa dont on veut protéger un côté du soleil bas, et le local professionnel — bureau, salle de restaurant, vitrine — qui veut garder la lumière sans la chaleur."],
              ["Ce qui décide n’est pas le modèle. C’est la largeur au tableau, la hauteur sous linteau, la place du coffre, l’arrivée électrique si le store est motorisé, et l’exposition au vent."],
            ],
          },
        ],
      },
      {
        id: "usages",
        heading: "Où le store enrouleur extérieur a du sens",
        blocks: [
          { type: "paragraphs", items: [["Le bon usage suit la baie. Même principe, sollicitations différentes."]] },
          {
            type: "points",
            items: [
              { title: "Villas & terrasses", text: "Baies coulissantes sur terrasse : la chaleur est arrêtée avant la vitre, la vue sur le jardin reste." },
              { title: "Appartements & balcons", text: "Façade ou loggia exposée : un store compact qui n’empiète pas sur le balcon. L’accord du syndic peut être nécessaire selon l’immeuble." },
              { title: "Bureaux & commerces", text: "Baies de bureau, vitrines : moins de chaleur et d’éblouissement, sans fermer la lumière du jour." },
              { title: "Restaurants & cafés", text: "Façade vitrée exposée à l’ouest : la salle reste fraîche, les clients gardent la vue." },
              { title: "Hôtels & riads", text: "Chambres et salons en façade vitrée : le même modèle sur toutes les baies, mêmes hauteurs de coffre, commande compréhensible." },
            ],
          },
        ],
      },
      {
        id: "toiles",
        heading: "Toile screen ou occultante",
        imageId: "store-enrouleur-salon",
        blocks: [
          { type: "paragraphs", items: [["Le tissu règle la vue, la lumière et la chaleur. Trois familles couvrent presque tous les cas."]] },
          {
            type: "comparison",
            ariaLabel: "Toile screen ou occultante : ouverture du tissu et usages",
            rowHeader: "Toile",
            columns: ["Ouverture du tissu", "Ce qu’on garde", "Pour quel usage"],
            rows: [
              { label: "Screen très ouvert (type Soltis 86)", cells: ["environ 14 %", "Vue très nette, plus de lumière, air qui circule", "Séjour, terrasse, pièce de vie qui reste lumineuse"] },
              { label: "Screen standard (type Soltis 92)", cells: ["environ 4 %", "Vue conservée, lumière filtrée, éblouissement et chaleur réduits", "Baie plein sud ou ouest, bureau"] },
              { label: "Occultant (type Soltis Opaque 92)", cells: ["0 %", "Ni vue ni lumière", "Chambre, salle de projection, local sensible"] },
            ],
          },
          {
            type: "fineprint",
            text: "Valeurs typiques du tissu seul, données par le fabricant de toile. Selon lui, jusqu’à 93 % (type 86) et 97 % (type 92) de la chaleur est arrêtée, selon la teinte. Le store fini, lui, dépend du système retenu.",
          },
          { type: "subhead", text: "Teintes de toile et d’armature" },
          {
            type: "points",
            items: [
              { title: "Toile", text: "Blanc, écru, sable, gris, anthracite, noir : des teintes sobres alignées sur la façade. Une toile foncée garde mieux la vue et limite l’éblouissement ; une toile claire reflète davantage la lumière et reste discrète sur un mur blanc. On le vérifie sur échantillon, pas sur un écran." },
              { title: "Armature (coffre, coulisses, barre de charge)", text: "Blanc, ivoire, gris, anthracite ou noir, autres RAL sur demande selon le système." },
            ],
          },
        ],
      },
      {
        id: "composition",
        heading: "Coffre, coulisses et barre de charge",
        blocks: [
          {
            type: "points",
            items: [
              { title: "Coffre aluminium", text: "Il range la toile enroulée. Les tailles courantes vont d’environ 65 à 136 mm selon la hauteur à enrouler. Pose en face, au plafond ou entre tableaux." },
              { title: "Coulisses ou câbles", text: "Coulisses aluminium sur les côtés, ou câbles inox pour une ligne plus fine. Le guidage plaque la toile contre la baie." },
              { title: "Barre de charge", text: "Profilé lesté en bas de toile. Il tend le tissu et ferme le store contre le seuil." },
              { title: "Tube d’enroulement", text: "Aluminium, dimensionné selon la largeur du store." },
              { title: "Finition", text: "Armature thermolaquée, teinte choisie avec la façade et les menuiseries." },
            ],
          },
          { type: "subhead", text: "Repères techniques typiques" },
          {
            type: "comparison",
            ariaLabel: "Repères techniques typiques d’un store enrouleur extérieur",
            rowHeader: "Repère",
            columns: ["Ordre de grandeur typique"],
            rows: [
              { label: "Largeur", cells: ["Jusqu’à environ 3 m en coffre compact ; 4 à 5 m, parfois plus, en grand coffre"] },
              { label: "Hauteur", cells: ["Jusqu’à environ 3 à 4 m en coffre compact ; davantage en grand coffre"] },
              { label: "Coffre", cells: ["Environ 65 à 136 mm de côté selon la hauteur à enrouler"] },
              { label: "Guidage", cells: ["Coulisses aluminium ou câbles inox"] },
              { label: "Toile", cells: ["Micro-perforée (ouverture environ 4 à 14 %) ou occultante (0 %)"] },
              { label: "Manœuvre", cells: ["Manivelle, moteur filaire, radio RTS ou io, moteur à batterie"] },
              { label: "Capteurs", cells: ["Vent, soleil et pluie, selon le moteur"] },
            ],
          },
          {
            type: "note",
            title: "Repères, pas une fiche",
            text: "Ces ordres de grandeur viennent de fiches de fabricants et de poseurs de stores. Largeur maximale, classe de vent, garantie et durée de vie dépendent du système retenu après relevé. Terrastore ne publie pas de chiffre générique.",
          },
        ],
      },
      {
        id: "manoeuvre",
        heading: "Manuel, motorisé ou solaire",
        blocks: [
          {
            type: "points",
            items: [
              { title: "Manivelle ou treuil", text: "Cohérent sur une petite largeur, pour un usage de temps en temps. Rien à brancher." },
              { title: "Moteur filaire", text: "Moteur dans le tube, interrupteur ou télécommande. Prévoir une arrivée 230 V au coffre ou au tableau." },
              { title: "Radio RTS ou io", text: "Télécommande, et commande groupée de plusieurs stores. Le standard io renvoie l’état du store et peut se relier à une box domotique, selon compatibilité (type Somfy)." },
              { title: "Batterie ou solaire", text: "Quand aucun câble n’arrive : moteur à batterie rechargeable, parfois avec panneau solaire, selon le système." },
            ],
          },
          { type: "subhead", text: "Capteurs" },
          {
            type: "paragraphs",
            items: [
              ["Un capteur de vent remonte le store quand les rafales montent. Un capteur de soleil le descend aux heures chaudes. Un capteur de pluie le remonte avant l’averse. Sans capteur, le store reste sous votre responsabilité : on le remonte avant le vent. À prévoir dès l’étude, pas après la pose."],
            ],
          },
        ],
      },
      {
        id: "vent",
        heading: "Le vent décide du guidage",
        blocks: [
          {
            type: "paragraphs",
            items: [
              ["Un store enrouleur à coulisses ou à câbles n’est pas tenu comme un store ZIP. Du moins au plus tenu : câbles, coulisses, puis zip. Plus le store est large et haut, plus la prise au vent augmente."],
              ["Sur un site abrité — loggia, cour, balcon, terrasse protégée — le guidage par coulisses suffit, à condition de remonter la toile quand le vent se lève. Sur un site exposé — front de mer, colline, Essaouira — on oriente vers un ", { href: "/store-zip", label: "store ZIP" }, ". Le choix se fait sur place."],
            ],
          },
        ],
      },
      {
        id: "comparatif",
        heading: "Enrouleur extérieur, store ZIP ou store banne ?",
        blocks: [
          { type: "paragraphs", items: [["Trois stores extérieurs, trois questions différentes. Lecture rapide avant l’étude."]] },
          {
            type: "comparison",
            ariaLabel: "Comparatif : enrouleur extérieur, store ZIP et store banne",
            columns: ["Enrouleur extérieur", "Store ZIP", "Store banne"],
            rows: [
              { label: "Mouvement", cells: ["Descente verticale, guidée par coulisses ou câbles", "Descente verticale, toile verrouillée dans la coulisse par un zip", "Projection horizontale depuis la façade"] },
              { label: "Protège", cells: ["La baie ou la façade vitrée", "La baie ou le côté ouvert d’une pergola", "La terrasse sous la toile"] },
              { label: "Vent", cells: ["Correct sur site abrité ; on remonte au vent", "Le plus tenu des stores guidés", "La toile sortie prend le vent : elle se replie"] },
              { label: "Site type", cells: ["Loggia, balcon, cour, terrasse protégée", "Site exposé, pergola, restaurant", "Façade avec terrasse à ombrer"] },
              { label: "Budget", cells: ["Souvent plus accessible, si le site est abrité", "Plus élevé, tenue au vent supérieure", "Selon projection et largeur"] },
            ],
          },
          {
            type: "paragraphs",
            items: [
              [{ href: "/store-zip", label: "Voir le store ZIP" }],
              [{ href: "/store-banne", label: "Voir le store banne" }],
            ],
          },
          { type: "subhead", text: "Et à l’intérieur ?" },
          {
            type: "paragraphs",
            items: [
              ["Un store extérieur arrête la chaleur avant la vitre. Un store intérieur règle la lumière une fois entrée et traite l’intimité. Sur une grande baie, les deux se complètent. Le détail est sur la page ", { href: "/stores-interieurs", label: "stores intérieurs" }, "."],
            ],
          },
        ],
      },
      {
        id: "etapes",
        heading: "Quatre étapes jusqu’à la pose",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Contact", text: "Ville, photo de la baie ou de la façade, largeur et hauteur approximatives. Le type « Store extérieur » oriente déjà la lecture." },
              { title: "Relevé", text: "Largeur au tableau, hauteur sous linteau, support, place du coffre, arrivée électrique et exposition au vent. On valide le guidage, la toile et la manœuvre." },
              { title: "Fabrication", text: "Coffre, coulisses et toile coupés sur mesure ; moteur et capteurs si retenus." },
              { title: "Pose", text: "Fixation du coffre et des coulisses, réglage de la course, essai de montée et de descente." },
            ],
          },
        ],
      },
      {
        id: "entretien",
        heading: "Entretien",
        blocks: [
          {
            type: "points",
            items: [
              { title: "Nettoyage", text: "Eau tiède, savon doux, éponge ou brosse souple, puis rinçage à l’eau claire. Pas de solvant, pas de jet haute pression." },
              { title: "Séchage", text: "Ne remontez pas une toile détrempée : laissez-la sécher baissée avant de l’enrouler." },
              { title: "Contrôle", text: "Coulisses libres de sable et de poussière, glissement de la barre de charge, fixations du coffre. Un coup d’œil avant la saison chaude." },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "stores-interieurs",
    kind: "product",
    title: "Stores intérieurs au Maroc | Terrastore",
    description:
      "Stores intérieurs au Maroc : enrouleur, vénitien, jour et nuit. Lumière, éblouissement et intimité pour villas, bureaux et hôtels.",
    h1: "Stores intérieurs au Maroc",
    eyebrow: "Lumière",
    lede: "Le store intérieur règle ce que la pièce fait de la lumière déjà entrée : éblouissement sur un écran, nuit dans une chambre, regard depuis la rue, douceur dans un séjour. Enrouleur, vénitien ou jour et nuit ne servent pas le même geste.",
    primaryQuery: "store intérieur Maroc",
    imageId: "store-interior",
    serviceType: "Store intérieur",
    ctaHref: "/contact?projectType=store-interieur",
    heroContactLinks: true,
    ctaTitle: "Décrire la pièce et la baie",
    ctaText: "Pièce, orientation de la fenêtre et photo de la menuiserie. Nous orientons le type de store, pas une collection de tissus.",
    breadcrumbs: [solutions, stores, { name: "Stores intérieurs", href: "/stores-interieurs" }],
    related: [
      { href: "/conseils/choisir-un-store-interieur", label: "Choisir selon la pièce", text: "Chambre, séjour, bureau, salle de réunion." },
      { href: "/stores-exterieurs", label: "Stores extérieurs", text: "Quand il faut arrêter la chaleur avant la vitre." },
      { href: "/store-enrouleur-exterieur", label: "Store enrouleur extérieur", text: "Toile screen devant la baie : la chaleur reste dehors, la vue reste." },
      { href: "/professionnels", label: "Bureaux et hôtels", text: "Répéter une solution sur plusieurs baies." },
    ],
    faqs: [
      { question: "Enrouleur, vénitien ou jour et nuit ?", answer: "L’enrouleur couvre la baie d’un seul geste, en toile tamisante ou plus occultante. Le vénitien oriente les lames et garde une vue filtrée. Le jour et nuit alterne des bandes plus ouvertes et plus fermées pour moduler sans changer de store." },
      { question: "Occultant ou tamisant ?", answer: "Occultant pour dormir ou projeter. Tamisant pour travailler à la lumière du jour sans reflet. Une même villa mélange souvent les deux, pièce par pièce." },
      { question: "Un store intérieur suffit-il contre la chaleur ?", answer: "Rarement sur une baie plein sud ou ouest : le rayonnement est déjà entré quand il atteint la toile. On regarde d’abord un store extérieur — enrouleur ou ZIP — puis un store intérieur pour la nuit, l’éblouissement et l’intimité." },
      { question: "Motorisé à l’intérieur ?", answer: "Utile sur une grande hauteur, une imposte difficile, ou un ensemble de baies que l’on veut commander ensemble. Seulement si le système retenu le prévoit et si l’alimentation est prévue." },
    ],
    sections: [
      {
        id: "types",
        heading: "Trois types, trois gestes",
        imageId: "store-jour-nuit",
        blocks: [
          {
            type: "points",
            items: [
              { title: "Enrouleur", text: "Une toile qui monte et descend. Lecture nette, entretien simple, choix du degré d’ouverture du tissu." },
              { title: "Vénitien", text: "Des lames qui pivotent. On coupe l’éblouissement tout en gardant un filet de vue et de lumière." },
              { title: "Jour et nuit", text: "Des bandes alternées. On passe d’une lumière filtrée à une occultation plus franche sans deuxième rideau." },
            ],
          },
        ],
      },
      {
        id: "pieces",
        heading: "Pièces de villa, bureaux, chambres d’hôtel",
        imageId: "store-venitien",
        blocks: [
          {
            type: "paragraphs",
            items: [
              ["Dans un séjour orienté ouest, l’enrouleur tamisant évite le reflet sur le sol poli en fin de journée. Dans une chambre, on cherche l’occultation du matin, surtout en été quand le soleil se lève tôt. Dans un bureau, le vénitien ou l’enrouleur screen limite le reflet sur l’écran sans éteindre la pièce."],
              ["Pour une chambre d’hôtel ou une salle de réunion, la répétition des baies compte autant que le tissu : mêmes chutes, mêmes hauteurs de coffre, commande compréhensible. Le guide ", { href: "/conseils/choisir-un-store-interieur", label: "store intérieur selon la pièce" }, " détaille ces cas."],
              ["Si la baie chauffe avant même d’être habillée, le store intérieur arrive trop tard pour la thermique. On le couple alors à un ", { href: "/store-zip", label: "store ZIP" }, " ou à un ", { href: "/store-banne", label: "store banne" }, ". Pour arrêter la chaleur avant la vitre, voir le ", { href: "/store-enrouleur-exterieur", label: "store enrouleur extérieur" }, "."],
            ],
          },
        ],
      },
    ],
  },
];
