import type { LocalizedToolItem } from '../types';

export const frTools: Record<string, LocalizedToolItem> = {
  "crop-image": {
    name: "Rogner une image",
    shortName: "Rogner",
    tagline: "Gardez la partie de la photo que vous voulez, avec les poignées, des valeurs en pixels exactes ou des formats prêts à l’emploi.",
    intro:
      "Rogner une image coupe une photo à la zone que vous sélectionnez et n’enregistre que cette zone, en pleine résolution. Utilisez-le pour supprimer des bords vides, cadrer un sujet ou adapter l’image au format d’une publication sur les réseaux sociaux. En plus du rognage libre, vous disposez de formats prédéfinis comme 1:1, 4:5, 9:16 et 16:9, de champs en pixels exacts et d’un mode cercle pour les photos de profil.",
    seoTitle: "Rogner une image en ligne – Gratuit, sans envoi",
    seoDescription:
      "Rognez une image en ligne gratuitement : déplacez le cadre ou saisissez des pixels exacts, formats 1:1, 4:5, 16:9 ou 9:16, export JPG, PNG, WebP ou AVIF.",
    keywords: [
      "rogner une image",
      "recadrer une photo en ligne",
      "rogner une image en carré",
      "recadrer une photo pour instagram",
      "rogner une image en 16:9",
      "rogner une image en rond",
      "recadrer une image sans perte de qualité",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo",
        description:
          "Déposez une image dans la zone d’import, cliquez pour choisir un fichier ou collez-la avec Ctrl+V. Les fichiers JPG, PNG, WebP, AVIF, GIF et HEIC d’iPhone sont pris en charge.",
      },
      {
        title: "Sélectionnez la zone à garder",
        description:
          "Déplacez le cadre et ses poignées sur l’aperçu, ou cliquez sur un format comme Carré 1:1, Story 9:16 ou un format de réseau social. Pour un résultat précis, saisissez le décalage X, le décalage Y, la largeur et la hauteur en pixels.",
      },
      {
        title: "Choisissez la forme et le format",
        description:
          "Passez en mode Cercle pour un rognage rond. Le format d’origine est conservé par défaut, ou vous pouvez choisir JPG, PNG, WebP ou AVIF sous Enregistrer en.",
      },
      {
        title: "Téléchargez l’image rognée",
        description:
          "Cliquez sur Télécharger pour enregistrer uniquement la zone sélectionnée en pleine résolution, ou copiez-la dans le presse-papiers.",
      },
    ],
    features: [
      {
        title: "Formats et tailles pour les réseaux sociaux",
        description:
          "Original, 1:1, 4:3, 16:9, 9:16, 2:3, 3:2 et 21:9, ainsi que les formats portrait Instagram (4:5), Reels et TikTok, miniatures YouTube et épingles Pinterest.",
      },
      {
        title: "Valeurs au pixel près",
        description:
          "Saisissez le décalage, la largeur et la hauteur en pixels, verrouillez les proportions si besoin et voyez la taille finale avant d’enregistrer.",
      },
      {
        title: "Rognage en cercle pour les avatars",
        description:
          "Le mode cercle verrouille le cadre en carré et découpe une image ronde. Enregistrez en PNG ou WebP pour garder les coins transparents.",
      },
      {
        title: "Découpé à partir des pixels d’origine",
        description:
          "L’aperçu peut être réduit pour aller plus vite, mais le fichier téléchargé est découpé dans la photo en pleine résolution, sur votre appareil. Rien n’est envoyé.",
      },
    ],
    faqs: [
      {
        question: "Le rognage réduit-il la qualité de l’image ?",
        answer:
          "Le rognage supprime seulement les pixels hors du cadre ; le reste reste net. Si vous enregistrez en JPG, WebP ou AVIF, l’image est de nouveau compressée : utilisez une qualité de 90 % ou plus, ou enregistrez en PNG, pour rester proche de l’original.",
      },
      {
        question: "Comment rogner une photo en carré pour Instagram ?",
        answer:
          "Cliquez sur Carré 1:1 ou Instagram (1:1) et placez le cadre sur la partie à garder. Pour une publication portrait plus haute, utilisez plutôt le format portrait (4:5).",
      },
      {
        question: "Comment créer une photo de profil ronde ?",
        answer:
          "Choisissez le mode Cercle, placez le cercle sur le visage et enregistrez en PNG ou WebP. Le JPG ne gère pas la transparence : la zone hors du cercle serait remplie de blanc.",
      },
      {
        question: "Puis-je rogner une photo HEIC d’iPhone ?",
        answer:
          "Oui. Le fichier HEIC est converti dans votre navigateur à l’ouverture. Le résultat est enregistré en JPG par défaut, et vous pouvez choisir PNG, WebP ou AVIF.",
      },
      {
        question: "Les données EXIF de la photo sont-elles conservées après le rognage ?",
        answer:
          "Non. Le nouveau fichier est créé uniquement à partir des pixels de l’image : les informations de l’appareil photo et la position GPS de l’original n’y sont pas copiées.",
      },
      {
        question: "Puis-je rogner un GIF animé ?",
        answer:
          "Vous pouvez ouvrir un GIF, mais le résultat est une seule image fixe, car les fichiers JPG, PNG, WebP et AVIF sont enregistrés ici sans animation.",
      },
    ],
  },
  "resize-image": {
    name: "Redimensionner une image",
    shortName: "Redimensionner",
    tagline: "Modifiez la largeur et la hauteur d’une image en pixels ou en pourcentage, avec ou sans conserver les proportions.",
    intro:
      "Redimensionner une image modifie les dimensions en pixels d’une photo ou d’un graphique. Utilisez-le pour réduire une grande photo d’appareil afin de l’envoyer par e-mail ou de la publier sur un site, ou pour obtenir une taille précise comme 1080 × 1080. Vous pouvez saisir une largeur et une hauteur, ou appliquer un pourcentage de 10 % à 300 %, et l’option Ne pas agrandir évite d’agrandir une image par erreur.",
    seoTitle: "Redimensionner une image – En pixels ou en %",
    seoDescription:
      "Redimensionnez une image en ligne gratuitement : largeur et hauteur en pixels ou en pourcentage, proportions conservées, export JPG, PNG, WebP ou AVIF.",
    keywords: [
      "redimensionner une image",
      "redimensionner une image en ligne",
      "changer la taille d’une image en pixels",
      "redimensionner une photo sans perte de qualité",
      "redimensionner une image en 1080x1080",
      "réduire la taille d’une image",
      "redimensionner une image en pourcentage",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre image",
        description: "Déposez, choisissez ou collez (Ctrl+V) une image JPG, PNG, WebP, AVIF ou HEIC d’iPhone.",
      },
      {
        title: "Indiquez la nouvelle taille",
        description:
          "En mode Pixels, saisissez une largeur ou une hauteur ; si Conserver les proportions est activé, l’autre côté se met à jour tout seul. En mode Pourcentage, utilisez le curseur ou les boutons de 25 % à 200 %.",
      },
      {
        title: "Choisissez le format du fichier",
        description:
          "Le format d’origine est conservé par défaut. Vous pouvez choisir JPG, PNG, WebP ou AVIF et régler la qualité pour JPG, WebP et AVIF.",
      },
      {
        title: "Téléchargez le résultat",
        description:
          "Cliquez sur Télécharger pour enregistrer l’image redimensionnée, ou envoyez-la vers Compresser si vous voulez aussi un fichier plus léger.",
      },
    ],
    features: [
      {
        title: "En pixels ou en pourcentage",
        description: "Saisissez des dimensions exactes jusqu’à 10 000 pixels, ou redimensionnez toute l’image de 10 % à 300 %.",
      },
      {
        title: "Proportions verrouillées",
        description:
          "Gardez les proportions d’origine pour que l’image ne soit pas déformée, ou déverrouillez-les pour régler la largeur et la hauteur séparément.",
      },
      {
        title: "Pas d’agrandissement involontaire",
        description:
          "La taille est limitée aux dimensions d’origine : une petite image n’est jamais agrandie et rendue floue par accident.",
      },
      {
        title: "Garde votre type de fichier",
        description: "Un JPG reste un JPG et un PNG reste un PNG, sauf si vous choisissez un autre format.",
      },
    ],
    faqs: [
      {
        question: "Comment redimensionner une image sans perte de qualité ?",
        answer:
          "Réduire une image la garde nette. L’agrandir au-delà de sa taille d’origine ne peut pas ajouter de détails, elle paraîtra donc plus floue ; activez Ne pas agrandir pour l’éviter. Enregistrez en PNG, ou utilisez une qualité de 90 % ou plus pour JPG et WebP.",
      },
      {
        question: "Redimensionner réduit-il le poids du fichier ?",
        answer:
          "En général, oui. Diviser la largeur et la hauteur par deux laisse environ un quart des pixels, donc le fichier devient bien plus léger. Pour un fichier encore plus petit, compressez ensuite le résultat.",
      },
      {
        question: "Puis-je redimensionner à une taille exacte comme 1080 × 1080 ?",
        answer:
          "Oui. Désactivez Conserver les proportions et saisissez les deux valeurs. Si l’original n’est pas carré, il sera déformé : rognez-le d’abord en 1:1, puis redimensionnez-le.",
      },
      {
        question: "Puis-je redimensionner plusieurs images à la fois ?",
        answer:
          "Cette page redimensionne une image à la fois. Pour redimensionner jusqu’à 50 images en une seule fois et les télécharger dans un ZIP, utilisez le Redimensionneur d’images par lot.",
      },
      {
        question: "Puis-je redimensionner les photos de mon iPhone ?",
        answer:
          "Oui. Les photos HEIC sont converties dans votre navigateur et l’image redimensionnée est enregistrée en JPG par défaut.",
      },
    ],
  },
  "compress-image": {
    name: "Compresser une image",
    shortName: "Compresser",
    tagline: "Allégez un fichier image en choisissant un format et une qualité, et voyez la nouvelle taille avant de télécharger.",
    intro:
      "Compresser une image réduit le poids d’une photo pour qu’elle se charge plus vite sur un site ou respecte la limite d’un e-mail ou d’un formulaire d’envoi. L’image est enregistrée de nouveau dans son format d’origine (par défaut) ou en WebP, AVIF, JPG ou PNG à la qualité choisie, et la taille estimée ainsi que le pourcentage gagné s’affichent pendant que vous déplacez le curseur. Le mode Taille du fichier règle la qualité pour vous quand vous devez rester sous une limite comme 100 KB.",
    seoTitle: "Compresser une image en ligne – Réduire le poids",
    seoDescription:
      "Compressez une image en ligne gratuitement : WebP, AVIF, JPG ou PNG, qualité ou taille cible en KB, gain affiché avant le téléchargement. Sans envoi.",
    keywords: [
      "compresser une image",
      "réduire le poids d’une image",
      "compresser un jpg",
      "compresser une image à 100 ko",
      "compresseur d’image en ligne",
      "compresser une photo pour un e-mail",
      "compresser un png",
      "convertir et compresser en webp",
    ],
    howToSteps: [
      {
        title: "Ajoutez une image",
        description: "Déposez, choisissez ou collez une image JPG, PNG, WebP ou HEIC d’iPhone.",
      },
      {
        title: "Choisissez le format de sortie",
        description:
          "Le format de votre fichier est sélectionné par défaut. WebP est généralement plus léger. AVIF donne en général les fichiers les plus légers mais met plus de temps à encoder, JPG s’ouvre partout, et PNG est sans perte, donc c’est lui qui fait gagner le moins de place.",
      },
      {
        title: "Réglez la qualité ou une taille cible",
        description:
          "Déplacez le curseur de qualité et suivez l’estimation de taille, ou passez en mode Taille du fichier et saisissez une taille en KB, ou cliquez sur 50, 100, 200 ou 500 KB.",
      },
      {
        title: "Vérifiez et téléchargez",
        description: "Regardez l’aperçu et le pourcentage gagné, puis cliquez sur Télécharger.",
      },
    ],
    features: [
      {
        title: "Estimation de la taille en direct",
        description:
          "La nouvelle taille et le pourcentage gagné se mettent à jour quand vous changez les réglages, et un avertissement s’affiche si le résultat est plus lourd que l’original.",
      },
      {
        title: "AVIF, WebP, JPG et PNG",
        description:
          "Quatre formats de sortie, dont AVIF, encodé directement dans votre navigateur grâce à un encodeur WebAssembly.",
      },
      {
        title: "Mode taille cible",
        description:
          "Saisissez une taille en KB et l’outil choisit la qualité adaptée. C’est une estimation : vérifiez la taille affichée avant de télécharger.",
      },
      {
        title: "Les dimensions ne changent pas",
        description:
          "La compression garde la largeur et la hauteur. Pour un fichier beaucoup plus léger, redimensionnez d’abord l’image, puis compressez-la.",
      },
    ],
    faqs: [
      {
        question: "De combien mon image va-t-elle s’alléger ?",
        answer:
          "Cela dépend de l’image. Les grandes photos d’appareil s’allègent souvent beaucoup en WebP ou AVIF entre 70 % et 85 % de qualité, alors que les petits graphiques ou les fichiers déjà compressés gagnent parfois très peu. L’estimation en direct montre le résultat avant le téléchargement.",
      },
      {
        question: "Quel format donne le fichier le plus léger : AVIF, WebP ou JPG ?",
        answer:
          "À qualité visuelle comparable, AVIF est généralement le plus léger, suivi de WebP puis de JPG. AVIF met plus de temps à encoder dans le navigateur, surtout pour les grandes photos, et certains anciens logiciels ne savent pas l’ouvrir.",
      },
      {
        question: "Comment compresser une image à 100 KB ?",
        answer:
          "Choisissez Taille du fichier et cliquez sur 100 KB. Si la taille affichée dépasse encore 100 KB, baissez un peu la qualité, ou réduisez d’abord les dimensions avec Redimensionner une image.",
      },
      {
        question: "La compression va-t-elle dégrader ma photo ?",
        answer:
          "WebP, AVIF et JPG suppriment des détails peu visibles. Entre 75 % et 90 % de qualité, la plupart des photos semblent identiques à taille d’affichage normale ; des réglages très bas provoquent du flou et des blocs.",
      },
      {
        question: "Pourquoi le fichier compressé est-il plus lourd que l’original ?",
        answer:
          "Cela arrive quand l’original était déjà bien optimisé, ou quand une photo est enregistrée en PNG. Essayez WebP ou AVIF, ou une qualité plus basse.",
      },
      {
        question: "Les données EXIF sont-elles supprimées lors de la compression ?",
        answer:
          "Oui. Le nouveau fichier est créé à partir des pixels de l’image : les informations de l’appareil photo et la position GPS n’y figurent pas.",
      },
    ],
  },
  "rotate-image": {
    name: "Faire pivoter une image",
    shortName: "Pivoter",
    tagline: "Faites pivoter une image de 90°, 180° ou de n’importe quel angle entre -180° et 180°, puis enregistrez-la au format voulu.",
    intro:
      "Faire pivoter une image corrige les photos qui s’affichent sur le côté ou à l’envers, et redresse celles qui sont légèrement penchées. Utilisez les boutons 90° pour une rotation rapide, ou le curseur Angle personnalisé pour les petites corrections. Si l’angle n’est pas un multiple de 90°, la zone de l’image s’agrandit pour contenir toute l’image pivotée : aucun coin n’est coupé.",
    seoTitle: "Faire pivoter une image – 90°, 180° ou tout angle",
    seoDescription:
      "Faites pivoter une image en ligne gratuitement : 90° à gauche ou à droite, 180° ou angle libre pour la redresser. Export JPG, PNG, WebP ou AVIF.",
    keywords: [
      "faire pivoter une image",
      "pivoter une photo en ligne",
      "tourner une image de 90 degrés",
      "tourner une photo",
      "redresser une photo",
      "pivoter un jpg",
      "faire pivoter une image d’un angle précis",
    ],
    howToSteps: [
      {
        title: "Ouvrez l’image",
        description: "Déposez, choisissez ou collez une image JPG, PNG, WebP ou HEIC d’iPhone.",
      },
      {
        title: "Faites-la pivoter",
        description:
          "Cliquez sur +90° pour tourner dans le sens des aiguilles d’une montre, sur -90° pour tourner dans l’autre sens, ou sur 180° pour la mettre à l’envers. Pour une petite correction, déplacez le curseur Angle personnalisé.",
      },
      {
        title: "Choisissez le format",
        description:
          "Le format d’origine est conservé par défaut. Après un angle personnalisé, PNG, WebP et AVIF gardent les nouveaux coins transparents, tandis que JPG les remplit de blanc.",
      },
      {
        title: "Téléchargez",
        description: "Cliquez sur Télécharger pour enregistrer l’image pivotée, ou copiez-la dans le presse-papiers.",
      },
    ],
    features: [
      {
        title: "Rotations rapides de 90° et 180°",
        description: "Corrigez en un clic une photo sur le côté ou à l’envers, et utilisez Réinitialiser pour revenir au départ.",
      },
      {
        title: "N’importe quel angle",
        description: "Redressez un horizon ou un document penché avec le curseur, degré par degré, de -180° à 180°.",
      },
      {
        title: "Rien n’est coupé",
        description: "Pour les angles personnalisés, la zone de sortie est agrandie pour contenir toute l’image pivotée.",
      },
      {
        title: "Compatible avec les photos d’iPhone",
        description: "Les photos HEIC sont converties dans votre navigateur : inutile de les convertir avant.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi ma photo s’affiche-t-elle sur le côté dans certaines applications ?",
        answer:
          "Les téléphones enregistrent souvent l’image dans un seul sens et ajoutent une indication de rotation dans les données EXIF, que certaines applications ignorent. Le fichier téléchargé ici a les pixels réellement tournés, sans indication de rotation : il s’affiche de la même façon partout.",
      },
      {
        question: "Faire pivoter une image réduit-il sa qualité ?",
        answer:
          "Une rotation de 90° ou 180° déplace les pixels sans les modifier. Les autres angles obligent à recalculer les pixels, ce qui adoucit très légèrement l’image. L’enregistrement en JPG, WebP ou AVIF la compresse aussi de nouveau, ce que le PNG évite.",
      },
      {
        question: "Que contiennent les coins après une rotation personnalisée ?",
        answer:
          "La zone de l’image s’agrandit pour contenir l’image tournée. En PNG, WebP et AVIF, les nouveaux coins sont transparents ; en JPG, ils sont blancs.",
      },
      {
        question: "Puis-je faire pivoter une photo HEIC d’iPhone ?",
        answer:
          "Oui. La photo est convertie dans votre navigateur et la version pivotée est enregistrée en JPG, sauf si vous choisissez un autre format.",
      },
    ],
  },
  "flip-image": {
    name: "Retourner une image",
    shortName: "Retourner",
    tagline: "Créez un effet miroir horizontal ou vertical, par exemple pour corriger un selfie inversé ou un texte à l’envers.",
    intro:
      "Retourner une image crée une copie en miroir d’une photo. Un retournement horizontal inverse la gauche et la droite, ce qui corrige les selfies pris avec la caméra frontale où le texte apparaît à l’envers. Un retournement vertical met l’image tête en bas, comme un reflet dans l’eau, et combiner les deux donne le même résultat qu’une rotation de 180°.",
    seoTitle: "Retourner une image – Miroir horizontal ou vertical",
    seoDescription:
      "Retournez une image en ligne gratuitement : miroir horizontal ou vertical pour corriger un selfie ou un texte inversé. Export JPG, PNG, WebP ou AVIF.",
    keywords: [
      "retourner une image",
      "image miroir en ligne",
      "retourner une photo horizontalement",
      "retourner une image verticalement",
      "inverser un selfie",
      "inverser une image gauche droite",
      "effet miroir photo",
    ],
    howToSteps: [
      {
        title: "Ouvrez l’image",
        description: "Déposez, choisissez ou collez une image JPG, PNG, WebP ou HEIC d’iPhone.",
      },
      {
        title: "Choisissez le sens",
        description:
          "Cliquez sur Horizontal pour inverser la gauche et la droite, ou sur Vertical pour mettre l’image à l’envers. Cliquez de nouveau sur un bouton pour annuler, ou utilisez Les deux ou Réinitialiser.",
      },
      {
        title: "Choisissez le format",
        description: "Le format d’origine est conservé par défaut, ou vous pouvez enregistrer en JPG, PNG, WebP ou AVIF.",
      },
      {
        title: "Téléchargez",
        description: "Cliquez sur Télécharger pour enregistrer l’image en miroir, ou copiez-la dans le presse-papiers.",
      },
    ],
    features: [
      {
        title: "Miroir horizontal et vertical",
        description: "Retournez dans un sens ou dans les deux, et voyez immédiatement le résultat dans l’aperçu.",
      },
      {
        title: "Les pixels ne sont pas modifiés",
        description: "Un retournement déplace seulement les pixels. Enregistrez en PNG pour garder chaque pixel exactement tel quel.",
      },
      {
        title: "Garde votre format",
        description: "Par défaut, un JPG est enregistré en JPG et un PNG en PNG : vous récupérez le même type de fichier.",
      },
      {
        title: "Traité dans votre navigateur",
        description: "L’image est retournée sur votre appareil et n’est jamais envoyée sur un serveur.",
      },
    ],
    faqs: [
      {
        question: "Quelle est la différence entre retourner et faire pivoter ?",
        answer:
          "Retourner crée une image miroir : le texte se lit à l’envers. Faire pivoter tourne toute l’image autour de son centre, et le texte reste lisible.",
      },
      {
        question: "Comment corriger un selfie inversé ?",
        answer:
          "Beaucoup de caméras frontales enregistrent les selfies en miroir. Ouvrez la photo, cliquez sur Horizontal et téléchargez-la : le texte en arrière-plan se lit de nouveau correctement.",
      },
      {
        question: "Retourner une image réduit-il sa qualité ?",
        answer:
          "Le retournement lui-même ne modifie aucun pixel. Si vous enregistrez en JPG, WebP ou AVIF, l’image est de nouveau compressée : utilisez une qualité élevée ou le PNG.",
      },
      {
        question: "Puis-je retourner une image dans les deux sens à la fois ?",
        answer:
          "Oui. Les deux applique un miroir horizontal et vertical, ce qui revient à faire pivoter l’image de 180°.",
      },
    ],
  },
  "convert-image": {
    name: "Convertisseur d’image universel",
    shortName: "Convertisseur",
    tagline: "Convertissez des images JPG, PNG, WebP, AVIF, GIF, BMP, SVG ou HEIC d’iPhone en JPG, PNG, WebP ou AVIF.",
    intro:
      "Le convertisseur d’image universel change le format d’un fichier image. Il ouvre toute image que votre navigateur sait afficher, comme JPG, PNG, WebP, AVIF, GIF, BMP et SVG, ainsi que les photos HEIC d’iPhone, et l’enregistre en JPG, PNG, WebP ou AVIF. Les photos JPG et HEIC sont réglées sur WebP par défaut et les autres images sur PNG, mais vous pouvez choisir l’un des quatre formats.",
    seoTitle: "Convertisseur d’image – JPG, PNG, WebP, AVIF, HEIC",
    seoDescription:
      "Convertisseur d’image gratuit dans votre navigateur : HEIC, PNG, JPG, WebP, GIF, BMP ou SVG en JPG, PNG, WebP ou AVIF, qualité réglable. Sans envoi.",
    keywords: [
      "convertisseur d’image",
      "convertir une image en jpg",
      "convertir heic en jpg",
      "convertir une image en webp",
      "convertir une image en avif",
      "convertir gif en png",
      "convertir bmp en jpg",
      "convertir le format d’une image en ligne",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre image",
        description: "Déposez, choisissez ou collez une image dans un format que votre navigateur sait ouvrir, ou une photo HEIC d’iPhone.",
      },
      {
        title: "Choisissez le format de sortie",
        description: "Sous Enregistrer en, sélectionnez JPG, PNG, WebP ou AVIF.",
      },
      {
        title: "Réglez la qualité et le fond",
        description:
          "Pour JPG, WebP et AVIF, réglez la qualité. Si l’image a des zones transparentes et que vous avez choisi JPG, choisissez la couleur qui les remplit.",
      },
      {
        title: "Téléchargez le fichier converti",
        description: "Cliquez sur Télécharger. L’AVIF peut prendre quelques secondes pour les grandes photos, car il est encodé dans votre navigateur.",
      },
    ],
    features: [
      {
        title: "De nombreux formats d’entrée",
        description: "Ouvre JPG, PNG, WebP, AVIF, GIF, BMP, SVG et les autres formats pris en charge par votre navigateur, ainsi que HEIC et HEIF.",
      },
      {
        title: "Quatre formats modernes en sortie",
        description: "Enregistrez en JPG, PNG, WebP ou AVIF. L’AVIF est encodé sur votre appareil avec un encodeur WebAssembly.",
      },
      {
        title: "Transparence bien gérée",
        description: "PNG, WebP et AVIF gardent les zones transparentes. Pour le JPG, vous choisissez la couleur qui les remplace.",
      },
      {
        title: "Contrôle de la qualité",
        description: "Réglez la qualité de 10 % à 100 % pour les formats avec perte, afin d’équilibrer poids et détails.",
      },
    ],
    faqs: [
      {
        question: "Comment convertir un HEIC en JPG ?",
        answer:
          "Ouvrez la photo HEIC, sélectionnez JPG sous Enregistrer en et cliquez sur Télécharger. La conversion se fait dans votre navigateur : la photo n’est envoyée nulle part.",
      },
      {
        question: "Quel format choisir ?",
        answer:
          "JPG pour les photos qui doivent s’ouvrir partout, PNG pour les captures d’écran, logos et graphiques aux bords nets ou avec transparence, WebP pour des images web plus légères, et AVIF pour les fichiers les plus légers dans les navigateurs récents.",
      },
      {
        question: "Puis-je convertir en GIF, BMP ou SVG ?",
        answer:
          "Non. Ces formats peuvent être ouverts, mais la sortie est toujours en JPG, PNG, WebP ou AVIF. Un GIF animé devient une seule image fixe.",
      },
      {
        question: "Mon fond transparent sera-t-il conservé ?",
        answer:
          "Oui, si vous enregistrez en PNG, WebP ou AVIF. Le JPG ne gère pas la transparence : les zones transparentes sont remplies avec la couleur choisie.",
      },
      {
        question: "La conversion est-elle sans perte ?",
        answer:
          "L’enregistrement en PNG est sans perte. JPG, WebP et AVIF sont des formats avec perte : une qualité plus élevée garde plus de détails mais donne un fichier plus lourd.",
      },
    ],
  },
  "jpg-to-png": {
    name: "JPG en PNG",
    shortName: "JPG → PNG",
    tagline: "Transformez une photo JPG en fichier PNG qui ne perdra plus de qualité quand vous la modifierez et l’enregistrerez de nouveau.",
    intro:
      "JPG en PNG convertit une image JPEG au format PNG. Le PNG utilise une compression sans perte : l’image ne perd plus de qualité à chaque modification et enregistrement, ce qui est utile pour les captures d’écran, les graphiques et les fichiers que vous comptez retravailler. Le PNG a exactement les mêmes pixels et les mêmes dimensions que votre JPG, mais le fichier est généralement plus lourd.",
    seoTitle: "Convertir JPG en PNG – Gratuit, dans le navigateur",
    seoDescription:
      "Convertissez un JPG en PNG gratuitement : un PNG sans perte, avec les mêmes pixels et dimensions que votre JPEG, créé dans votre navigateur. Sans envoi.",
    keywords: [
      "convertir jpg en png",
      "jpg en png",
      "jpeg en png",
      "convertisseur jpg en png",
      "transformer un jpg en png",
      "enregistrer un jpg en png",
    ],
    howToSteps: [
      {
        title: "Ouvrez un JPG",
        description: "Déposez un fichier JPG ou JPEG dans la zone d’import, cliquez pour en choisir un ou collez-le avec Ctrl+V.",
      },
      {
        title: "Vérifiez l’aperçu",
        description: "La sortie est toujours en PNG : il n’y a aucun réglage à modifier. Les dimensions restent les mêmes.",
      },
      {
        title: "Téléchargez le PNG",
        description: "Cliquez sur Télécharger PNG, ou envoyez l’image vers un autre outil, comme Redimensionner, avec les boutons Étape suivante.",
      },
    ],
    features: [
      {
        title: "Copie exacte des pixels",
        description: "Chaque pixel du JPG est stocké dans le PNG sans nouvelle perte due à la compression.",
      },
      {
        title: "Idéal pour les retouches répétées",
        description: "Un PNG peut être modifié et enregistré de nombreuses fois sans nouveaux défauts de compression.",
      },
      {
        title: "Mêmes dimensions",
        description: "Le PNG a la même largeur et la même hauteur que le JPG d’origine.",
      },
      {
        title: "Aucun envoi",
        description: "Le fichier est converti dans l’onglet de votre navigateur et reste sur votre appareil.",
      },
    ],
    faqs: [
      {
        question: "Convertir un JPG en PNG améliore-t-il la qualité ?",
        answer:
          "Non. Le PNG garde l’image exactement telle qu’elle est, mais il ne peut pas récupérer les détails déjà supprimés par la compression JPEG.",
      },
      {
        question: "La conversion en PNG rend-elle le fond transparent ?",
        answer:
          "Non. Un JPG n’a pas de transparence : le PNG garde le même fond uni. Pour supprimer le fond, utilisez l’outil Supprimer l’arrière-plan.",
      },
      {
        question: "Pourquoi le PNG est-il plus lourd que le JPG ?",
        answer:
          "Le PNG stocke chaque pixel sans compression avec perte, alors que le JPG supprime les détails fins pour gagner de la place. Les photos enregistrées en PNG sont souvent plusieurs fois plus lourdes.",
      },
      {
        question: "Puis-je convertir plusieurs JPG en PNG à la fois ?",
        answer:
          "Oui. Choisissez ou déposez jusqu’à 50 JPG : ils sont convertis l’un après l’autre, et vous pouvez télécharger chaque PNG ou tous dans un seul ZIP.",
      },
      {
        question: "Les données EXIF du JPG sont-elles conservées ?",
        answer:
          "Non. Le PNG est créé uniquement à partir des pixels : les informations de l’appareil photo et la position GPS ne sont pas copiées.",
      },
    ],
  },
  "png-to-jpg": {
    name: "PNG en JPG",
    shortName: "PNG → JPG",
    tagline: "Convertissez un PNG en fichier JPG plus léger et choisissez la couleur qui remplace les zones transparentes.",
    intro:
      "PNG en JPG transforme une image PNG en JPEG, généralement bien plus léger pour les photos et accepté par presque tous les sites et applications. Le JPEG ne gère pas la transparence : vous choisissez le blanc, le noir ou une couleur personnalisée pour remplir les zones transparentes. Vous pouvez aussi régler la qualité du JPG de 10 % à 100 %.",
    seoTitle: "Convertir PNG en JPG – Choix de la couleur de fond",
    seoDescription:
      "Convertissez un PNG en JPG gratuitement : fond blanc, noir ou personnalisé pour les zones transparentes, qualité réglable. Dans votre navigateur, sans envoi.",
    keywords: [
      "convertir png en jpg",
      "png en jpg",
      "png en jpeg",
      "png en jpg fond blanc",
      "convertisseur png en jpg",
      "réduire le poids d’un png",
    ],
    howToSteps: [
      {
        title: "Ouvrez un PNG",
        description: "Déposez un fichier PNG dans la zone d’import, cliquez pour en choisir un ou collez-le avec Ctrl+V.",
      },
      {
        title: "Choisissez la couleur de fond",
        description: "Choisissez Blanc, Noir ou n’importe quelle couleur avec le sélecteur. Elle remplit toutes les zones transparentes.",
      },
      {
        title: "Réglez la qualité",
        description: "85 % est un bon réglage par défaut. Utilisez une valeur plus élevée pour les images avec du texte ou des traits fins.",
      },
      {
        title: "Téléchargez le JPG",
        description: "Cliquez sur Télécharger JPG pour enregistrer le fichier converti.",
      },
    ],
    features: [
      {
        title: "La couleur de fond de votre choix",
        description: "Les pixels transparents et semi-transparents sont fondus sur du blanc, du noir ou une couleur personnalisée.",
      },
      {
        title: "Qualité réglable",
        description: "Choisissez de 10 % à 100 % pour équilibrer le poids du fichier et les détails.",
      },
      {
        title: "Des photos plus légères",
        description: "Les photos et les captures d’écran détaillées sont généralement bien plus légères en JPG qu’en PNG.",
      },
      {
        title: "Mêmes dimensions",
        description: "Le JPG garde exactement la largeur et la hauteur du PNG.",
      },
    ],
    faqs: [
      {
        question: "Que devient le fond transparent ?",
        answer:
          "Le JPG ne gère pas la transparence : les pixels transparents et semi-transparents sont fondus sur la couleur de fond choisie. Le blanc est sélectionné par défaut.",
      },
      {
        question: "Le JPG sera-t-il plus léger que le PNG ?",
        answer:
          "Pour les photos et les images riches en couleurs, généralement oui, souvent bien plus léger. Pour les graphiques simples avec peu de couleurs, le PNG est parfois déjà léger, et le JPG peut même être plus lourd.",
      },
      {
        question: "Quelle qualité choisir ?",
        answer:
          "85 %, la valeur par défaut, convient à la plupart des photos. Utilisez 90 % à 100 % pour les images avec du texte ou des détails fins, et des valeurs plus basses quand le poids compte plus que les détails.",
      },
      {
        question: "Pourquoi le texte est-il flou dans mon JPG ?",
        answer:
          "La compression JPEG peut adoucir les bords et ajouter de petites taches autour du texte et des traits nets. Augmentez la qualité, ou gardez les logos et les captures d’écran en PNG ou WebP.",
      },
    ],
  },
  "jpg-to-webp": {
    name: "JPG en WebP",
    shortName: "JPG → WebP",
    tagline: "Convertissez vos photos JPG en WebP pour des images plus légères et des pages web plus rapides.",
    intro:
      "JPG en WebP convertit vos photos JPEG au format WebP, que tous les principaux navigateurs actuels savent afficher. À qualité visuelle comparable, un fichier WebP est généralement plus léger que la même image en JPG, donc les pages qui l’utilisent se chargent plus vite. Vous réglez la qualité avec un curseur de 10 % à 100 %, et l’image garde ses dimensions d’origine.",
    seoTitle: "Convertir JPG en WebP – Images web plus légères",
    seoDescription:
      "Convertissez un JPG en WebP gratuitement : des images plus légères pour un site plus rapide, qualité de 10 % à 100 %, taille d’origine conservée. Sans envoi.",
    keywords: [
      "convertir jpg en webp",
      "jpg en webp",
      "jpeg en webp",
      "convertisseur jpg en webp",
      "convertir des photos en webp pour un site",
      "convertisseur d’image webp",
    ],
    howToSteps: [
      {
        title: "Ouvrez un JPG",
        description: "Déposez une photo JPG ou JPEG dans la zone d’import, cliquez pour en choisir une ou collez-la avec Ctrl+V.",
      },
      {
        title: "Réglez la qualité",
        description: "Commencez vers 80 %. Une valeur plus élevée garde plus de détails ; une valeur plus basse donne des fichiers plus légers.",
      },
      {
        title: "Téléchargez le WebP",
        description: "Cliquez sur Télécharger WebP et comparez le poids du nouveau fichier avec l’original.",
      },
    ],
    features: [
      {
        title: "Plus léger à qualité comparable",
        description: "Pour une photo d’aspect identique, le WebP demande généralement moins d’octets que le JPG.",
      },
      {
        title: "Curseur de qualité",
        description: "Choisissez une qualité de 10 % à 100 % selon la vitesse de votre page et le niveau de détail voulu.",
      },
      {
        title: "Dimensions d’origine",
        description: "La photo est convertie sans changer sa largeur ni sa hauteur.",
      },
      {
        title: "Converti sur votre appareil",
        description: "Votre photo est traitée dans le navigateur et n’est pas envoyée.",
      },
    ],
    faqs: [
      {
        question: "Le WebP est-il meilleur que le JPG ?",
        answer:
          "Pour un site web, le WebP donne généralement des fichiers plus légers à qualité visuelle égale et peut aussi gérer la transparence. Le JPG reste accepté par davantage d’anciens logiciels, d’imprimantes et de formulaires d’envoi.",
      },
      {
        question: "Tous les navigateurs prennent-ils en charge le WebP ?",
        answer:
          "Les versions actuelles de Chrome, Edge, Firefox et Safari affichent les images WebP. Certaines anciennes applications et certains anciens systèmes ne savent pas les ouvrir.",
      },
      {
        question: "Pourquoi ai-je obtenu un PNG au lieu d’un WebP ?",
        answer:
          "Certains navigateurs, dont certaines versions de Safari, savent afficher le WebP mais pas en créer. Dans ce cas, l’outil vous prévient et enregistre un PNG ; utilisez Chrome, Edge ou Firefox pour obtenir un fichier WebP.",
      },
      {
        question: "Comment voir le poids du fichier avant de le télécharger ?",
        answer:
          "Ce convertisseur n’affiche pas d’estimation de taille. Compresser une image, avec WebP sélectionné, affiche la taille prévue et le pourcentage gagné pendant que vous réglez la qualité.",
      },
    ],
  },
  "png-to-webp": {
    name: "PNG en WebP",
    shortName: "PNG → WebP",
    tagline: "Convertissez vos images PNG en WebP en gardant les fonds transparents, avec un fichier généralement bien plus léger.",
    intro:
      "PNG en WebP convertit des fichiers PNG, comme des captures d’écran, des logos et des graphiques, au format WebP. Le WebP gère la transparence : les zones transparentes le restent après la conversion. Le résultat est généralement bien plus léger que le PNG, et un curseur de qualité vous permet de garder le texte et les traits fins bien nets.",
    seoTitle: "Convertir PNG en WebP – Transparence conservée",
    seoDescription:
      "Convertissez un PNG en WebP gratuitement : fond transparent conservé, fichier généralement bien plus léger et qualité réglable. Dans votre navigateur.",
    keywords: [
      "convertir png en webp",
      "png en webp",
      "png en webp transparent",
      "convertisseur png en webp",
      "réduire le poids d’un png pour un site",
      "webp transparent",
    ],
    howToSteps: [
      {
        title: "Ouvrez un PNG",
        description: "Déposez un fichier PNG dans la zone d’import, cliquez pour en choisir un ou collez une capture d’écran avec Ctrl+V.",
      },
      {
        title: "Réglez la qualité",
        description: "Utilisez 90 % ou plus pour les logos, le texte et les captures d’écran ; 75 % à 85 % suffit généralement pour les photos.",
      },
      {
        title: "Téléchargez le WebP",
        description: "Cliquez sur Télécharger WebP. Les zones transparentes restent transparentes dans le nouveau fichier.",
      },
    ],
    features: [
      {
        title: "Transparence conservée",
        description: "Le canal alpha de votre PNG est enregistré dans le WebP : logos et icônes gardent leur fond transparent.",
      },
      {
        title: "Des fichiers bien plus légers",
        description: "La compression WebP réduit généralement les captures d’écran et les graphiques PNG à une fraction de leur poids.",
      },
      {
        title: "Contrôle de la qualité",
        description: "Réglez la qualité de 10 % à 100 % selon le niveau de détail dont l’image a besoin.",
      },
      {
        title: "Mêmes dimensions",
        description: "Le WebP garde exactement la largeur et la hauteur du PNG.",
      },
    ],
    faqs: [
      {
        question: "La conversion PNG en WebP garde-t-elle le fond transparent ?",
        answer: "Oui. Le WebP gère la transparence : les pixels transparents et semi-transparents sont conservés.",
      },
      {
        question: "Pourquoi le WebP est-il tellement plus léger que le PNG ?",
        answer:
          "Le PNG est sans perte et stocke chaque pixel exactement. Ici, le WebP utilise une compression avec perte, qui supprime les détails peu visibles et fait gagner beaucoup de place.",
      },
      {
        question: "Quelle qualité utiliser pour les logos et les captures d’écran ?",
        answer:
          "Utilisez 90 % à 100 % pour que le texte, les icônes et les traits fins restent nets. Pour les photos, 75 % à 85 % suffit généralement.",
      },
      {
        question: "Puis-je utiliser des images WebP sur mon site ?",
        answer:
          "Oui. Tous les principaux navigateurs actuels affichent le WebP. Si vous devez aussi prendre en charge de très anciens navigateurs ou applications, gardez le PNG d’origine comme solution de secours.",
      },
    ],
  },
  "webp-to-jpg": {
    name: "WebP en JPG",
    shortName: "WebP → JPG",
    tagline: "Convertissez vos images WebP en JPG pour les ouvrir dans n’importe quelle application, visionneuse ou formulaire d’envoi.",
    intro:
      "WebP en JPG convertit les fichiers WebP, courants sur les sites web, en images JPEG standard. Le JPG est le choix le plus sûr quand un ancien logiciel, un formulaire d’envoi ou un service d’impression n’accepte pas le WebP. Si le WebP a des zones transparentes, vous choisissez la couleur qui les remplit, car le JPG ne gère pas la transparence.",
    seoTitle: "Convertir WebP en JPG – Gratuit, sans envoi",
    seoDescription:
      "Convertissez un WebP en JPG gratuitement pour l’ouvrir dans toute application. Choisissez la couleur des zones transparentes et la qualité. Sans envoi.",
    keywords: [
      "convertir webp en jpg",
      "webp en jpg",
      "webp en jpeg",
      "enregistrer un webp en jpg",
      "convertisseur webp en jpg",
      "ouvrir un fichier webp",
    ],
    howToSteps: [
      {
        title: "Ouvrez un fichier WebP",
        description: "Déposez une image WebP dans la zone d’import, cliquez pour en choisir une ou collez-la avec Ctrl+V.",
      },
      {
        title: "Réglez la qualité et la couleur de fond",
        description:
          "Choisissez une qualité entre 10 % et 100 %. Si l’image a des parties transparentes, choisissez la couleur qui les remplacera.",
      },
      {
        title: "Téléchargez le JPG",
        description: "Cliquez sur Télécharger JPG pour enregistrer un fichier qui s’ouvre presque partout.",
      },
    ],
    features: [
      {
        title: "Compatibilité maximale",
        description: "Le JPG s’ouvre dans presque tous les logiciels, appareils, imprimantes et formulaires d’envoi en ligne.",
      },
      {
        title: "Couleur de remplissage pour la transparence",
        description: "Les zones transparentes du WebP sont remplies de blanc ou de la couleur de votre choix.",
      },
      {
        title: "Qualité réglable",
        description: "Utilisez le curseur de qualité pour équilibrer le poids du fichier et les détails.",
      },
      {
        title: "Conversion privée",
        description: "L’image est décodée et enregistrée en JPG dans votre navigateur ; rien n’est envoyé.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi les images des sites s’enregistrent-elles en WebP ?",
        answer:
          "Beaucoup de sites diffusent leurs images en WebP parce que les fichiers sont plus légers. Quand vous en enregistrez une, vous obtenez le fichier WebP, que certains anciens logiciels ne savent pas ouvrir.",
      },
      {
        question: "Que deviennent les parties transparentes d’un WebP ?",
        answer:
          "Le JPG ne gère pas la transparence : ces zones sont remplies d’une couleur unie. Le blanc est utilisé par défaut, et vous pouvez choisir une autre couleur.",
      },
      {
        question: "Puis-je convertir un WebP animé ?",
        answer: "Seule une image fixe est convertie, car le JPG ne gère pas l’animation.",
      },
      {
        question: "Le JPG va-t-il perdre en qualité ?",
        answer:
          "Le WebP est décodé puis enregistré de nouveau en JPG, un format avec perte. Utilisez 90 % ou plus pour garder un résultat très proche de l’original.",
      },
    ],
  },
  "webp-to-png": {
    name: "WebP en PNG",
    shortName: "WebP → PNG",
    tagline: "Convertissez vos images WebP en fichiers PNG sans perte, qui gardent la transparence et chaque pixel.",
    intro:
      "WebP en PNG convertit vos images WebP en PNG, un format sans perte pris en charge par presque tous les éditeurs et visionneuses. Les zones transparentes le restent, et les pixels décodés sont enregistrés exactement : l’image ne perd pas en qualité quand vous la modifiez et l’enregistrez de nouveau. Utilisez-le quand une application ne sait pas ouvrir le WebP ou quand vous avez besoin d’un fichier à retoucher.",
    seoTitle: "Convertir WebP en PNG – Sans perte, transparent",
    seoDescription:
      "Convertissez un WebP en PNG gratuitement : fond transparent conservé et PNG sans perte qui s’ouvre dans tous les éditeurs d’image. Dans votre navigateur.",
    keywords: [
      "convertir webp en png",
      "webp en png",
      "webp en png transparent",
      "convertisseur webp en png",
      "webp en png sans perte de qualité",
      "enregistrer un webp en png",
    ],
    howToSteps: [
      {
        title: "Ouvrez un fichier WebP",
        description: "Déposez une image WebP dans la zone d’import, cliquez pour en choisir une ou collez-la avec Ctrl+V.",
      },
      {
        title: "Vérifiez l’aperçu",
        description: "La sortie est toujours un PNG sans perte de même taille : il n’y a pas de réglage de qualité.",
      },
      {
        title: "Téléchargez le PNG",
        description: "Cliquez sur Télécharger PNG pour enregistrer le fichier converti.",
      },
    ],
    features: [
      {
        title: "Transparence préservée",
        description: "Les zones transparentes et semi-transparentes du WebP restent transparentes dans le PNG.",
      },
      {
        title: "Sortie sans perte",
        description: "Les pixels décodés sont enregistrés exactement, sans nouvelle perte due à la compression.",
      },
      {
        title: "S’ouvre partout",
        description: "Le PNG est pris en charge par pratiquement tous les éditeurs d’image, visionneuses et logiciels de bureautique.",
      },
      {
        title: "Aucun envoi",
        description: "La conversion se fait dans votre navigateur : le fichier reste sur votre appareil.",
      },
    ],
    faqs: [
      {
        question: "La conversion WebP en PNG garde-t-elle le fond transparent ?",
        answer: "Oui. Le PNG gère complètement la transparence : le fond reste transparent.",
      },
      {
        question: "Pourquoi le PNG est-il plus lourd que le WebP ?",
        answer:
          "La plupart des images WebP utilisent une compression avec perte, alors que le PNG stocke chaque pixel sans perte. La même image demande donc généralement plus d’octets en PNG.",
      },
      {
        question: "La conversion en PNG améliore-t-elle la qualité de l’image ?",
        answer:
          "Non. Le PNG garde l’image exactement telle qu’elle apparaît, mais il ne peut pas récupérer les détails déjà supprimés par la compression WebP.",
      },
      {
        question: "Puis-je convertir un WebP animé en PNG ?",
        answer:
          "L’outil enregistre une seule image fixe. Le PNG produit ici ne contient pas les images de l’animation.",
      },
    ],
  },
  "bulk-image-resizer": {
    name: "Redimensionneur d’images par lot",
    shortName: "Redimensionner par lot",
    tagline: "Redimensionnez jusqu’à 50 images à la fois, en pourcentage, à une largeur exacte ou dans un cadre maximal, et téléchargez-les dans un seul ZIP.",
    intro:
      "Le redimensionneur d’images par lot applique la même règle de taille à de nombreuses images en une seule fois. Vous pouvez redimensionner chaque fichier en pourcentage, définir une largeur exacte, ou faire tenir chaque image dans un cadre, par exemple 1200 × 800, pour qu’aucun côté ne le dépasse. Chaque fichier peut garder son format d’origine, et tous les résultats se téléchargent ensemble dans un seul ZIP. Avec une largeur et une hauteur, choisissez comment s’adaptent les images d’une autre forme : rogner pour remplir, ajouter des bordures de la couleur choisie ou étirer. Un curseur règle la qualité des JPG et WebP.",
    seoTitle: "Redimensionner plusieurs images à la fois – En lot",
    seoDescription:
      "Redimensionnez jusqu’à 50 images JPG, PNG ou WebP à la fois : en pourcentage, à une largeur exacte ou dans un cadre, formats conservés, dans un seul ZIP.",
    keywords: [
      "redimensionner plusieurs images à la fois",
      "redimensionner des images par lot",
      "redimensionnement d’images en masse",
      "redimensionner des images en lot en ligne",
      "redimensionner plusieurs photos",
      "redimensionner des images et télécharger en zip",
    ],
    howToSteps: [
      {
        title: "Ajoutez vos images",
        description: "Déposez jusqu’à 50 fichiers JPG, PNG ou WebP (50 MB maximum chacun) dans la zone d’import, ou cliquez pour les choisir.",
      },
      {
        title: "Choisissez un mode",
        description:
          "Pourcentage redimensionne chaque image de 10 % à 200 %. Pixels exacts définit la largeur, et aussi la hauteur si vous déverrouillez les proportions. Dans un cadre réduit chaque image pour qu’elle tienne dans la largeur et la hauteur saisies.",
      },
      {
        title: "Choisissez le format de sortie",
        description:
          "Gardez Original, ou convertissez tout en PNG, JPG ou WebP. L’option Ne pas agrandir les petites images est activée par défaut.",
      },
      {
        title: "Redimensionnez et téléchargez",
        description: "Cliquez sur Tout redimensionner, puis sur Télécharger le ZIP, ou enregistrez les fichiers un par un depuis la liste.",
      },
    ],
    features: [
      {
        title: "Trois modes de redimensionnement",
        description: "En pourcentage, à une largeur exacte, ou dans une largeur et une hauteur maximales.",
      },
      {
        title: "Garde le format de chaque fichier",
        description: "Avec Original, les JPG restent en JPG, les PNG en PNG et les WebP en WebP.",
      },
      {
        title: "Pas d’agrandissement",
        description:
          "En modes Pixels exacts et Dans un cadre, les images déjà plus petites que la cible gardent leur taille.",
      },
      {
        title: "Un seul ZIP à télécharger",
        description: "Les fichiers redimensionnés gardent leur nom d’origine suivi de -resized, et se téléchargent ensemble dans une seule archive.",
      },
    ],
    faqs: [
      {
        question: "Combien d’images puis-je redimensionner à la fois ?",
        answer:
          "Jusqu’à 50 images par lot, de 50 MB maximum chacune. Les très grandes photos utilisent beaucoup de mémoire : sur un téléphone, il peut être utile de travailler par petits lots.",
      },
      {
        question: "Mes images seront-elles déformées ?",
        answer:
          "Seulement si vous choisissez Étirer. Pourcentage et Dans un cadre gardent toujours les proportions. Avec une largeur et une hauteur, Rogner (par défaut) coupe les bords de façon égale et Bordures place l’image entière avec une bordure de couleur.",
      },
      {
        question: "Quels formats de fichier sont pris en charge ?",
        answer:
          "JPG, PNG et WebP. Les fichiers HEIC d’iPhone ne sont pas acceptés ici ; convertissez-les d’abord avec le Convertisseur d’image universel.",
      },
      {
        question: "Quelle qualité est utilisée pour les fichiers JPG et WebP ?",
        answer:
          "Les JPG et WebP sont enregistrés à 95 % de qualité par défaut ; modifiez-la avec le curseur Qualité. Les PNG restent toujours sans perte. En convertissant des images transparentes en JPG, les zones transparentes deviennent blanches.",
      },
      {
        question: "Mes fichiers sont-ils envoyés quelque part ?",
        answer: "Non. Toutes les images sont redimensionnées dans cet onglet du navigateur et le fichier ZIP est créé sur votre appareil.",
      },
    ],
  },
  "bulk-image-compressor": {
    name: "Compresseur d’images par lot",
    shortName: "Compresser par lot",
    tagline: "Compressez jusqu’à 50 images à la fois en WebP, AVIF, JPG ou PNG et téléchargez-les dans un seul ZIP.",
    intro:
      "Le compresseur d’images par lot réduit le poids de nombreuses images en une seule fois. Vous choisissez un format de sortie et une qualité pour tous les fichiers, lancez la compression, puis voyez la taille d’origine, la nouvelle taille et le pourcentage gagné pour chaque image. C’est pratique pour préparer un dossier de photos pour un site, une boutique en ligne ou un e-mail.",
    seoTitle: "Compresser plusieurs images à la fois – En lot",
    seoDescription:
      "Compressez jusqu’à 50 images à la fois gratuitement : JPG, PNG et WebP vers WebP, AVIF, JPG ou PNG, gain affiché par fichier, le tout dans un seul ZIP.",
    keywords: [
      "compresser plusieurs images",
      "compresser des images par lot",
      "compression d’images en masse",
      "compresser des images en lot en ligne",
      "convertir des images en webp par lot",
      "compresser des photos et télécharger en zip",
    ],
    howToSteps: [
      {
        title: "Ajoutez vos images",
        description: "Déposez jusqu’à 50 fichiers JPG, PNG ou WebP (50 MB maximum chacun), ou cliquez pour les choisir.",
      },
      {
        title: "Choisissez le format et la qualité",
        description:
          "WebP à 80 % est sélectionné par défaut. Choisissez AVIF pour les fichiers les plus légers, JPG pour la compatibilité ou PNG pour une sortie sans perte.",
      },
      {
        title: "Compressez tous les fichiers",
        description: "Cliquez sur Tout compresser et regardez la nouvelle taille et le pourcentage gagné s’afficher pour chaque fichier.",
      },
      {
        title: "Téléchargez les résultats",
        description: "Cliquez sur Télécharger le ZIP pour enregistrer tous les fichiers compressés d’un coup, ou téléchargez-les un par un depuis la liste.",
      },
    ],
    features: [
      {
        title: "Un résultat pour chaque fichier",
        description:
          "Voyez la taille avant et après et le pourcentage gagné pour chaque image, avec une mention claire quand un fichier est devenu plus lourd.",
      },
      {
        title: "Quatre formats de sortie",
        description: "AVIF, WebP, JPG ou PNG, avec un seul réglage de qualité de 10 % à 100 % pour tout le lot.",
      },
      {
        title: "ZIP avec les noms d’origine",
        description: "Chaque fichier garde son nom suivi de -compressed, et les noms en double sont numérotés automatiquement.",
      },
      {
        title: "Fonctionne sur votre appareil",
        description: "Tous les fichiers sont compressés dans votre navigateur et ne quittent jamais votre ordinateur ou votre téléphone.",
      },
    ],
    faqs: [
      {
        question: "Combien d’images puis-je compresser par lot ?",
        answer: "Vous pouvez ajouter jusqu’à 50 images, de 50 MB maximum chacune.",
      },
      {
        question: "Quel format de sortie choisir ?",
        answer:
          "Le WebP offre un bon équilibre entre poids, qualité et compatibilité. L’AVIF est généralement plus léger mais plus lent à encoder, ce qui se remarque avec beaucoup de grandes photos. Le JPG s’ouvre partout, et le PNG est sans perte mais réduit le moins le poids.",
      },
      {
        question: "Pourquoi l’un de mes fichiers est-il devenu plus lourd ?",
        answer:
          "Certaines images sont déjà bien compressées, et les enregistrer de nouveau n’aide pas. La liste signale ces fichiers, pour que vous puissiez garder l’original.",
      },
      {
        question: "La compression par lot modifie-t-elle les dimensions des images ?",
        answer:
          "Non, la largeur et la hauteur restent les mêmes. Pour réduire aussi les dimensions, passez d’abord les fichiers dans le Redimensionneur d’images par lot.",
      },
      {
        question: "Que deviennent les PNG transparents si je choisis JPG ?",
        answer: "Le JPG ne gère pas la transparence : les zones transparentes sont remplies de blanc.",
      },
    ],
  },
  "remove-image-metadata": {
    name: "Supprimer les métadonnées d’une image",
    shortName: "Supprimer EXIF",
    tagline: "Supprimez les données EXIF, comme la position GPS, le modèle d’appareil et la date, avant de partager une photo.",
    intro:
      "Supprimer les métadonnées d’une image crée une copie propre de votre photo sans ses informations EXIF cachées. Les photos prises avec un téléphone ou un appareil photo enregistrent souvent la position GPS de la prise de vue, le modèle de l’appareil, ainsi que la date et l’heure. Pour JPG, PNG et WebP, seules ces informations sont retirées du fichier : l’image n’est pas réenregistrée, sa qualité et ses couleurs restent donc exactement les mêmes. La nouvelle taille du fichier s’affiche avant le téléchargement.",
    seoTitle: "Supprimer les données EXIF d’une photo – GPS",
    seoDescription:
      "Supprimez gratuitement les données EXIF de vos photos : position GPS, modèle d’appareil et date, avant de partager. Traité dans votre navigateur, sans envoi.",
    keywords: [
      "supprimer les données exif",
      "supprimer les métadonnées d’une photo",
      "supprimer la localisation gps d’une photo",
      "effacer les données exif",
      "retirer les métadonnées d’une image",
      "supprimer la position d’une photo",
      "supprimer les métadonnées d’une photo iphone",
    ],
    howToSteps: [
      {
        title: "Ouvrez la photo",
        description: "Déposez, choisissez ou collez une photo JPG, PNG, WebP ou HEIC d’iPhone.",
      },
      {
        title: "Vérifiez la copie propre",
        description: "L’aperçu montre l’image qui sera enregistrée, avec la taille de son nouveau fichier.",
      },
      {
        title: "Conservez le format",
        description:
          "En gardant le format d’origine, seules les métadonnées sont retirées, sans aucune perte de qualité. Si vous changez de format, l’image est réenregistrée : pour JPG et WebP, utilisez une qualité de 90 % à 100 %, ou choisissez PNG.",
      },
      {
        title: "Téléchargez et partagez le nouveau fichier",
        description: "Cliquez sur Télécharger et partagez cette copie plutôt que la photo d’origine.",
      },
    ],
    features: [
      {
        title: "Supprime la position et les données de l’appareil",
        description:
          "Les coordonnées GPS, la marque et le modèle de l’appareil, l’objectif, la date de prise de vue et les autres champs EXIF et IPTC ne sont pas écrits dans le nouveau fichier.",
      },
      {
        title: "Aucune perte de qualité",
        description: "JPG, PNG et WebP gardent leurs pixels exacts et leur profil de couleur ; seules les données cachées sont retirées.",
      },
      {
        title: "Taille du fichier affichée",
        description: "Voyez la taille du fichier nettoyé avant de le télécharger.",
      },
      {
        title: "Fait sur votre appareil",
        description: "Votre photo n’est jamais envoyée : sa position n’est partagée avec personne pendant le traitement.",
      },
    ],
    faqs: [
      {
        question: "Quelles métadonnées sont supprimées ?",
        answer:
          "Les données EXIF (appareil, réglages, date et GPS), les champs IPTC et XMP comme l’auteur ou le copyright, les commentaires et le texte des PNG. Le profil de couleur est conservé pour que les couleurs ne changent pas, et un JPG garde son orientation pour ne pas s’afficher de travers.",
      },
      {
        question: "Supprimer les métadonnées modifie-t-il la qualité de l’image ?",
        answer:
          "Pas si vous gardez le format : les fichiers JPG, PNG et WebP ne sont pas réenregistrés, chaque pixel reste identique. Si vous convertissez vers un autre format, ou partez d’une photo HEIC d’iPhone, l’image est réenregistrée : choisissez alors une qualité élevée.",
      },
      {
        question: "Comment vérifier que la position a bien disparu ?",
        answer:
          "Ouvrez le fichier téléchargé dans l’Analyseur d’image. Il lit les données EXIF sur votre appareil et affiche un avertissement quand une position GPS est présente.",
      },
      {
        question: "Les applications et les sites suppriment-ils les données EXIF pour moi ?",
        answer:
          "Certaines grandes plateformes suppriment une partie des métadonnées à l’envoi, mais les e-mails, les messageries et les services de partage de fichiers envoient souvent le fichier d’origine tel quel. Les supprimer vous-même est le choix le plus sûr.",
      },
      {
        question: "Puis-je supprimer les métadonnées des photos HEIC d’iPhone ?",
        answer:
          "Oui. La photo HEIC est convertie dans votre navigateur et la copie propre est enregistrée en JPG par défaut.",
      },
    ],
  },
  "image-analyzer": {
    name: "Analyseur d’image",
    shortName: "Analyseur",
    tagline: "Consultez les dimensions, le poids, les proportions, la taille d’impression et les données EXIF d’une image, avec une alerte pour la position GPS.",
    intro:
      "L’analyseur d’image affiche les détails techniques d’un fichier image sans le modifier. Il indique le poids du fichier, le format, les dimensions en pixels, les proportions, le nombre de mégapixels et la présence éventuelle de transparence. Pour les photos, il lit aussi les données EXIF de l’appareil, comme le modèle, l’objectif, l’exposition, l’ISO, la date de prise de vue et la position GPS, et vous prévient quand une photo révèle l’endroit où elle a été prise.",
    seoTitle: "Lire les données EXIF d’une photo – Taille, dimensions",
    seoDescription:
      "Analysez une image gratuitement : dimensions, poids, proportions, taille d’impression et données EXIF, avec une alerte si la photo contient une position GPS.",
    keywords: [
      "lire les données exif en ligne",
      "voir les métadonnées d’une image",
      "connaître les dimensions d’une image",
      "voir les exif d’une photo",
      "savoir si une photo contient la position gps",
      "vérifier la résolution d’une image",
      "informations sur une image en ligne",
    ],
    howToSteps: [
      {
        title: "Ouvrez une image",
        description: "Déposez, choisissez ou collez n’importe quelle image que votre navigateur sait ouvrir, y compris les photos HEIC d’iPhone.",
      },
      {
        title: "Lisez les caractéristiques",
        description:
          "Consultez le poids, le format, les dimensions, les proportions, les mégapixels, la transparence et la taille d’impression à 300 DPI.",
      },
      {
        title: "Vérifiez les données de l’appareil",
        description:
          "La section EXIF indique l’appareil, l’objectif, l’exposition et la date. Si la photo contient une position GPS, un avertissement apparaît avec un bouton pour supprimer les métadonnées.",
      },
      {
        title: "Copiez le rapport",
        description: "Cliquez sur Copier le rapport pour copier toutes les valeurs en texte brut.",
      },
    ],
    features: [
      {
        title: "Caractéristiques techniques",
        description:
          "Poids, format, type MIME, dimensions, proportions, mégapixels, profondeur de couleur, transparence et mémoire utilisée estimée.",
      },
      {
        title: "Lecteur EXIF",
        description:
          "Affiche l’appareil, l’objectif, la date de prise de vue, le temps d’exposition, l’ouverture, l’ISO, la focale, le flash, l’orientation et le logiciel de retouche quand ils sont présents.",
      },
      {
        title: "Alerte de position GPS",
        description:
          "Affiche les coordonnées quand une photo en contient, et propose en un clic de créer une copie sans métadonnées.",
      },
      {
        title: "Taille d’impression estimée",
        description: "Indique la taille de l’image imprimée à 300 DPI, en pouces et en centimètres.",
      },
      {
        title: "Lecture seule, en local",
        description: "Le fichier n’est pas modifié, et toutes les données sont lues sur votre appareil.",
      },
    ],
    faqs: [
      {
        question: "Comment voir les données EXIF d’une photo ?",
        answer:
          "Ouvrez la photo ici et regardez la section Appareil photo et données EXIF. S’il est indiqué qu’il n’y a pas de données EXIF, le fichier a été enregistré sans elles, ce qui est courant pour les captures d’écran et les images téléchargées depuis les réseaux sociaux.",
      },
      {
        question: "Comment savoir si une photo indique où elle a été prise ?",
        answer:
          "Si la photo contient des coordonnées GPS, l’analyseur les affiche avec un avertissement. Cliquez sur Supprimer les métadonnées pour créer une copie sans la position.",
      },
      {
        question: "Quels fichiers contiennent des données EXIF ?",
        answer:
          "Les photos de téléphone et d’appareil photo en JPG et HEIC en contiennent généralement. Les fichiers WebP et AVIF peuvent aussi en contenir, alors que les captures d’écran et beaucoup d’images exportées ou retouchées en ont peu ou pas du tout.",
      },
      {
        question: "Que signifie la taille d’impression à 300 DPI ?",
        answer:
          "C’est la taille d’un tirage à 300 points par pouce, une qualité courante pour les photos imprimées. Par exemple, une image de 3000 × 2000 pixels s’imprime à environ 10 × 6,7 pouces.",
      },
      {
        question: "La profondeur de couleur indiquée est-elle exacte ?",
        answer:
          "Elle se base sur le format et sur la présence de transparence (RGB 24 bits ou RGBA 32 bits). Elle ne détecte pas les images 16 bits ou HDR.",
      },
    ],
  },
  "image-color-picker": {
    name: "Pipette de couleur sur image",
    shortName: "Pipette",
    tagline: "Cliquez sur n’importe quel point d’une image pour obtenir sa couleur exacte en HEX, RGB, HSL, HSV et CMYK.",
    intro:
      "La pipette de couleur trouve la couleur exacte de n’importe quel pixel d’une image. Survolez l’image pour voir une loupe sur les pixels sous le pointeur, puis cliquez pour sélectionner une couleur et copier son code en HEX, RGB, HSL, HSV ou CMYK. Les couleurs sont lues dans l’image en pleine résolution, pas dans l’aperçu réduit.",
    seoTitle: "Pipette de couleur – Code HEX et RGB d’une image",
    seoDescription:
      "Trouvez la couleur d’une image gratuitement : cliquez sur un pixel pour obtenir son code HEX, RGB, HSL, HSV et CMYK, visez avec la loupe, copiez en un clic.",
    keywords: [
      "pipette couleur image",
      "trouver le code hex d’une image",
      "pipette en ligne",
      "connaître la couleur d’une image",
      "code couleur d’une photo",
      "couleur rgb d’une image",
      "trouver une couleur hex",
    ],
    howToSteps: [
      {
        title: "Ouvrez une image",
        description: "Déposez, choisissez ou collez une image. Une capture d’écran collée avec Ctrl+V fonctionne très bien.",
      },
      {
        title: "Visez avec la loupe",
        description: "Déplacez la souris sur l’aperçu ; une loupe ronde montre en grand les pixels sous le pointeur.",
      },
      {
        title: "Cliquez pour prendre la couleur",
        description: "Cliquez ou touchez l’endroit voulu. La couleur s’affiche avec ses valeurs HEX, RGB, HSL, HSV et CMYK.",
      },
      {
        title: "Copiez le code",
        description: "Cliquez sur Copier à côté du format voulu. Les couleurs récentes sont gardées en dessous pour les réutiliser.",
      },
    ],
    features: [
      {
        title: "Loupe",
        description: "Une vue agrandie de 7 × 7 pixels vous aide à viser les petits détails, comme un trait fin ou une seule lettre.",
      },
      {
        title: "Cinq formats de couleur",
        description: "Copiez les valeurs HEX, RGB, HSL, HSV ou CMYK, chacune en un clic.",
      },
      {
        title: "Historique des couleurs",
        description: "Les 12 dernières couleurs choisies sont gardées sous forme de pastilles ; cliquez sur l’une d’elles pour la sélectionner de nouveau.",
      },
      {
        title: "Lecture en pleine résolution",
        description: "Chaque couleur est lue dans les pixels de l’image d’origine : la valeur ne dépend pas de la taille de l’aperçu.",
      },
    ],
    faqs: [
      {
        question: "Comment obtenir le code HEX d’une couleur dans une image ?",
        answer:
          "Ouvrez l’image, cliquez sur la couleur voulue et appuyez sur Copier à côté de la valeur HEX. Vous pouvez la coller dans n’importe quel logiciel de design ou fichier CSS.",
      },
      {
        question: "Puis-je prendre une couleur dans une capture d’écran ?",
        answer:
          "Oui. Faites une capture d’écran, appuyez sur Ctrl+V sur cette page pour la coller, puis cliquez sur la couleur voulue.",
      },
      {
        question: "La pipette fonctionne-t-elle sur téléphone ?",
        answer:
          "Oui. Touchez l’image pour sélectionner une couleur. La loupe n’apparaît qu’avec une souris : zoomez sur la page si vous devez viser une très petite zone.",
      },
      {
        question: "Pourquoi des pixels voisins d’une photo ont-ils des couleurs légèrement différentes ?",
        answer:
          "Les photos contiennent du bruit, des dégradés et des effets de compression : des pixels voisins sont rarement identiques. Prenez plusieurs points et gardez celui qui vous convient.",
      },
      {
        question: "Pourquoi la valeur CMYK diffère-t-elle de mon logiciel d’impression ?",
        answer:
          "Les valeurs CMYK affichées ici sont une simple conversion mathématique à partir du RGB. Les logiciels d’impression utilisent des profils de couleur propres à certaines encres et certains papiers : leurs valeurs peuvent donc être différentes.",
      },
    ],
  },
  "image-palette-generator": {
    name: "Générateur de palette de couleurs",
    shortName: "Palette",
    tagline: "Extrayez les couleurs principales d’une image sous forme de palette, et copiez-les en codes HEX, variables CSS ou JSON.",
    intro:
      "Le générateur de palette trouve les couleurs dominantes d’une photo ou d’un visuel et les affiche sous forme de pastilles. Vous pouvez choisir 3, 4, 5, 6 ou 8 couleurs ; elles sont classées de celle qui couvre la plus grande surface à la plus petite, et les teintes très proches sont fusionnées pour que chaque pastille soit distincte. Copiez la palette en variables CSS ou en tableau JSON, ou téléchargez-la sous forme de nuancier PNG.",
    seoTitle: "Palette de couleurs d’une image – Codes HEX",
    seoDescription:
      "Créez une palette de couleurs à partir d’une image : 3 à 8 couleurs dominantes, codes HEX, variables CSS ou JSON à copier, et nuancier PNG à télécharger.",
    keywords: [
      "palette de couleurs à partir d’une image",
      "extraire les couleurs d’une image",
      "générateur de palette de couleurs",
      "palette de couleurs d’une photo",
      "couleurs dominantes d’une image",
      "extraire les codes hex d’une image",
    ],
    howToSteps: [
      {
        title: "Ouvrez une image",
        description: "Déposez, choisissez ou collez une photo, une illustration, un logo ou une capture d’écran.",
      },
      {
        title: "Choisissez le nombre de couleurs",
        description: "Cliquez sur 3, 4, 5, 6 ou 8. Les pastilles se mettent à jour immédiatement.",
      },
      {
        title: "Copiez une couleur",
        description: "Cliquez sur l’icône de copie d’une pastille pour copier son code HEX.",
      },
      {
        title: "Exportez la palette",
        description: "Utilisez Copier les variables CSS ou Copier le JSON, ou téléchargez la palette sous forme de nuancier PNG.",
      },
    ],
    features: [
      {
        title: "Classées par surface",
        description: "La première pastille est la couleur qui couvre la plus grande partie de l’image.",
      },
      {
        title: "Des teintes distinctes",
        description: "Les couleurs presque identiques sont fusionnées : la palette ne répète pas le même ton.",
      },
      {
        title: "Prêt pour les développeurs",
        description: "Exportez en propriétés personnalisées CSS (--color-1, --color-2, etc.) ou en tableau JSON de codes HEX.",
      },
      {
        title: "Nuancier PNG",
        description: "Téléchargez une image de la palette, avec le code HEX écrit sous chaque pastille.",
      },
    ],
    faqs: [
      {
        question: "Comment les couleurs de la palette sont-elles choisies ?",
        answer:
          "L’image est analysée en petite taille, les couleurs proches sont regroupées, et les groupes qui couvrent la plus grande surface sont affichés en premier. Les pixels transparents sont ignorés.",
      },
      {
        question: "Pourquoi ai-je moins de couleurs que demandé ?",
        answer:
          "Les teintes très proches sont fusionnées pour que chaque pastille soit nettement différente. Une image qui contient peu de couleurs distinctes peut donner moins de pastilles.",
      },
      {
        question: "Comment utiliser la palette en CSS ?",
        answer:
          "Cliquez sur Copier les variables CSS pour obtenir un bloc :root avec des variables nommées --color-1, --color-2, etc., puis collez-le dans votre feuille de style.",
      },
      {
        question: "Pourquoi une petite couleur d’accent manque-t-elle ?",
        answer:
          "La palette privilégie les couleurs qui couvrent une grande surface : un petit détail, comme un petit logo, peut ne pas apparaître. Utilisez la Pipette de couleur pour obtenir la valeur exacte d’un point précis.",
      },
    ],
  },
  "add-text-to-image": {
    name: "Ajouter du texte sur une image",
    shortName: "Ajouter du texte",
    tagline: "Écrivez une légende ou un titre sur une photo, avec la police, la taille, la couleur, le contour et le fond de votre choix.",
    intro:
      "Ajouter du texte sur une image place une ou plusieurs lignes de texte sur une photo. Faites glisser le texte où vous voulez sur l’aperçu, ou placez-le en haut, au centre ou en bas, puis personnalisez-le : sept polices, gras ou italique, alignement, opacité, ombre portée, contour et fond coloré. Le texte est dessiné sur l’image en pleine résolution au moment du téléchargement. Vous pouvez ajouter jusqu’à 10 textes distincts, chacun dans son propre style, et incliner n’importe lequel.",
    seoTitle: "Ajouter du texte sur une image en ligne – Gratuit",
    seoDescription:
      "Ajoutez du texte sur une image gratuitement : placez la légende où vous voulez, réglez police, taille, couleur, contour, ombre et fond, puis enregistrez.",
    keywords: [
      "ajouter du texte sur une image",
      "écrire sur une photo en ligne",
      "écrire sur une image",
      "mettre une légende sur une photo",
      "texte sur photo",
      "ajouter des mots sur une image",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre image",
        description: "Déposez, choisissez ou collez une image JPG, PNG, WebP ou HEIC d’iPhone.",
      },
      {
        title: "Saisissez votre texte",
        description: "Écrivez le texte dans la zone prévue. Appuyez sur Entrée pour aller à la ligne.",
      },
      {
        title: "Mettez-le en forme et placez-le",
        description:
          "Choisissez la police, la taille (de 12 à 240 px), la couleur, l’opacité et l’alignement. Faites glisser le texte sur l’aperçu, ou choisissez Haut, Centre, Bas ou Personnalisé.",
      },
      {
        title: "Téléchargez",
        description: "Gardez le format d’origine ou choisissez JPG, PNG, WebP ou AVIF, puis cliquez sur Télécharger.",
      },
    ],
    features: [
      {
        title: "Placement par glisser-déposer",
        description: "Déplacez le texte directement sur l’aperçu pour le placer exactement où vous voulez.",
      },
      {
        title: "Sept polices",
        description: "Inter, Arial, Helvetica, Georgia, Times New Roman, Courier New et Impact, en gras ou en italique.",
      },
      {
        title: "Lisible sur toutes les photos",
        description: "Ajoutez une ombre portée, un contour de 1 à 20 px, ou un fond avec sa propre couleur et sa propre opacité.",
      },
      {
        title: "Texte sur plusieurs lignes",
        description: "Écrivez plusieurs lignes et alignez-les à gauche, au centre ou à droite.",
      },
    ],
    faqs: [
      {
        question: "Comment rendre un texte lisible sur une photo chargée ?",
        answer:
          "Activez Contour et choisissez une couleur qui contraste avec le texte, ou activez Fond du texte pour placer un fond uni ou semi-transparent derrière. Une ombre portée aide aussi sur les zones claires.",
      },
      {
        question: "Puis-je ajouter plusieurs blocs de texte ?",
        answer:
          "Oui. Cliquez sur Ajouter un texte pour chaque nouveau texte, jusqu’à 10. Chacun a sa police, sa taille, sa couleur, sa position et sa rotation ; choisissez-le dans la liste ou faites-le glisser sur l’aperçu pour le modifier.",
      },
      {
        question: "Quelles polices puis-je utiliser ?",
        answer:
          "Vous avez le choix entre sept polices. La plupart sont des polices système : si l’une d’elles n’est pas installée sur votre appareil, le navigateur utilise une police proche à la place.",
      },
      {
        question: "Le texte sera-t-il net dans l’image téléchargée ?",
        answer:
          "Oui. Le texte est dessiné à la pleine résolution de votre image. Si vous enregistrez en JPG, utilisez une qualité élevée pour garder des bords de lettres nets.",
      },
    ],
  },
  "watermark-image": {
    name: "Ajouter un filigrane",
    shortName: "Filigrane",
    tagline: "Protégez vos photos avec un filigrane texte ou logo, placé à un endroit ou répété sur toute l’image.",
    intro:
      "Ajouter un filigrane place une mention de copyright, le nom d’un site ou un logo par-dessus une photo. Placez un filigrane texte ou logo à l’une des neuf positions et réglez sa taille et son opacité, ou répétez le texte sur toute l’image, ce qui le rend bien plus difficile à supprimer en rognant. Le logo peut être un fichier PNG, WebP, JPG ou SVG ; un logo sur fond transparent donne le meilleur résultat. Ajoutez d’autres photos pour leur appliquer le même filigrane et les télécharger ensemble dans un ZIP.",
    seoTitle: "Ajouter un filigrane sur une photo – Texte ou logo",
    seoDescription:
      "Ajoutez un filigrane sur vos photos gratuitement : texte ou logo, neuf positions, opacité et rotation réglables, ou texte répété sur toute l’image.",
    keywords: [
      "ajouter un filigrane sur une photo",
      "filigrane photo",
      "mettre un logo sur une photo",
      "filigrane photo en ligne gratuit",
      "filigrane copyright",
      "filigrane en mosaïque",
      "filigrane transparent",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre photo",
        description: "Déposez, choisissez ou collez une image JPG, PNG, WebP ou HEIC d’iPhone.",
      },
      {
        title: "Choisissez texte ou logo",
        description:
          "Sélectionnez Texte et saisissez votre texte, ou sélectionnez Logo et choisissez un fichier PNG, WebP, JPG ou SVG.",
      },
      {
        title: "Placez-le et réglez-le",
        description:
          "Cliquez sur une position dans la grille 3 × 3, puis réglez l’opacité et la taille. Pour un texte, vous pouvez aussi régler la couleur et la rotation, ou activer Répéter sur toute l’image.",
      },
      {
        title: "Téléchargez",
        description: "Gardez le format d’origine ou choisissez-en un autre, puis cliquez sur Télécharger. Pour d’autres photos, ajoutez-les sous Autres photos et téléchargez-les toutes dans un ZIP.",
      },
    ],
    features: [
      {
        title: "Texte ou logo",
        description: "Utilisez une mention de copyright ou l’adresse d’un site, ou importez votre propre logo.",
      },
      {
        title: "Neuf positions",
        description: "Coins, bords ou centre, avec une marge qui s’adapte à la taille de l’image.",
      },
      {
        title: "Texte en mosaïque",
        description: "Répétez votre texte sur toute la photo, selon l’angle de votre choix.",
      },
      {
        title: "Opacité, taille et rotation",
        description: "Opacité de 10 % à 100 %, taille du texte de 14 à 140 px, largeur du logo de 5 % à 60 % de l’image, et rotation du texte de -90° à 90°.",
      },
    ],
    faqs: [
      {
        question: "Comment ajouter mon logo en filigrane ?",
        answer:
          "Choisissez Logo, cliquez sur Choisir un logo et sélectionnez votre fichier. Réglez la taille du logo en pourcentage de la largeur de l’image, choisissez une position et baissez l’opacité pour que la photo reste visible.",
      },
      {
        question: "Quelle opacité choisir pour un filigrane ?",
        answer:
          "Entre 30 % et 50 % environ, le filigrane est visible sans masquer la photo. Utilisez une valeur plus élevée s’il doit être facile à lire.",
      },
      {
        question: "Qu’est-ce qu’un filigrane en mosaïque ?",
        answer:
          "Répéter sur toute l’image imprime votre texte de nombreuses fois sur toute la photo. Il est bien plus difficile à supprimer en rognant qu’une seule mention dans un coin. Cette option est disponible pour les filigranes texte.",
      },
      {
        question: "Pourquoi mon logo a-t-il un cadre blanc autour ?",
        answer:
          "Le fichier du logo a un fond uni. Utilisez un PNG, WebP ou SVG sur fond transparent, ou supprimez d’abord le fond avec Supprimer l’arrière-plan.",
      },
      {
        question: "Un filigrane peut-il empêcher la copie de ma photo ?",
        answer:
          "Un filigrane rend la copie moins intéressante et montre à qui appartient l’image, mais il ne peut pas l’empêcher complètement. Les filigranes grands, centrés ou en mosaïque sont plus difficiles à supprimer qu’une petite mention dans un coin.",
      },
    ],
  },
  "add-border-to-image": {
    name: "Ajouter une bordure à une image",
    shortName: "Bordure",
    tagline: "Ajoutez une bordure ou un cadre de couleur autour d’une photo, à l’extérieur de l’image ou par-dessus ses bords.",
    intro:
      "Ajouter une bordure dessine un cadre de couleur autour d’une image. En mode Extérieur, la zone de l’image s’agrandit : toute la photo reste visible à l’intérieur de la bordure. En mode Intérieur, la bordure est dessinée par-dessus les bords et l’image garde sa taille d’origine. Vous pouvez régler l’épaisseur de 1 à 100 pixels, choisir n’importe quelle couleur et une opacité.",
    seoTitle: "Ajouter une bordure à une image – Cadre photo",
    seoDescription:
      "Ajoutez une bordure à une image gratuitement : couleur au choix, épaisseur de 1 à 100 px et opacité, autour de la photo ou sur ses bords. Sans envoi.",
    keywords: [
      "ajouter une bordure à une image",
      "ajouter un cadre à une photo",
      "bordure image en ligne",
      "mettre un cadre autour d’une photo",
      "bordure blanche pour instagram",
      "contour photo",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre image",
        description: "Déposez, choisissez ou collez une image JPG, PNG, WebP ou HEIC d’iPhone.",
      },
      {
        title: "Choisissez le placement",
        description: "Extérieur ajoute la bordure autour de la photo et agrandit l’image. Intérieur la dessine par-dessus les bords et garde la taille.",
      },
      {
        title: "Réglez l’épaisseur, la couleur et l’opacité",
        description: "Faites glisser le curseur d’épaisseur de 1 à 100 px, choisissez une couleur et baissez l’opacité pour un cadre plus discret.",
      },
      {
        title: "Téléchargez",
        description: "Gardez le format d’origine ou choisissez JPG, PNG, WebP ou AVIF, puis cliquez sur Télécharger.",
      },
    ],
    features: [
      {
        title: "Extérieur ou intérieur",
        description: "Ajoutez de l’espace autour de la photo, ou gardez exactement les dimensions d’origine.",
      },
      {
        title: "Toutes les épaisseurs et couleurs",
        description: "D’un trait fin de 1 px à un large cadre de 100 px, dans la couleur de votre choix.",
      },
      {
        title: "Opacité réglable",
        description: "Rendez la bordure semi-transparente pour un effet plus léger.",
      },
      {
        title: "Garde votre format",
        description: "L’image avec bordure est enregistrée dans le même format que l’original, sauf si vous en choisissez un autre.",
      },
    ],
    faqs: [
      {
        question: "Ajouter une bordure modifie-t-il la taille de l’image ?",
        answer:
          "En mode Extérieur, l’épaisseur de la bordure s’ajoute de chaque côté : une image de 1000 × 800 avec une bordure de 20 px devient 1040 × 840. Le mode Intérieur garde la taille et recouvre le bord extérieur de la photo.",
      },
      {
        question: "Comment ajouter une bordure blanche pour Instagram ?",
        answer:
          "Rognez d’abord la photo en 1:1, puis ajoutez une bordure blanche en mode Extérieur. Le résultat reste carré, car la même épaisseur est ajoutée de chaque côté.",
      },
      {
        question: "Puis-je créer une bordure aux coins arrondis ?",
        answer:
          "La bordure elle-même est rectangulaire. Pour un effet arrondi, ajoutez d’abord la bordure, puis ouvrez le résultat dans Arrondir les coins d’une image.",
      },
      {
        question: "À quoi sert l’opacité de la bordure ?",
        answer:
          "Une opacité plus faible rend la bordure transparente. En mode Intérieur, la photo apparaît à travers ; en mode Extérieur, la zone de la bordure devient partiellement transparente en PNG, WebP et AVIF, et se mélange au blanc en JPG.",
      },
    ],
  },
  "round-image": {
    name: "Arrondir les coins d’une image",
    shortName: "Coins arrondis",
    tagline: "Arrondissez les coins d’une image ou découpez-la en cercle, avec un fond transparent en PNG.",
    intro:
      "Arrondir les coins d’une image donne des coins doux à une photo, ou la transforme en cercle pour une photo de profil ou une icône d’application. Choisissez le préréglage Petit, Moyen ou Grand, définissez un rayon exact avec le curseur, ou cliquez sur Faire un cercle. Le résultat est enregistré en PNG par défaut : les coins découpés restent transparents.",
    seoTitle: "Arrondir les coins d’une image – Ou en cercle",
    seoDescription:
      "Arrondissez les coins d’une image ou découpez-la en cercle. Réglez le rayon, gardez un fond transparent en PNG ou choisissez une couleur pour le JPG.",
    keywords: [
      "arrondir les coins d’une image",
      "image coins arrondis en ligne",
      "mettre une image en rond",
      "créer une photo de profil ronde",
      "photo de profil ronde",
      "png coins arrondis",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre image",
        description: "Déposez, choisissez ou collez une image JPG, PNG, WebP ou HEIC d’iPhone.",
      },
      {
        title: "Choisissez la forme",
        description: "Cliquez sur Faire un cercle, choisissez des coins Petit, Moyen ou Grand, ou faites glisser le curseur de rayon.",
      },
      {
        title: "Choisissez le format",
        description:
          "PNG est sélectionné par défaut. Si vous choisissez JPG, choisissez du blanc, du noir ou une couleur personnalisée pour les coins.",
      },
      {
        title: "Téléchargez",
        description: "Cliquez sur Télécharger pour enregistrer l’image arrondie, ou copiez-la dans le presse-papiers.",
      },
    ],
    features: [
      {
        title: "Préréglages et rayon exact",
        description: "Préréglages Petit, Moyen et Grand, ou n’importe quel rayon de 0 jusqu’à la moitié du plus petit côté.",
      },
      {
        title: "Avatar rond",
        description: "Transforme l’image en cercle en un clic, prête pour une photo de profil.",
      },
      {
        title: "Coins transparents",
        description: "PNG, WebP et AVIF gardent la zone hors de la courbe transparente.",
      },
      {
        title: "Couleur de remplissage pour le JPG",
        description: "Quand vous enregistrez en JPG, les coins sont remplis de blanc, de noir ou de la couleur de votre choix.",
      },
    ],
    faqs: [
      {
        question: "Comment créer une photo de profil ronde ?",
        answer:
          "Cliquez sur Faire un cercle. Le cercle utilise le plus petit côté de l’image et il est centré : pour une photo qui n’est pas carrée, rognez-la d’abord en 1:1 pour centrer le visage et éviter les espaces vides sur les côtés.",
      },
      {
        question: "Pourquoi mes coins sont-ils blancs ou noirs au lieu d’être transparents ?",
        answer: "Le JPG ne gère pas la transparence. Choisissez PNG, WebP ou AVIF pour garder des coins transparents.",
      },
      {
        question: "Que signifient les préréglages Petit, Moyen et Grand ?",
        answer:
          "Le rayon maximal est égal à la moitié du plus petit côté de l’image. Petit, Moyen et Grand utilisent respectivement 10 %, 25 % et 50 % de ce maximum.",
      },
      {
        question: "Pourquoi mon image arrondie est-elle si lourde ?",
        answer:
          "Le PNG est sans perte : une photo d’appareil en pleine taille peut donner un gros fichier. Redimensionnez d’abord la photo, ou enregistrez en WebP, qui garde aussi la transparence et pèse bien moins lourd.",
      },
    ],
  },
  "favicon-generator": {
    name: "Générateur de favicon",
    shortName: "Favicon",
    tagline: "Créez un favicon.ico, une icône Apple Touch, des icônes Android et un manifeste web à partir d’une seule image, dans un seul ZIP.",
    intro:
      "Le générateur de favicon transforme un logo ou une image en l’ensemble des fichiers d’icône dont un site web a besoin. Il rogne l’image en un carré centré et crée un favicon.ico (en 16, 32 et 48 pixels), des icônes PNG de 16 à 512 pixels, un apple-touch-icon.png de 180 × 180 et un fichier site.webmanifest, le tout dans un seul ZIP. La page affiche aussi les balises link HTML à coller dans la section head de votre site.",
    seoTitle: "Générateur de favicon – ICO, PNG et Apple Touch Icon",
    seoDescription:
      "Générateur de favicon gratuit : depuis un logo PNG, JPG ou SVG, obtenez favicon.ico, des icônes PNG de 16 à 512 px, l’icône Apple Touch et un manifeste en ZIP.",
    keywords: [
      "générateur de favicon",
      "créer un favicon",
      "créer un favicon ico",
      "convertir png en ico",
      "générateur apple touch icon",
      "favicon à partir d’une image",
      "créer une icône de site web",
    ],
    howToSteps: [
      {
        title: "Importez votre logo",
        description:
          "Déposez ou choisissez une image PNG, JPG, SVG ou HEIC. Une image carrée d’au moins 512 × 512 pixels donne le meilleur résultat.",
      },
      {
        title: "Vérifiez qu’il est centré",
        description:
          "Les icônes sont découpées au centre de l’image. Si votre logo est décentré ou si l’image n’est pas carrée, rognez-la d’abord en 1:1 avec Rogner une image.",
      },
      {
        title: "Téléchargez le pack favicon",
        description: "Cliquez sur Télécharger le pack favicon (ZIP) pour obtenir tous les fichiers d’icône et le manifeste.",
      },
      {
        title: "Ajoutez-le à votre site",
        description:
          "Envoyez les fichiers dans le dossier racine de votre site, puis cliquez sur Copier le code et collez les balises HTML dans la section head de vos pages.",
      },
    ],
    features: [
      {
        title: "favicon.ico multi-tailles",
        description: "Un seul fichier ICO qui contient des icônes de 16 × 16, 32 × 32 et 48 × 48 pour les onglets et les favoris.",
      },
      {
        title: "Des icônes PNG pour chaque appareil",
        description: "Des fichiers PNG en 16, 32, 48, 64, 128, 192 et 512 pixels, plus un apple-touch-icon.png de 180 × 180.",
      },
      {
        title: "Manifeste d’application web",
        description: "Un fichier site.webmanifest qui pointe vers les icônes de 192 et 512 pixels, pour Android et les applications web installables.",
      },
      {
        title: "Petites tailles nettes",
        description: "Les icônes sont réduites en plusieurs étapes à partir de l’image complète, ce qui rend les versions de 16 et 32 pixels plus nettes.",
      },
      {
        title: "HTML prêt à coller",
        description: "Copiez en un clic les balises link des icônes et du manifeste.",
      },
    ],
    faqs: [
      {
        question: "Quelle taille doit faire l’image de mon favicon ?",
        answer:
          "Utilisez une image carrée d’au moins 512 × 512 pixels pour que la plus grande icône reste nette. Les formes simples et les couleurs vives restent reconnaissables en 16 × 16.",
      },
      {
        question: "Quels fichiers contient le ZIP ?",
        answer:
          "favicon.ico, de favicon-16x16.png à favicon-512x512.png (16, 32, 48, 64, 128, 192 et 512), apple-touch-icon.png en 180 × 180, et site.webmanifest.",
      },
      {
        question: "Où dois-je placer les fichiers du favicon ?",
        answer:
          "Envoyez-les dans le dossier racine de votre site web, au même endroit que votre page d’accueil. Collez ensuite les balises HTML affichées sur cette page dans la section head de chaque page.",
      },
      {
        question: "Pourquoi une partie de mon logo est-elle coupée ?",
        answer:
          "L’outil prend le plus grand carré centré de votre image. Si le logo est large ou décentré, rognez-le en carré avec un peu d’espace autour avant de générer les icônes.",
      },
      {
        question: "Puis-je utiliser un logo SVG ?",
        answer:
          "Oui. Le SVG est dessiné comme une image et enregistré en fichiers PNG et ICO. Le ZIP ne contient pas de favicon SVG.",
      },
      {
        question: "Dois-je modifier le fichier manifeste ?",
        answer:
          "Oui. site.webmanifest utilise le nom provisoire App et des couleurs de thème sombres. Ouvrez-le dans un éditeur de texte et modifiez name, short_name et les couleurs pour qu’ils correspondent à votre site.",
      },
    ],
  },
  "image-to-base64": {
    name: "Image en Base64",
    shortName: "Image → Base64",
    tagline: "Convertissez un fichier image en chaîne Base64 à copier, avec des extraits HTML et CSS prêts à l’emploi.",
    intro:
      "Image en Base64 encode un fichier image en texte Base64, pour le stocker ou l’envoyer sous forme de texte brut, par exemple dans du JSON, une page HTML ou un fichier CSS. La chaîne est créée à partir des octets d’origine du fichier : l’image n’est ni recompressée ni modifiée. L’outil affiche le nombre de caractères et vous donne aussi une balise img HTML et une règle CSS background-image qui contiennent l’image complète.",
    seoTitle: "Convertir une image en Base64 – Copier la chaîne",
    seoDescription:
      "Convertissez une image en Base64 gratuitement : les octets d’origine d’un JPG, PNG, WebP, GIF ou SVG, à copier en chaîne, en balise img HTML ou en règle CSS.",
    keywords: [
      "image en base64",
      "convertir une image en base64",
      "encoder une image en base64",
      "png en base64",
      "jpg en base64",
      "svg en base64",
      "chaîne base64 d’une image",
    ],
    howToSteps: [
      {
        title: "Ouvrez une image",
        description: "Déposez, choisissez ou collez n’importe quel fichier image. Les petites images, comme les icônes, conviennent le mieux.",
      },
      {
        title: "Récupérez la chaîne Base64",
        description: "La chaîne apparaît immédiatement, avec sa longueur en caractères et sa taille approximative.",
      },
      {
        title: "Copiez ce dont vous avez besoin",
        description: "Cliquez sur Copier le Base64 pour la chaîne seule, ou utilisez Copier le HTML ou Copier le CSS pour un extrait prêt à l’emploi.",
      },
      {
        title: "Collez-la dans votre code",
        description: "Collez la chaîne dans votre JSON, votre HTML, votre CSS ou votre script.",
      },
    ],
    features: [
      {
        title: "Encodage à l’octet près",
        description: "Le fichier d’origine est encodé tel quel, sans recompression ni changement de qualité.",
      },
      {
        title: "Informations de taille",
        description: "Voyez le nombre de caractères et la taille approximative de la chaîne avant de l’utiliser.",
      },
      {
        title: "Extraits HTML et CSS",
        description: "Copiez une balise img ou une règle background-image qui contient la data URI complète.",
      },
      {
        title: "Encodé en local",
        description: "Le fichier est lu et encodé dans votre navigateur et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "À quoi sert le Base64 pour les images ?",
        answer:
          "Le Base64 transforme les données binaires d’une image en caractères de texte. Les développeurs l’utilisent pour intégrer de petites images directement dans du HTML, du CSS, du JSON ou des modèles d’e-mail, sans charger de fichier image séparé.",
      },
      {
        question: "Pourquoi la chaîne Base64 est-elle plus lourde que le fichier image ?",
        answer:
          "Le Base64 utilise 4 caractères de texte pour 3 octets : le résultat est donc environ 33 % plus lourd. Une image de 30 KB devient environ 40 KB de texte.",
      },
      {
        question: "Quelle est la différence entre Base64 et data URI ?",
        answer:
          "Le Base64 est seulement le texte encodé. Une data URI ajoute un préfixe comme data:image/png;base64, pour que le navigateur connaisse le type de fichier. Cet outil donne la chaîne seule ; Image en data URI donne la version complète.",
      },
      {
        question: "Faut-il convertir de grandes images en Base64 ?",
        answer:
          "En général, non. Le Base64 convient surtout aux petites images comme les icônes. Les grandes photos alourdissent beaucoup votre HTML ou votre CSS, et le navigateur ne peut pas mettre l’image en cache comme un fichier séparé.",
      },
      {
        question: "Mon image est-elle modifiée pendant l’encodage ?",
        answer:
          "Non, ce sont les octets d’origine qui sont encodés. Seule exception : les photos HEIC d’iPhone, converties d’abord en PNG car la plupart des navigateurs ne savent pas afficher le HEIC.",
      },
    ],
  },
  "image-to-data-uri": {
    name: "Image en data URI",
    shortName: "Data URI",
    tagline: "Transformez une image en data URI complète, prête à coller dans un attribut src HTML ou une valeur CSS url().",
    intro:
      "Image en data URI convertit un fichier image en data URI : une seule ligne de texte qui contient à la fois le type de fichier et l’image encodée en Base64. Vous pouvez la coller directement dans un attribut src d’une balise img ou dans une valeur CSS url(), et l’image s’affiche sans fichier séparé. Le type MIME du préfixe est repris de votre fichier, et les octets de l’image ne sont pas modifiés.",
    seoTitle: "Convertir une image en data URI – Pour HTML et CSS",
    seoDescription:
      "Convertissez une image en data URI gratuitement : une chaîne data:image en Base64 avec le bon type MIME, à copier en balise img HTML ou en règle CSS.",
    keywords: [
      "image en data uri",
      "générateur de data uri",
      "convertir une image en data url",
      "data uri base64",
      "image intégrée en css",
      "intégrer une image en html",
      "image data url",
    ],
    howToSteps: [
      {
        title: "Ouvrez une image",
        description: "Déposez, choisissez ou collez n’importe quel fichier image, comme une icône, un logo ou un petit graphique.",
      },
      {
        title: "Récupérez la data URI",
        description: "La data URI complète, qui commence par data:image/, apparaît avec sa longueur et sa taille approximative.",
      },
      {
        title: "Copiez-la",
        description: "Cliquez sur Copier la data URI, ou utilisez Copier le HTML ou Copier le CSS pour un extrait prêt à l’emploi.",
      },
      {
        title: "Collez-la dans votre page",
        description: "Utilisez-la partout où une URL d’image classique fonctionne, comme une balise img ou un fond CSS.",
      },
    ],
    features: [
      {
        title: "Type MIME correct",
        description: "Le préfixe correspond à votre fichier, par exemple image/png, image/jpeg ou image/svg+xml.",
      },
      {
        title: "Octets d’origine",
        description: "Le fichier est encodé tel quel : la qualité et la taille ne changent pas à cause d’une recompression.",
      },
      {
        title: "Extraits prêts à copier",
        description: "Obtenez une balise img complète ou une règle background-image avec la data URI déjà intégrée.",
      },
      {
        title: "Confidentiel",
        description: "La data URI est créée dans votre navigateur : l’image n’est pas envoyée.",
      },
    ],
    faqs: [
      {
        question: "Qu’est-ce qu’une data URI ?",
        answer:
          "Une data URI est un lien qui contient le fichier lui-même au lieu de pointer vers lui. Pour une image, elle commence par data:image/png;base64, ou un préfixe similaire, et le navigateur l’affiche comme une URL d’image classique.",
      },
      {
        question: "Comment utiliser une data URI en CSS ?",
        answer:
          "Cliquez sur Copier le CSS pour obtenir une règle background-image avec l’URI complète dans url(), puis collez-la dans votre feuille de style.",
      },
      {
        question: "Quand faut-il éviter les data URI ?",
        answer:
          "Évitez-les pour les grandes images et pour les images utilisées sur de nombreuses pages. Le texte encodé est environ un tiers plus lourd que le fichier, et le navigateur ne peut pas le mettre en cache séparément.",
      },
      {
        question: "Les images en data URI fonctionnent-elles dans les e-mails ?",
        answer:
          "Cela dépend. Beaucoup de logiciels de messagerie, dont certains webmails, n’affichent pas les images en data URI : testez votre e-mail ou utilisez une image hébergée en ligne.",
      },
      {
        question: "Quels types d’image sont pris en charge ?",
        answer:
          "Toutes les images que votre navigateur sait ouvrir, comme JPG, PNG, GIF, WebP, AVIF et SVG. Les photos HEIC d’iPhone sont d’abord converties en PNG : leur data URI utilise donc image/png.",
      },
    ],
  },
  "base64-to-image": {
    name: "Base64 en image",
    shortName: "Base64 → Image",
    tagline: "Collez une chaîne Base64 ou une data URI pour afficher l’image et la télécharger en PNG, JPG ou WebP.",
    intro:
      "Base64 en image décode un texte Base64 pour retrouver une image que vous pouvez voir et enregistrer. Vous pouvez coller une chaîne Base64 seule, une data URI complète, ou un extrait CSS url() ou HTML src qui en contient une ; le Base64 compatible URL et les retours à la ligne sont gérés automatiquement. L’outil détecte si les données sont en PNG, JPEG, GIF, WebP, SVG, BMP ou AVIF, et affiche l’image décodée avec ses dimensions.",
    seoTitle: "Convertir Base64 en image – Aperçu et téléchargement",
    seoDescription:
      "Décodez du Base64 en image gratuitement : collez une chaîne Base64, une data URI ou un extrait CSS ou HTML, voyez l’image et téléchargez-la en PNG, JPG ou WebP.",
    keywords: [
      "base64 en image",
      "décoder une image base64",
      "base64 en png",
      "base64 en jpg",
      "data uri en image",
      "convertir une chaîne base64 en image",
      "visionneuse d’image base64",
    ],
    howToSteps: [
      {
        title: "Collez les données Base64",
        description: "Collez-les dans la zone de texte, cliquez sur Coller, ou chargez un fichier .txt qui contient la chaîne.",
      },
      {
        title: "Vérifiez l’aperçu",
        description: "L’image est décodée automatiquement et affichée avec sa largeur et sa hauteur. Un message d’erreur apparaît si le texte n’est pas valide.",
      },
      {
        title: "Choisissez un format d’export",
        description: "Sélectionnez PNG, JPG ou WebP.",
      },
      {
        title: "Téléchargez l’image",
        description: "Cliquez sur Télécharger pour l’enregistrer sur votre appareil.",
      },
    ],
    features: [
      {
        title: "Accepte de nombreuses formes",
        description:
          "Base64 seul, data URI, extraits CSS url() et HTML src, Base64 compatible URL, et texte réparti sur plusieurs lignes.",
      },
      {
        title: "Détection automatique du format",
        description: "Reconnaît PNG, JPEG, GIF, WebP, SVG, BMP et AVIF à partir des données elles-mêmes, même si le préfixe manque ou est faux.",
      },
      {
        title: "Aperçu immédiat",
        description: "Voyez l’image décodée et ses dimensions dès que vous collez le texte.",
      },
      {
        title: "Trois formats d’export",
        description: "Enregistrez le résultat en PNG, JPG ou WebP.",
      },
    ],
    faqs: [
      {
        question: "Quel type de texte Base64 puis-je coller ?",
        answer:
          "Une chaîne Base64 seule, une data URI comme data:image/png;base64,..., ou un extrait CSS ou HTML qui en contient une. Les espaces, les retours à la ligne et les caractères compatibles URL sont nettoyés automatiquement.",
      },
      {
        question: "Pourquoi ai-je une erreur ?",
        answer:
          "Le texte est souvent tronqué lors de la copie. Vérifiez que vous avez copié toute la chaîne, y compris la fin, qui peut contenir des signes =.",
      },
      {
        question: "Le fichier téléchargé est-il identique à l’original ?",
        answer:
          "L’image est décodée puis enregistrée de nouveau dans le format choisi. Le PNG garde chaque pixel, tandis que JPG et WebP sont de nouveau compressés. Les GIF animés deviennent une seule image fixe, et les graphiques SVG sont enregistrés en images matricielles.",
      },
      {
        question: "Comment l’outil sait-il de quel type d’image il s’agit ?",
        answer:
          "Chaque format commence par une signature connue, par exemple iVBORw0KGgo pour le PNG ou /9j/ pour le JPEG. L’outil lit ces premiers caractères pour décoder l’image correctement.",
      },
      {
        question: "Mes données Base64 sont-elles envoyées sur un serveur ?",
        answer: "Non. Le texte est décodé dans votre navigateur et l’image est créée sur votre appareil.",
      },
    ],
  },
  "svg-to-png": {
    name: "SVG en PNG",
    shortName: "SVG → PNG",
    tagline: "Convertissez des fichiers vectoriels SVG en images PNG nettes en taille 1x, 2x, 4x ou 8x, avec la transparence conservée.",
    intro:
      "SVG en PNG transforme un graphique vectoriel, comme un logo ou une icône, en image PNG pour les endroits qui n’acceptent pas les fichiers SVG. Choisissez 1x, 2x, 4x ou 8x la taille du SVG ; comme le vecteur est redessiné à cette taille, une échelle plus grande donne une image plus nette, et non plus floue. Les fonds transparents restent transparents dans le PNG. Si vous convertissez plusieurs SVG à la fois, chaque fichier peut sortir avec la même largeur ou hauteur.",
    seoTitle: "Convertir SVG en PNG – Haute résolution, transparent",
    seoDescription:
      "Convertissez un SVG en PNG gratuitement : export en 1x, 2x, 4x ou 8x pour des images nettes en haute résolution, avec fond transparent. Dans votre navigateur.",
    keywords: [
      "convertir svg en png",
      "svg en png",
      "svg en png haute résolution",
      "svg en png transparent",
      "exporter un svg en png",
      "convertisseur svg",
    ],
    howToSteps: [
      {
        title: "Ouvrez un fichier SVG",
        description: "Déposez un fichier .svg dans la zone d’import ou cliquez pour en choisir un.",
      },
      {
        title: "Choisissez l’échelle",
        description: "Sélectionnez 1x, 2x, 4x ou 8x. La largeur et la hauteur de sortie en pixels s’affichent sous les boutons.",
      },
      {
        title: "Téléchargez le PNG",
        description: "Cliquez sur Télécharger PNG pour enregistrer l’image, ou copiez-la dans le presse-papiers.",
      },
    ],
    features: [
      {
        title: "Net à toutes les échelles",
        description: "Le vecteur est redessiné à la taille choisie : les traits et le texte restent nets.",
      },
      {
        title: "Fond transparent",
        description: "Les zones sans remplissage du SVG restent transparentes dans le PNG.",
      },
      {
        title: "Aperçu de la taille de sortie",
        description: "Voyez les dimensions exactes en pixels pour chaque échelle avant de télécharger.",
      },
      {
        title: "PNG sans perte",
        description: "L’image rendue est enregistrée en PNG, sans perte due à la compression.",
      },
    ],
    faqs: [
      {
        question: "Comment obtenir un PNG en haute résolution à partir d’un SVG ?",
        answer:
          "Choisissez 4x ou 8x. Un SVG de 256 × 256 devient 1024 × 1024 en 4x ou 2048 × 2048 en 8x, et reste net car il est redessiné à cette taille.",
      },
      {
        question: "Pourquoi la taille de sortie n’est-elle pas celle que j’attendais ?",
        answer:
          "La taille 1x vient de la largeur et de la hauteur définies dans le fichier SVG. Si le SVG n’a qu’une viewBox, sans largeur ni hauteur, le navigateur peut utiliser une taille par défaut ; ajoutez les attributs width et height pour la contrôler.",
      },
      {
        question: "Pourquoi des polices ou des images manquent-elles dans mon PNG ?",
        answer:
          "Quand un SVG est dessiné comme une image, les navigateurs ne chargent pas les fichiers externes auxquels il renvoie, comme les polices web ou les images liées. Convertissez le texte en tracés et intégrez les images dans le SVG avant la conversion.",
      },
      {
        question: "Le PNG gardera-t-il le fond transparent ?",
        answer: "Oui. Toute zone du SVG sans remplissage ni fond reste transparente.",
      },
      {
        question: "Puis-je convertir un SVG en JPG ?",
        answer:
          "Cet outil enregistre uniquement en PNG. Pour obtenir un JPG, convertissez d’abord en PNG, puis ouvrez le PNG dans PNG en JPG, où vous pouvez aussi choisir une couleur de fond.",
      },
    ],
  },
  "svg-to-jpg": {
    name: "SVG en JPG",
    shortName: "SVG → JPG",
    tagline: "Transformez des graphiques SVG en images JPG à n’importe quelle échelle, avec la couleur de fond de votre choix. La conversion se fait sur votre appareil.",
    intro: "Les graphiques SVG restent nets à toutes les tailles, mais beaucoup d’applications, de réseaux sociaux et de formulaires d’envoi n’acceptent que des images classiques. SVG en JPG redessine le SVG à l’échelle de votre choix, de 1x à 8x, et l’enregistre en JPG. Le JPG ne gère pas la transparence : les zones transparentes sont remplies de blanc ou d’une couleur que vous choisissez. La conversion se fait dans votre navigateur, donc le fichier ne quitte jamais votre appareil. Si vous convertissez plusieurs SVG à la fois, chaque fichier peut sortir avec la même largeur ou hauteur.",
    seoTitle: "Convertir SVG en JPG – Toutes tailles, gratuit",
    seoDescription: "Convertissez des graphiques SVG en JPG dans votre navigateur, à l’échelle 1x à 8x, avec la couleur de fond de votre choix. Gratuit, rien n’est envoyé.",
    keywords: [
      "svg en jpg",
      "convertir svg en jpg",
      "svg en jpeg",
      "convertisseur svg en jpg",
      "svg en image",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre SVG",
        description: "Déposez, choisissez ou collez un fichier .svg.",
      },
      {
        title: "Choisissez l’échelle et le fond",
        description: "Choisissez 1x, 2x, 4x ou 8x, et la couleur qui remplit les zones transparentes.",
      },
      {
        title: "Téléchargez le JPG",
        description: "Enregistrez le JPG et utilisez-le partout.",
      },
    ],
    features: [
      {
        title: "Net à toutes les tailles",
        description: "Le SVG est redessiné à l’échelle choisie, donc les bords restent nets.",
      },
      {
        title: "Couleur de fond au choix",
        description: "Les zones transparentes sont remplies de blanc ou de n’importe quelle couleur.",
      },
      {
        title: "S’ouvre partout",
        description: "Le JPG fonctionne dans toutes les applications, sur tous les réseaux sociaux et dans tous les formulaires d’envoi.",
      },
      {
        title: "Conversion privée",
        description: "Le fichier est converti sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "SVG en JPG ou SVG en PNG ?",
        answer: "Choisissez le PNG pour les logos et les icônes, afin de garder la transparence et des aplats de couleur parfaits. Choisissez le JPG quand un site ou un formulaire demande du JPG, ou pour les illustrations avec des dégradés.",
      },
      {
        question: "Quelle échelle utiliser ?",
        answer: "2x convient à la plupart des écrans. Utilisez 4x ou 8x pour l’impression ou les grands écrans.",
      },
      {
        question: "Pourquoi mon SVG s’affiche-t-il différemment ?",
        answer: "Les SVG qui chargent des polices ou des images depuis le web peuvent ne pas afficher ces éléments. Convertissez d’abord le texte en tracés dans votre logiciel de graphisme.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer: "Non. Votre navigateur dessine le SVG sur votre appareil.",
      },
    ],
  },
  "svg-to-webp": {
    name: "SVG en WebP",
    shortName: "SVG → WebP",
    tagline: "Transformez des graphiques SVG en images WebP légères à n’importe quelle échelle, transparence comprise. La conversion se fait sur votre appareil.",
    intro: "Il arrive qu’un site, une application ou un outil de création d’e-mails ait besoin d’une image classique plutôt que d’un SVG. SVG en WebP redessine le SVG à l’échelle de votre choix, de 1x à 8x, et l’enregistre en WebP, un format léger que tous les navigateurs actuels affichent et qui conserve la transparence. La conversion se fait dans votre navigateur, donc le fichier ne quitte jamais votre appareil. Si vous convertissez plusieurs SVG à la fois, chaque fichier peut sortir avec la même largeur ou hauteur.",
    seoTitle: "Convertir SVG en WebP – Fichiers légers, transparence",
    seoDescription: "Convertissez des graphiques SVG en WebP dans votre navigateur, à l’échelle 1x à 8x, transparence conservée. Gratuit, rien n’est envoyé.",
    keywords: [
      "svg en webp",
      "convertir svg en webp",
      "convertisseur svg en webp",
      "svg en image",
      "webp transparent",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre SVG",
        description: "Déposez, choisissez ou collez un fichier .svg.",
      },
      {
        title: "Choisissez l’échelle et la qualité",
        description: "Choisissez 1x, 2x, 4x ou 8x, et la qualité du WebP.",
      },
      {
        title: "Téléchargez le WebP",
        description: "Enregistrez le WebP et utilisez-le sur votre site ou dans votre application.",
      },
    ],
    features: [
      {
        title: "Net à toutes les tailles",
        description: "Le SVG est redessiné à l’échelle choisie, donc les bords restent nets.",
      },
      {
        title: "Transparence conservée",
        description: "Les zones transparentes restent transparentes dans le WebP.",
      },
      {
        title: "Fichiers légers",
        description: "Pour une même image, un WebP est généralement bien plus léger qu’un PNG.",
      },
      {
        title: "Conversion privée",
        description: "Le fichier est converti sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi ne pas simplement utiliser le SVG ?",
        answer: "Gardez le SVG là où il est pris en charge. Utilisez le WebP là où seules les images classiques sont acceptées, comme dans certaines applications, certains outils de création d’e-mails et certains envois d’images.",
      },
      {
        question: "Quelle échelle utiliser ?",
        answer: "2x convient à la plupart des écrans. Utilisez 4x ou 8x pour les grands écrans.",
      },
      {
        question: "Pourquoi mon SVG s’affiche-t-il différemment ?",
        answer: "Les SVG qui chargent des polices ou des images depuis le web peuvent ne pas afficher ces éléments. Convertissez d’abord le texte en tracés dans votre logiciel de graphisme.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer: "Non. Votre navigateur dessine le SVG sur votre appareil.",
      },
    ],
  },
  "photo-filters": {
    name: "Filtres et effets photo",
    shortName: "Filtres",
    tagline: "Appliquez des styles prêts à l’emploi comme Vintage, Noir ou Cinématique, puis réglez la luminosité, le contraste, les couleurs et le vignettage.",
    intro:
      "Filtres et effets photo change le style et l’ambiance d’une photo. Commencez par l’un des huit préréglages, comme Cinématique, Vintage années 70, Noir intense ou Coucher de soleil, puis réglez avec des curseurs la luminosité, le contraste, la saturation, le sépia, le noir et blanc, la teinte, la clarté, le vignettage et le flou doux. Une vue partagée vous permet de comparer la photo retouchée avec l’original avant de la télécharger en PNG, JPG ou WebP. Chaleur et Teinte corrigent une dominante jaune, bleue ou verte, et un curseur d’intensité adoucit n’importe quel filtre.",
    seoTitle: "Filtres photo en ligne – Effets et préréglages gratuits",
    seoDescription:
      "Filtres photo gratuits en ligne : Vintage, Noir, Cinématique et plus, réglage de la luminosité, du contraste, de la saturation et du vignettage, avant/après.",
    keywords: [
      "filtre photo en ligne",
      "ajouter un filtre à une photo",
      "mettre une photo en noir et blanc",
      "filtre photo vintage",
      "filtre sépia en ligne",
      "régler la luminosité et le contraste en ligne",
      "effet vignettage",
    ],
    howToSteps: [
      {
        title: "Importez une photo",
        description: "Déposez, choisissez ou collez une image JPG, PNG ou WebP.",
      },
      {
        title: "Choisissez un préréglage",
        description:
          "Essayez Cinématique, Vintage années 70, Cyberpunk, Noir intense, Coucher de soleil, Fondu froid, HDR dramatique ou Négatif. Original retire tous les effets. Baissez l’intensité du filtre pour un rendu plus discret.",
      },
      {
        title: "Affinez avec les curseurs",
        description:
          "Réglez la luminosité, le contraste, la saturation, le sépia, le noir et blanc, la teinte, la clarté, le vignettage et le flou doux jusqu’à obtenir le rendu voulu. Chaleur et Teinte corrigent une dominante de couleur.",
      },
      {
        title: "Comparez et téléchargez",
        description: "Utilisez la comparaison avec l’original pour vérifier l’avant et l’après, puis téléchargez en PNG, WebP ou JPG, ou copiez l’image.",
      },
    ],
    features: [
      {
        title: "Huit préréglages en un clic",
        description: "Des styles prêts à l’emploi, des tons vintage chauds au noir et blanc très contrasté.",
      },
      {
        title: "Onze curseurs de réglage",
        description: "Luminosité, contraste et saturation jusqu’à 200 %, plus chaleur, teinte, sépia, monochrome, nuance, clarté, vignette et flou.",
      },
      {
        title: "Vue avant/après",
        description: "Faites glisser la ligne de séparation sur la photo pour comparer l’original et la version retouchée, sur ordinateur comme sur écran tactile.",
      },
      {
        title: "Export en pleine résolution",
        description: "Les effets sont appliqués à la photo en pleine taille au moment du téléchargement.",
      },
    ],
    faqs: [
      {
        question: "Comment mettre une photo en noir et blanc ?",
        answer:
          "Cliquez sur le préréglage Noir intense pour un rendu très contrasté, ou réglez le curseur Noir et blanc sur 100 % et ajustez vous-même la luminosité et le contraste.",
      },
      {
        question: "Puis-je annuler un filtre ?",
        answer:
          "Oui. Cliquez sur Réinitialiser pour revenir à tout moment au rendu d’origine. Votre fichier d’origine n’est jamais modifié.",
      },
      {
        question: "Appliquer un filtre réduit-il la résolution ?",
        answer:
          "Non. Le fichier téléchargé a la même largeur et la même hauteur que votre photo d’origine.",
      },
      {
        question: "Quel format de téléchargement choisir ?",
        answer:
          "JPG et WebP sont enregistrés à 95 % de qualité et sont bien plus légers pour les photos. Le PNG garde chaque pixel mais donne des fichiers lourds pour les photos.",
      },
      {
        question: "Puis-je utiliser les filtres sur des photos HEIC d’iPhone ?",
        answer:
          "Cet outil n’ouvre pas les fichiers HEIC. Convertissez d’abord la photo en JPG avec le Convertisseur d’image universel, puis ouvrez le JPG ici.",
      },
    ],
  },
  "meme-generator": {
    name: "Générateur de mèmes",
    shortName: "Créer un mème",
    tagline: "Créez un mème à partir de votre photo ou d’un modèle, avec du texte bien visible en haut, au milieu et en bas.",
    intro:
      "Le générateur de mèmes ajoute des légendes de mème classiques sur une image. Importez votre propre image ou partez de l’un des huit modèles simples intégrés, puis saisissez les légendes du haut, du milieu et du bas ; les lignes longues passent automatiquement à la ligne pour tenir dans la largeur. Choisissez la police (Impact par défaut), la taille, la couleur du texte et du contour, l’alignement et les majuscules, puis téléchargez le mème en PNG, JPG ou WebP, sans filigrane. Choisissez Bandeaux pour le style moderne : des légendes noires dans des bandeaux blancs au-dessus et au-dessous de l’image, sans rien masquer.",
    seoTitle: "Générateur de mèmes – Ajoutez du texte à une image",
    seoDescription:
      "Créez un mème gratuitement : texte en haut, au milieu et en bas d’une photo ou d’un modèle, police, taille et contour au choix, téléchargement sans filigrane.",
    keywords: [
      "générateur de mème",
      "créer un mème",
      "faire un mème",
      "ajouter du texte de mème sur une image",
      "mème police impact",
      "générateur de mème sans filigrane",
      "mème personnalisé avec sa photo",
    ],
    howToSteps: [
      {
        title: "Choisissez une image",
        description: "Importez ou collez une image JPG, PNG ou WebP, ou cliquez sur l’un des modèles rapides.",
      },
      {
        title: "Écrivez les légendes",
        description: "Saisissez les légendes du haut et du bas, et ajoutez une légende au milieu si besoin.",
      },
      {
        title: "Mettez le texte en forme",
        description: "Choisissez la police, la taille, la couleur du texte, la couleur et l’épaisseur du contour, l’alignement, et l’utilisation ou non des majuscules.",
      },
      {
        title: "Téléchargez ou copiez",
        description: "Téléchargez le mème en PNG, WebP ou JPG, ou copiez-le dans le presse-papiers pour le coller dans une conversation.",
      },
    ],
    features: [
      {
        title: "Trois zones de texte",
        description: "Légendes en haut, au milieu et en bas, avec retour à la ligne automatique pour les textes longs.",
      },
      {
        title: "Style de mème classique",
        description: "Texte Impact blanc avec contour noir par défaut, ainsi que les polices Arial, Comic Sans, Montserrat et Times.",
      },
      {
        title: "Le texte suit la taille de l’image",
        description: "La taille du texte dépend de la hauteur de l’image : les légendes ont le même rendu sur les petites et les grandes images.",
      },
      {
        title: "Sans filigrane",
        description: "Votre mème est enregistré exactement tel que vous le voyez, sans logo ajouté.",
      },
    ],
    faqs: [
      {
        question: "Le mème a-t-il un filigrane ?",
        answer: "Non. L’image téléchargée contient uniquement votre image et vos légendes.",
      },
      {
        question: "Quelle police utilise-t-on généralement pour les mèmes ?",
        answer:
          "Le style de mème classique est l’Impact en blanc avec un contour noir, c’est le réglage par défaut ici. Si une police n’est pas installée sur votre appareil, le navigateur en utilise une proche.",
      },
      {
        question: "Puis-je utiliser ma propre image ?",
        answer: "Oui. Importez une image JPG, PNG ou WebP, ou collez-en une depuis le presse-papiers avec Ctrl+V.",
      },
      {
        question: "Ma légende couvre trop l’image. Que faire ?",
        answer:
          "Choisissez Bandeaux pour placer les légendes du haut et du bas au-dessus et au-dessous de l’image plutôt que dessus. Vous pouvez aussi réduire la taille du texte ou en déplacer une partie dans une autre légende ; les longues légendes passent à la ligne automatiquement.",
      },
      {
        question: "Puis-je créer des mèmes sur mon téléphone ?",
        answer:
          "Oui. Le générateur de mèmes fonctionne dans les navigateurs mobiles ; saisissez vos légendes et utilisez le bouton de téléchargement pour enregistrer l’image.",
      },
    ],
  },
  "split-image": {
    name: "Découper une image en grille",
    shortName: "Découper en grille",
    tagline: "Découpez une image en grille de tuiles, comme une grille Instagram 3×3 ou un carrousel panoramique, et téléchargez un ZIP.",
    intro:
      "Découper une image en grille divise une image en lignes et en colonnes de fichiers séparés. Utilisez le préréglage Instagram 3×3 pour une grille de profil, Panorama 3×1 ou Carrousel 2×1 pour des publications à faire défiler, 2×2 pour quatre parts égales, ou définissez votre propre grille jusqu’à 12 lignes et 12 colonnes. Toutes les tuiles se téléchargent ensemble sous forme de fichiers PNG numérotés dans un ZIP, ou vous pouvez cliquer sur une tuile pour n’enregistrer qu’elle. Instagram affiche désormais la grille du profil en 3:4 : le préréglage Grille Instagram 3×3 (3:4) découpe les tuiles dans cette forme, numérotées dans l’ordre de publication.",
    seoTitle: "Découper une image en grille – Instagram 3×3, panorama",
    seoDescription:
      "Découpez une image en grille gratuitement : grille Instagram 3x3, carrousel panoramique ou grille jusqu’à 12x12, et toutes les tuiles dans un seul ZIP.",
    keywords: [
      "découper une image en grille",
      "découper une image en plusieurs parties",
      "créer une grille instagram",
      "découper un panorama pour un carrousel instagram",
      "couper une image en morceaux",
      "photo en grille 3x3",
      "diviser une image en tuiles",
    ],
    howToSteps: [
      {
        title: "Importez votre image",
        description: "Déposez, choisissez ou collez une image JPG, PNG ou WebP.",
      },
      {
        title: "Choisissez la grille",
        description:
          "Choisissez Grille Instagram 3×3, Panorama 3×1, Carrousel 2×1 ou Quatre carrés (2×2), ou saisissez votre propre nombre de lignes et de colonnes.",
      },
      {
        title: "Vérifiez l’aperçu",
        description: "L’aperçu montre où l’image sera coupée et le numéro de chaque tuile.",
      },
      {
        title: "Téléchargez les tuiles",
        description: "Cliquez sur Télécharger toutes les tuiles (ZIP), ou cliquez sur une tuile dans l’aperçu pour ne télécharger qu’elle.",
      },
    ],
    features: [
      {
        title: "Préréglages pour les réseaux sociaux",
        description: "En un clic : une grille de profil 3×3, un carrousel panoramique de 3 ou 2 images, ou un découpage 2×2.",
      },
      {
        title: "Grilles personnalisées",
        description: "Toutes les combinaisons de 1 à 12 lignes et de 1 à 12 colonnes, jusqu’à 144 tuiles.",
      },
      {
        title: "Tuiles numérotées",
        description: "Les fichiers sont nommés tile_01, tile_02, etc., de gauche à droite et de haut en bas.",
      },
      {
        title: "Aucune perte de qualité",
        description: "Les tuiles sont découpées dans l’image en pleine résolution et enregistrées en PNG sans perte.",
      },
    ],
    faqs: [
      {
        question: "Dans quel ordre publier les tuiles sur Instagram ?",
        answer:
          "Avec un préréglage de grille Instagram, les tuiles sont nommées dans l’ordre de publication : post-01 est la tuile en bas à droite, publiée en premier, et le plus grand numéro, en haut à gauche, est publié en dernier. Les numéros de l’aperçu suivent le même ordre.",
      },
      {
        question: "Quelle image utiliser pour une grille 3×3 ?",
        answer:
          "Instagram affiche désormais les publications du profil en tuiles 3:4 : utilisez le préréglage Grille Instagram 3×3 (3:4) avec une image d’environ 3:4. Pour l’ancienne grille carrée, utilisez le préréglage carré avec une image carrée.",
      },
      {
        question: "Comment découper un panorama pour un carrousel ?",
        answer:
          "Choisissez Panorama 3×1 pour trois images ou Carrousel 2×1 pour deux. Pour des images carrées, la photo doit être trois fois (ou deux fois) plus large que haute.",
      },
      {
        question: "Toutes les tuiles ont-elles exactement la même taille ?",
        answer:
          "Si la largeur ou la hauteur ne se divise pas exactement, la dernière colonne ou la dernière ligne reçoit les pixels en trop : elle peut donc être plus grande d’un ou deux pixels.",
      },
      {
        question: "Le découpage réduit-il la qualité de l’image ?",
        answer: "Non. Chaque tuile est découpée dans les pixels d’origine et enregistrée en PNG, un format sans perte.",
      },
    ],
  },
  "censor-image": {
    name: "Flouter ou pixeliser une image",
    shortName: "Censurer",
    tagline: "Masquez des visages, des plaques d’immatriculation, des noms ou des numéros sur une photo avec une bande noire, une pixellisation ou un flou.",
    intro:
      "Flouter ou pixeliser une image masque les informations privées d’une photo avant de la partager. Dessinez des rectangles ou des ovales sur les visages, les plaques d’immatriculation, les adresses ou les numéros de compte, et choisissez pour chaque zone une bande noire, une pixellisation ou un flou. Les zones floutées sont posées sur une couche fortement pixelisée : les détails d’origine ne peuvent pas réapparaître sur les bords.",
    seoTitle: "Flouter ou pixeliser une image – Visages et texte",
    seoDescription:
      "Floutez, pixelisez ou masquez en noir visages, plaques d’immatriculation et texte privé, avec des rectangles ou des ovales. Gratuit, rien n’est envoyé.",
    keywords: [
      "flouter une image en ligne",
      "pixeliser une image",
      "censurer une photo",
      "flouter un visage sur une photo",
      "masquer une partie d’une image",
      "cacher du texte sur une capture d’écran",
      "flouter une plaque d’immatriculation",
    ],
    howToSteps: [
      {
        title: "Importez l’image",
        description: "Déposez, choisissez ou collez une image JPG, PNG ou WebP, comme une photo ou une capture d’écran.",
      },
      {
        title: "Choisissez la forme et la méthode",
        description:
          "Sélectionnez Rectangle ou Ovale, puis Pixeliser, Flouter ou Bande noire. Pour la pixellisation et le flou, réglez l’intensité de 4 à 45.",
      },
      {
        title: "Dessinez sur les informations privées",
        description: "Faites glisser sur chaque zone à masquer. Utilisez Annuler pour retirer la dernière zone, ou supprimez toutes les zones pour recommencer.",
      },
      {
        title: "Téléchargez l’image censurée",
        description: "Téléchargez-la en PNG, WebP ou JPG, ou copiez-la dans le presse-papiers.",
      },
    ],
    features: [
      {
        title: "Trois méthodes de masquage",
        description: "Bandes noires unies, pixellisation en mosaïque, ou flou par-dessus une base pixelisée.",
      },
      {
        title: "Rectangles et ovales",
        description: "Utilisez des ovales pour les visages et des rectangles pour le texte, les plaques et les numéros.",
      },
      {
        title: "Plusieurs méthodes sur une même image",
        description: "Chaque zone garde la méthode et l’intensité utilisées pour la dessiner : vous pouvez masquer un nom en noir et flouter un visage.",
      },
      {
        title: "Fiable sur les grandes photos",
        description: "L’intensité est adaptée à la résolution de l’image : les photos en haute résolution sont masquées tout aussi bien.",
      },
      {
        title: "Annuler et tout effacer",
        description: "Retirez la dernière zone ou toutes les zones sans recharger la photo.",
      },
    ],
    faqs: [
      {
        question: "Quelle méthode est la plus sûre pour masquer du texte ?",
        answer:
          "La bande noire remplace complètement les pixels : c’est le choix le plus sûr pour les mots de passe, les numéros de compte et les documents. Une pixellisation ou un flou fort fonctionne aussi, mais un petit texte avec des réglages faibles peut parfois être deviné.",
      },
      {
        question: "Quelqu’un peut-il annuler le flou dans le fichier téléchargé ?",
        answer:
          "Les pixels de chaque zone sont remplacés dans l’image téléchargée, et non cachés sur un calque séparé. Votre photo d’origine sur votre appareil n’est pas modifiée : ne partagez que la copie censurée.",
      },
      {
        question: "Les données EXIF sont-elles aussi supprimées ?",
        answer:
          "Oui. Le fichier téléchargé est créé à partir des pixels affichés : les informations de l’appareil photo et la position GPS de l’original n’y figurent pas.",
      },
      {
        question: "Puis-je utiliser différents effets sur la même image ?",
        answer:
          "Oui. Changez la méthode ou l’intensité avant de dessiner la zone suivante. Les zones déjà dessinées gardent leurs propres réglages.",
      },
      {
        question: "Est-ce que cela fonctionne sur téléphone ?",
        answer: "Oui. Faites glisser votre doigt sur la zone à masquer pour dessiner un rectangle ou un ovale.",
      },
    ],
  },
  "remove-background": {
    name: "Supprimer l’arrière-plan",
    shortName: "Supprimer le fond",
    tagline: "Supprimez l’arrière-plan d’une photo avec une IA qui fonctionne sur votre appareil, et enregistrez un PNG transparent.",
    intro:
      "Supprimer l’arrière-plan détoure le sujet principal d’une photo et retire tout ce qui se trouve derrière. L’outil utilise un modèle d’IA qui fonctionne dans votre navigateur : vos images ne quittent jamais votre appareil. Choisissez « Rapide », un modèle plus petit, rapide et idéal pour les photos de personnes, ou « Qualité maximale », un modèle plus grand qui donne de meilleurs résultats sur tous les sujets, y compris les produits, les animaux et les objets. Enregistrez le résultat en PNG transparent, ou placez-le sur une couleur unie. Si l’IA oublie une mèche ou laisse un bout de fond, corrigez-le avec le pinceau pour effacer et restaurer.",
    seoTitle: "Supprimer l’arrière-plan d’une image – Gratuit, en local",
    seoDescription:
      "Supprimer l’arrière-plan d’une image gratuitement, par IA dans le navigateur : modèle rapide ou qualité maximale, PNG transparent. Vos photos restent en local.",
    keywords: [
      "supprimer l’arrière-plan d’une image",
      "supprimer le fond d’une photo",
      "détourer une image",
      "enlever le fond d’une photo gratuitement",
      "rendre le fond transparent",
      "fond transparent png",
      "détourer une photo en ligne",
    ],
    howToSteps: [
      {
        title: "Importez une photo",
        description: "Déposez, choisissez ou collez une image JPG, PNG ou WebP.",
      },
      {
        title: "Choisissez un modèle",
        description:
          "« Rapide » est sélectionné par défaut et convient bien aux photos de personnes. Choisissez « Qualité maximale » pour les produits, les animaux, les objets, ou chaque fois que vous voulez les contours les plus nets.",
      },
      {
        title: "Téléchargez le modèle une seule fois",
        description:
          "La première fois que vous utilisez un modèle, votre navigateur le télécharge : environ 16 MB pour « Rapide » et environ 100 MB pour « Qualité maximale », qui vous demande votre accord avant de commencer. Ensuite, il reste stocké dans votre navigateur.",
      },
      {
        title: "Choisissez le fond et téléchargez",
        description: "Gardez-le transparent et enregistrez en PNG, ou choisissez une couleur unie et enregistrez en PNG ou JPG.",
      },
    ],
    features: [
      {
        title: "Une IA qui fonctionne sur votre appareil",
        description: "Le modèle fonctionne dans votre navigateur : vos photos ne sont jamais envoyées sur un serveur.",
      },
      {
        title: "Deux modèles au choix",
        description: "« Rapide » est vif et idéal pour les personnes. « Qualité maximale » est plus lourd et plus lent, mais donne de meilleurs résultats sur tous les sujets.",
      },
      {
        title: "Téléchargé une seule fois",
        description: "Chaque modèle est stocké dans votre navigateur après sa première utilisation, et l’outil indique ceux qui sont déjà téléchargés.",
      },
      {
        title: "Fond transparent ou coloré",
        description: "Enregistrez un PNG transparent, ou placez le sujet sur la couleur unie de votre choix.",
      },
    ],
    faqs: [
      {
        question: "Mes photos sont-elles envoyées sur un serveur ?",
        answer:
          "Non. Seul le modèle d’IA est téléchargé dans votre navigateur. Vos photos sont traitées sur votre appareil et ne sont envoyées nulle part.",
      },
      {
        question: "Existe-t-il un outil IA gratuit pour supprimer l’arrière-plan ?",
        answer: "Oui, celui-ci. Il est gratuit, sans inscription, sans filigrane et sans limite de photos. L’IA fonctionne dans votre navigateur, vos photos ne sont donc pas envoyées."
      },
      {
        question: "Quelle est la différence entre « Rapide » et « Qualité maximale » ?",
        answer:
          "« Rapide » utilise un modèle plus petit (environ 16 MB) et prend environ 5 secondes par photo ; il fonctionne bien pour les personnes, mais peut manquer certaines parties des objets. « Qualité maximale » utilise un modèle plus grand (environ 100 MB) et prend environ 5 à 10 secondes dans Chrome ou Edge sur les ordinateurs récents et les téléphones avec 8 Go de mémoire, et environ 20 à 45 secondes sur les autres appareils, avec de meilleurs résultats sur les produits, les animaux, les objets et les personnes.",
      },
      {
        question: "Pourquoi la première utilisation prend-elle plus de temps ?",
        answer:
          "Le modèle doit d’abord être téléchargé. « Qualité maximale » vous demande votre accord avant de télécharger son modèle de 100 MB. Après la première utilisation, votre navigateur garde le modèle, donc les photos suivantes démarrent bien plus vite.",
      },
      {
        question: "Est-ce que cela fonctionne sur iPhone et Android ?",
        answer:
          "Oui. « Rapide » est le meilleur choix sur téléphone. « Qualité maximale » fonctionne aussi sur téléphone, mais son téléchargement plus lourd et son traitement plus long s’y font davantage sentir, surtout avec des données mobiles.",
      },
      {
        question: "Puis-je mettre une nouvelle couleur de fond derrière le sujet ?",
        answer:
          "Oui. Choisissez une couleur unie, puis enregistrez en PNG ou JPG. Pour un fond transparent, enregistrez en PNG.",
      },
      {
        question: "Comment supprimer un fond blanc ?",
        answer: "Ajoutez la photo : l’IA supprime le fond blanc comme n’importe quel autre. Pour les logos, icônes et dessins sur fond blanc uni, le « Créateur de PNG transparent » donne souvent un meilleur résultat : il rend transparent exactement le blanc, ou la couleur choisie, et garde des bords nets. Enregistrez en PNG pour conserver la transparence."
      },
      {
        question: "Pourquoi certains contours ne sont-ils pas parfaits ?",
        answer:
          "Les cheveux fins, la fourrure, le verre et les sujets de couleur proche de l’arrière-plan sont difficiles pour tous les modèles. Essayez « Qualité maximale », ou utilisez une photo avec un contraste net entre le sujet et l’arrière-plan. Vous pouvez aussi les corriger à la main : choisissez « Effacer ou restaurer au pinceau » pour retirer des restes de fond ou reprendre de la photo les cheveux et bords manquants, avec annulation.",
      },
    ],
  },
  "bulk-remove-background": {
    name: "Supprimer l’arrière-plan par lot",
    shortName: "Détourer par lot",
    tagline: "Supprimez l’arrière-plan d’un maximum de 50 photos à la fois avec une IA qui fonctionne sur votre appareil, puis téléchargez-les dans un ZIP.",
    intro: "Cet outil supprime l’arrière-plan de nombreuses photos en une seule fois, par exemple une série de photos produit pour une boutique en ligne ou les photos de profil d’une équipe. Il utilise les mêmes modèles d’IA que Supprimer l’arrière-plan et fonctionne dans votre navigateur : les photos ne sont jamais envoyées. Ajoutez jusqu’à 50 photos, choisissez Rapide ou Qualité maximale, et elles sont traitées l’une après l’autre. Gardez un fond transparent ou une couleur unie, puis enregistrez chaque photo séparément ou toutes dans un ZIP.",
    seoTitle: "Supprimer l’arrière-plan de plusieurs images – Gratuit",
    seoDescription: "Supprimez l’arrière-plan de 50 photos à la fois, gratuitement. L’IA tourne dans le navigateur : vos photos restent chez vous. PNG transparent ou coloré, en ZIP.",
    keywords: [
      "supprimer arrière-plan plusieurs images",
      "détourer plusieurs photos",
      "supprimer fond par lot",
      "détourage en masse",
      "fond transparent plusieurs photos",
      "détourer photos produit"
    ],
    howToSteps: [
      {
        "title": "Ajoutez vos photos",
        "description": "Déposez jusqu’à 50 photos JPG, PNG ou WebP de 50 Mo maximum chacune, ou cliquez pour les choisir."
      },
      {
        "title": "Choisissez un modèle",
        "description": "Rapide convient aux photos de personnes. Qualité maximale donne des résultats plus nets pour les produits, les animaux et les objets ; son modèle, plus lourd, se télécharge une fois, après votre accord."
      },
      {
        "title": "Supprimez les arrière-plans",
        "description": "Cliquez sur Supprimer les arrière-plans. Les photos sont traitées une à une, et chaque résultat apparaît dans la liste dès qu’il est prêt."
      },
      {
        "title": "Téléchargez",
        "description": "Choisissez un fond transparent ou une couleur et le format, puis téléchargez les photos une par une ou toutes avec Télécharger le ZIP."
      }
    ],
    features: [
      {
        "title": "Jusqu’à 50 photos à la fois",
        "description": "Ajoutez toute une série de photos et laissez tourner, avec l’état de chacune dans la liste."
      },
      {
        "title": "Vos photos restent sur votre appareil",
        "description": "L’IA fonctionne dans votre navigateur et les photos ne sont jamais envoyées, ce qui compte pour des produits pas encore lancés, des photos d’identité et des photos de personnes."
      },
      {
        "title": "Changez le résultat sans tout refaire",
        "description": "Passez d’un fond transparent à une couleur, ou de PNG à WebP ou JPG, une fois les arrière-plans supprimés. Seul un autre modèle relance l’IA."
      },
      {
        "title": "Un ZIP avec les noms d’origine",
        "description": "Chaque fichier garde son nom suivi de -no-background, et les noms en double sont numérotés."
      }
    ],
    faqs: [
      {
        "question": "Combien de photos puis-je traiter à la fois ?",
        "answer": "Jusqu’à 50 photos par lot, de 50 Mo maximum chacune. Les très grandes photos sont d’abord réduites à une taille que tout navigateur peut gérer."
      },
      {
        "question": "Combien de temps cela prend-il ?",
        "answer": "Cela dépend de l’appareil et du modèle. Rapide prend quelques secondes par photo. Qualité maximale prend environ 5 à 10 secondes par photo dans Chrome ou Edge sur les ordinateurs récents et les téléphones avec 8 Go de mémoire, et environ 20 à 45 secondes sur les autres appareils. La première photo comprend aussi le téléchargement du modèle."
      },
      {
        "question": "Mes photos sont-elles envoyées sur un serveur ?",
        "answer": "Non. Seul le modèle d’IA est téléchargé dans votre navigateur. Les photos sont traitées sur votre appareil et ne sont envoyées nulle part."
      },
      {
        "question": "Puis-je corriger une photo ratée par l’IA ?",
        "answer": "Cet outil n’a pas de pinceau. Ouvrez cette photo dans Supprimer l’arrière-plan, qui propose un pinceau pour effacer et restaurer les cheveux et les contours."
      },
      {
        "question": "Quel format choisir ?",
        "answer": "Le PNG garde le fond transparent et s’ouvre partout. Le WebP garde la transparence dans un fichier plus léger. Le JPG ne gère pas la transparence : il reçoit toujours la couleur de fond choisie."
      },
      {
        "question": "Est-ce que ça marche sur un téléphone ?",
        "answer": "Oui. Gardez l’écran allumé et la page ouverte pendant le traitement d’un lot, car les téléphones mettent en pause les pages en arrière-plan. Sur téléphone, Rapide termine un grand lot bien plus tôt."
      }
    ],
  },
  "compress-image-to-kb": {
    name: "Compresser une image en Ko",
    shortName: "Compresser en Ko",
    tagline: "Rendez une photo plus légère qu’une taille précise, comme 20 Ko, 50 Ko ou 100 Ko, pour les formulaires en ligne. Tout se passe sur votre appareil.",
    intro:
      "De nombreux formulaires de demande et d’envoi n’acceptent que des photos sous une taille fixe, comme 20 Ko ou 50 Ko, et une photo de téléphone ordinaire pèse plusieurs fois plus. Compresser une image en Ko rend le fichier plus léger que la limite choisie. L’outil essaie plusieurs niveaux de qualité jusqu’à trouver le meilleur qui tient dans la limite, et ne réduit les dimensions de la photo que si même la qualité la plus basse reste trop lourde. Vous pouvez aussi fixer des dimensions exactes, comme une photo d’identité de 35 × 45 mm : la photo est alors recadrée depuis le centre pour les remplir. Tout se passe dans votre navigateur, donc vos photos et celles de vos documents ne sont jamais envoyées.",
    seoTitle: "Compresser une image en 20 Ko, 50 Ko ou 100 Ko",
    seoDescription:
      "Compresser une image en 20 Ko, 50 Ko, 100 Ko ou toute taille pour les formulaires en ligne, avec la meilleure qualité possible. Gratuit, privé, sans envoi.",
    keywords: [
      "compresser une image en 20 ko",
      "compresser une image en 50 ko",
      "réduire une photo à 100 ko",
      "réduire la taille d’une image en ko",
      "réduire le poids d’une photo en ko",
      "compresser un jpg en 200 ko",
      "photo d’identité en ko",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo",
        description: "Déposez, choisissez ou collez une photo JPG, PNG, WebP ou HEIC d’iPhone.",
      },
      {
        title: "Choisissez la limite de taille",
        description: "Choisissez entre 10 Ko et 1 Mo, ou saisissez la limite exacte demandée par votre formulaire.",
      },
      {
        title: "Définissez les dimensions si besoin",
        description: "Gardez la taille d’origine, ou choisissez une photo d’identité, un carré de 2 × 2 pouces ou une largeur et une hauteur personnalisées.",
      },
      {
        title: "Téléchargez",
        description: "Vérifiez que le résultat indique qu’il est sous la limite, puis téléchargez le JPG ou le WebP.",
      },
    ],
    features: [
      {
        title: "Toujours sous la limite",
        description: "L’outil mesure le fichier réellement créé, donc le téléchargement est plus léger que la taille choisie, pas seulement proche.",
      },
      {
        title: "La meilleure qualité qui tient",
        description: "Il garde la qualité la plus haute qui tient dans la limite, et ne réduit les dimensions que lorsque c’est nécessaire.",
      },
      {
        title: "Photo d’identité et tailles personnalisées",
        description: "Préréglages pour les photos d’identité de 35 × 45 mm et les photos de 2 × 2 pouces, ou toute largeur et hauteur dont vous avez besoin.",
      },
      {
        title: "Privé par conception",
        description: "Votre photo est traitée dans votre navigateur et n’est jamais envoyée, ce qui compte pour les photos d’identité et de dossier.",
      },
    ],
    faqs: [
      {
        question: "Le fichier sera-t-il vraiment sous la limite ?",
        answer:
          "Oui. L’outil vérifie la taille du fichier réellement créé et n’affiche un message de réussite que s’il est sous votre limite. Il compte 1 Ko comme 1 000 octets, la plus stricte des deux façons de compter, donc le fichier est aussi sous la limite si un formulaire compte 1 Ko comme 1 024 octets, comme Windows.",
      },
      {
        question: "Pourquoi les dimensions de ma photo ont-elles changé ?",
        answer:
          "Avec « Garder la taille » sélectionné, l’outil baisse d’abord la qualité. Si le fichier reste trop lourd à la qualité la plus basse, il réduit la largeur et la hauteur pas à pas jusqu’à ce qu’il tienne. Le message de résultat vous indique quand c’est arrivé et affiche la nouvelle taille.",
      },
      {
        question: "Pourquoi l’outil n’atteint-il pas ma limite ?",
        answer:
          "Quand vous fixez des dimensions exactes, l’outil ne peut pas rendre la photo plus petite, donc une limite très basse avec de grandes dimensions peut être impossible à atteindre. Augmentez la limite, choisissez des dimensions plus petites ou sélectionnez « Garder la taille ».",
      },
      {
        question: "Quelle taille et quel format mon formulaire demande-t-il ?",
        answer:
          "Chaque formulaire fixe ses propres règles. Lisez ses instructions pour connaître la taille de fichier maximale, la largeur et la hauteur en pixels ou en millimètres, et le format, puis indiquez les mêmes valeurs ici. Le JPG est accepté presque partout.",
      },
      {
        question: "La compression va-t-elle réduire la qualité ?",
        answer:
          "Une partie de la qualité est toujours perdue quand une photo est fortement allégée, mais l’outil en garde autant que la limite le permet. Pour les visages, une limite de 30 Ko ou plus donne généralement un rendu net aux dimensions d’une photo d’identité.",
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer:
          "Non. La photo est compressée par votre navigateur, sur votre appareil. Rien n’est envoyé à un serveur, vous pouvez donc l’utiliser sans risque avec des photos d’identité et des documents.",
      },
    ],
  },
  "heic-to-jpg": {
    name: "HEIC en JPG",
    shortName: "HEIC → JPG",
    tagline: "Convertissez les photos HEIC de l’iPhone en JPG pour les ouvrir sur n’importe quel ordinateur, téléphone ou site web. La conversion se fait sur votre appareil.",
    intro:
      "Les iPhone et beaucoup de téléphones récents enregistrent les photos en HEIC, un format qui garde une bonne qualité dans des fichiers plus légers. Pourtant, de nombreux ordinateurs Windows, anciennes applications et formulaires d’envoi ne savent pas l’ouvrir. HEIC en JPG convertit la photo en JPG standard, qui fonctionne presque partout. La photo est décodée et convertie dans votre navigateur, elle ne quitte donc jamais votre appareil, et le JPG converti ne contient pas les informations de lieu, d’appareil photo et de date enregistrées dans l’original.",
    seoTitle: "Convertir HEIC en JPG – Gratuit, sans envoi",
    seoDescription:
      "Convertir HEIC en JPG dans votre navigateur : vos photos d’iPhone en JPG, sur Windows, Mac, Android et iPhone. Gratuit, privé, rien n’est envoyé.",
    keywords: [
      "convertir heic en jpg",
      "heic en jpg",
      "photo iphone en jpg",
      "convertisseur heic",
      "heic en jpeg",
      "ouvrir heic sur windows",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo HEIC",
        description: "Déposez, choisissez ou collez un fichier .heic ou .heif depuis votre iPhone ou votre ordinateur.",
      },
      {
        title: "Attendez l’aperçu",
        description: "Votre navigateur décode la photo. Les grandes photos peuvent prendre quelques secondes.",
      },
      {
        title: "Téléchargez le JPG",
        description: "Enregistrez la photo convertie. Elle s’ouvre dans n’importe quelle visionneuse, navigateur ou formulaire d’envoi.",
      },
    ],
    features: [
      {
        title: "Fonctionne partout",
        description: "Le JPG s’ouvre sur Windows, Mac et Android, dans tous les navigateurs et sur presque tous les sites web.",
      },
      {
        title: "Conversion privée",
        description: "La photo est convertie sur votre appareil et n’est jamais envoyée.",
      },
      {
        title: "Pas de données de localisation",
        description: "La position GPS, les informations de l’appareil photo et les dates de l’original ne sont pas copiées dans le JPG.",
      },
      {
        title: "Continuez la retouche",
        description: "Envoyez directement la photo convertie vers le rognage, le redimensionnement ou la compression.",
      },
    ],
    faqs: [
      {
        question: "Qu’est-ce qu’un fichier HEIC ?",
        answer:
          "HEIC (High Efficiency Image Container) est le format photo utilisé par défaut par les iPhone depuis iOS 11. Il stocke les photos dans environ la moitié de l’espace d’un JPG, à qualité similaire, mais beaucoup d’ordinateurs et de sites web ne savent toujours pas l’ouvrir.",
      },
      {
        question: "Le JPG aura-t-il le même rendu ?",
        answer:
          "Oui, pour un affichage normal. Le JPG est enregistré en haute qualité. Les fichiers JPG sont généralement plus lourds que l’original HEIC, car la compression JPG est moins efficace.",
      },
      {
        question: "Puis-je convertir plusieurs photos HEIC à la fois ?",
        answer:
          "Oui. Choisissez jusqu’à 50 photos : elles sont converties ensemble, prêtes à télécharger une par une ou dans un ZIP. Si un fichier HEIC contient plusieurs images, comme une rafale, la première est convertie.",
      },
      {
        question: "Comment faire pour que mon iPhone prenne des photos en JPG ?",
        answer:
          "Sur l’iPhone, ouvrez Réglages, puis Appareil photo, puis Formats, et choisissez « Le plus compatible ». Les nouvelles photos sont alors enregistrées en JPG. Les photos déjà prises restent en HEIC.",
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer: "Non. Le décodeur HEIC fonctionne dans votre navigateur, donc la photo reste sur votre appareil.",
      },
    ],
  },
  "heic-to-png": {
    name: "HEIC en PNG",
    shortName: "HEIC → PNG",
    tagline: "Convertissez les photos HEIC de l’iPhone en PNG sans perte pour la retouche et le graphisme. La conversion se fait sur votre appareil.",
    intro:
      "HEIC est le format photo utilisé par défaut par les iPhone, et beaucoup d’outils de graphisme, d’anciennes applications et de sites web ne savent pas l’ouvrir. HEIC en PNG convertit la photo en PNG, un format sans perte : aucun détail supplémentaire n’est perdu quand vous la modifiez et l’enregistrez à nouveau. C’est donc un bon choix pour les photos que vous allez retoucher, intégrer à une création ou détourer. La conversion se fait dans votre navigateur, donc la photo ne quitte jamais votre appareil. Pour partager ou envoyer, HEIC en JPG donne des fichiers bien plus légers.",
    seoTitle: "Convertir HEIC en PNG – Gratuit, sans perte",
    seoDescription:
      "Convertir HEIC en PNG dans votre navigateur : vos photos d’iPhone en PNG sans perte pour la retouche et le graphisme. Gratuit, privé, rien n’est envoyé.",
    keywords: [
      "convertir heic en png",
      "heic en png",
      "photo iphone en png",
      "convertisseur heic en png",
      "heif en png",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo HEIC",
        description: "Déposez, choisissez ou collez un fichier .heic ou .heif.",
      },
      {
        title: "Attendez l’aperçu",
        description: "Votre navigateur décode la photo sur votre appareil.",
      },
      {
        title: "Téléchargez le PNG",
        description: "Enregistrez le PNG sans perte et ouvrez-le dans n’importe quel éditeur ou outil de graphisme.",
      },
    ],
    features: [
      {
        title: "Résultat sans perte",
        description: "Le PNG conserve chaque pixel de la photo décodée, donc des retouches répétées n’ajoutent pas d’artefacts de compression.",
      },
      {
        title: "S’ouvre dans tous les éditeurs",
        description: "Le PNG fonctionne dans Photoshop, GIMP, Figma, Canva, Office et tous les navigateurs.",
      },
      {
        title: "Conversion privée",
        description: "La photo est convertie sur votre appareil et n’est jamais envoyée.",
      },
      {
        title: "Pas de données de localisation",
        description: "La position GPS et les informations de l’appareil photo de l’original ne sont pas copiées dans le PNG.",
      },
    ],
    faqs: [
      {
        question: "PNG ou JPG : lequel choisir ?",
        answer:
          "Choisissez le PNG si vous allez encore retoucher la photo ou si vous avez besoin de pixels exacts. Choisissez le JPG pour le partage, l’e-mail et les formulaires d’envoi, car les PNG de photos sont plusieurs fois plus lourds.",
      },
      {
        question: "Pourquoi le PNG est-il tellement plus lourd que le HEIC ?",
        answer:
          "Le HEIC utilise une compression avec perte très efficace. Le PNG est sans perte, il stocke donc beaucoup plus de données. Une photo d’iPhone de 2 Mo peut devenir un PNG de 10 Mo ou plus.",
      },
      {
        question: "Le PNG a-t-il un fond transparent ?",
        answer:
          "Non. Les photos n’ont pas de transparence, donc le PNG est entièrement opaque. Pour supprimer l’arrière-plan, ouvrez le résultat dans Supprimer l’arrière-plan.",
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer: "Non. Le décodeur HEIC fonctionne dans votre navigateur, donc la photo reste sur votre appareil.",
      },
    ],
  },
  "heic-to-webp": {
    name: "HEIC en WebP",
    shortName: "HEIC → WebP",
    tagline: "Convertissez les photos HEIC et HEIF de l’iPhone en WebP, un format web léger que tous les navigateurs ouvrent. La conversion se fait sur votre appareil.",
    intro: "Le HEIC (aussi appelé HEIF) est le format photo utilisé par défaut par les iPhone et de nombreux téléphones Android, mais la plupart des sites web, des CMS et des applications Windows ne savent pas l’afficher. HEIC en WebP convertit la photo en WebP, un format moderne pris en charge par tous les navigateurs actuels et qui garde des fichiers légers, souvent plus qu’un JPG de même qualité. C’est donc un bon choix pour les photos que vous publierez sur un site, un blog ou une boutique en ligne. La conversion se fait dans votre navigateur : la photo ne quitte jamais votre appareil.",
    seoTitle: "Convertir HEIC en WebP – Gratuit, privé, HEIF aussi",
    seoDescription: "Convertissez les photos HEIC et HEIF de l’iPhone en WebP dans votre navigateur. Fichiers légers pour le web, qualité réglable, rien n’est envoyé.",
    keywords: [
      "heic en webp",
      "heif en webp",
      "convertir heic en webp",
      "photo iphone en webp",
      "convertisseur heic webp",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo HEIC",
        description: "Déposez, choisissez ou collez un fichier .heic ou .heif.",
      },
      {
        title: "Choisissez la qualité",
        description: "85 % convient à la plupart des photos. Baissez-la pour des fichiers plus légers, augmentez-la pour plus de détails.",
      },
      {
        title: "Téléchargez le WebP",
        description: "Enregistrez le fichier WebP, puis publiez-le sur votre site ou partagez-le.",
      },
    ],
    features: [
      {
        title: "Fichiers légers",
        description: "À qualité visuelle égale, un WebP est généralement plus léger qu’un JPG : les pages se chargent plus vite.",
      },
      {
        title: "Compatible avec tous les navigateurs",
        description: "Chrome, Safari, Firefox et Edge affichent le WebP, tout comme WordPress, Shopify et la plupart des créateurs de sites.",
      },
      {
        title: "Conversion privée",
        description: "La photo est convertie sur votre appareil et n’est jamais envoyée.",
      },
      {
        title: "Aucune donnée de localisation",
        description: "La position GPS et les informations sur l’appareil photo de l’original ne sont pas copiées dans le WebP.",
      },
    ],
    faqs: [
      {
        question: "Le HEIF est-il la même chose que le HEIC ?",
        answer: "Pour les photos, oui. HEIF est le format de fichier, et HEIC le nom et l’extension qu’Apple utilise pour les photos enregistrées dans ce format. Les fichiers .heic et .heif fonctionnent tous les deux ici.",
      },
      {
        question: "WebP ou JPG : lequel choisir ?",
        answer: "Choisissez le WebP pour les sites et les boutiques en ligne, où les fichiers légers se chargent plus vite. Choisissez le JPG si la photo part par e-mail, chez un imprimeur, ou vers d’anciennes applications et formulaires qui n’acceptent pas le WebP.",
      },
      {
        question: "Quelle qualité utiliser ?",
        answer: "À 85 %, la plupart des photos sont identiques à l’original à l’œil nu. Utilisez 90 % ou plus pour les photos très détaillées, ou 70 % à 80 % si le poids du fichier compte avant tout.",
      },
      {
        question: "Ma photo est-elle envoyée sur un serveur ?",
        answer: "Non. Le décodeur HEIC fonctionne dans votre navigateur : la photo reste sur votre appareil.",
      },
    ],
  },
  "avif-to-jpg": {
    name: "AVIF en JPG",
    shortName: "AVIF → JPG",
    tagline: "Convertissez des images AVIF en JPG pour les ouvrir dans toutes les applications, tous les éditeurs et tous les formulaires d’envoi. La conversion se fait sur votre appareil.",
    intro: "L’AVIF est un format d’image moderne que de nombreux sites utilisent désormais, car ses fichiers sont très légers. Mais quand vous enregistrez l’une de ces images, les anciennes visionneuses de photos, Office, beaucoup d’éditeurs et de nombreux formulaires d’envoi ne savent pas l’ouvrir. AVIF en JPG convertit l’image en JPG, le format qui fonctionne partout. Choisissez la qualité, vérifiez le résultat dans l’aperçu et téléchargez-le. La conversion se fait dans votre navigateur, donc l’image ne quitte jamais votre appareil.",
    seoTitle: "Convertir AVIF en JPG – Gratuit, rapide, privé",
    seoDescription: "Convertissez des images AVIF en JPG dans votre navigateur. Compatible avec toutes les applications et tous les formulaires, qualité réglable, rien n’est envoyé.",
    keywords: [
      "avif en jpg",
      "convertir avif en jpg",
      "avif en jpeg",
      "convertisseur avif",
      "ouvrir un fichier avif",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image AVIF",
        description: "Déposez, choisissez ou collez un fichier .avif.",
      },
      {
        title: "Choisissez la qualité",
        description: "85 % convient à la plupart des images. Augmentez-la pour plus de détails, baissez-la pour un fichier plus léger.",
      },
      {
        title: "Téléchargez le JPG",
        description: "Enregistrez le JPG, puis ouvrez-le, modifiez-le ou envoyez-le où vous voulez.",
      },
    ],
    features: [
      {
        title: "S’ouvre partout",
        description: "Le JPG fonctionne dans toutes les visionneuses de photos, tous les éditeurs, tous les téléphones, tous les logiciels de messagerie et tous les formulaires d’envoi.",
      },
      {
        title: "Qualité réglable",
        description: "Choisissez l’équilibre entre poids du fichier et niveau de détail avant de télécharger.",
      },
      {
        title: "Conversion privée",
        description: "L’image est convertie sur votre appareil et n’est jamais envoyée.",
      },
      {
        title: "Transparence gérée",
        description: "Le JPG ne gère pas la transparence : les zones transparentes sont remplies avec la couleur de votre choix.",
      },
    ],
    faqs: [
      {
        question: "Qu’est-ce qu’un fichier AVIF ?",
        answer: "L’AVIF est un format d’image basé sur le codec vidéo AV1. À qualité égale, ses fichiers sont bien plus légers qu’un JPG, c’est pourquoi de nombreux sites l’utilisent, mais les anciens logiciels ne savent pas l’ouvrir.",
      },
      {
        question: "Le JPG sera-t-il plus lourd que l’AVIF ?",
        answer: "En général, oui. L’AVIF compresse très efficacement, donc la même image en JPG est souvent deux à trois fois plus lourde. C’est le prix d’un fichier que tous les logiciels peuvent ouvrir.",
      },
      {
        question: "Pourquoi mon navigateur n’ouvre-t-il pas l’AVIF ?",
        answer: "Les navigateurs très anciens ne savent pas décoder l’AVIF. Les versions actuelles de Chrome, Edge, Firefox et Safari (version 16 ou ultérieure) en sont toutes capables. Si le fichier ne s’ouvre toujours pas, il est peut-être endommagé.",
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. Votre navigateur décode et convertit l’image sur votre appareil.",
      },
    ],
  },
  "avif-to-png": {
    name: "AVIF en PNG",
    shortName: "AVIF → PNG",
    tagline: "Convertissez des images AVIF en PNG sans perte, transparence conservée, pour la retouche et le graphisme. La conversion se fait sur votre appareil.",
    intro: "Les images AVIF sont légères et nettes, mais beaucoup d’éditeurs, d’outils de graphisme et d’anciennes applications ne savent pas les ouvrir. AVIF en PNG convertit l’image en PNG, un format sans perte qui conserve les zones transparentes. C’est donc un bon choix pour les logos, les graphiques et tout ce que vous allez encore modifier. La conversion se fait dans votre navigateur, donc l’image ne quitte jamais votre appareil. Pour les photos à partager, AVIF en JPG donne des fichiers plus légers.",
    seoTitle: "Convertir AVIF en PNG – Gratuit, sans perte",
    seoDescription: "Convertissez des images AVIF en PNG sans perte dans votre navigateur, transparence conservée. Gratuit, privé, rien n’est envoyé.",
    keywords: [
      "avif en png",
      "convertir avif en png",
      "convertisseur avif en png",
      "avif en png transparent",
      "ouvrir un fichier avif",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image AVIF",
        description: "Déposez, choisissez ou collez un fichier .avif.",
      },
      {
        title: "Vérifiez l’aperçu",
        description: "Votre navigateur décode l’image sur votre appareil.",
      },
      {
        title: "Téléchargez le PNG",
        description: "Enregistrez le PNG sans perte et ouvrez-le dans n’importe quel éditeur ou outil de graphisme.",
      },
    ],
    features: [
      {
        title: "Résultat sans perte",
        description: "Le PNG conserve chaque pixel de l’image décodée : la modifier et l’enregistrer à nouveau n’ajoute aucun artefact.",
      },
      {
        title: "Transparence conservée",
        description: "Les zones transparentes de l’AVIF restent transparentes dans le PNG.",
      },
      {
        title: "S’ouvre dans tous les éditeurs",
        description: "Le PNG fonctionne dans Photoshop, GIMP, Figma, Canva, Office et tous les navigateurs.",
      },
      {
        title: "Conversion privée",
        description: "L’image est convertie sur votre appareil et n’est jamais envoyée.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi le PNG est-il tellement plus lourd que l’AVIF ?",
        answer: "L’AVIF utilise une compression avec perte très efficace, alors que le PNG est sans perte et stocke beaucoup plus de données. Un PNG peut facilement peser dix fois plus que l’AVIF.",
      },
      {
        question: "Le PNG conserve-t-il la transparence ?",
        answer: "Oui. Si l’AVIF comporte des zones transparentes, elles restent transparentes dans le PNG.",
      },
      {
        question: "PNG ou JPG : lequel choisir ?",
        answer: "Choisissez le PNG pour les graphiques, la transparence ou les retouches à venir. Choisissez le JPG pour les photos que vous allez partager ou mettre en ligne, car les fichiers sont bien plus légers.",
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. La conversion se fait dans votre navigateur, donc l’image reste sur votre appareil.",
      },
    ],
  },
  "jpg-to-avif": {
    name: "JPG en AVIF",
    shortName: "JPG → AVIF",
    tagline: "Convertissez vos photos JPG en AVIF, le format web moderne aux fichiers les plus légers. La conversion se fait sur votre appareil.",
    intro: "À qualité visuelle égale, l’AVIF produit des fichiers bien plus légers que le JPG, souvent deux fois moins lourds : les pages se chargent plus vite et consomment moins de données. Tous les navigateurs actuels savent l’afficher. JPG en AVIF convertit votre photo en AVIF avec la qualité de votre choix, ce qui est utile pour les sites, les boutiques en ligne et les blogs où chaque kilo-octet compte. L’encodage se fait dans votre navigateur, donc la photo ne quitte jamais votre appareil. Il peut prendre quelques secondes pour les grandes photos.",
    seoTitle: "Convertir JPG en AVIF – Images plus légères, gratuit",
    seoDescription: "Convertissez des photos JPG en AVIF dans votre navigateur pour des images web bien plus légères. Qualité réglable, gratuit, rien n’est envoyé.",
    keywords: [
      "jpg en avif",
      "convertir jpg en avif",
      "jpeg en avif",
      "convertisseur avif",
      "image en avif",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo JPG",
        description: "Déposez, choisissez ou collez un fichier .jpg ou .jpeg.",
      },
      {
        title: "Choisissez la qualité",
        description: "Commencez à 85 %. L’AVIF reste net à des réglages plus bas que le JPG : essayez des valeurs plus basses pour des fichiers plus légers.",
      },
      {
        title: "Téléchargez l’AVIF",
        description: "Enregistrez le fichier AVIF et mettez-le en ligne sur votre site.",
      },
    ],
    features: [
      {
        title: "Des fichiers bien plus légers",
        description: "Un AVIF pèse souvent environ deux fois moins qu’un JPG d’apparence identique.",
      },
      {
        title: "Affiché par tous les navigateurs actuels",
        description: "Chrome, Edge, Firefox et Safari 16 ou ultérieur affichent tous l’AVIF.",
      },
      {
        title: "Conversion privée",
        description: "L’image est convertie sur votre appareil et n’est jamais envoyée.",
      },
      {
        title: "Aucune donnée de localisation",
        description: "La position GPS et les informations sur l’appareil photo du JPG ne sont pas copiées dans l’AVIF.",
      },
    ],
    faqs: [
      {
        question: "AVIF ou WebP : lequel est le meilleur ?",
        answer: "L’AVIF donne généralement des fichiers plus légers à qualité égale, tandis que le WebP s’encode plus vite et fonctionne dans certaines anciennes applications. Tous les navigateurs actuels affichent les deux.",
      },
      {
        question: "Toutes les applications ouvrent-elles l’AVIF ?",
        answer: "Non. Les navigateurs, oui, mais certaines anciennes visionneuses, certains éditeurs et certains formulaires d’envoi n’y arrivent pas. Gardez le JPG d’origine pour ces cas-là et utilisez l’AVIF sur le web.",
      },
      {
        question: "Pourquoi la conversion prend-elle quelques secondes ?",
        answer: "L’encodage AVIF demande beaucoup de calculs pour trouver le fichier le plus léger. Il s’exécute sur votre appareil, donc les grandes photos prennent plus de temps sur les téléphones moins rapides.",
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer: "Non. L’encodeur AVIF fonctionne dans votre navigateur, donc la photo reste sur votre appareil.",
      },
    ],
  },
  "png-to-avif": {
    name: "PNG en AVIF",
    shortName: "PNG → AVIF",
    tagline: "Convertissez des images PNG en AVIF pour des fichiers web bien plus légers, transparence comprise. La conversion se fait sur votre appareil.",
    intro: "Les fichiers PNG sont souvent lourds, surtout les captures d’écran, les photos et les graphiques détaillés. L’AVIF stocke la même image dans une fraction de l’espace et conserve la transparence : il convient donc aux logos, aux images de produits et aux illustrations sur le web. PNG en AVIF convertit votre image avec la qualité de votre choix, et tous les navigateurs actuels savent afficher le résultat. L’encodage se fait dans votre navigateur, donc l’image ne quitte jamais votre appareil.",
    seoTitle: "Convertir PNG en AVIF – Fichiers légers, transparence",
    seoDescription: "Convertissez des images PNG en AVIF dans votre navigateur. Images web bien plus légères, transparence conservée, qualité réglable, rien n’est envoyé.",
    keywords: [
      "png en avif",
      "convertir png en avif",
      "convertisseur png en avif",
      "avif transparent",
      "image en avif",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image PNG",
        description: "Déposez, choisissez ou collez un fichier .png.",
      },
      {
        title: "Choisissez la qualité",
        description: "85 % convient à la plupart des images. Choisissez une valeur plus élevée pour un texte net et des traits fins.",
      },
      {
        title: "Téléchargez l’AVIF",
        description: "Enregistrez le fichier AVIF et mettez-le en ligne sur votre site.",
      },
    ],
    features: [
      {
        title: "Une fraction du poids",
        description: "Un AVIF est souvent plusieurs fois plus léger que le PNG d’origine.",
      },
      {
        title: "Transparence conservée",
        description: "Les fonds transparents restent transparents dans l’AVIF.",
      },
      {
        title: "Affiché par tous les navigateurs actuels",
        description: "Chrome, Edge, Firefox et Safari 16 ou ultérieur affichent tous l’AVIF.",
      },
      {
        title: "Conversion privée",
        description: "L’image est convertie sur votre appareil et n’est jamais envoyée.",
      },
    ],
    faqs: [
      {
        question: "L’AVIF est-il sans perte comme le PNG ?",
        answer: "Seulement si vous cochez Sans perte, qui conserve chaque pixel mais donne un fichier plus lourd. Sinon, l’AVIF est compressé avec la qualité choisie, et de petits détails peuvent changer ; à 85 % ou plus, la plupart des images sont identiques au PNG.",
      },
      {
        question: "L’AVIF conserve-t-il la transparence ?",
        answer: "Oui. Les zones transparentes du PNG restent transparentes dans l’AVIF.",
      },
      {
        question: "Quand faut-il garder le PNG ?",
        answer: "Gardez le PNG pour la retouche, l’impression et les applications qui ne savent pas ouvrir l’AVIF. Utilisez l’AVIF sur les sites web.",
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. L’encodeur AVIF fonctionne dans votre navigateur, donc l’image reste sur votre appareil.",
      },
    ],
  },
  "gif-to-png": {
    name: "GIF en PNG",
    shortName: "GIF → PNG",
    tagline: "Enregistrez un GIF en image fixe PNG sans perte, transparence conservée. La conversion se fait sur votre appareil.",
    intro: "Le GIF est un ancien format limité à 256 couleurs, et beaucoup d’éditeurs et de formulaires d’envoi le gèrent mal. GIF en PNG enregistre l’image en PNG, un format sans perte que tous les éditeurs et outils de graphisme savent ouvrir, et conserve les zones transparentes. Si le GIF est animé, le PNG est une image fixe de la première image de l’animation. La conversion se fait dans votre navigateur, donc l’image ne quitte jamais votre appareil.",
    seoTitle: "Convertir GIF en PNG – Gratuit, transparence conservée",
    seoDescription: "Convertissez un GIF en image fixe PNG sans perte dans votre navigateur, transparence conservée. Gratuit, privé, rien n’est envoyé.",
    keywords: [
      "gif en png",
      "convertir gif en png",
      "convertisseur gif en png",
      "gif en png transparent",
      "première image gif en png",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre GIF",
        description: "Déposez, choisissez ou collez un fichier .gif.",
      },
      {
        title: "Vérifiez l’aperçu",
        description: "Pour un GIF animé, c’est la première image de l’animation qui s’affiche.",
      },
      {
        title: "Téléchargez le PNG",
        description: "Enregistrez le PNG et ouvrez-le dans n’importe quel éditeur.",
      },
    ],
    features: [
      {
        title: "Sans perte",
        description: "Chaque pixel de l’image du GIF est conservé à l’identique.",
      },
      {
        title: "Transparence conservée",
        description: "Les zones transparentes du GIF restent transparentes dans le PNG.",
      },
      {
        title: "S’ouvre dans tous les éditeurs",
        description: "Le PNG fonctionne dans Photoshop, GIMP, Figma, Canva, Office et tous les navigateurs.",
      },
      {
        title: "Conversion privée",
        description: "L’image est convertie sur votre appareil et n’est jamais envoyée.",
      },
    ],
    faqs: [
      {
        question: "Que devient un GIF animé ?",
        answer: "Le PNG est une image fixe de la première image de l’animation. Les PNG créés ici ne sont pas animés.",
      },
      {
        question: "Les couleurs vont-elles changer ?",
        answer: "Non. Un GIF compte au maximum 256 couleurs, et le PNG les conserve toutes à l’identique.",
      },
      {
        question: "Puis-je redimensionner l’image pendant la conversion ?",
        answer: "Oui. Indiquez une nouvelle largeur ou hauteur dans les champs de taille avant de télécharger.",
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. La conversion se fait dans votre navigateur, donc l’image reste sur votre appareil.",
      },
    ],
  },
  "gif-to-jpg": {
    name: "GIF en JPG",
    shortName: "GIF → JPG",
    tagline: "Enregistrez un GIF en image fixe JPG qui s’ouvre partout. La conversion se fait sur votre appareil.",
    intro: "Certains formulaires d’envoi, services d’impression et applications n’acceptent que le JPG. GIF en JPG enregistre un GIF en image fixe JPG, avec la qualité de votre choix. Comme le JPG ne gère pas la transparence, les zones transparentes sont remplies avec une couleur de fond que vous choisissez. Si le GIF est animé, le JPG montre la première image de l’animation. La conversion se fait dans votre navigateur, donc l’image ne quitte jamais votre appareil.",
    seoTitle: "Convertir GIF en JPG – Gratuit et privé",
    seoDescription: "Convertissez un GIF en image fixe JPG dans votre navigateur. Choisissez la qualité et la couleur de fond. Gratuit, et rien n’est envoyé.",
    keywords: [
      "gif en jpg",
      "convertir gif en jpg",
      "gif en jpeg",
      "convertisseur gif en jpg",
      "première image gif en jpg",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre GIF",
        description: "Déposez, choisissez ou collez un fichier .gif.",
      },
      {
        title: "Choisissez la qualité et le fond",
        description: "Choisissez la qualité du JPG et, si le GIF comporte de la transparence, la couleur qui la remplace.",
      },
      {
        title: "Téléchargez le JPG",
        description: "Enregistrez le JPG et utilisez-le partout.",
      },
    ],
    features: [
      {
        title: "S’ouvre partout",
        description: "Le JPG fonctionne dans toutes les visionneuses, tous les éditeurs, tous les téléphones, tous les services d’impression et tous les formulaires d’envoi.",
      },
      {
        title: "Couleur de fond au choix",
        description: "Les zones transparentes sont remplies de blanc ou de la couleur de votre choix.",
      },
      {
        title: "Qualité réglable",
        description: "Réglez l’équilibre entre poids du fichier et niveau de détail.",
      },
      {
        title: "Conversion privée",
        description: "L’image est convertie sur votre appareil et n’est jamais envoyée.",
      },
    ],
    faqs: [
      {
        question: "Que devient un GIF animé ?",
        answer: "Le JPG est une image fixe de la première image de l’animation. Le JPG ne peut pas être animé.",
      },
      {
        question: "Pourquoi y a-t-il une couleur de fond ?",
        answer: "Le JPG ne gère pas la transparence, donc les zones transparentes du GIF ont besoin d’une couleur unie. Le blanc est utilisé, sauf si vous en choisissez une autre.",
      },
      {
        question: "Vaut-il mieux choisir le PNG ?",
        answer: "Choisissez le PNG pour les logos, le texte et les graphiques aux couleurs unies, ou pour conserver la transparence. Choisissez le JPG quand un formulaire ou un service le demande.",
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. La conversion se fait dans votre navigateur, donc l’image reste sur votre appareil.",
      },
    ],
  },
  "bmp-to-jpg": {
    name: "BMP en JPG",
    shortName: "BMP → JPG",
    tagline: "Convertissez de lourdes images BMP de Windows en fichiers JPG légers. La conversion se fait sur votre appareil.",
    intro: "Le BMP est un ancien format Windows qui stocke les images sans compression : les fichiers sont donc très lourds, et beaucoup de sites et d’applications les refusent. BMP en JPG convertit l’image en JPG, qui ne pèse généralement qu’une fraction du fichier d’origine, avec la qualité de votre choix. C’est la solution rapide pour les scans, les captures d’écran de vieux logiciels et les images exportées depuis d’anciens programmes. La conversion se fait dans votre navigateur, donc l’image ne quitte jamais votre appareil.",
    seoTitle: "Convertir BMP en JPG – Gratuit, fichiers plus légers",
    seoDescription: "Convertissez des images BMP en JPG dans votre navigateur. Des fichiers bien plus légers qui s’ouvrent partout, qualité réglable, rien n’est envoyé.",
    keywords: [
      "bmp en jpg",
      "convertir bmp en jpg",
      "bmp en jpeg",
      "convertisseur bmp",
      "bitmap en jpg",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image BMP",
        description: "Déposez, choisissez ou collez un fichier .bmp.",
      },
      {
        title: "Choisissez la qualité",
        description: "85 % convient à la plupart des images. Augmentez-la pour les captures d’écran avec du petit texte.",
      },
      {
        title: "Téléchargez le JPG",
        description: "Enregistrez le JPG, bien plus léger.",
      },
    ],
    features: [
      {
        title: "Des fichiers bien plus légers",
        description: "Un JPG pèse souvent dix fois moins que le BMP, voire encore moins.",
      },
      {
        title: "S’ouvre partout",
        description: "Le JPG fonctionne dans toutes les visionneuses, tous les éditeurs, tous les téléphones et tous les formulaires d’envoi.",
      },
      {
        title: "Qualité réglable",
        description: "Réglez l’équilibre entre poids du fichier et niveau de détail.",
      },
      {
        title: "Conversion privée",
        description: "L’image est convertie sur votre appareil et n’est jamais envoyée.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi les fichiers BMP sont-ils si lourds ?",
        answer: "La plupart des fichiers BMP stockent chaque pixel sans compression. Le JPG compresse l’image, c’est pourquoi le fichier converti est tellement plus léger.",
      },
      {
        question: "Le JPG convient-il aux captures d’écran ?",
        answer: "Pour les captures d’écran avec du petit texte ou des traits nets, BMP en PNG les garde parfaitement nettes. Le JPG est idéal pour les photos et les scans.",
      },
      {
        question: "Quels fichiers BMP peuvent être ouverts ?",
        answer: "Les types de bitmap Windows courants pris en charge par les navigateurs. Quelques variantes inhabituelles, comme certains BMP compressés ou très anciens, peuvent ne pas s’ouvrir.",
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. La conversion se fait dans votre navigateur, donc l’image reste sur votre appareil.",
      },
    ],
  },
  "bmp-to-png": {
    name: "BMP en PNG",
    shortName: "BMP → PNG",
    tagline: "Convertissez des images BMP de Windows en PNG sans perte, pour une fraction du poids. La conversion se fait sur votre appareil.",
    intro: "Les fichiers BMP ne sont pas compressés et pèsent lourd, mais les convertir en JPG peut rendre flous le texte et les traits nets. BMP en PNG convertit plutôt l’image en PNG, qui la compresse sans perdre un seul pixel : captures d’écran, schémas et graphiques restent exactement identiques, dans un fichier bien plus léger. La conversion se fait dans votre navigateur, donc l’image ne quitte jamais votre appareil.",
    seoTitle: "Convertir BMP en PNG – Gratuit, sans perte",
    seoDescription: "Convertissez des images BMP en PNG sans perte dans votre navigateur. Fichiers plus légers, chaque pixel conservé. Gratuit, privé, rien n’est envoyé.",
    keywords: [
      "bmp en png",
      "convertir bmp en png",
      "convertisseur bmp en png",
      "bitmap en png",
      "convertisseur bmp",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image BMP",
        description: "Déposez, choisissez ou collez un fichier .bmp.",
      },
      {
        title: "Vérifiez l’aperçu",
        description: "Votre navigateur ouvre l’image sur votre appareil.",
      },
      {
        title: "Téléchargez le PNG",
        description: "Enregistrez le PNG sans perte.",
      },
    ],
    features: [
      {
        title: "Sans perte",
        description: "Chaque pixel du BMP est conservé à l’identique.",
      },
      {
        title: "Fichiers plus légers",
        description: "Le PNG compresse l’image sans perte, souvent jusqu’à une fraction du poids du BMP.",
      },
      {
        title: "Idéal pour les captures d’écran",
        description: "Le texte, les traits et les aplats de couleur restent nets.",
      },
      {
        title: "Conversion privée",
        description: "L’image est convertie sur votre appareil et n’est jamais envoyée.",
      },
    ],
    faqs: [
      {
        question: "Le PNG est-il beaucoup plus léger ?",
        answer: "Cela dépend de l’image. Les captures d’écran et les graphiques descendent souvent à un dixième du poids du BMP, tandis que les photos détaillées se réduisent moins.",
      },
      {
        question: "BMP en PNG ou BMP en JPG ?",
        answer: "Choisissez le PNG pour les captures d’écran, les schémas et les graphiques, ou quand vous avez besoin de pixels exacts. Choisissez le JPG pour les photos, où il donne un fichier bien plus léger.",
      },
      {
        question: "Quels fichiers BMP peuvent être ouverts ?",
        answer: "Les types de bitmap Windows courants pris en charge par les navigateurs. Quelques variantes inhabituelles peuvent ne pas s’ouvrir.",
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. La conversion se fait dans votre navigateur, donc l’image reste sur votre appareil.",
      },
    ],
  },
  "tiff-to-jpg": {
    name: "TIFF en JPG",
    shortName: "TIFF → JPG",
    tagline: "Convertissez des scans et images TIFF en fichiers JPG légers qui s’ouvrent partout. La conversion se fait sur votre appareil.",
    intro: "Le TIFF est le format produit par de nombreux scanners, logiciels de fax, appareils photo et chaînes d’impression. Les fichiers sont souvent lourds, et Chrome, Edge, Firefox ainsi que la plupart des sites ne savent pas les afficher. TIFF en JPG convertit l’image en JPG, qui ne pèse généralement qu’une fraction du fichier d’origine, avec la qualité de votre choix. Les TIFF compressés fonctionnent aussi, y compris les fichiers de fax en noir et blanc. Si le fichier contient plusieurs pages, la première est convertie ; TIFF en PDF conserve toutes les pages. La conversion se fait dans votre navigateur, donc le fichier ne quitte jamais votre appareil.",
    seoTitle: "Convertir TIFF en JPG – Gratuit, rapide, privé",
    seoDescription: "Convertissez des scans et images TIFF en JPG dans votre navigateur. Fichiers plus légers qui s’ouvrent partout, qualité réglable, rien n’est envoyé.",
    keywords: [
      "tiff en jpg",
      "tif en jpg",
      "convertir tiff en jpg",
      "tiff en jpeg",
      "convertisseur tiff",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image TIFF",
        description: "Déposez, choisissez ou collez un fichier .tif ou .tiff.",
      },
      {
        title: "Choisissez la qualité",
        description: "85 % convient aux photos. Utilisez une valeur plus élevée pour les scans avec du petit texte.",
      },
      {
        title: "Téléchargez le JPG",
        description: "Enregistrez le JPG, puis partagez-le ou envoyez-le en ligne.",
      },
    ],
    features: [
      {
        title: "Des fichiers bien plus légers",
        description: "Un JPG ne pèse généralement qu’une fraction du TIFF.",
      },
      {
        title: "S’ouvre partout",
        description: "Le JPG fonctionne dans toutes les visionneuses, tous les éditeurs, tous les téléphones et tous les formulaires d’envoi.",
      },
      {
        title: "La plupart des types de TIFF",
        description: "Les TIFF non compressés, LZW, Deflate, PackBits, JPEG et de fax en noir et blanc s’ouvrent tous.",
      },
      {
        title: "Conversion privée",
        description: "Le fichier est converti sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi mon navigateur n’ouvre-t-il pas les fichiers TIFF ?",
        answer: "Parmi les principaux navigateurs, seul Safari affiche le TIFF. Chrome, Edge et Firefox ne le font pas : cet outil décode donc lui-même le fichier, sur votre appareil.",
      },
      {
        question: "Que devient un TIFF de plusieurs pages ?",
        answer: "La première page est convertie. Pour conserver toutes les pages, utilisez TIFF en PDF, qui crée une page PDF par page du TIFF.",
      },
      {
        question: "Un très grand scan est-il redimensionné ?",
        answer: "Les pages de plus d’environ 16 mégapixels, par exemple 4 000 × 4 000 pixels, sont réduites à cette taille pour que tous les navigateurs, iPhone compris, puissent les traiter. Les scans et photos ordinaires ne sont pas redimensionnés.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer: "Non. Le TIFF est décodé et converti dans votre navigateur, donc il reste sur votre appareil.",
      },
    ],
  },
  "tiff-to-png": {
    name: "TIFF en PNG",
    shortName: "TIFF → PNG",
    tagline: "Convertissez des images TIFF en PNG sans perte, que tous les navigateurs et éditeurs savent ouvrir. La conversion se fait sur votre appareil.",
    intro: "Les fichiers TIFF issus de scanners, d’appareils photo et de logiciels de création ne s’affichent ni dans Chrome, Edge et Firefox, ni sur la plupart des sites. TIFF en PNG convertit l’image en PNG, un format sans perte comme le TIFF : chaque pixel est conservé, tout comme la transparence. C’est donc un bon choix pour les documents scannés, les dessins au trait et les graphiques que vous allez encore retoucher. Si le fichier contient plusieurs pages, la première est convertie ; TIFF en PDF conserve toutes les pages. La conversion se fait dans votre navigateur, donc le fichier ne quitte jamais votre appareil.",
    seoTitle: "Convertir TIFF en PNG – Gratuit, sans perte",
    seoDescription: "Convertissez des images TIFF en PNG sans perte dans votre navigateur, avec chaque pixel et la transparence conservés. Gratuit, privé, rien n’est envoyé.",
    keywords: [
      "tiff en png",
      "tif en png",
      "convertir tiff en png",
      "convertisseur tiff en png",
      "tiff en png sans perte",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image TIFF",
        description: "Déposez, choisissez ou collez un fichier .tif ou .tiff.",
      },
      {
        title: "Vérifiez l’aperçu",
        description: "Votre navigateur décode l’image sur votre appareil.",
      },
      {
        title: "Téléchargez le PNG",
        description: "Enregistrez le PNG sans perte et ouvrez-le dans n’importe quel éditeur.",
      },
    ],
    features: [
      {
        title: "Sans perte",
        description: "Chaque pixel de la page TIFF est conservé à l’identique.",
      },
      {
        title: "Transparence conservée",
        description: "Les zones transparentes du TIFF restent transparentes dans le PNG.",
      },
      {
        title: "La plupart des types de TIFF",
        description: "Les TIFF non compressés, LZW, Deflate, PackBits, JPEG et de fax en noir et blanc s’ouvrent tous.",
      },
      {
        title: "Conversion privée",
        description: "Le fichier est converti sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Le PNG sera-t-il plus léger que le TIFF ?",
        answer: "Souvent, surtout pour les TIFF non compressés et les scans en noir et blanc. Un TIFF déjà compressé peut donner un PNG de poids similaire.",
      },
      {
        question: "Que devient un TIFF de plusieurs pages ?",
        answer: "La première page est convertie. Pour conserver toutes les pages, utilisez TIFF en PDF, qui crée une page PDF par page du TIFF.",
      },
      {
        question: "Un très grand scan est-il redimensionné ?",
        answer: "Les pages de plus d’environ 16 mégapixels, par exemple 4 000 × 4 000 pixels, sont réduites à cette taille pour que tous les navigateurs, iPhone compris, puissent les traiter. Les scans et photos ordinaires ne sont pas redimensionnés.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer: "Non. Le TIFF est décodé et converti dans votre navigateur, donc il reste sur votre appareil.",
      },
    ],
  },
  "raw-to-jpg": {
    name: "RAW en JPG",
    shortName: "RAW → JPG",
    tagline: "Convertissez les photos RAW de votre appareil photo (CR2, CR3, NEF, ARW, DNG et autres) en JPG pleine taille. Gratuit, et la conversion se fait sur votre appareil.",
    intro: "RAW en JPG transforme les fichiers RAW d’un appareil photo en photos JPG qui s’ouvrent partout : sur un téléphone, dans un e-mail ou sur un site web. Il lit les formats Canon CR2 et CR3, Nikon NEF, Sony ARW, Fujifilm RAF, Olympus ORF, Panasonic RW2, Pentax PEF, DNG et d’autres, et développe chaque photo comme l’appareil le ferait par défaut, avec la balance des blancs qu’il a enregistrée, une luminosité automatique et des couleurs sRGB. Le JPG garde la pleine taille du capteur. Ajoutez plusieurs fichiers RAW à la fois et téléchargez-les un par un ou dans un ZIP. Les photos sont développées dans votre navigateur, elles ne sont donc jamais envoyées.",
    seoTitle: "Convertir RAW en JPG gratuitement – CR2, NEF, ARW, DNG",
    seoDescription: "Convertir RAW en JPG gratuitement : Canon CR2 et CR3, Nikon NEF, Sony ARW, DNG et autres, en pleine taille et plusieurs à la fois. Sans envoi ni inscription.",
    keywords: [
      "raw en jpg",
      "convertir raw en jpg",
      "cr2 en jpg",
      "cr3 en jpg",
      "nef en jpg",
      "arw en jpg",
      "dng en jpg",
      "convertisseur raw"
    ],
    howToSteps: [
      {
        title: "Ajoutez vos photos RAW",
        description: "Déposez ou choisissez un ou plusieurs fichiers RAW de votre appareil photo, jusqu’à 50 à la fois."
      },
      {
        title: "Choisissez la qualité",
        description: "92 % est sélectionné au départ, proche du réglage JPG le plus fin d’un appareil photo. Baissez-la pour obtenir des fichiers plus légers."
      },
      {
        title: "Convertissez et téléchargez",
        description: "Les photos sont développées l’une après l’autre. Téléchargez-les une par une ou toutes ensemble dans un ZIP."
      }
    ],
    features: [
      {
        title: "Pleine taille",
        description: "Le JPG contient tous les pixels du capteur : un RAW de 24 MP donne un JPG de 24 MP."
      },
      {
        title: "La plupart des appareils",
        description: "Fichiers Canon, Nikon, Sony, Fujifilm, Olympus, Panasonic, Pentax, Leica et DNG, lus par LibRaw."
      },
      {
        title: "Plusieurs à la fois",
        description: "Jusqu’à 50 fichiers RAW en une seule fois, avec un ZIP de tous les JPG."
      },
      {
        title: "Privé",
        description: "Les photos sont développées dans votre navigateur et ne sont jamais envoyées."
      }
    ],
    faqs: [
      {
        question: "Quels appareils et formats RAW sont pris en charge ?",
        answer: "La plupart des appareils photo des vingt dernières années : Canon CR2, CR3 et CRW, Nikon NEF et NRW, Sony ARW, Fujifilm RAF, Olympus et OM System ORF, Panasonic RW2, Pentax PEF, Samsung SRW, ainsi que les fichiers DNG de Leica, Ricoh, Pentax et des téléphones. Le décodeur est LibRaw, le même que celui de nombreux logiciels de retouche photo. Un appareil sorti ces derniers mois peut ne pas encore être pris en charge."
      },
      {
        question: "Le JPG aura-t-il le même rendu que le JPG de l’appareil ?",
        answer: "Proche, mais pas identique. Les couleurs et la balance des blancs viennent de l’appareil, mais celui-ci ajoute aussi son propre style d’image (contraste, accentuation et réduction du bruit) quand il crée un JPG. Cet outil développe le RAW de façon neutre, le résultat peut donc paraître un peu plus doux ou plus terne que le JPG de l’appareil."
      },
      {
        question: "La pleine résolution est-elle conservée ?",
        answer: "Oui. Le JPG a la pleine taille du capteur. Ce n’est que si un téléphone manque de mémoire sur un très gros fichier que la photo est enregistrée à la moitié de sa largeur et de sa hauteur ; la liste l’indique alors à côté de cette photo."
      },
      {
        question: "Les informations de l’appareil (EXIF) sont-elles conservées ?",
        answer: "Non. Le JPG ne contient ni la date, ni l’appareil, ni l’objectif, ni le lieu du fichier RAW. Vous pouvez donc le partager sans risque, mais si vous avez besoin de ces informations, gardez aussi le fichier RAW."
      },
      {
        question: "Puis-je régler l’exposition ou la balance des blancs ?",
        answer: "Pas ici : cet outil convertit avec les réglages de l’appareil lui-même. Pour retoucher une photo RAW avant de la convertir, utilisez un éditeur RAW comme darktable ou RawTherapee (tous deux gratuits) ou Adobe Lightroom."
      },
      {
        question: "Mes photos sont-elles envoyées ?",
        answer: "Non. Les fichiers RAW sont développés dans votre navigateur par LibRaw, qui fonctionne sur votre appareil. La première fois, votre navigateur télécharge le décodeur (environ 1,5 MB) ; les photos restent sur votre appareil."
      }
    ]
  },
  "jpg-to-pdf": {
    name: "JPG en PDF",
    shortName: "JPG → PDF",
    tagline: "Transformez une ou plusieurs photos en un seul PDF, dans l’ordre de votre choix, en pages A4 ou Letter. Rien n’est envoyé.",
    intro:
      "JPG en PDF réunit vos photos dans un seul fichier PDF, une photo par page. C’est la façon rapide d’envoyer des pages scannées, des reçus, des notes ou des photos de pièces d’identité en un seul document. Ajoutez des images JPG, PNG, WebP ou HEIC d’iPhone, mettez-les dans l’ordre, puis choisissez le format de page, l’orientation et les marges. Les photos JPG sont placées dans le PDF sans être recompressées, elles gardent donc leur qualité d’origine. Le PDF est créé par votre navigateur, donc vos documents ne sont jamais envoyés à un serveur.",
    seoTitle: "JPG en PDF – Assembler des photos, gratuit",
    seoDescription:
      "JPG en PDF gratuit : convertissez des photos JPG, PNG et d’iPhone en un seul PDF. Pages dans l’ordre voulu, A4 ou Letter. Sans envoi, sans filigrane.",
    keywords: [
      "jpg en pdf",
      "image en pdf",
      "convertir photo en pdf",
      "png en pdf",
      "assembler des images en pdf",
      "convertisseur jpg en pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez vos images",
        description: "Déposez ou choisissez une ou plusieurs images JPG, PNG, WebP ou HEIC. Vous pouvez en ajouter à tout moment.",
      },
      {
        title: "Mettez-les dans l’ordre",
        description: "Utilisez les boutons haut et bas pour organiser les pages, et retirez celles dont vous n’avez pas besoin.",
      },
      {
        title: "Choisissez la mise en page",
        description: "Choisissez A4, Letter (format US) ou une page adaptée à chaque image, puis l’orientation et la marge.",
      },
      {
        title: "Créez le PDF",
        description: "Téléchargez un seul PDF avec chaque image sur sa propre page.",
      },
    ],
    features: [
      {
        title: "Plusieurs images, un seul PDF",
        description: "Assemblez en un seul document autant de photos que votre appareil peut en gérer.",
      },
      {
        title: "Qualité JPG d’origine",
        description: "Les photos JPG sont intégrées telles quelles, sans nouvelle compression.",
      },
      {
        title: "A4, Letter ou selon l’image",
        description: "Formats papier standard avec orientation automatique, ou pages à la taille exacte de chaque image.",
      },
      {
        title: "Privé et sans filigrane",
        description: "Le PDF est créé sur votre appareil, sans filigrane, et rien n’est envoyé.",
      },
    ],
    faqs: [
      {
        question: "Combien d’images puis-je ajouter ?",
        answer:
          "Il n’y a pas de limite fixe. Des dizaines de photos de téléphone passent sur la plupart des appareils ; de très gros lots peuvent saturer la mémoire des anciens téléphones.",
      },
      {
        question: "Les photos vont-elles perdre en qualité ?",
        answer:
          "Les photos JPG sont placées dans le PDF sans recompression, elles gardent donc leur qualité d’origine. Les images PNG restent sans perte. Les images WebP et HEIC sont d’abord converties en JPG de haute qualité, car le PDF ne peut pas les stocker directement.",
      },
      {
        question: "Pourquoi mon PDF est-il si lourd ?",
        answer:
          "Le PDF contient vos photos en pleine résolution. Pour l’alléger, réduisez d’abord les photos avec Compresser une image ou Redimensionner une image, puis ajoutez-les ici.",
      },
      {
        question: "Les photos de téléphone affichées de travers seront-elles bien orientées ?",
        answer:
          "Oui. Les photos sont placées telles qu’elles apparaissent sur votre téléphone, grâce à l’orientation enregistrée dans le fichier.",
      },
      {
        question: "Mon document est-il envoyé ?",
        answer:
          "Non. Le PDF est créé par votre navigateur, sur votre appareil : reçus, pièces d’identité et documents privés ne le quittent jamais.",
      },
    ],
  },
  "png-to-pdf": {
    name: "PNG en PDF",
    shortName: "PNG → PDF",
    tagline: "Transformez des images PNG et des captures d’écran en un seul PDF, dans l’ordre de votre choix. La conversion se fait sur votre appareil.",
    intro: "PNG en PDF réunit une ou plusieurs images PNG, comme des captures d’écran, des scans ou des schémas, dans un seul PDF facile à envoyer par e-mail, à imprimer ou à déposer en ligne. Mettez les pages dans l’ordre de votre choix, choisissez A4, Letter ou une page adaptée à chaque image, puis réglez l’orientation et les marges. Les images gardent leur pleine résolution. Tout se passe dans votre navigateur, donc vos images ne sont jamais envoyées. Des photos JPG, WebP et HEIC d’iPhone peuvent aussi aller dans le même PDF.",
    seoTitle: "Convertir PNG en PDF – Assembler des images, gratuit",
    seoDescription: "Convertissez des images PNG et des captures d’écran en un seul PDF dans votre navigateur. Pages réordonnables, A4 ou Letter. Gratuit, rien n’est envoyé.",
    keywords: [
      "png en pdf",
      "convertir png en pdf",
      "convertisseur png en pdf",
      "capture écran en pdf",
      "assembler des png en pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez vos images PNG",
        description: "Déposez ou choisissez une ou plusieurs images. Vous pourrez en ajouter d’autres ensuite.",
      },
      {
        title: "Organisez les pages",
        description: "Faites glisser les pages ou utilisez les boutons fléchés pour définir l’ordre, puis choisissez le format de page, l’orientation et la marge.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Enregistrez un seul PDF avec une page par image.",
      },
    ],
    features: [
      {
        title: "Plusieurs images, un seul PDF",
        description: "Assemblez des captures d’écran ou des scans en un seul document.",
      },
      {
        title: "Vos pages, dans votre ordre",
        description: "Réorganisez les pages avant de créer le PDF.",
      },
      {
        title: "Formats de page au choix",
        description: "A4, Letter, ou chaque page à la taille de son image.",
      },
      {
        title: "Conversion privée",
        description: "Le PDF est créé sur votre appareil et rien n’est envoyé.",
      },
    ],
    faqs: [
      {
        question: "Les images perdent-elles en qualité ?",
        answer: "Non. Chaque image est placée dans le PDF en pleine résolution.",
      },
      {
        question: "Puis-je mélanger du PNG avec d’autres formats ?",
        answer: "Oui. Des images JPG, WebP et HEIC d’iPhone peuvent aller dans le même PDF.",
      },
      {
        question: "À quoi sert l’option Selon l’image ?",
        answer: "Chaque page prend la taille et la forme de son image, sans bordure blanche, ce qui convient bien aux captures d’écran et aux diapositives.",
      },
      {
        question: "Mes images sont-elles envoyées ?",
        answer: "Non. Le PDF est créé dans votre navigateur, donc les images restent sur votre appareil.",
      },
    ],
  },
  "heic-to-pdf": {
    name: "HEIC en PDF",
    shortName: "HEIC → PDF",
    tagline: "Transformez des photos HEIC d’iPhone, comme des reçus ou des documents, en un seul PDF. La conversion se fait sur votre appareil.",
    intro: "Les iPhone enregistrent les photos en HEIC, mais les notes de frais, les écoles, les banques et les administrations demandent généralement un PDF. HEIC en PDF transforme une ou plusieurs photos HEIC, comme des reçus, des pièces d’identité, des formulaires ou des pages manuscrites, en un seul PDF à joindre à un formulaire en ligne ou à un e-mail. Mettez les pages dans l’ordre et choisissez A4, Letter ou des pages à la taille de chaque photo. Tout se passe dans votre navigateur, donc vos photos ne sont jamais envoyées.",
    seoTitle: "Convertir HEIC en PDF – Photos d’iPhone en PDF, gratuit",
    seoDescription: "Convertissez des photos HEIC d’iPhone en un seul PDF dans votre navigateur. Pages réordonnables, A4 ou Letter. Gratuit, privé, rien n’est envoyé.",
    keywords: [
      "heic en pdf",
      "convertir heic en pdf",
      "photo iphone en pdf",
      "heif en pdf",
      "convertisseur heic en pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez vos photos HEIC",
        description: "Déposez ou choisissez un ou plusieurs fichiers .heic ou .heif.",
      },
      {
        title: "Organisez les pages",
        description: "Définissez l’ordre, puis choisissez le format de page, l’orientation et la marge.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Enregistrez un seul PDF avec une page par photo.",
      },
    ],
    features: [
      {
        title: "Plusieurs photos, un seul PDF",
        description: "Assemblez des reçus ou des pages de documents en un seul fichier.",
      },
      {
        title: "Vos pages, dans votre ordre",
        description: "Réorganisez les pages avant de créer le PDF.",
      },
      {
        title: "Formats de page au choix",
        description: "A4, Letter, ou chaque page à la taille de sa photo.",
      },
      {
        title: "Conversion privée",
        description: "Vos photos sont converties sur votre appareil et ne sont jamais envoyées.",
      },
    ],
    faqs: [
      {
        question: "Le HEIF est-il la même chose que le HEIC ?",
        answer: "Pour les photos, oui. Les fichiers .heic et .heif fonctionnent tous les deux ici.",
      },
      {
        question: "Puis-je aussi ajouter des images JPG ou PNG ?",
        answer: "Oui. Des images JPG, PNG et WebP peuvent aller dans le même PDF.",
      },
      {
        question: "Le PDF sera-t-il lisible pour des documents ?",
        answer: "Oui. Les photos sont placées en pleine résolution. Pour un résultat le plus net possible, photographiez les documents à plat et sous une bonne lumière.",
      },
      {
        question: "Mes photos sont-elles envoyées ?",
        answer: "Non. Le décodeur HEIC et la création du PDF fonctionnent dans votre navigateur, donc vos photos restent sur votre appareil.",
      },
    ],
  },
  "tiff-to-pdf": {
    name: "TIFF en PDF",
    shortName: "TIFF → PDF",
    tagline: "Transformez des scans et des fax TIFF en PDF, en gardant dans l’ordre toutes les pages d’un TIFF multipage. La conversion se fait sur votre appareil.",
    intro: "Les scanners et les logiciels de fax enregistrent souvent les documents en fichiers TIFF de plusieurs pages, alors que la plupart des gens attendent un PDF. TIFF en PDF transforme chaque page de chaque TIFF en page PDF, dans l’ordre : un contrat scanné ou un fax devient un seul document à ouvrir, à envoyer par e-mail et à joindre partout. Ajoutez plusieurs fichiers, réorganisez les pages et choisissez A4, Letter ou des pages à la taille de chaque image. Tout se passe dans votre navigateur, donc vos documents ne sont jamais envoyés.",
    seoTitle: "Convertir TIFF en PDF – Scans multipages, gratuit",
    seoDescription: "Convertissez des scans et fax TIFF en PDF dans votre navigateur. Toutes les pages d’un TIFF multipage, dans l’ordre. Gratuit, privé, rien n’est envoyé.",
    keywords: [
      "tiff en pdf",
      "tif en pdf",
      "convertir tiff en pdf",
      "tiff multipage en pdf",
      "fax tiff en pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez vos fichiers TIFF",
        description: "Déposez ou choisissez un ou plusieurs fichiers .tif ou .tiff. Chaque page apparaît dans la liste.",
      },
      {
        title: "Organisez les pages",
        description: "Définissez l’ordre, puis choisissez le format de page, l’orientation et la marge.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Enregistrez un seul PDF avec toutes les pages.",
      },
    ],
    features: [
      {
        title: "Toutes les pages conservées",
        description: "Chaque page d’un TIFF multipage devient une page PDF, dans l’ordre.",
      },
      {
        title: "Formats de fax et de scan",
        description: "Les TIFF de fax en noir et blanc et les TIFF compressés en LZW, Deflate, PackBits ou JPEG s’ouvrent tous.",
      },
      {
        title: "Vos pages, dans votre ordre",
        description: "Réorganisez ou supprimez des pages avant de créer le PDF.",
      },
      {
        title: "Conversion privée",
        description: "Vos documents sont convertis sur votre appareil et ne sont jamais envoyés.",
      },
    ],
    faqs: [
      {
        question: "Combien de pages un TIFF peut-il contenir ?",
        answer: "Jusqu’à 200 pages par fichier. Les pages au-delà de la 200e sont ignorées : divisez donc d’abord les très longs documents en TIFF plus petits.",
      },
      {
        question: "Puis-je mélanger des TIFF et d’autres images ?",
        answer: "Oui. Des images JPG, PNG, WebP et HEIC d’iPhone peuvent aller dans le même PDF.",
      },
      {
        question: "Peut-on rechercher dans le texte du PDF ?",
        answer: "Non. Chaque page est placée sous forme d’image, telle qu’elle était dans le TIFF. Pour copier le texte, ouvrez une page dans Image en texte.",
      },
      {
        question: "Mes documents sont-ils envoyés ?",
        answer: "Non. Le TIFF est décodé et le PDF est créé dans votre navigateur, donc vos documents restent sur votre appareil.",
      },
    ],
  },
  "pdf-to-jpg": {
    name: "PDF en JPG",
    shortName: "PDF → JPG",
    tagline: "Enregistrez chaque page d’un PDF en image JPG ou PNG, page par page ou toutes ensemble dans un ZIP. Rien n’est envoyé.",
    intro:
      "PDF en JPG transforme les pages d’un PDF en images que vous pouvez publier, partager dans une discussion, insérer dans une diapositive ou envoyer via un formulaire qui n’accepte que des images. Choisissez le JPG pour des fichiers légers ou le PNG pour un texte net, puis la résolution : 72 dpi pour les écrans, 150 dpi pour la plupart des usages ou 300 dpi pour l’impression. Téléchargez une seule page ou toutes les pages d’un coup dans un fichier ZIP. Le PDF est ouvert par votre navigateur sur votre appareil, donc les documents privés ne sont jamais envoyés.",
    seoTitle: "PDF en JPG – Toutes les pages, gratuit",
    seoDescription:
      "Convertissez des pages PDF en images JPG ou PNG dans votre navigateur. De 72 à 600 dpi, une page, les pages choisies ou toutes en ZIP. Gratuit, sans envoi.",
    keywords: [
      "pdf en jpg",
      "pdf en image",
      "convertir pdf en jpg",
      "pdf en png",
      "page pdf en image",
      "enregistrer un pdf en jpg",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez un fichier PDF. Ses pages s’affichent en aperçu.",
      },
      {
        title: "Choisissez le format et la résolution",
        description: "Choisissez JPG ou PNG, et 72, 150, 300 ou 600 dpi.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez une seule page, ou téléchargez toutes les pages ensemble dans un fichier ZIP.",
      },
    ],
    features: [
      {
        title: "Toutes les pages ou une seule",
        description: "Téléchargez la page voulue, des pages tapées comme 2-5, ou toutes les pages d’un coup en ZIP.",
      },
      {
        title: "Résolution qualité impression",
        description: "Jusqu’à 600 dpi pour un texte net, l’impression et l’OCR.",
      },
      {
        title: "JPG ou PNG",
        description: "JPG pour des fichiers légers, PNG pour un texte et des schémas bien nets.",
      },
      {
        title: "Vos documents privés restent privés",
        description: "Le PDF est ouvert sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Quelle résolution choisir ?",
        answer:
          "150 dpi convient à la plupart des usages, du partage aux diapositives. Choisissez 300 dpi pour imprimer, 600 dpi pour les petits caractères ou l’OCR, et 72 dpi pour les fichiers les plus légers. Plus la résolution est haute, plus c’est long et lourd ; sur mobile, les très grandes pages peuvent être un peu réduites.",
      },
      {
        question: "JPG ou PNG ?",
        answer:
          "Le JPG donne des fichiers bien plus légers et convient mieux aux pages avec des photos. Le PNG garde le texte et les dessins au trait parfaitement nets, mais les fichiers sont plus lourds.",
      },
      {
        question: "Puis-je convertir un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie non protégée et essayez avec cette copie.",
      },
      {
        question: "Le texte sera-t-il encore sélectionnable ?",
        answer:
          "Non. Chaque page devient une image, donc le texte ne peut être ni sélectionné ni recherché. Gardez le PDF d’origine si vous avez besoin du texte.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est lu et rendu par votre navigateur, donc contrats, relevés et autres documents privés ne quittent jamais votre appareil.",
      },
    ],
  },
  "pdf-to-png": {
    name: "PDF en PNG",
    shortName: "PDF → PNG",
    tagline: "Enregistrez chaque page d’un PDF en image PNG nette et sans perte, page par page ou toutes ensemble dans un ZIP. La conversion se fait sur votre appareil.",
    intro: "PDF en PNG transforme chaque page d’un PDF en image PNG. Le PNG est sans perte : le texte, les traits et les schémas restent parfaitement nets, ce qui en fait le bon choix pour les diapositives, documents et graphiques que vous voulez insérer dans une présentation, une création ou une page web. Choisissez la résolution, puis téléchargez des pages une par une ou toutes ensemble dans un ZIP. Le PDF est ouvert dans votre navigateur et n’est jamais envoyé.",
    seoTitle: "Convertir PDF en PNG – Pages nettes, gratuit",
    seoDescription: "Convertissez des pages PDF en images PNG nettes dans votre navigateur. De 72 à 600 DPI ; une page, les pages choisies ou toutes. Gratuit et privé.",
    keywords: [
      "pdf en png",
      "convertir pdf en png",
      "convertisseur pdf en png",
      "page pdf en image",
      "pdf en png haute résolution",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez un fichier PDF. Ses pages s’affichent en miniatures.",
      },
      {
        title: "Choisissez la résolution",
        description: "150 DPI convient aux écrans. Utilisez 300 DPI pour imprimer, 600 DPI pour les détails fins.",
      },
      {
        title: "Téléchargez les pages",
        description: "Enregistrez une page en PNG, ou toutes les pages ensemble dans un ZIP.",
      },
    ],
    features: [
      {
        title: "Texte et traits nets",
        description: "Le PNG est sans perte : le petit texte et les traits fins restent nets.",
      },
      {
        title: "Résolution au choix",
        description: "72, 150, 300 ou 600 DPI, des aperçus web aux petits caractères.",
      },
      {
        title: "Toutes les pages d’un coup",
        description: "Téléchargez toutes les pages dans un seul ZIP, nommées dans l’ordre des pages.",
      },
      {
        title: "Conversion privée",
        description: "Le PDF est ouvert sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "PNG ou JPG pour les pages d’un PDF ?",
        answer: "Le PNG garde le texte et les schémas parfaitement nets. Le JPG donne des fichiers plus légers et convient aux pages composées surtout de photos. Vous pouvez passer au JPG dans le même outil.",
      },
      {
        question: "Quelle résolution choisir ?",
        answer: "150 DPI rend bien à l’écran. 300 DPI sert à imprimer, et 600 DPI aux détails fins ou à l’OCR ; plus c’est haut, plus les fichiers sont lourds.",
      },
      {
        question: "Comment convertir un PDF en PNG sur Mac ?",
        answer: "Ouvrez cette page dans Safari, Chrome ou un autre navigateur et ajoutez le PDF ; toutes les pages sont converties d’un coup. Aperçu peut aussi enregistrer un PNG avec Exporter, mais seulement pour la page affichée."
      },
      {
        question: "Puis-je convertir un PDF protégé par mot de passe ?",
        answer: "Pas s’il demande un mot de passe à l’ouverture. Ouvrez-le dans un lecteur PDF, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Le PDF est lu et rendu par votre navigateur, donc il reste sur votre appareil.",
      },
    ],
  },
  "merge-images": {
    name: "Fusionner des images",
    shortName: "Fusionner",
    tagline: "Assemblez des photos côte à côte, empilées ou en grille, avec un espacement et une couleur de fond, et enregistrez une seule image.",
    intro:
      "Fusionner des images combine plusieurs images en une seule : côte à côte pour des comparaisons avant/après, empilées pour de longues captures d’écran et des guides étape par étape, ou en grille pour un collage simple. Mettez les images dans l’ordre, choisissez l’espace entre elles et la couleur de fond, et laissez l’outil uniformiser leurs hauteurs ou leurs largeurs pour que les bords s’alignent. Enregistrez le résultat en JPG, PNG ou WebP. Tout se passe dans votre navigateur, donc vos photos ne sont jamais envoyées.",
    seoTitle: "Fusionner des images en ligne – Gratuit",
    seoDescription:
      "Fusionner des images gratuitement : assemblez des photos côte à côte, à la verticale ou en grille, avec espacement et couleur de fond. Privé, sans envoi.",
    keywords: [
      "fusionner des images",
      "assembler des photos",
      "combiner des images",
      "mettre deux photos côte à côte",
      "créer un collage photo",
      "assembler des images verticalement",
    ],
    howToSteps: [
      {
        title: "Ajoutez vos images",
        description: "Déposez ou choisissez au moins deux images JPG, PNG, WebP ou HEIC.",
      },
      {
        title: "Organisez-les",
        description: "Utilisez les boutons haut et bas pour fixer l’ordre, et retirez celles dont vous n’avez pas besoin.",
      },
      {
        title: "Choisissez la disposition",
        description: "Côte à côte, empilées ou en grille avec le nombre de colonnes voulu, plus l’espacement et le fond.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez l’image fusionnée en JPG, PNG ou WebP.",
      },
    ],
    features: [
      {
        title: "Trois dispositions",
        description: "Horizontale pour les comparaisons, verticale pour les captures et les guides, et en grille pour les collages.",
      },
      {
        title: "Des bords alignés",
        description: "Uniformisez automatiquement les hauteurs ou les largeurs, ou gardez chaque image à sa taille d’origine.",
      },
      {
        title: "Espacement et fond",
        description: "Réglez l’espace entre les images et remplissez-le avec la couleur de votre choix, ou laissez-le transparent en PNG et WebP.",
      },
      {
        title: "Privé",
        description: "Les images sont fusionnées sur votre appareil et ne sont jamais envoyées.",
      },
    ],
    faqs: [
      {
        question: "Combien d’images puis-je fusionner ?",
        answer:
          "Autant que vous voulez, dans la limite de la mémoire de votre appareil. Les résultats très grands sont automatiquement réduits pour rester dans la taille que les navigateurs peuvent enregistrer.",
      },
      {
        question: "À quoi sert « Uniformiser les tailles » ?",
        answer:
          "En ligne, chaque image est mise à la même hauteur ; en colonne, à la même largeur ; en grille, chaque image remplit une cellule de même taille. Désactivez l’option pour garder chaque image à sa taille d’origine.",
      },
      {
        question: "Le fond peut-il être transparent ?",
        answer:
          "Oui. Choisissez « Transparent » et enregistrez en PNG ou WebP. Le JPG ne gère pas la transparence, il utilise donc la couleur de fond à la place.",
      },
      {
        question: "Comment faire une image avant/après ?",
        answer:
          "Ajoutez les deux photos, choisissez « Côte à côte », laissez « Uniformiser les tailles » activé et ajoutez un petit espacement. Les deux images auront la même hauteur.",
      },
      {
        question: "Mes images sont-elles envoyées ?",
        answer: "Non. Les images sont assemblées par votre navigateur, sur votre appareil.",
      },
    ],
  },
  "merge-pdf": {
    name: "Fusionner PDF",
    shortName: "Fusionner PDF",
    tagline: "Combinez plusieurs fichiers PDF en un seul, dans l’ordre de votre choix. Les fichiers sont fusionnés sur votre appareil.",
    intro:
      "Fusionner PDF réunit deux fichiers PDF ou plus en un seul document. Ajoutez les fichiers, mettez-les dans l’ordre avec les boutons de déplacement, vérifiez la première page de chacun et téléchargez un seul PDF contenant toutes les pages à la suite. C’est la façon rapide d’envoyer un rapport avec ses annexes, plusieurs pages numérisées ou une série de factures en un seul fichier. La fusion se fait dans votre navigateur, vos documents ne sont donc jamais envoyés sur un serveur. Passez en mode Pages pour voir toutes les pages de tous les fichiers dans une grille, puis déplacer, faire pivoter ou supprimer des pages avant la fusion.",
    seoTitle: "Fusionner des PDF en ligne – gratuit, sans envoi",
    seoDescription:
      "Fusionner PDF gratuitement : combinez plusieurs fichiers PDF en un seul dans votre navigateur, dans l’ordre voulu. Privé, sans envoi, sans filigrane.",
    keywords: [
      "fusionner pdf",
      "fusionner des pdf",
      "combiner pdf",
      "fusionner pdf gratuit",
      "assembler pdf",
      "regrouper plusieurs pdf en un seul",
    ],
    howToSteps: [
      {
        title: "Ajoutez vos PDF",
        description: "Déposez ou choisissez deux fichiers PDF ou plus. Vous pouvez en ajouter à tout moment.",
      },
      {
        title: "Mettez-les dans l’ordre",
        description:
          "Utilisez les boutons haut et bas pour ranger les fichiers, et retirez ceux dont vous n’avez pas besoin.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez un seul PDF qui contient toutes les pages, fichier après fichier.",
      },
    ],
    features: [
      {
        title: "Autant de fichiers que vous voulez",
        description: "Fusionnez autant de PDF que votre appareil le permet, avec le nombre total de pages affiché.",
      },
      {
        title: "Votre ordre",
        description:
          "Rangez les fichiers avec des boutons qui fonctionnent aussi au clavier et avec les lecteurs d’écran.",
      },
      {
        title: "Pages inchangées",
        description:
          "Les pages sont copiées telles quelles, sans recompression, donc le texte reste net et recherchable.",
      },
      {
        title: "Privé et gratuit",
        description: "Les fichiers sont fusionnés sur votre appareil, sans envoi, sans inscription et sans filigrane.",
      },
    ],
    faqs: [
      {
        question: "Y a-t-il une limite au nombre de fichiers à fusionner ?",
        answer:
          "Il n’y a pas de limite fixe. Des dizaines de PDF ordinaires fonctionnent sur la plupart des appareils ; les très gros fichiers peuvent être lents sur les téléphones anciens.",
      },
      {
        question: "Les liens et les signets fonctionnent-ils encore ?",
        answer:
          "Oui. Les liens des pages et la liste des signets de chaque fichier (le plan dans le panneau latéral du lecteur PDF) sont conservés et pointent vers le fichier fusionné. Si vous retirez une page, ses liens et signets partent avec elle.",
      },
      {
        question: "La fusion réduit-elle la qualité ?",
        answer:
          "Non. Les pages sont copiées telles quelles, donc le texte, les images et les graphismes vectoriels restent exactement identiques.",
      },
      {
        question: "Puis-je utiliser un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et modifié par votre navigateur sur votre appareil, donc contrats, relevés et autres documents privés ne le quittent jamais.",
      },
    ],
  },
  "split-pdf": {
    name: "Diviser PDF",
    shortName: "Diviser PDF",
    tagline: "Divisez un PDF par plages de pages, toutes les quelques pages ou en pages séparées. Tout se fait sur votre appareil.",
    intro:
      "Diviser PDF découpe un PDF en plusieurs fichiers plus petits. Saisissez des plages de pages comme 1-3, 5, 8- pour obtenir un fichier par plage, divisez toutes les quelques pages pour couper un long scan en parties égales, ou enregistrez chaque page dans son propre PDF. L’outil liste les fichiers que vous obtiendrez avant le téléchargement, et plusieurs fichiers arrivent ensemble dans un ZIP. La division se fait dans votre navigateur, le document ne quitte donc jamais votre appareil.",
    seoTitle: "Diviser un PDF en ligne – par pages ou plages, gratuit",
    seoDescription:
      "Diviser PDF gratuitement : séparez un PDF par plages de pages, toutes les N pages ou page par page, dans votre navigateur. Privé, rien n’est envoyé.",
    keywords: [
      "diviser pdf",
      "séparer pdf",
      "séparer les pages d’un pdf",
      "diviser pdf gratuit",
      "découper pdf",
      "scinder pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez un PDF. Ses pages s’affichent en aperçu.",
      },
      {
        title: "Choisissez comment diviser",
        description: "Saisissez des plages de pages, choisissez un nombre de pages par fichier ou séparez chaque page.",
      },
      {
        title: "Vérifiez la liste",
        description: "Le panneau affiche chaque fichier que vous obtiendrez et ses pages.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez un PDF, ou un ZIP s’il y a plusieurs fichiers.",
      },
    ],
    features: [
      {
        title: "Trois façons de diviser",
        description: "Plages personnalisées, groupes de pages égaux ou une page par fichier.",
      },
      {
        title: "Voir avant d’enregistrer",
        description: "Chaque fichier obtenu et ses numéros de page sont d’abord listés.",
      },
      {
        title: "Un seul ZIP",
        description: "Plusieurs fichiers arrivent ensemble, nommés d’après leurs pages.",
      },
      {
        title: "Privé",
        description: "Le PDF est divisé sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Comment écrire les plages de pages ?",
        answer:
          "Séparez les plages par des virgules. 1-3 signifie les pages 1 à 3, 5 la page 5 seulement et 8- de la page 8 jusqu’à la fin. Chaque plage devient un PDF distinct.",
      },
      {
        question: "Puis-je obtenir un PDF avec seulement certaines pages ?",
        answer:
          "Oui. Saisissez une seule plage, par exemple 2-4, pour télécharger uniquement ces pages. Extraire des pages PDF permet aussi de choisir les pages d’un clic.",
      },
      {
        question: "La division modifie-t-elle les pages ?",
        answer: "Non. Les pages sont copiées telles quelles, donc le texte reste net et recherchable.",
      },
      {
        question: "Puis-je utiliser un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et modifié par votre navigateur sur votre appareil, donc contrats, relevés et autres documents privés ne le quittent jamais.",
      },
    ],
  },
  "extract-pdf-pages": {
    name: "Extraire des pages PDF",
    shortName: "Extraire des pages",
    tagline: "Choisissez les pages dont vous avez besoin dans un PDF et enregistrez-les dans un nouveau PDF. Tout se fait sur votre appareil.",
    intro:
      "Extraire des pages PDF vous permet de choisir des pages d’un PDF d’après leurs aperçus et de n’enregistrer que ces pages dans un nouveau document. C’est utile pour envoyer un chapitre d’un long rapport, la page signée d’un contrat ou un seul relevé tiré d’un lot. Cochez les pages voulues, ou utilisez « Tout sélectionner » et décochez les quelques pages inutiles, puis téléchargez. Le fichier d’origine n’est pas modifié, et tout se passe dans votre navigateur.",
    seoTitle: "Extraire des pages d’un PDF – gratuit, sans envoi",
    seoDescription:
      "Extraire des pages PDF gratuitement : choisissez les pages d’après leurs aperçus et enregistrez-les dans un nouveau PDF, dans votre navigateur. Sans envoi.",
    keywords: [
      "extraire pages pdf",
      "extraire des pages d’un pdf",
      "extraire une page pdf",
      "enregistrer certaines pages d’un pdf",
      "sélectionner des pages pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez un PDF pour voir toutes ses pages.",
      },
      {
        title: "Cochez les pages voulues",
        description:
          "Cochez la case sous chaque page, ou tapez des numéros de page comme 1-3, 5.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez un nouveau PDF avec ces pages dans leur ordre d’origine, ou un PDF par page dans un ZIP.",
      },
    ],
    features: [
      {
        title: "Choix par aperçu",
        description: "Voyez chaque page avant de choisir.",
      },
      {
        title: "Utilisable au clavier",
        description: "Chaque page a une case à cocher étiquetée, aucune souris n’est donc nécessaire.",
      },
      {
        title: "Pages inchangées",
        description: "Les pages choisies sont copiées telles quelles, avec un texte net et recherchable.",
      },
      {
        title: "Privé",
        description: "Les pages sont extraites sur votre appareil et ne sont jamais envoyées.",
      },
    ],
    faqs: [
      {
        question: "Mon PDF d’origine est-il modifié ?",
        answer: "Non. Un nouveau PDF est créé avec les pages choisies ; le fichier d’origine reste tel quel.",
      },
      {
        question: "Puis-je changer l’ordre des pages ?",
        answer:
          "Les pages extraites gardent leur ordre d’origine. Pour réordonner, faire pivoter ou supprimer des pages, utilisez Organiser PDF.",
      },
      {
        question: "Puis-je utiliser un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et modifié par votre navigateur sur votre appareil, donc contrats, relevés et autres documents privés ne le quittent jamais.",
      },
    ],
  },
  "organize-pdf": {
    name: "Organiser PDF",
    shortName: "Organiser PDF",
    tagline: "Réorganisez, faites pivoter et supprimez des pages PDF, ajoutez des pages blanches ou d’un autre PDF, puis enregistrez. Tout se fait sur votre appareil.",
    intro:
      "Organiser PDF affiche toutes les pages d’un PDF pour que vous puissiez le remettre en forme : avancer ou reculer des pages, redresser des scans couchés et supprimer les pages blanches ou indésirables. Chaque page a ses propres boutons, utilisables aussi au clavier, et à la souris vous pouvez faire glisser les pages à leur place. « Annuler toutes les modifications » remet tout en l’état. Quand le résultat vous convient, téléchargez le nouveau PDF. Tout cela se passe dans votre navigateur, le document n’est donc jamais envoyé. Vous pouvez aussi insérer des pages blanches, ou les pages d’un autre PDF, après n’importe quelle page.",
    seoTitle: "Organiser un PDF – réordonner, pivoter, supprimer",
    seoDescription:
      "Organiser PDF gratuitement : réordonnez, faites pivoter et supprimez des pages dans votre navigateur avec aperçus, puis téléchargez le PDF. Sans envoi.",
    keywords: [
      "organiser pdf",
      "réorganiser pages pdf",
      "déplacer pages pdf",
      "supprimer pages pdf",
      "supprimer une page d’un pdf",
      "trier pages pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez un PDF pour voir toutes ses pages.",
      },
      {
        title: "Organisez les pages",
        description:
          "Utilisez les boutons sous chaque page pour la déplacer, la faire pivoter ou la supprimer, ou faites glisser les pages à leur place.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PDF réorganisé. « Annuler toutes les modifications » repart du fichier d’origine.",
      },
    ],
    features: [
      {
        title: "Déplacer, pivoter, supprimer",
        description:
          "Toutes les opérations sur les pages dans une seule vue, avec des aperçus mis à jour au fur et à mesure.",
      },
      {
        title: "Glisser ou boutons",
        description:
          "Faites glisser à la souris ou utilisez les boutons, qui fonctionnent aussi au clavier et avec les lecteurs d’écran.",
      },
      {
        title: "Sans perte",
        description: "Les pages sont réorganisées, pas redessinées, donc le texte reste net et recherchable.",
      },
      {
        title: "Privé",
        description: "Le PDF est réorganisé sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Faire pivoter une page réduit-il la qualité ?",
        answer: "Non. La rotation est enregistrée comme un réglage de la page, rien n’est donc redessiné ni compressé.",
      },
      {
        question: "Puis-je annuler une modification ?",
        answer:
          "Oui. « Annuler toutes les modifications » remet chaque page à sa position et à sa rotation d’origine. Votre fichier d’origine n’est jamais modifié.",
      },
      {
        question: "Puis-je ajouter des pages d’un autre PDF ?",
        answer: "Oui. Indiquez où les placer dans Insérer les nouvelles pages après la page, puis choisissez Ajouter les pages d’un autre PDF. Ses pages y sont ajoutées, et vous pouvez les déplacer, les faire pivoter ou les supprimer comme les autres.",
      },
      {
        question: "Puis-je utiliser un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et modifié par votre navigateur sur votre appareil, donc contrats, relevés et autres documents privés ne le quittent jamais.",
      },
    ],
  },
  "rotate-pdf": {
    name: "Faire pivoter un PDF",
    shortName: "Pivoter PDF",
    tagline: "Faites pivoter toutes les pages, celles que vous choisissez, ou chacune à sa façon. Tout se fait sur votre appareil.",
    intro:
      "Faire pivoter un PDF corrige les pages qui s’ouvrent de travers ou à l’envers, un problème fréquent avec les documents numérisés et les photos enregistrées en PDF. Choisissez 90 degrés à droite, 180 degrés ou 90 degrés à gauche, et appliquez la rotation à toutes les pages ou seulement aux pages cochées. Les aperçus montrent le résultat avant le téléchargement. La rotation est enregistrée comme un réglage de la page, donc le texte et les images gardent toute leur qualité, et rien ne quitte votre navigateur.",
    seoTitle: "Faire pivoter un PDF en ligne – gratuit et définitif",
    seoDescription:
      "Faire pivoter un PDF gratuitement : tournez toutes les pages ou certaines de 90 ou 180 degrés dans votre navigateur et enregistrez pour de bon. Sans envoi.",
    keywords: [
      "faire pivoter pdf",
      "pivoter pdf",
      "tourner pdf",
      "rotation pdf",
      "faire pivoter pdf et enregistrer",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez un PDF pour voir ses pages.",
      },
      {
        title: "Choisissez la rotation",
        description: "Choisissez 90° à droite, 180° ou 90° à gauche pour toutes les pages ou celles cochées, ou choisissez Page par page et tournez chacune.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PDF avec les pages tournées pour de bon.",
      },
    ],
    features: [
      {
        title: "Toutes, certaines ou page par page",
        description: "Corrigez un scan couché sans toucher au reste, ou tournez chaque page à sa façon.",
      },
      {
        title: "Aperçu en direct",
        description: "Les aperçus des pages pivotent selon votre choix, avant tout enregistrement.",
      },
      {
        title: "Aucune perte de qualité",
        description: "La rotation est un réglage de la page, rien n’est donc redessiné.",
      },
      {
        title: "Privé",
        description: "Le PDF est pivoté sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "La rotation est-elle enregistrée définitivement ?",
        answer: "Oui. Le PDF téléchargé s’ouvre avec les pages tournées dans tous les lecteurs PDF.",
      },
      {
        question: "Puis-je faire pivoter les pages de façons différentes ?",
        answer: "Oui. Choisissez Page par page et appuyez sur le bouton de rotation sous chaque page jusqu’à ce qu’elle soit à l’endroit, puis téléchargez.",
      },
      {
        question: "Puis-je utiliser un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et modifié par votre navigateur sur votre appareil, donc contrats, relevés et autres documents privés ne le quittent jamais.",
      },
    ],
  },
  "add-page-numbers-pdf": {
    name: "Numéroter les pages d’un PDF",
    shortName: "Numéros de page",
    tagline: "Numérotez les pages d’un PDF avec la position, le format et le numéro de départ de votre choix. Tout se fait sur votre appareil.",
    intro:
      "Numéroter les pages ajoute un numéro sur chaque page d’un PDF, ce dont les rapports, les mémoires et les documents imprimés ont souvent besoin. Choisissez l’une des six positions en haut ou en bas, un format (1, 1 / N ou – 1 –), le numéro de départ, la taille du texte et la distance au bord. Vous pouvez aussi laisser la première page, comme une couverture, sans numéro. Un aperçu montre l’apparence du numéro. Les numéros sont ajoutés dans votre navigateur, le document n’est donc jamais envoyé. Vous pouvez aussi écrire votre propre texte, comme « Page 1 sur 10 », et ne numéroter que certaines pages.",
    seoTitle: "Numéroter les pages d’un PDF – gratuit, sans envoi",
    seoDescription:
      "Numéroter un PDF gratuitement : choisissez la position, le format et le numéro de départ dans votre navigateur, et sautez la couverture. Sans envoi.",
    keywords: [
      "numéroter pdf",
      "numéroter les pages d’un pdf",
      "ajouter numéro de page pdf",
      "pagination pdf",
      "insérer numéros de page pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF à numéroter.",
      },
      {
        title: "Choisissez le style",
        description: "Choisissez la position, le format, le numéro de départ, la taille et la distance au bord.",
      },
      {
        title: "Sautez la couverture si besoin",
        description: "Cochez l’option pour laisser la première page sans numéro.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PDF numéroté.",
      },
    ],
    features: [
      {
        title: "Six positions",
        description: "En haut ou en bas, à gauche, au centre ou à droite.",
      },
      {
        title: "Trois formats",
        description: "Numéros simples, style « 1 / 12 » ou « – 1 – ».",
      },
      {
        title: "Numéro de départ libre",
        description: "Poursuivez la numérotation d’un autre document et sautez une page de couverture.",
      },
      {
        title: "Privé",
        description: "Les numéros sont ajoutés sur votre appareil ; rien n’est envoyé.",
      },
    ],
    faqs: [
      {
        question: "Puis-je commencer à un autre numéro que 1 ?",
        answer:
          "Oui. Réglez « Commencer à » sur n’importe quel numéro, par exemple pour poursuivre un chapitre précédent.",
      },
      {
        question: "Les numéros vont-ils masquer mon contenu ?",
        answer:
          "Ils sont placés dans la marge de la page. Si vos pages ont des marges très étroites, choisissez une distance au bord plus petite ou une taille de texte plus petite.",
      },
      {
        question: "Pourquoi les numéros sont-ils de travers sur certaines pages ?",
        answer:
          "Certains PDF enregistrent des pages pivotées. Le numéro suit l’orientation enregistrée de la page, il peut donc apparaître tourné sur ces pages. Corrigez d’abord la rotation avec Faire pivoter un PDF ou Organiser PDF.",
      },
      {
        question: "Puis-je utiliser un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et modifié par votre navigateur sur votre appareil, donc contrats, relevés et autres documents privés ne le quittent jamais.",
      },
    ],
  },
  "watermark-pdf": {
    name: "Filigrane PDF",
    shortName: "Filigrane PDF",
    tagline: "Apposez un texte ou un logo sur les pages d’un PDF, puis faites-le glisser à sa place. Tout se fait sur votre appareil.",
    intro:
      "Filigrane PDF ajoute un tampon comme CONFIDENTIEL, BROUILLON, votre nom ou votre logo sur les pages d’un PDF. Saisissez le texte dans n’importe quelle langue ou choisissez une image de logo, réglez sa taille, son opacité et son angle, puis faites-le glisser où vous voulez sur l’aperçu de la page, ou utilisez les curseurs de position. Appliquez-le à toutes les pages ou à une plage de pages. Le filigrane est ajouté dans votre navigateur, le document n’est donc jamais envoyé. Répétez-le sur toute la page, ou placez-le derrière le texte pour qu’il reste parfaitement lisible.",
    seoTitle: "Ajouter un filigrane à un PDF – texte ou logo",
    seoDescription:
      "Ajouter un filigrane PDF gratuitement : apposez un texte ou un logo sur les pages dans votre navigateur, réglez taille, opacité et angle. Sans envoi.",
    keywords: [
      "filigrane pdf",
      "ajouter un filigrane pdf",
      "mettre un filigrane sur un pdf",
      "tamponner pdf",
      "ajouter un logo pdf",
      "filigrane confidentiel pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF à tamponner.",
      },
      {
        title: "Créez le filigrane",
        description: "Saisissez le texte et choisissez sa couleur, ou choisissez une image de logo.",
      },
      {
        title: "Placez-le",
        description:
          "Réglez la taille, l’opacité et l’angle, puis faites-le glisser sur l’aperçu ou utilisez les curseurs. Cochez Répéter sur toute la page pour un motif sur toute la page.",
      },
      {
        title: "Téléchargez",
        description: "Choisissez toutes les pages ou une plage, et enregistrez le PDF filigrané.",
      },
    ],
    features: [
      {
        title: "Texte dans toutes les langues",
        description:
          "Le texte est dessiné comme une image, donc toutes les écritures et tous les accents s’affichent correctement.",
      },
      {
        title: "Filigranes avec logo",
        description: "Utilisez un logo PNG, JPG, WebP ou SVG.",
      },
      {
        title: "Glisser pour placer",
        description:
          "Déplacez le filigrane sur l’aperçu de la page, ou utilisez des curseurs qui fonctionnent aussi au clavier.",
      },
      {
        title: "Privé",
        description: "Le filigrane est ajouté sur votre appareil ; rien n’est envoyé.",
      },
    ],
    faqs: [
      {
        question: "Le filigrane peut-il être retiré plus tard ?",
        answer:
          "Il est ajouté comme une image sur la page, au-dessus ou derrière le texte. Quelqu’un avec un éditeur de PDF pourrait encore le retirer : un filigrane dissuade de copier plus qu’il ne l’empêche.",
      },
      {
        question: "Puis-je mettre un filigrane sur certaines pages seulement ?",
        answer: "Oui. Choisissez « Pages » et saisissez une plage comme 1-3, 5.",
      },
      {
        question: "Le filigrane cache-t-il le texte ?",
        answer:
          "Pas si vous cochez Derrière le texte et les images : le texte reste au-dessus. Au-dessus de la page, baissez l’opacité pour qu’elle reste lisible ; 15 à 30 % est courant pour un filigrane en diagonale. Une page numérisée est une seule image : pour les scans, placez le filigrane au-dessus.",
      },
      {
        question: "Puis-je utiliser un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et modifié par votre navigateur sur votre appareil, donc contrats, relevés et autres documents privés ne le quittent jamais.",
      },
    ],
  },
  "sign-pdf": {
    name: "Signer un PDF",
    shortName: "Signer PDF",
    tagline: "Dessinez, saisissez ou importez votre signature et placez-la sur n’importe quelle page d’un PDF. Tout se fait sur votre appareil.",
    intro:
      "Signer un PDF appose votre signature manuscrite sur un document sans l’imprimer ni le numériser. Dessinez la signature à la souris, au doigt ou au stylet, saisissez votre nom, ou utilisez une photo de votre signature, dont le fond blanc peut être rendu transparent. Choisissez ensuite la page, réglez la taille, puis faites glisser la signature à sa place ou utilisez les curseurs de position. La signature est ajoutée dans votre navigateur, le document et votre signature ne sont donc jamais envoyés. Ajoutez aussi des initiales, la date ou un autre texte, sur autant de pages que nécessaire.",
    seoTitle: "Signer un PDF en ligne – gratuit, sans envoi",
    seoDescription:
      "Signer un PDF gratuitement : dessinez, saisissez ou importez votre signature et placez-la sur n’importe quelle page, dans votre navigateur. Sans envoi.",
    keywords: [
      "signer un pdf",
      "signer pdf gratuit",
      "signer un pdf en ligne",
      "ajouter une signature pdf",
      "signature électronique pdf",
      "insérer signature pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le document à signer.",
      },
      {
        title: "Créez votre signature",
        description: "Dessinez-la, saisissez votre nom ou choisissez une photo de votre signature.",
      },
      {
        title: "Placez-la",
        description:
          "Choisissez la page, réglez la taille et faites glisser la signature à sa place, ou utilisez les curseurs.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PDF signé.",
      },
    ],
    features: [
      {
        title: "Trois façons de signer",
        description: "Dessinez, saisissez ou importez, à l’encre bleue ou noire.",
      },
      {
        title: "Des signatures nettes à partir de photos",
        description: "Le fond papier d’une photo de signature peut être rendu transparent.",
      },
      {
        title: "Placement précis",
        description: "Faites glisser sur l’aperçu, ou utilisez des curseurs qui fonctionnent aussi au clavier.",
      },
      {
        title: "Privé",
        description: "Votre document et votre signature restent sur votre appareil.",
      },
    ],
    faqs: [
      {
        question: "Est-ce une signature numérique juridiquement valable ?",
        answer:
          "L’outil ajoute une image de votre signature, comme une signature sur papier. Ce n’est pas une signature numérique certifiée avec un certificat. Beaucoup de formulaires courants l’acceptent, mais les contrats qui exigent une signature électronique certifiée nécessitent un service de signature dédié.",
      },
      {
        question: "Puis-je signer sur plusieurs pages ?",
        answer: "Oui. Ajoutez votre signature, vos initiales, la date ou une ligne de texte autant de fois que nécessaire, sur n’importe quelle page ; « Copier sur chaque page » met vos initiales sur toutes les pages d’un coup. Tout est enregistré dans un seul téléchargement.",
      },
      {
        question: "Ma signature est-elle enregistrée quelque part ?",
        answer:
          "Non. Elle n’existe que dans votre navigateur tant que la page est ouverte, et dans le PDF que vous téléchargez.",
      },
      {
        question: "Puis-je utiliser un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et modifié par votre navigateur sur votre appareil, donc contrats, relevés et autres documents privés ne le quittent jamais.",
      },
    ],
  },
  "fill-pdf-form": {
    name: "Remplir un formulaire PDF",
    shortName: "Remplir formulaire",
    tagline: "Remplissez les champs d’un formulaire PDF et enregistrez-le, verrouillé si vous le souhaitez. Tout se fait sur votre appareil.",
    intro:
      "Remplir un formulaire PDF trouve les champs à remplir d’un formulaire PDF, comme les zones de texte, les cases à cocher et les listes déroulantes, et affiche chacun avec son nom pour que vous les complétiez rapidement. Téléchargez le PDF rempli, ou aplatissez-le pour que les réponses fassent partie de la page et ne puissent plus être modifiées. C’est pratique pour les dossiers de candidature, les formulaires fiscaux et les documents d’inscription. Le formulaire est rempli dans votre navigateur, vos données personnelles ne sont donc jamais envoyées.",
    seoTitle: "Remplir un formulaire PDF en ligne – gratuit, privé",
    seoDescription:
      "Remplir un PDF gratuitement : complétez les formulaires PDF dans votre navigateur, avec champs texte, cases et listes. Aplatissez pour verrouiller. Sans envoi.",
    keywords: [
      "remplir pdf",
      "remplir un formulaire pdf",
      "remplir pdf en ligne",
      "pdf remplissable",
      "compléter un formulaire pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre formulaire PDF",
        description: "Déposez ou choisissez un PDF qui contient des champs à remplir.",
      },
      {
        title: "Remplissez les champs",
        description: "Tapez dans les champs texte, cochez les cases et choisissez dans les listes.",
      },
      {
        title: "Verrouillez-le si besoin",
        description: "Cochez « Aplatir » pour intégrer les réponses à la page.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le formulaire complété.",
      },
    ],
    features: [
      {
        title: "Tous les champs courants",
        description: "Zones de texte, texte sur plusieurs lignes, cases à cocher, boutons radio et listes déroulantes.",
      },
      {
        title: "Option Aplatir",
        description: "Verrouillez les réponses pour que le formulaire ne puisse plus être modifié ensuite.",
      },
      {
        title: "Champs accessibles",
        description:
          "Chaque champ est un champ de saisie étiqueté classique, utilisable au clavier et avec les lecteurs d’écran.",
      },
      {
        title: "Privé",
        description: "Vos réponses restent sur votre appareil ; rien n’est envoyé.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi l’outil dit-il que mon PDF n’a aucun champ à remplir ?",
        answer:
          "Certains formulaires ne sont que des pages imprimées sans vrais champs de formulaire, et d’autres utilisent un ancien format (XFA) que cet outil ne sait pas lire. Pour les formulaires sans champs, ajoutez une signature avec Signer un PDF, ou imprimez-les et remplissez-les à la main.",
      },
      {
        question: "Que fait « Aplatir » ?",
        answer:
          "Les réponses deviennent du contenu de page ordinaire. Le formulaire a la même apparence, mais personne ne peut plus modifier les réponses ni les champs.",
      },
      {
        question: "Les champs de signature sont-ils pris en charge ?",
        answer:
          "Les champs de signature et les boutons sont ignorés. Utilisez Signer un PDF pour placer votre signature sur la page.",
      },
      {
        question: "Puis-je utiliser un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et modifié par votre navigateur sur votre appareil, donc contrats, relevés et autres documents privés ne le quittent jamais.",
      },
    ],
  },
  "remove-pdf-metadata": {
    name: "Supprimer les métadonnées PDF",
    shortName: "Métadonnées PDF",
    tagline: "Affichez et supprimez l’auteur, le titre, le logiciel et les dates cachés dans un PDF. Tout se fait sur votre appareil.",
    intro:
      "Les fichiers PDF contiennent souvent des informations cachées : le nom de l’auteur, le titre du document, le logiciel qui l’a créé, et les dates de création et de modification. Supprimer les métadonnées PDF montre ce qui est enregistré dans votre fichier et télécharge une copie sans ces informations, ce qui est utile avant de partager un document publiquement ou d’envoyer un CV. Les pages elles-mêmes ne sont pas modifiées. Tout se passe dans votre navigateur, le document ne quitte donc jamais votre appareil.",
    seoTitle: "Supprimer les métadonnées d’un PDF – gratuit",
    seoDescription:
      "Supprimer les métadonnées PDF gratuitement : voyez l’auteur, le titre, le logiciel et les dates cachés dans un PDF et effacez-les. Rien n’est envoyé.",
    keywords: [
      "supprimer métadonnées pdf",
      "effacer métadonnées pdf",
      "supprimer auteur pdf",
      "voir métadonnées pdf",
      "nettoyer métadonnées pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez un PDF pour voir les informations qu’il contient.",
      },
      {
        title: "Vérifiez ce qui a été trouvé",
        description: "La liste affiche le titre, l’auteur, le logiciel, les dates et les métadonnées XMP.",
      },
      {
        title: "Téléchargez la copie nettoyée",
        description: "Enregistrez une copie sans ces informations.",
      },
    ],
    features: [
      {
        title: "Voir avant de supprimer",
        description: "Chaque information enregistrée est listée avec sa valeur.",
      },
      {
        title: "Infos du document et XMP",
        description: "Les deux emplacements où les PDF stockent des métadonnées sont vidés.",
      },
      {
        title: "Pages intactes",
        description: "Le texte, les images et la mise en page restent exactement les mêmes.",
      },
      {
        title: "Privé",
        description: "Le PDF est nettoyé sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Qu’est-ce qui est supprimé exactement ?",
        answer:
          "Les informations du document (titre, auteur, sujet, mots-clés, logiciel de création, producteur et dates) et le flux de métadonnées XMP.",
      },
      {
        question: "Toutes les données personnelles du PDF sont-elles supprimées ?",
        answer:
          "Non. Le texte des pages, les commentaires et les informations contenues dans les images intégrées (comme les données EXIF des photos) ne sont pas modifiés. Vérifiez le contenu lui-même avant de partager.",
      },
      {
        question: "Puis-je utiliser un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et modifié par votre navigateur sur votre appareil, donc contrats, relevés et autres documents privés ne le quittent jamais.",
      },
    ],
  },
  "crop-pdf": {
    name: "Rogner un PDF",
    shortName: "Rogner PDF",
    tagline: "Rognez les marges de toutes les pages d’un PDF, ou seulement de celles que vous choisissez. Tout se fait sur votre appareil.",
    intro:
      "Rogner un PDF coupe les bords de chaque page pour retirer les larges marges blanches, les bordures de scanner ou les repères d’impression, afin que le contenu remplisse l’écran quand vous lisez sur un téléphone. Indiquez combien rogner en haut, à droite, en bas et à gauche, et l’aperçu montre la partie de la page qui reste. Le rognage est enregistré comme un réglage de la page, donc le texte garde toute sa qualité. Tout se passe dans votre navigateur, le document n’est donc jamais envoyé.",
    seoTitle: "Rogner un PDF en ligne – réduire les marges, gratuit",
    seoDescription:
      "Rogner un PDF gratuitement : coupez les marges des pages dans votre navigateur avec un aperçu en direct. Retirez bords blancs et bordures de scan. Sans envoi.",
    keywords: [
      "rogner pdf",
      "rogner les pages d’un pdf",
      "recadrer pdf",
      "supprimer les marges pdf",
      "couper les marges d’un pdf",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF à rogner.",
      },
      {
        title: "Réglez les marges",
        description: "Utilisez les curseurs de chaque côté ; l’aperçu montre ce qui reste.",
      },
      {
        title: "Téléchargez",
        description: "Choisissez toutes les pages, celle de l’aperçu ou des numéros de page, puis enregistrez le PDF.",
      },
    ],
    features: [
      {
        title: "Contrôle des quatre côtés",
        description: "Rognez le haut, la droite, le bas et la gauche séparément.",
      },
      {
        title: "Aperçu en direct",
        description: "La zone rognée est ombrée sur la première page.",
      },
      {
        title: "Aucune perte de qualité",
        description: "Les pages ne sont pas redessinées, donc le texte reste net et recherchable.",
      },
      {
        title: "Privé",
        description: "Le PDF est rogné sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Le rognage réduit-il la taille du fichier ?",
        answer:
          "Non. La zone rognée est masquée, pas supprimée, donc la taille du fichier reste à peu près la même. Un éditeur PDF peut encore afficher la zone masquée.",
      },
      {
        question: "Puis-je rogner les pages différemment ?",
        answer:
          "Oui. Dans Appliquer à, choisissez Cette page, ou Pages et tapez des numéros comme 1-3, 5. Pour donner d’autres marges à d’autres pages, rognez à nouveau le PDF téléchargé.",
      },
      {
        question: "Puis-je utiliser un PDF protégé par mot de passe ?",
        answer:
          "Pas encore. Si un PDF demande un mot de passe à l’ouverture, l’outil vous le signale. Ouvrez-le dans un lecteur PDF avec le mot de passe, enregistrez une copie sans mot de passe et utilisez cette copie.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et modifié par votre navigateur sur votre appareil, donc contrats, relevés et autres documents privés ne le quittent jamais.",
      },
    ],
  },
  "edit-pdf": {
    name: "Modifier un PDF",
    shortName: "Modifier PDF",
    tagline:
      "Ajoutez du texte, des images, du surlignage, des dessins, des formes et des liens à un PDF, ou masquez et caviardez certaines parties. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Modifier un PDF ouvre votre document page par page et vous permet d’y ajouter des éléments : saisissez du texte dans la taille et la couleur de votre choix, placez un logo ou un tampon, surlignez ou soulignez des lignes, dessinez à main levée, ajoutez des rectangles, des cercles et des flèches, et faites en sorte que certaines zones ouvrent un site web. « Masquer » recouvre ce que vous ne voulez pas montrer, et « Caviarder » supprime définitivement les informations privées du fichier. Déplacez, redimensionnez et supprimez ce que vous avez ajouté, annulez n’importe quelle étape, puis téléchargez le PDF modifié. Tout se passe dans votre navigateur, donc le document ne quitte jamais votre appareil.",
    seoTitle: "Modifier un PDF en ligne – éditeur PDF gratuit, sans envoi",
    seoDescription:
      "Modifiez vos PDF dans le navigateur : texte, images, surlignage, dessins, formes et liens, masquage ou caviardage. Gratuit, sans inscription ni envoi.",
    keywords: [
      "modifier pdf",
      "éditer pdf",
      "modifier un pdf gratuitement",
      "ajouter du texte sur un pdf",
      "annoter pdf",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre PDF",
        description: "Déposez ou choisissez un PDF. Ses pages s’ouvrent dans l’éditeur.",
      },
      {
        title: "Ajoutez ce dont vous avez besoin",
        description:
          "Choisissez un outil, puis touchez la page ou faites glisser dessus. Déplacez, redimensionnez ou supprimez tout ce que vous avez ajouté.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Enregistrez la copie modifiée. Votre fichier d’origine n’est pas modifié.",
      },
    ],
    features: [
      {
        title: "Tout dans un seul éditeur",
        description:
          "Texte, images, surlignage, dessins, formes, liens, masquage et caviardage sont réunis dans le même éditeur, vous pouvez donc les combiner.",
      },
      {
        title: "Annuler et rétablir",
        description:
          "Déplacez, redimensionnez ou supprimez tout ce que vous avez ajouté, et annulez une étape si vous changez d’avis.",
      },
      {
        title: "Un vrai caviardage",
        description: "Les zones caviardées sont supprimées du fichier, pas seulement recouvertes.",
      },
      {
        title: "Modification privée",
        description: "Le PDF est modifié sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Puis-je modifier le texte déjà présent dans le PDF ?",
        answer:
          "Pas directement. Recouvrez-le avec « Masquer » et saisissez le nouveau texte par-dessus. L’ancien texte reste dans le fichier en dessous : pour tout ce qui est privé, utilisez donc « Caviarder ».",
      },
      {
        question: "Le texte que j’ajoute peut-il être recherché ?",
        answer:
          "Oui. Le texte saisi est du vrai texte PDF : il peut être sélectionné, recherché et copié, sauf sur les pages que vous caviardez.",
      },
      {
        question: "Est-ce que ça marche sur un téléphone ?",
        answer:
          "Oui. Touchez et faites glisser avec le doigt ; pour dessiner, utilisez le doigt ou un stylet.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et enregistré dans votre navigateur, il reste donc sur votre appareil.",
      },
    ],
  },
  "add-text-to-pdf": {
    name: "Ajouter du texte à un PDF",
    shortName: "Ajouter du texte",
    tagline:
      "Saisissez du texte n’importe où sur une page PDF, avec la police, la taille et la couleur de votre choix. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Ajouter du texte à un PDF vous permet d’écrire sur un document sans l’imprimer : remplissez un formulaire sans champs, ajoutez une note, une date ou une adresse, ou légendez un schéma. Touchez l’endroit où le texte doit commencer, saisissez-le, puis choisissez la police, la taille, la couleur et le gras. Faites glisser le texte pour ajuster sa position, et ajoutez autant de textes que nécessaire, sur autant de pages que vous voulez. Le texte ajouté est du vrai texte PDF : il reste net et peut être recherché. Tout se passe dans votre navigateur, donc le document ne quitte jamais votre appareil.",
    seoTitle: "Ajouter du texte à un PDF – écrire sur un PDF, gratuit",
    seoDescription:
      "Saisissez du texte n’importe où sur un PDF dans votre navigateur. Choisissez police, taille et couleur, placez-le précisément, téléchargez. Gratuit, sans envoi.",
    keywords: [
      "ajouter du texte pdf",
      "écrire sur un pdf",
      "insérer du texte dans un pdf",
      "taper sur un pdf",
      "remplir un pdf non modifiable",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre PDF",
        description: "Déposez ou choisissez un PDF.",
      },
      {
        title: "Touchez l’endroit du texte",
        description:
          "Saisissez-le dans le champ, puis choisissez la police, la taille et la couleur. Faites-le glisser à sa place.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Enregistrez la copie avec votre texte.",
      },
    ],
    features: [
      {
        title: "Votre police, taille et couleur",
        description:
          "Sans empattement, avec empattement ou à chasse fixe façon machine à écrire, de 6 à 72 pt, en gras ou normal, dans n’importe quelle couleur.",
      },
      {
        title: "De nombreuses langues",
        description:
          "Vous pouvez écrire en alphabet latin, grec ou cyrillique, ainsi qu’en japonais et en coréen.",
      },
      {
        title: "Texte net et recherchable",
        description: "Le texte est du vrai texte PDF, pas une image de texte.",
      },
      {
        title: "Modification privée",
        description: "Le PDF est modifié sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Puis-je remplir un formulaire sans champs ?",
        answer:
          "Oui. Touchez chaque ligne vide et tapez. Pour les PDF qui ont de vrais champs de formulaire, Remplir un formulaire PDF est plus rapide.",
      },
      {
        question: "Puis-je modifier le texte déjà présent dans le PDF ?",
        answer:
          "Pas directement. Recouvrez-le avec « Masquer » et saisissez le nouveau texte par-dessus. L’ancien texte reste dans le fichier en dessous : pour tout ce qui est privé, utilisez donc « Caviarder ».",
      },
      {
        question: "Puis-je écrire sur plusieurs pages ?",
        answer:
          "Oui. Changez de page avec les flèches au-dessus de la page ; vos ajouts sont conservés sur chaque page.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et enregistré dans votre navigateur, il reste donc sur votre appareil.",
      },
    ],
  },
  "add-image-to-pdf": {
    name: "Ajouter une image à un PDF",
    shortName: "Ajouter une image",
    tagline:
      "Placez un logo, une photo ou une image de tampon sur n’importe quelle page d’un PDF et ajustez sa taille. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Ajouter une image à un PDF place une image sur une page de votre document : le logo de votre entreprise sur un courrier, un tampon ou un sceau sur un certificat, une photo sur un formulaire, ou une signature scannée. Touchez l’endroit où l’image doit aller et choisissez-la sur votre appareil. Faites-la glisser à sa place et tirez sur l’angle pour la redimensionner ; les proportions sont conservées. Les images JPG, PNG avec transparence, WebP, GIF, TIFF et HEIC d’iPhone fonctionnent toutes. Tout se passe dans votre navigateur, donc ni le PDF ni l’image ne sont envoyés.",
    seoTitle: "Ajouter une image à un PDF – logo ou photo, gratuit",
    seoDescription:
      "Insérez un logo, une photo ou un tampon dans un PDF depuis votre navigateur. Placez, redimensionnez, téléchargez. JPG, PNG, HEIC. Gratuit, sans envoi.",
    keywords: [
      "ajouter une image à un pdf",
      "insérer une image dans un pdf",
      "ajouter un logo sur un pdf",
      "mettre une photo dans un pdf",
      "insérer un tampon sur un pdf",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre PDF",
        description: "Déposez ou choisissez un PDF et allez à la page voulue.",
      },
      {
        title: "Ajoutez l’image",
        description:
          "Touchez la page à l’endroit voulu et choisissez une image. Faites-la glisser et redimensionnez-la par l’angle.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Enregistrez la copie avec l’image ajoutée.",
      },
    ],
    features: [
      {
        title: "Transparence conservée",
        description: "Un logo PNG à fond transparent reste transparent sur la page.",
      },
      {
        title: "Tous les formats d’image",
        description: "Vous pouvez placer des images JPG, PNG, WebP, GIF, TIFF et HEIC d’iPhone.",
      },
      {
        title: "Proportions conservées",
        description: "Le redimensionnement garde la forme de l’image, qui n’a jamais l’air étirée.",
      },
      {
        title: "Modification privée",
        description: "Le PDF est modifié sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "L’image sera-t-elle nette ?",
        answer:
          "Les images sont placées avec une largeur maximale de 2 000 pixels, ce qui reste net à l’impression aux formats courants.",
      },
      {
        question: "Puis-je mettre le même logo sur chaque page ?",
        answer:
          "Pour répéter un logo sur chaque page, Filigrane PDF le fait en une seule étape. Ici, vous placez les images une par une.",
      },
      {
        question: "Est-ce que ça marche sur un téléphone ?",
        answer:
          "Oui. Touchez et faites glisser avec le doigt ; pour dessiner, utilisez le doigt ou un stylet.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et enregistré dans votre navigateur, il reste donc sur votre appareil.",
      },
    ],
  },
  "highlight-pdf": {
    name: "Surligner un PDF",
    shortName: "Surligner",
    tagline:
      "Surlignez, soulignez ou barrez du texte dans un PDF. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Surligner un PDF vous permet d’annoter un document comme avec un stylo : faites glisser sur une ligne pour la surligner en jaune, vert, rose ou bleu, la souligner ou la barrer. C’est pratique pour réviser, relire un contrat ou montrer précisément à quelqu’un le passage important. Les marques peuvent être déplacées, redimensionnées et supprimées, et vous pouvez annuler chaque étape. Le surlignage est transparent, donc le texte en dessous reste lisible. Tout se passe dans votre navigateur, donc le document ne quitte jamais votre appareil.",
    seoTitle: "Surligner un PDF en ligne – surligneur PDF gratuit",
    seoDescription:
      "Surlignez, soulignez ou barrez du texte dans un PDF depuis votre navigateur. Quatre couleurs de surligneur, annulation, sans inscription. Rien n’est envoyé.",
    keywords: [
      "surligner pdf",
      "surligner un texte pdf",
      "surligneur pdf",
      "souligner pdf",
      "barrer texte pdf",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre PDF",
        description: "Déposez ou choisissez un PDF.",
      },
      {
        title: "Faites glisser sur le texte",
        description:
          "Choisissez Surlignage, Soulignement ou Barré et une couleur, puis faites glisser sur la ligne.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Enregistrez la copie annotée.",
      },
    ],
    features: [
      {
        title: "Couleurs de surligneur",
        description: "Jaune, vert, rose et bleu, ou la couleur de votre choix.",
      },
      {
        title: "Soulignement et texte barré",
        description: "Signalez des modifications ou des corrections, pas seulement les points clés.",
      },
      {
        title: "Le texte reste lisible",
        description: "Le surlignage est transparent, comme avec un vrai surligneur.",
      },
      {
        title: "Modification privée",
        description: "Le PDF est modifié sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Le surlignage s’aligne-t-il automatiquement sur le texte ?",
        answer:
          "Non. Il couvre la zone sur laquelle vous faites glisser : suivez donc la ligne que vous voulez marquer. Vous pouvez ensuite le redimensionner par l’angle.",
      },
      {
        question: "Puis-je supprimer un surlignage ?",
        answer: "Oui. Sélectionnez-le et appuyez sur Supprimer, ou utilisez Annuler.",
      },
      {
        question: "Est-ce que ça marche sur un téléphone ?",
        answer:
          "Oui. Touchez et faites glisser avec le doigt ; pour dessiner, utilisez le doigt ou un stylet.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et enregistré dans votre navigateur, il reste donc sur votre appareil.",
      },
    ],
  },
  "draw-on-pdf": {
    name: "Dessiner sur un PDF",
    shortName: "Dessiner sur PDF",
    tagline:
      "Dessinez à main levée sur les pages d’un PDF avec le doigt, la souris ou un stylet. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Dessiner sur un PDF transforme la page en feuille sur laquelle vous pouvez écrire. Entourez un détail sur un plan, esquissez une idée, cochez des cases, ajoutez des notes manuscrites ou vos initiales. Choisissez une couleur et une épaisseur, puis dessinez avec le doigt sur un téléphone ou une tablette, avec un stylet ou avec la souris. Chaque trait peut être déplacé ou supprimé, et vous pouvez annuler autant d’étapes que nécessaire. Le dessin est enregistré sous forme de lignes nettes, pas d’une image floue. Tout se passe dans votre navigateur, donc le document ne quitte jamais votre appareil.",
    seoTitle: "Dessiner sur un PDF – annotation à main levée gratuite",
    seoDescription:
      "Dessinez sur les pages d’un PDF dans votre navigateur, au doigt, à la souris ou au stylet. Couleur, épaisseur, annulation. Gratuit, sans envoi.",
    keywords: [
      "dessiner sur un pdf",
      "écrire à la main sur un pdf",
      "annoter un pdf à main levée",
      "outil de dessin pdf",
      "dessiner sur pdf en ligne",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre PDF",
        description: "Déposez ou choisissez un PDF.",
      },
      {
        title: "Dessinez sur la page",
        description:
          "Choisissez une couleur et une épaisseur, puis dessinez avec le doigt, un stylet ou la souris.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Enregistrez la copie avec votre dessin.",
      },
    ],
    features: [
      {
        title: "Doigt, stylet ou souris",
        description: "Le dessin fonctionne au toucher, au stylet et à la souris.",
      },
      {
        title: "Des lignes nettes",
        description:
          "Les traits sont enregistrés sous forme de lignes vectorielles qui restent nettes quand vous zoomez.",
      },
      {
        title: "Annuler et rétablir",
        description:
          "Déplacez, redimensionnez ou supprimez tout ce que vous avez ajouté, et annulez une étape si vous changez d’avis.",
      },
      {
        title: "Modification privée",
        description: "Le PDF est modifié sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Puis-je signer avec cet outil ?",
        answer:
          "Oui, mais Signer un PDF donne une signature plus soignée, que vous pouvez saisir, dessiner ou importer sous forme d’image, puis placer précisément.",
      },
      {
        question: "Puis-je effacer une partie d’un trait ?",
        answer:
          "Chaque trait forme un tout : sélectionnez-le et supprimez-le, ou annulez-le, puis redessinez-le.",
      },
      {
        question: "Est-ce que ça marche sur un téléphone ?",
        answer:
          "Oui. Touchez et faites glisser avec le doigt ; pour dessiner, utilisez le doigt ou un stylet.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et enregistré dans votre navigateur, il reste donc sur votre appareil.",
      },
    ],
  },
  "add-shapes-to-pdf": {
    name: "Ajouter des formes à un PDF",
    shortName: "Ajouter des formes",
    tagline:
      "Ajoutez des rectangles, des cercles, des lignes et des flèches à un PDF pour attirer l’attention. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Ajouter des formes à un PDF vous aide à annoter des plans, des captures d’écran, des formulaires et des rapports : encadrez un total, entourez une erreur ou ajoutez une flèche qui pointe vers la partie à surveiller. Choisissez rectangle, ellipse, ligne ou flèche, une couleur et une épaisseur de trait, puis faites glisser sur la page. Les rectangles et les ellipses peuvent être vides ou remplis. Les formes peuvent être déplacées, redimensionnées et supprimées à tout moment. Tout se passe dans votre navigateur, donc le document ne quitte jamais votre appareil.",
    seoTitle: "Ajouter des formes à un PDF – cadres, cercles, flèches",
    seoDescription:
      "Ajoutez rectangles, cercles, lignes et flèches à un PDF dans votre navigateur. Couleur et épaisseur au choix, déplacez et redimensionnez. Gratuit, sans envoi.",
    keywords: [
      "ajouter des formes pdf",
      "dessiner une flèche sur un pdf",
      "encadrer du texte pdf",
      "entourer sur un pdf",
      "annoter pdf",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre PDF",
        description: "Déposez ou choisissez un PDF.",
      },
      {
        title: "Dessinez la forme",
        description: "Choisissez rectangle, ellipse, ligne ou flèche et faites glisser sur la page.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Enregistrez la copie annotée.",
      },
    ],
    features: [
      {
        title: "Quatre formes",
        description: "Rectangles, ellipses, lignes et flèches.",
      },
      {
        title: "Contour ou remplissage",
        description: "Tracez le contour d’un cadre ou remplissez-le d’une couleur unie.",
      },
      {
        title: "Nettes à toutes les tailles",
        description: "Les formes sont enregistrées sous forme de graphiques vectoriels.",
      },
      {
        title: "Modification privée",
        description: "Le PDF est modifié sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Puis-je modifier une forme après l’avoir dessinée ?",
        answer:
          "Oui. Sélectionnez-la pour la déplacer, la redimensionner par l’angle, ou changer sa couleur et son épaisseur.",
      },
      {
        question: "Puis-je recouvrir du texte avec une forme ?",
        answer:
          "Un rectangle rempli recouvre ce qui se trouve dessous, mais le contenu reste dans le fichier. Utilisez « Caviarder » pour supprimer les informations privées.",
      },
      {
        question: "Est-ce que ça marche sur un téléphone ?",
        answer:
          "Oui. Touchez et faites glisser avec le doigt ; pour dessiner, utilisez le doigt ou un stylet.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et enregistré dans votre navigateur, il reste donc sur votre appareil.",
      },
    ],
  },
  "add-links-to-pdf": {
    name: "Ajouter des liens à un PDF",
    shortName: "Ajouter des liens",
    tagline:
      "Faites en sorte qu’une zone d’une page PDF ouvre un site web ou un e-mail. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Ajouter des liens à un PDF rend votre document cliquable : transformez une adresse web imprimée dans une brochure en vrai lien, liez un logo à votre site, ou faites qu’une adresse e-mail ouvre un nouveau message. Faites glisser sur le texte ou la zone qui doit être cliquable et saisissez l’adresse. Les liens fonctionnent dans tous les lecteurs PDF, sur ordinateur comme sur téléphone. La page elle-même ne change pas d’apparence ; le contour en pointillés visible pendant la modification n’est pas enregistré. Tout se passe dans votre navigateur, donc le document ne quitte jamais votre appareil.",
    seoTitle: "Ajouter des liens à un PDF – texte cliquable, gratuit",
    seoDescription:
      "Ajoutez des liens web et e-mail cliquables sur n’importe quelle zone d’un PDF, dans votre navigateur. Compatible avec tout lecteur PDF. Gratuit, sans envoi.",
    keywords: [
      "ajouter un lien pdf",
      "insérer un lien hypertexte dans un pdf",
      "lien cliquable pdf",
      "créer un lien dans un pdf",
      "lien hypertexte pdf",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre PDF",
        description: "Déposez ou choisissez un PDF.",
      },
      {
        title: "Faites glisser sur la zone cliquable",
        description: "Saisissez ensuite l’adresse web, comme example.com, ou une adresse e-mail.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Enregistrez la copie avec des liens qui fonctionnent.",
      },
    ],
    features: [
      {
        title: "Liens web et e-mail",
        description: "Les liens ouvrent un site web, ou un nouvel e-mail vers l’adresse saisie.",
      },
      {
        title: "Invisibles sur la page",
        description: "La page ne change pas d’apparence ; seule la zone devient cliquable.",
      },
      {
        title: "Compatible avec tous les lecteurs",
        description:
          "Les liens PDF standard s’ouvrent dans Acrobat, les navigateurs, Aperçu et les applis mobiles.",
      },
      {
        title: "Modification privée",
        description: "Le PDF est modifié sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Dois-je saisir https:// ?",
        answer:
          "Non. Saisissez example.com et https:// est ajouté. Une adresse e-mail devient un lien mailto.",
      },
      {
        question: "Un lien peut-il renvoyer vers une autre page du PDF ?",
        answer: "Pas encore. Ici, les liens ouvrent des sites web et des adresses e-mail.",
      },
      {
        question: "Pourquoi le lien ne fonctionne-t-il pas dans ma visionneuse ?",
        answer:
          "Certaines visionneuses d’images et les aperçus des applis de messagerie n’ouvrent pas les liens PDF. Ouvrez le fichier dans un lecteur PDF ou un navigateur.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et enregistré dans votre navigateur, il reste donc sur votre appareil.",
      },
    ],
  },
  "whiteout-pdf": {
    name: "Masquer du contenu PDF",
    shortName: "Masquer",
    tagline:
      "Recouvrez des parties d’une page PDF avec des rectangles blancs, puis écrivez par-dessus si vous le souhaitez. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Masquer du contenu PDF fonctionne comme un ruban correcteur : faites glisser sur une date erronée, un ancien prix ou une ligne que vous ne voulez pas montrer, et un rectangle blanc la recouvre. Ajoutez un nouveau texte par-dessus avec l’outil Texte pour faire une correction. Si la page n’est pas blanche, choisissez une couleur assortie. « Masquer » ne fait que recouvrir le contenu ; le texte d’origine reste dans le fichier et peut toujours être copié ou trouvé par une recherche. Pour supprimer définitivement des informations privées, utilisez Caviarder un PDF. Tout se passe dans votre navigateur, donc le document ne quitte jamais votre appareil.",
    seoTitle: "Masquer du contenu PDF – ruban correcteur gratuit",
    seoDescription:
      "Recouvrez des parties d’un PDF avec des rectangles blancs et saisissez vos corrections par-dessus, dans votre navigateur. Gratuit, sans inscription ni envoi.",
    keywords: [
      "masquer texte pdf",
      "effacer texte pdf",
      "blanco pdf",
      "cacher une partie d’un pdf",
      "correcteur pdf",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre PDF",
        description: "Déposez ou choisissez un PDF.",
      },
      {
        title: "Faites glisser sur ce qu’il faut recouvrir",
        description:
          "Un rectangle blanc le recouvre. Ajoutez un nouveau texte par-dessus avec l’outil Texte si besoin.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Enregistrez la copie corrigée.",
      },
    ],
    features: [
      {
        title: "Écrire par-dessus",
        description: "Combinez « Masquer » et du texte pour corriger une date, un nom ou un nombre.",
      },
      {
        title: "Assorti au fond",
        description: "Choisissez n’importe quelle couleur pour les pages qui ne sont pas blanches.",
      },
      {
        title: "Déplacer et redimensionner",
        description: "Ajustez chaque rectangle jusqu’à ce qu’il recouvre exactement ce que vous voulez.",
      },
      {
        title: "Modification privée",
        description: "Le PDF est modifié sur votre appareil et n’est jamais envoyé.",
      },
    ],
    faqs: [
      {
        question: "Le texte recouvert a-t-il vraiment disparu ?",
        answer:
          "Non. « Masquer » le cache, mais il reste dans le fichier, où il peut être copié ou trouvé par une recherche. Utilisez Caviarder un PDF pour le supprimer.",
      },
      {
        question: "Puis-je changer un mot dans le PDF ?",
        answer:
          "Recouvrez le mot avec « Masquer », puis saisissez le nouveau mot par-dessus avec l’outil Texte.",
      },
      {
        question: "Est-ce que ça marche sur un téléphone ?",
        answer:
          "Oui. Touchez et faites glisser avec le doigt ; pour dessiner, utilisez le doigt ou un stylet.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et enregistré dans votre navigateur, il reste donc sur votre appareil.",
      },
    ],
  },
  "redact-pdf": {
    name: "Caviarder un PDF",
    shortName: "Caviarder PDF",
    tagline:
      "Noircissez les informations privées d’un PDF et supprimez-les définitivement du fichier. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Caviarder un PDF cache les noms, numéros de compte, adresses et autres informations privées avant que vous ne partagiez un document, et les supprime réellement. Faites glisser des rectangles noirs sur ce qui doit disparaître. Au téléchargement, chaque page caviardée est convertie en image où les rectangles sont incrustés définitivement : le texte en dessous disparaît du fichier. Il ne peut plus être copié, recherché ni récupéré en retirant le rectangle. Les valeurs de formulaire et les commentaires de ces pages sont également supprimés. Les pages sans caviardage restent telles quelles. Tout se passe dans votre navigateur, donc le document n’est jamais envoyé. Vous pouvez aussi rechercher des mots, des adresses e-mail, des numéros de téléphone, de carte ou d’identité et marquer tous les résultats d’un coup ; vérifiez chaque page avant de télécharger.",
    seoTitle: "Caviarder un PDF – supprimer le texte privé, gratuit",
    seoDescription:
      "Noircissez et supprimez définitivement les informations privées d’un PDF, dans votre navigateur. Un vrai caviardage, pas un simple masque. Gratuit, sans envoi.",
    keywords: [
      "caviarder pdf",
      "caviarder un pdf gratuit",
      "noircir texte pdf",
      "anonymiser un pdf",
      "supprimer des informations sensibles d’un pdf",
    ],
    howToSteps: [
      {
        title: "Ouvrez votre PDF",
        description: "Déposez ou choisissez un PDF.",
      },
      {
        title: "Faites glisser sur les informations privées",
        description: "Recouvrez d’un rectangle noir chaque nom, numéro ou ligne qui doit disparaître.",
      },
      {
        title: "Téléchargez le PDF caviardé",
        description: "Vérifiez le résultat, puis partagez la copie caviardée, pas l’original.",
      },
    ],
    features: [
      {
        title: "Vraiment supprimé",
        description: "Le texte recouvert est effacé du fichier, pas caché sous un rectangle.",
      },
      {
        title: "Valeurs de formulaire et commentaires aussi",
        description: "Les champs remplis et les commentaires des pages caviardées sont également supprimés.",
      },
      {
        title: "Autres pages intactes",
        description: "Seules les pages caviardées sont converties en images.",
      },
      {
        title: "Rien n’est envoyé",
        description: "Les documents privés sont caviardés sur votre appareil ; personne d’autre ne les voit.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi ne puis-je plus sélectionner de texte sur la page caviardée ?",
        answer:
          "Pour supprimer définitivement le texte caché, la page entière est enregistrée sous forme d’image. Le texte des autres pages reste sélectionnable.",
      },
      {
        question: "Un rectangle noir dans un éditeur PDF classique, est-ce la même chose ?",
        answer:
          "Non. Un simple rectangle ne fait que recouvrir le texte, qui peut encore être copié ou trouvé par une recherche. Cet outil le supprime.",
      },
      {
        question: "Autre chose est-il supprimé ?",
        answer:
          "Sur les pages caviardées, les champs de formulaire, les commentaires et les liens sont aussi supprimés, et les balises d’accessibilité du document sont retirées, car elles peuvent reprendre le texte des pages. Le titre et l’auteur sont conservés ; Supprimer les métadonnées PDF les efface.",
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer:
          "Non. Le PDF est ouvert et enregistré dans votre navigateur, il reste donc sur votre appareil.",
      },
    ],
  },
  "passport-photo-maker": {
    name: "Créer une photo d’identité",
    shortName: "Photo d’identité",
    tagline: "Créez une photo de passeport ou de visa au bon format, avec un fond uni en option, et imprimez-en plusieurs sur une seule planche.",
    intro:
      "Créer une photo d’identité transforme une photo ordinaire en photo de passeport, de visa ou de pièce d’identité au format exact dont vous avez besoin : 35 × 45 mm, 2 × 2 pouces, 33 × 48 mm ou une taille personnalisée. Déplacez et zoomez la photo jusqu’à ce que le haut du crâne et le menton se trouvent sur les lignes repères, remplacez si besoin le fond par du blanc, du gris clair ou du bleu clair, puis téléchargez une photo en 300 DPI ou une planche à imprimer pour du papier photo 4 × 6 pouces ou A4, avec des lignes de découpe. Tout se passe dans votre navigateur, votre photo n’est donc jamais envoyée. Choisissez votre pays pour obtenir sa taille de photo et le fond demandé.",
    seoTitle: "Photo d’identité en ligne – 35×45 mm, gratuite",
    seoDescription:
      "Photo d’identité en ligne : photos de passeport et de visa en 35×45 mm, 2×2 in ou sur mesure, fond blanc, planche 4×6 ou A4 à imprimer. Gratuit et privé.",
    keywords: [
      "photo d’identité",
      "photo d’identité en ligne",
      "photo identité 35x45",
      "photo passeport en ligne",
      "planche photo d’identité",
      "photo visa en ligne",
    ],
    howToSteps: [
      {
        title: "Ajoutez une photo",
        description: "Choisissez une photo nette, de face, avec un éclairage uniforme et une expression neutre.",
      },
      {
        title: "Choisissez le format",
        description: "Choisissez 35 × 45 mm, 2 × 2 in, 33 × 48 mm, ou saisissez une taille personnalisée.",
      },
      {
        title: "Cadrez",
        description: "Faites glisser la photo ou utilisez les curseurs pour placer le haut du crâne et le menton sur les lignes pointillées.",
      },
      {
        title: "Réglez le fond",
        description: "Conservez-le, ou remplacez-le par du blanc, du gris clair ou du bleu clair.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez une photo, ou une planche à imprimer pour du papier 4 × 6 in ou A4, en JPG ou en PDF.",
      },
    ],
    features: [
      {
        title: "Formats courants intégrés",
        description: "35 × 45 mm, 2 × 2 in et 33 × 48 mm, plus n’importe quelle taille personnalisée en millimètres.",
      },
      {
        title: "Repères pour la tête",
        description: "Des lignes pointillées et un ovale indiquent où placer la tête.",
      },
      {
        title: "Fonds unis",
        description: "Un modèle d’IA sur votre appareil remplace le fond par du blanc, du gris clair ou du bleu clair.",
      },
      {
        title: "Planches à imprimer",
        description: "Remplissez du papier photo 4 × 6 in ou A4 de copies avec des lignes de découpe, en 300 DPI.",
      },
    ],
    faqs: [
      {
        question: "Ma photo sera-t-elle acceptée ?",
        answer:
          "Cela dépend de l’administration à laquelle vous la remettez. Chaque pays fixe ses règles sur la taille, la position de la tête, le fond, l’expression et les lunettes. Cet outil assure la bonne taille et la bonne mise en page ; vérifiez les règles officielles avant d’imprimer.",
      },
      {
        question: "Comment imprimer la planche à la bonne taille ?",
        answer:
          "Imprimez à 100 % (taille réelle), et non avec « Ajuster à la page ». L’option PDF utilise le format exact du papier, donc les photos s’impriment à leur taille réelle sur n’importe quelle imprimante.",
      },
      {
        question: "Quelle est la résolution des photos ?",
        answer:
          "300 DPI, la norme pour l’impression photo. Une photo de 35 × 45 mm fait 413 × 531 pixels.",
      },
      {
        question: "Comment fonctionne le remplacement du fond ?",
        answer:
          "Un modèle d’IA est téléchargé une seule fois (environ 16 MB) et s’exécute dans votre navigateur pour vous séparer du fond. Vérifiez les contours autour des cheveux avant d’imprimer. Si un bord, comme les cheveux, n’est pas net, choisissez « Effacer ou restaurer au pinceau » pour le corriger à la main.",
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer:
          "Non. La photo est traitée dans votre navigateur, sur votre appareil, et rien n’est envoyé à un serveur.",
      },
    ],
  },
  "signature-extractor": {
    name: "Extraire une signature",
    shortName: "Signature PNG",
    tagline: "Transformez la photo de votre signature en PNG net sur fond transparent.",
    intro:
      "Extraire une signature prend une photo ou un scan de votre signature sur papier et en fait une image nette qui ne garde que l’encre, sur fond transparent. L’outil ignore les ombres et l’éclairage inégal des photos prises au téléphone, supprime l’espace vide autour de la signature et peut recolorer l’encre en noir ou en bleu. Utilisez le PNG avec Signer un PDF, dans Word ou dans tout formulaire qui demande une image de signature. La photo est traitée dans votre navigateur, votre signature n’est donc jamais envoyée.",
    seoTitle: "Signature sur fond transparent – PNG gratuit",
    seoDescription:
      "Extraire une signature d’une photo et la convertir en PNG transparent dans votre navigateur. Supprime papier et ombres, recadre et recolore. Gratuit et privé.",
    keywords: [
      "signature fond transparent",
      "signature png",
      "détourer une signature",
      "extraire une signature d’une image",
      "numériser sa signature",
    ],
    howToSteps: [
      {
        title: "Signez sur du papier blanc",
        description: "Utilisez un stylo foncé et prenez une photo sous une bonne lumière, ou scannez la page.",
      },
      {
        title: "Ajoutez la photo",
        description: "Déposez ou choisissez la photo. La signature est extraite aussitôt.",
      },
      {
        title: "Affinez",
        description: "Réglez la sensibilité et choisissez l’encre d’origine, noire ou bleue.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PNG transparent.",
      },
    ],
    features: [
      {
        title: "Gère les ombres",
        description: "Chaque zone est comparée au papier qui l’entoure, donc un éclairage inégal ne laisse pas de taches grises.",
      },
      {
        title: "Bords lisses",
        description: "Les bords des traits s’estompent en douceur au lieu de paraître crénelés.",
      },
      {
        title: "Recadrage automatique",
        description: "Le papier vide autour de la signature est supprimé.",
      },
      {
        title: "Privé",
        description: "Votre signature reste sur votre appareil.",
      },
    ],
    faqs: [
      {
        question: "Comment obtenir le meilleur résultat ?",
        answer:
          "Signez avec un stylo foncé sur du papier blanc uni, et prenez la photo bien de face, à la lumière du jour, sans que votre ombre tombe sur la page.",
      },
      {
        question: "Pourquoi manque-t-il des parties de ma signature ?",
        answer:
          "Les traits pâles ou fins peuvent disparaître. Augmentez la sensibilité ; si la texture du papier commence à apparaître, baissez-la légèrement.",
      },
      {
        question: "Puis-je l’utiliser pour signer un PDF ?",
        answer:
          "Oui. Dans Signer un PDF, choisissez Image, puis sélectionnez le PNG téléchargé.",
      },
      {
        question: "Ma signature est-elle envoyée ?",
        answer:
          "Non. Elle est traitée dans votre navigateur et n’est jamais envoyée nulle part.",
      },
    ],
  },
  "change-image-dpi": {
    name: "Changer le DPI d’une image",
    shortName: "Changer le DPI",
    tagline: "Réglez le DPI d’un JPG ou d’un PNG, par exemple 300 DPI pour l’impression ou un formulaire, sans modifier ses pixels.",
    intro:
      "Changer le DPI d’une image modifie la valeur de résolution enregistrée dans un fichier JPG ou PNG, par exemple 300 DPI pour l’impression ou la valeur demandée par un formulaire. Les pixels ne sont pas touchés, donc la qualité et la taille du fichier restent les mêmes : seule la taille d’impression change, et l’outil l’affiche en centimètres et en pouces. Il met à jour les deux emplacements où un JPG peut stocker le DPI, pour que Windows, Mac et les applications photo lisent tous la nouvelle valeur. Tout se passe dans votre navigateur, l’image n’est donc jamais envoyée.",
    seoTitle: "Changer le DPI d’une image en 300 en ligne – gratuit",
    seoDescription:
      "Changer le DPI d’un JPG ou PNG en 300, 200, 72 ou toute autre valeur dans votre navigateur. Pixels inchangés, taille d’impression affichée. Gratuit et privé.",
    keywords: [
      "changer le dpi d’une image",
      "changer dpi",
      "convertir une image en 300 dpi",
      "modifier dpi photo",
      "augmenter dpi image",
      "convertisseur dpi",
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image",
        description: "Déposez ou choisissez un JPG ou un PNG. Les WebP, TIFF et HEIC sont d’abord convertis : TIFF et images transparentes en PNG, photos en JPG.",
      },
      {
        title: "Choisissez le DPI",
        description: "Choisissez 72, 96, 150, 200, 300 ou 600, ou saisissez n’importe quelle valeur.",
      },
      {
        title: "Vérifiez la taille d’impression",
        description: "Voyez à quelle taille l’image sera imprimée avec ce DPI.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez l’image avec le nouveau DPI.",
      },
    ],
    features: [
      {
        title: "Aucune perte de qualité",
        description: "Seule la valeur DPI change ; les données de l’image ne sont pas touchées.",
      },
      {
        title: "Lu partout",
        description: "Les résolutions JFIF et EXIF d’un JPG sont toutes deux mises à jour, donc toutes les applications affichent le même DPI.",
      },
      {
        title: "Taille d’impression affichée",
        description: "Voyez la taille d’impression en centimètres et en pouces avant de télécharger.",
      },
      {
        title: "Privé",
        description: "L’image est modifiée dans votre navigateur et n’est jamais envoyée.",
      },
    ],
    faqs: [
      {
        question: "Changer le DPI améliore-t-il la qualité ?",
        answer:
          "Non. Le DPI n’est qu’une indication qui dit aux imprimantes à quelle taille imprimer. Pour avoir plus de détails, il faut plus de pixels, et aucun outil ne peut vraiment en créer.",
      },
      {
        question: "Un formulaire demande 200 DPI et une taille en centimètres. Que faire ?",
        answer:
          "Réglez le DPI ici, puis vérifiez la taille d’impression. Si elle ne correspond pas, redimensionnez l’image à la taille en pixels demandée par le formulaire : centimètres ÷ 2,54 × DPI. Par exemple, 3,5 cm à 200 DPI font 276 pixels.",
      },
      {
        question: "Pourquoi mon image indique-t-elle « Non défini » ?",
        answer:
          "Beaucoup de photos de téléphone et de captures d’écran n’enregistrent pas de DPI. La plupart des applications supposent alors 72 ou 96. Définir une valeur ici règle le problème.",
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer:
          "Non. La modification se fait dans votre navigateur, sur votre appareil.",
      },
    ],
  },
  "blur-background": {
    name: "Flouter l’arrière-plan",
    shortName: "Flouter le fond",
    tagline: "Floutez l’arrière-plan d’une photo comme le mode portrait d’un appareil photo, en gardant la personne nette. Fonctionne sur votre appareil.",
    intro:
      "Flouter l’arrière-plan donne à n’importe quelle photo l’arrière-plan doux et flou du mode portrait d’un appareil photo. Un modèle d’IA repère la personne sur votre appareil, puis l’arrière-plan est flouté tandis que le sujet reste net, sans halo flou autour des contours. Un curseur règle l’intensité du flou, et vous enregistrez le résultat en JPG ou en PNG. Rien n’est envoyé : la photo et le modèle restent tous deux dans votre navigateur. Si l’IA oublie une mèche ou laisse un bout de fond, corrigez-le avec le pinceau pour effacer et restaurer.",
    seoTitle: "Flouter l’arrière-plan d’une photo – Effet portrait gratuit",
    seoDescription:
      "Flouter l’arrière-plan d’une photo en ligne en gardant la personne nette, comme en mode portrait. Intensité réglable, dans le navigateur, gratuit et privé.",
    keywords: [
      "flouter l’arrière-plan",
      "flouter le fond d’une photo",
      "mode portrait en ligne",
      "flouter l’arrière-plan d’une photo en ligne",
      "effet bokeh en ligne",
      "rendre le fond flou",
    ],
    howToSteps: [
      {
        title: "Ajoutez une photo",
        description: "Déposez, choisissez ou collez la photo d’une personne. Les photos HEIC d’iPhone fonctionnent aussi.",
      },
      {
        title: "Patientez pendant la détection",
        description: "Le modèle d’IA repère la personne sur votre appareil. La première fois, il télécharge environ 16 MB.",
      },
      {
        title: "Réglez le flou",
        description: "Déplacez le curseur « Intensité du flou » jusqu’à obtenir l’arrière-plan voulu.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez la photo en JPG, ou en PNG pour la meilleure qualité.",
      },
    ],
    features: [
      {
        title: "Effet mode portrait",
        description: "L’arrière-plan devient doux tandis que la personne reste nette.",
      },
      {
        title: "Sans halo",
        description: "Le flou derrière le sujet est complété à partir de l’arrière-plan environnant, pour des contours propres.",
      },
      {
        title: "Réglable",
        description: "Choisissez d’un léger adoucissement à un flou prononcé.",
      },
      {
        title: "Privé",
        description: "La photo est traitée dans votre navigateur et n’est jamais envoyée.",
      },
    ],
    faqs: [
      {
        question: "Est-ce que ça marche sur des photos sans personne ?",
        answer:
          "Rapide est conçu pour les photos de personnes. Pour les animaux et les objets, choisissez Qualité maximale dans les réglages, qui convient à tout sujet ; vérifiez les contours avant d’enregistrer.",
      },
      {
        question: "Pourquoi la première photo est-elle plus lente ?",
        answer:
          "Le modèle Rapide se télécharge une fois (environ 16 Mo) et reste dans votre navigateur ; ensuite, une photo prend quelques secondes. Qualité maximale est un téléchargement unique d’environ 100 Mo et prend 15 à 30 secondes par photo.",
      },
      {
        question: "Ma photo va-t-elle perdre en qualité ?",
        answer:
          "La personne garde sa pleine résolution. Les très grandes photos (au-delà d’environ 16 mégapixels) sont d’abord réduites pour fonctionner sur les téléphones ; la page vous prévient quand c’est le cas.",
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer:
          "Non. La détection du sujet et le flou se font tous deux sur votre appareil.",
      },
    ],
  },
  "change-background": {
    name: "Changer l’arrière-plan",
    shortName: "Changer le fond",
    tagline: "Remplacez l’arrière-plan d’une photo par une couleur ou une autre image. Le sujet est détouré sur votre appareil.",
    intro:
      "Changer l’arrière-plan remplace le fond d’une photo par une couleur unie ou une image de votre choix. Un modèle d’IA détoure la personne sur votre appareil, puis la place sur le nouveau fond, mis à l’échelle pour remplir tout le cadre. Choisissez le blanc pour un rendu net de produit ou de profil, n’importe quelle couleur du sélecteur ou votre propre image de fond, puis téléchargez le résultat en JPG ou en PNG. La photo n’est jamais envoyée. Si l’IA oublie une mèche ou laisse un bout de fond, corrigez-le avec le pinceau pour effacer et restaurer.",
    seoTitle: "Changer l’arrière-plan d’une photo – Couleur ou image",
    seoDescription:
      "Changer l’arrière-plan d’une photo : fond blanc, n’importe quelle couleur ou votre propre image. Le sujet est détouré dans le navigateur. Gratuit et privé.",
    keywords: [
      "changer l’arrière-plan d’une photo",
      "changer le fond d’une photo",
      "remplacer l’arrière-plan",
      "mettre un fond blanc sur une photo",
      "changer fond photo en ligne",
      "modifier l’arrière-plan d’une image",
    ],
    howToSteps: [
      {
        title: "Ajoutez une photo",
        description: "Déposez, choisissez ou collez une photo. Les photos HEIC d’iPhone fonctionnent aussi.",
      },
      {
        title: "Patientez pendant le détourage",
        description: "Le modèle d’IA sépare le sujet sur votre appareil. La première fois, il télécharge environ 16 MB.",
      },
      {
        title: "Choisissez le fond",
        description: "Choisissez une couleur, ou utilisez une image comme nouveau fond.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez la photo en JPG ou en PNG.",
      },
    ],
    features: [
      {
        title: "Couleur ou image",
        description: "Des couleurs prêtes à l’emploi, un sélecteur de couleur ou n’importe quelle image à vous.",
      },
      {
        title: "Remplit le cadre",
        description: "L’image de fond est mise à l’échelle et centrée pour couvrir toute la photo.",
      },
      {
        title: "Pleine résolution",
        description: "Le résultat garde la taille de votre photo.",
      },
      {
        title: "Privé",
        description: "Tout se passe dans votre navigateur ; rien n’est envoyé.",
      },
    ],
    faqs: [
      {
        question: "Puis-je plutôt obtenir un fond transparent ?",
        answer:
          "Oui : utilisez Supprimer l’arrière-plan, qui enregistre un PNG sans aucun fond.",
      },
      {
        question: "Est-ce que ça marche pour les produits et les animaux ?",
        answer:
          "Rapide fonctionne mieux avec les personnes. Pour les produits, les animaux et les objets, choisissez Qualité maximale dans les réglages pour des contours plus nets.",
      },
      {
        question: "Pourquoi la première photo est-elle plus lente ?",
        answer:
          "Le modèle Rapide se télécharge une fois (environ 16 Mo) et reste dans votre navigateur : les photos suivantes ne prennent que quelques secondes. Qualité maximale est un téléchargement unique d’environ 100 Mo.",
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer:
          "Non. Le détourage et le nouveau fond sont réalisés sur votre appareil.",
      },
    ],
  },
  "image-to-text": {
    name: "Image en texte",
    shortName: "Image en texte",
    tagline: "Copiez le texte d’une photo, d’une capture d’écran ou d’un scan (OCR) en 19 langues. L’image est lue sur votre appareil.",
    intro:
      "Image en texte lit les mots d’une photo, d’une capture d’écran ou d’une page scannée et vous les donne sous forme de texte à copier, modifier ou enregistrer en fichier TXT. L’outil utilise Tesseract OCR dans votre navigateur, avec l’anglais, espagnol, français, allemand, portugais, italien, japonais, coréen, indonésien, turc, russe, ukrainien, hindi, néerlandais, polonais, vietnamien, chinois (simplifié et traditionnel) et thaï. Une barre de progression indique où en est la lecture, et si l’image est trop floue pour un résultat fiable, la page vous le signale. L’image n’est jamais envoyée.",
    seoTitle: "Image en texte – OCR en ligne gratuit",
    seoDescription:
      "Image en texte : extrayez le texte d’images, de captures d’écran et de scans avec un OCR gratuit en 19 langues. Copiez ou téléchargez le texte, sans envoi.",
    keywords: [
      "image en texte",
      "extraire le texte d’une image",
      "ocr en ligne",
      "convertir une image en texte",
      "photo en texte",
      "copier le texte d’une image",
    ],
    howToSteps: [
      {
        title: "Ajoutez une image",
        description: "Déposez, choisissez ou collez une photo, une capture d’écran ou un scan contenant du texte.",
      },
      {
        title: "Vérifiez la langue",
        description: "La langue de la page est choisie pour vous ; changez-la si le texte est dans une autre langue.",
      },
      {
        title: "Patientez pendant la lecture",
        description: "Le texte apparaît une fois lu. Vous pouvez le corriger directement dans la zone.",
      },
      {
        title: "Copiez ou téléchargez",
        description: "Cliquez sur « Copier le texte », ou sur « Télécharger le texte (TXT) » pour l’enregistrer en fichier TXT.",
      },
    ],
    features: [
      {
        title: "19 langues",
        description: "Dont le chinois, le japonais, le coréen, le thaï, le hindi et le russe. Chaque langue télécharge 0,5 à 6 Mo une seule fois.",
      },
      {
        title: "Résultat modifiable",
        description: "Corrigez n’importe quel mot dans la zone avant de le copier ou de l’enregistrer.",
      },
      {
        title: "Franc sur la qualité",
        description: "Un avertissement s’affiche quand l’image est trop floue ou trop petite pour être lue de façon fiable.",
      },
      {
        title: "Privé",
        description: "L’image est lue dans votre navigateur et n’est jamais envoyée.",
      },
    ],
    faqs: [
      {
        question: "Peut-il lire l’écriture manuscrite ?",
        answer:
          "Pas de façon fiable. Il est conçu pour le texte imprimé : documents, captures d’écran, panneaux, étiquettes. Une écriture soignée fonctionne parfois, mais attendez-vous à des erreurs.",
      },
      {
        question: "Comment obtenir le meilleur résultat ?",
        answer:
          "Utilisez une photo nette, bien éclairée et prise bien de face, avec le texte en grand dans le cadre. Les captures d’écran sont lues presque parfaitement.",
      },
      {
        question: "Peut-il lire un PDF ?",
        answer:
          "Convertissez d’abord la page en image avec PDF en JPG, puis ajoutez cette image ici.",
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer:
          "Non. Le texte est lu sur votre appareil ; l’image et le texte ne quittent jamais votre navigateur.",
      },
    ],
  },
  "qr-code-generator": {
    name: "Générateur de QR code",
    shortName: "Générateur QR",
    tagline: "Créez un QR code pour un lien, un texte, un réseau Wi-Fi, un e-mail, un numéro de téléphone ou un contact, avec vos couleurs et votre logo, en PNG ou SVG.",
    intro:
      "Générateur de QR code crée un QR code pour un lien web, du texte brut, des identifiants Wi-Fi, un e-mail, un numéro de téléphone ou une fiche de contact. Choisissez les couleurs, la taille et la correction d’erreurs, ajoutez votre logo au centre, puis téléchargez le code en image PNG ou en fichier SVG qui reste net à toutes les tailles. Chaque code est vérifié en le relisant, pour que vous sachiez qu’il se scanne avant de l’imprimer. Les codes sont créés dans votre navigateur, gratuitement, sans inscription et sans date d’expiration. Ajoutez une ligne de texte sous le code, comme « Scannez pour voir le menu », et pour le Wi-Fi téléchargez une carte à imprimer avec le nom du réseau et le mot de passe.",
    seoTitle: "Générateur de QR code gratuit – Logo, couleurs, PNG, SVG",
    seoDescription:
      "Générateur de QR code pour liens, Wi-Fi, e-mail, téléphone ou contacts, avec vos couleurs et votre logo. PNG ou SVG. Gratuit, sans inscription, sans expiration.",
    keywords: [
      "générateur de qr code",
      "créer un qr code",
      "qr code gratuit",
      "qr code avec logo",
      "qr code wifi",
      "qr code svg",
    ],
    howToSteps: [
      {
        title: "Choisissez le contenu",
        description: "Choisissez lien, texte, Wi-Fi, e-mail, téléphone ou contact.",
      },
      {
        title: "Remplissez les champs",
        description: "Le QR code se met à jour pendant que vous tapez.",
      },
      {
        title: "Personnalisez-le",
        description: "Réglez les couleurs et la taille, et ajoutez un logo si vous le souhaitez.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-le en PNG, ou en SVG pour l’impression et les grands formats.",
      },
    ],
    features: [
      {
        title: "Vérifié avant l’enregistrement",
        description: "Le code est relu automatiquement, et vous êtes averti s’il risque de ne pas se scanner.",
      },
      {
        title: "Logo et couleurs",
        description: "Ajoutez votre logo ; la correction d’erreurs la plus forte est utilisée pour qu’il reste lisible.",
      },
      {
        title: "PNG et SVG",
        description: "Le SVG reste net à toutes les tailles, idéal pour l’impression.",
      },
      {
        title: "N’expire jamais",
        description: "Les informations sont stockées dans le code lui-même, pas sur un serveur : il fonctionne pour toujours.",
      },
    ],
    faqs: [
      {
        question: "Ces QR codes expirent-ils ?",
        answer:
          "Non. Ce sont des codes statiques : tout est stocké dans le motif lui-même, sans redirection par notre serveur, ils fonctionnent donc pour toujours.",
      },
      {
        question: "Puis-je suivre les scans ou changer le lien plus tard ?",
        answer:
          "Non. Il faudrait pour cela un code dynamique qui fait passer chaque scan par un serveur, ce que cet outil ne fait pas. L’avantage : personne ne voit qui scanne votre code.",
      },
      {
        question: "Comment fonctionne le code Wi-Fi ?",
        answer:
          "Les téléphones qui le scannent proposent de rejoindre le réseau avec le nom et le mot de passe saisis. Le mot de passe est stocké dans le code : ne le partagez qu’avec les personnes à qui vous le donneriez.",
      },
      {
        question: "Quelle correction d’erreurs choisir ?",
        answer:
          "M convient à la plupart des usages. H résiste mieux aux dégâts et est utilisé automatiquement avec un logo ; L donne le plus petit code pour un texte long.",
      },
      {
        question: "Ce que je tape est-il envoyé quelque part ?",
        answer:
          "Non. Le code est créé dans votre navigateur.",
      },
    ],
  },
  "qr-code-reader": {
    name: "Lecteur de QR code",
    shortName: "Lecteur QR",
    tagline: "Lisez un QR code depuis une image ou votre caméra, et voyez le lien, le mot de passe Wi-Fi ou le contact qu’il contient avant de l’ouvrir.",
    intro:
      "Lecteur de QR code décode les QR codes d’une photo, d’une capture d’écran ou de votre caméra. Il montre ce que contient le code avant que quoi que ce soit ne se passe : l’adresse web complète, un réseau Wi-Fi et son mot de passe, un e-mail, un numéro de téléphone ou une fiche de contact à enregistrer. Les liens ne s’ouvrent jamais d’eux-mêmes, vous pouvez donc les vérifier d’abord : une bonne habitude, car les QR codes servent souvent à envoyer les gens vers de faux sites. Les images et le flux de la caméra sont lus sur votre appareil. Activez « Continuer à scanner » pour lire de nombreux codes à la suite dans une liste à copier ou enregistrer en CSV. Une fiche contact affiche tous ses champs, y compris le poste, le téléphone professionnel, l’adresse et la note.",
    seoTitle: "Lecteur de QR code en ligne – Depuis image ou caméra",
    seoDescription:
      "Scanner un QR code depuis une image, une capture ou la caméra. Voyez le lien, le mot de passe Wi-Fi ou le contact avant de l’ouvrir. Gratuit et privé.",
    keywords: [
      "lecteur de qr code",
      "scanner un qr code depuis une image",
      "lire un qr code",
      "scanner qr code en ligne",
      "lecteur qr code en ligne",
      "décoder un qr code",
    ],
    howToSteps: [
      {
        title: "Ajoutez le code",
        description: "Déposez ou choisissez une image contenant un QR code, ou utilisez « Scanner avec la caméra ».",
      },
      {
        title: "Voyez son contenu",
        description: "Les liens, les identifiants Wi-Fi, les e-mails, les numéros de téléphone et les contacts sont affichés clairement.",
      },
      {
        title: "Vérifiez avant d’ouvrir",
        description: "Lisez l’adresse complète avant de cliquer sur « Ouvrir le lien ».",
      },
      {
        title: "Utilisez-le",
        description: "Copiez le texte, ouvrez le lien, appelez, écrivez un e-mail ou enregistrez le contact.",
      },
    ],
    features: [
      {
        title: "Image ou caméra",
        description: "Lisez les codes dans les captures d’écran et les photos, ou pointez votre caméra vers un code.",
      },
      {
        title: "Sûr par défaut",
        description: "Les liens ne s’ouvrent jamais automatiquement ; vous voyez d’abord l’adresse complète.",
      },
      {
        title: "Wi-Fi et contacts",
        description: "Affiche les mots de passe réseau et vous permet d’enregistrer les fiches de contact.",
      },
      {
        title: "Privé",
        description: "Les images et le flux de la caméra sont traités dans votre navigateur et ne sont jamais envoyés.",
      },
    ],
    faqs: [
      {
        question: "Comment scanner un QR code affiché sur mon propre écran ?",
        answer:
          "Faites une capture d’écran et ajoutez-la ici ; pas besoin d’un second appareil.",
      },
      {
        question: "Pourquoi vérifier les liens d’abord ?",
        answer:
          "Les QR codes sur les affiches, les horodateurs et dans les e-mails sont parfois remplacés par d’autres qui mènent à de faux sites. Assurez-vous que l’adresse est bien celle que vous attendez avant de l’ouvrir ou de saisir la moindre information.",
      },
      {
        question: "La caméra ne démarre pas. Que faire ?",
        answer:
          "Autorisez l’accès à la caméra pour ce site dans les paramètres de votre navigateur, ou prenez le code en photo et ajoutez plutôt l’image.",
      },
      {
        question: "Mes images ou ma caméra sont-elles envoyées quelque part ?",
        answer:
          "Non. Tout est lu sur votre appareil.",
      },
    ],
  },
  "barcode-generator": {
    name: "Générateur de code-barres",
    shortName: "Générateur code-barres",
    tagline: "Créez des codes-barres Code 128, EAN, UPC, ISBN, Code 39, ITF-14, GS1-128, Data Matrix, PDF417 et Aztec en PNG ou SVG. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Générateur de code-barres crée les codes-barres que l’on imprime vraiment : Code 128 pour les étiquettes d’expédition et d’inventaire, EAN et UPC pour les produits, ISBN pour les livres, Code 39 pour les pièces et les badges, ITF-14 pour les cartons, GS1-128 pour la logistique, ainsi que les codes 2D Data Matrix, PDF417 et Aztec. Saisissez le numéro ou le texte et le code-barres apparaît aussitôt. Les chiffres de contrôle sont ajoutés pour vous et les erreurs sont signalées pendant la saisie. Chaque code-barres est relu par un moteur de lecture avant que vous le téléchargiez en PNG ou SVG. Tout se passe dans votre navigateur.",
    seoTitle: "Générateur de code-barres – Gratuit, PNG et SVG",
    seoDescription:
      "Créez des codes-barres Code 128, EAN-13, UPC, ISBN, Code 39, Data Matrix et PDF417 dans votre navigateur. Chiffre de contrôle ajouté, testé, PNG ou SVG.",
    keywords: [
      "générateur de code-barres",
      "créer un code-barres",
      "générateur code-barres gratuit",
      "code-barres en ligne",
      "générateur code 128",
    ],
    howToSteps: [
      {
        title: "Choisissez le type de code-barres",
        description: "Le Code 128 convient à la plupart des étiquettes ; prenez EAN ou UPC pour les produits et ISBN pour les livres.",
      },
      {
        title: "Saisissez le numéro ou le texte",
        description: "Le code-barres apparaît pendant la saisie. Les problèmes, comme un chiffre de contrôle erroné, sont expliqués.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-le en PNG, ou en SVG pour l’impression.",
      },
    ],
    features: [
      {
        title: "Vérifié pendant la saisie",
        description: "Longueurs incorrectes, lettres dans un code numérique et chiffres de contrôle erronés sont signalés avant le téléchargement.",
      },
      {
        title: "Testé au scan",
        description: "Chaque code-barres est relu par un moteur de lecture, vous savez donc qu’il fonctionne avant de l’imprimer.",
      },
      {
        title: "PNG ou SVG",
        description: "PNG pour les documents et les étiquettes, SVG pour l’impression et les logiciels de mise en page, à n’importe quelle taille.",
      },
      {
        title: "Créé sur votre appareil",
        description: "Les codes sont dessinés dans votre navigateur ; rien de ce que vous saisissez n’est envoyé.",
      },
    ],
    faqs: [
      {
        question: "Quel type de code-barres choisir ?",
        answer:
          "Pour vos propres étiquettes, votre inventaire ou vos expéditions, le Code 128 : il contient lettres et chiffres et tous les lecteurs le lisent. Pour les produits vendus en magasin, l’EAN-13 (ou l’UPC-A en Amérique du Nord). Pour les livres, l’ISBN.",
      },
      {
        question: "Dois-je enregistrer le numéro ?",
        answer:
          "Pour vendre un produit en magasin, oui : les numéros EAN et UPC sont attribués par GS1, l’organisation qui gère le système. Pour votre propre stock, vos rayonnages ou un usage interne, n’importe quel numéro convient.",
      },
      {
        question: "À quelle taille l’imprimer ?",
        answer:
          "Gardez des barres nettes et laissez-leur de l’espace : imprimez à 100 % (sans étirer), laissez une marge blanche autour du code et utilisez des barres foncées sur un fond clair.",
      },
      {
        question: "Quelque chose est-il envoyé ?",
        answer:
          "Non. Le code est créé dans votre navigateur, et ce que vous saisissez reste sur votre appareil.",
      },
    ],
  },
  "ean-barcode-generator": {
    name: "Générateur de code-barres EAN",
    shortName: "Code-barres EAN",
    tagline: "Créez des codes-barres produit EAN-13 et EAN-8, avec le chiffre de contrôle ajouté pour vous. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "L’EAN-13 est le code-barres des produits vendus en magasin dans le monde entier, et l’EAN-8 sa version courte pour les petits emballages. Saisissez les 12 premiers chiffres (ou 7 pour l’EAN-8) : le chiffre de contrôle est calculé et ajouté ; si vous saisissez les 13, l’outil vérifie que le dernier est correct. Le code-barres est dessiné selon la norme, avec les chiffres en dessous, puis relu par un moteur de lecture avant que vous l’enregistriez en PNG ou SVG. Rien n’est envoyé. Un code complémentaire à 2 ou 5 chiffres, comme le numéro d’un magazine, peut s’ajouter à droite.",
    seoTitle: "Générateur EAN-13 – Code-barres gratuit, clé calculée",
    seoDescription:
      "Créez des codes-barres EAN-13 et EAN-8 dans votre navigateur. Chiffre de contrôle calculé, testé au scan, PNG ou SVG pour l’impression. Gratuit, sans envoi.",
    keywords: [
      "générateur code-barres ean",
      "générateur ean 13",
      "créer code-barres ean 13",
      "code-barres ean-8",
      "code ean gratuit",
    ],
    howToSteps: [
      {
        title: "Saisissez le numéro EAN",
        description: "12 chiffres pour l’EAN-13 ou 7 pour l’EAN-8 ; le chiffre de contrôle est ajouté. Changez de type dans la liste.",
      },
      {
        title: "Ajustez la taille",
        description: "Réglez la largeur et la hauteur des barres pour votre étiquette.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-le en PNG, ou en SVG pour la maquette de l’emballage.",
      },
    ],
    features: [
      {
        title: "Chiffre de contrôle calculé",
        description: "Omettez le dernier chiffre et il est calculé ; saisissez-le et il est vérifié.",
      },
      {
        title: "Testé au scan",
        description: "Chaque code-barres est relu par un moteur de lecture, vous savez donc qu’il fonctionne avant de l’imprimer.",
      },
      {
        title: "PNG ou SVG",
        description: "PNG pour les documents et les étiquettes, SVG pour l’impression et les logiciels de mise en page, à n’importe quelle taille.",
      },
      {
        title: "Créé sur votre appareil",
        description: "Les codes sont dessinés dans votre navigateur ; rien de ce que vous saisissez n’est envoyé.",
      },
    ],
    faqs: [
      {
        question: "Dois-je enregistrer le numéro ?",
        answer:
          "Pour vendre un produit en magasin, oui : les numéros EAN et UPC sont attribués par GS1, l’organisation qui gère le système. Pour votre propre stock, vos rayonnages ou un usage interne, n’importe quel numéro convient.",
      },
      {
        question: "Quelle est la différence entre l’EAN-13 et l’UPC-A ?",
        answer:
          "C’est le même système : un numéro UPC-A est un EAN-13 précédé d’un 0. Les magasins du monde entier lisent les deux. Utilisez l’UPC-A si votre distributeur le demande, sinon l’EAN-13.",
      },
      {
        question: "À quelle taille l’imprimer ?",
        answer:
          "Gardez des barres nettes et laissez-leur de l’espace : imprimez à 100 % (sans étirer), laissez une marge blanche autour du code et utilisez des barres foncées sur un fond clair.",
      },
      {
        question: "Quelque chose est-il envoyé ?",
        answer:
          "Non. Le code est créé dans votre navigateur, et ce que vous saisissez reste sur votre appareil.",
      },
    ],
  },
  "upc-barcode-generator": {
    name: "Générateur de code-barres UPC",
    shortName: "Code-barres UPC",
    tagline: "Créez des codes-barres produit UPC-A et UPC-E pour les États-Unis et le Canada, avec le chiffre de contrôle ajouté. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "L’UPC-A est le code-barres à 12 chiffres des produits vendus aux États-Unis et au Canada, et l’UPC-E sa forme compressée pour les petits articles comme les canettes et les cosmétiques. Saisissez les 11 premiers chiffres d’un UPC-A et le chiffre de contrôle est ajouté ; saisissez les 12 et il est vérifié. L’UPC-E accepte 6 chiffres, ou 7 à 8 commençant par 0 ou 1. Chaque code-barres est dessiné selon la norme, relu par un moteur de lecture et enregistré en PNG ou SVG. Tout se passe dans votre navigateur. Un code complémentaire à 2 ou 5 chiffres, comme le numéro d’un magazine, peut s’ajouter à droite.",
    seoTitle: "Générateur de code-barres UPC – UPC-A et UPC-E, gratuit",
    seoDescription:
      "Créez des codes-barres UPC-A et UPC-E dans votre navigateur, avec le chiffre de contrôle ajouté. Testés au scan, PNG ou SVG pour l’emballage. Gratuit.",
    keywords: [
      "générateur code-barres upc",
      "générateur upc-a",
      "créer code upc",
      "code-barres upc-e",
      "code-barres upc gratuit",
    ],
    howToSteps: [
      {
        title: "Saisissez le numéro UPC",
        description: "11 chiffres pour l’UPC-A, ou un numéro UPC-E ; choisissez le type dans la liste.",
      },
      {
        title: "Ajustez la taille",
        description: "Réglez la largeur et la hauteur des barres selon votre emballage.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-le en PNG, ou en SVG pour l’impression.",
      },
    ],
    features: [
      {
        title: "Chiffre de contrôle calculé",
        description: "Le dernier chiffre est calculé ou vérifié pour vous.",
      },
      {
        title: "UPC-E pour les petits articles",
        description: "Créez la version courte UPC-E pour les canettes, les tubes et les petites boîtes.",
      },
      {
        title: "Testé au scan",
        description: "Chaque code-barres est relu par un moteur de lecture, vous savez donc qu’il fonctionne avant de l’imprimer.",
      },
      {
        title: "PNG ou SVG",
        description: "PNG pour les documents et les étiquettes, SVG pour l’impression et les logiciels de mise en page, à n’importe quelle taille.",
      },
    ],
    faqs: [
      {
        question: "Dois-je enregistrer le numéro ?",
        answer:
          "Pour vendre un produit en magasin, oui : les numéros EAN et UPC sont attribués par GS1, l’organisation qui gère le système. Pour votre propre stock, vos rayonnages ou un usage interne, n’importe quel numéro convient.",
      },
      {
        question: "Quand utiliser l’UPC-E ?",
        answer:
          "Seulement quand l’emballage est trop petit pour un UPC-A et que votre numéro peut être compressé ; les numéros UPC-E commencent par 0 ou 1.",
      },
      {
        question: "À quelle taille l’imprimer ?",
        answer:
          "Gardez des barres nettes et laissez-leur de l’espace : imprimez à 100 % (sans étirer), laissez une marge blanche autour du code et utilisez des barres foncées sur un fond clair.",
      },
      {
        question: "Quelque chose est-il envoyé ?",
        answer:
          "Non. Le code est créé dans votre navigateur, et ce que vous saisissez reste sur votre appareil.",
      },
    ],
  },
  "isbn-barcode-generator": {
    name: "Générateur de code-barres ISBN",
    shortName: "Code-barres ISBN",
    tagline: "Créez le code-barres de la quatrième de couverture d’un livre à partir de son ISBN-13 ou ISBN-10. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Le code-barres au dos d’un livre est son ISBN écrit sous forme d’EAN-13. Saisissez votre ISBN-13, ou un ancien ISBN-10 qui est converti pour vous, et le code-barres apparaît avec son chiffre de contrôle vérifié. Saisissez l’ISBN avec ses tirets, tel qu’il figure dans les mentions légales du livre, et la ligne ISBN est imprimée au-dessus des barres, comme l’attendent les éditeurs et les libraires. Téléchargez-le en SVG pour votre graphiste, ou en PNG. Tout se passe dans votre navigateur. Ajoutez si besoin le code de prix à 5 chiffres pour les librairies américaines.",
    seoTitle: "Générateur de code-barres ISBN – Gratuit, en SVG",
    seoDescription:
      "Créez le code-barres ISBN de la couverture de votre livre dans le navigateur. ISBN-13 ou ISBN-10, clé vérifiée, SVG pour l’impression. Gratuit, sans envoi.",
    keywords: [
      "générateur code-barres isbn",
      "code-barres isbn",
      "créer code-barres livre",
      "isbn en code-barres",
      "code-barres isbn gratuit",
    ],
    howToSteps: [
      {
        title: "Saisissez l’ISBN",
        description: "Gardez les tirets de vos mentions légales pour imprimer la ligne ISBN au-dessus des barres.",
      },
      {
        title: "Vérifiez l’aperçu",
        description: "Le chiffre de contrôle est vérifié et le code-barres testé au scan.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-le en SVG pour votre graphiste, ou en PNG.",
      },
    ],
    features: [
      {
        title: "ISBN-10 converti",
        description: "Un ancien ISBN-10 est transformé en ISBN-13, celui dont le code-barres a besoin.",
      },
      {
        title: "Ligne ISBN au-dessus des barres",
        description: "Avec les tirets, l’ISBN lisible est imprimé au-dessus du code-barres.",
      },
      {
        title: "Testé au scan",
        description: "Chaque code-barres est relu par un moteur de lecture, vous savez donc qu’il fonctionne avant de l’imprimer.",
      },
      {
        title: "PNG ou SVG",
        description: "PNG pour les documents et les étiquettes, SVG pour l’impression et les logiciels de mise en page, à n’importe quelle taille.",
      },
    ],
    faqs: [
      {
        question: "Où obtenir un ISBN ?",
        answer:
          "Auprès de l’agence ISBN de votre pays, ou par votre éditeur ou votre plateforme d’autoédition. Cet outil dessine le code-barres d’un ISBN que vous avez déjà.",
      },
      {
        question: "Puis-je ajouter le prix (le petit code-barres à droite) ?",
        answer:
          "Oui. Tapez 5 chiffres dans Code complémentaire : 5 suivi du prix américain (51299 pour 12,99 $), ou 90000 sans prix. Il est dessiné à droite du code ISBN, comme l’attendent les librairies américaines.",
      },
      {
        question: "À quelle taille l’imprimer ?",
        answer:
          "Gardez des barres nettes et laissez-leur de l’espace : imprimez à 100 % (sans étirer), laissez une marge blanche autour du code et utilisez des barres foncées sur un fond clair.",
      },
      {
        question: "Quelque chose est-il envoyé ?",
        answer:
          "Non. Le code est créé dans votre navigateur, et ce que vous saisissez reste sur votre appareil.",
      },
    ],
  },
  "data-matrix-generator": {
    name: "Générateur de Data Matrix",
    shortName: "Data Matrix",
    tagline: "Créez des codes Data Matrix pour les pièces, les étiquettes et les emballages à partir d’un texte ou d’un lien. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Le Data Matrix est un petit code 2D carré qui fait tenir beaucoup d’informations dans très peu de place : c’est pourquoi on le trouve sur les composants électroniques, les boîtes de médicaments, les échantillons de laboratoire et les étiquettes d’expédition. Saisissez le texte, un numéro de série ou un lien et le code apparaît aussitôt, à la taille donnée par la largeur de module choisie. Les caméras des téléphones et les lecteurs industriels le lisent, et chaque code est relu avant que vous le téléchargiez en PNG ou SVG. Tout se passe dans votre navigateur.",
    seoTitle: "Générateur de Data Matrix – Code 2D gratuit, PNG et SVG",
    seoDescription:
      "Créez des codes Data Matrix à partir de textes, numéros de série ou liens dans votre navigateur. Testés au scan, PNG ou SVG. Gratuit, sans envoi.",
    keywords: [
      "générateur data matrix",
      "créer un code data matrix",
      "code data matrix gratuit",
      "générateur code 2d",
      "data matrix en ligne",
    ],
    howToSteps: [
      {
        title: "Saisissez le contenu",
        description: "Un texte, un numéro de série ou un lien.",
      },
      {
        title: "Choisissez la taille",
        description: "Réglez la largeur de module ; le Data Matrix reste lisible même imprimé très petit.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-le en PNG ou SVG.",
      },
    ],
    features: [
      {
        title: "Tient dans un petit espace",
        description: "Contient bien plus qu’un code-barres 1D dans un minuscule carré.",
      },
      {
        title: "Toutes les langues",
        description: "Le texte, quelle que soit la langue, est stocké pour que les lecteurs le relisent correctement.",
      },
      {
        title: "Testé au scan",
        description: "Chaque code-barres est relu par un moteur de lecture, vous savez donc qu’il fonctionne avant de l’imprimer.",
      },
      {
        title: "PNG ou SVG",
        description: "PNG pour les documents et les étiquettes, SVG pour l’impression et les logiciels de mise en page, à n’importe quelle taille.",
      },
    ],
    faqs: [
      {
        question: "Data Matrix ou QR code ?",
        answer:
          "Ce sont deux codes carrés. Le Data Matrix reste lisible en plus petit et c’est la norme sur les pièces et les médicaments ; le QR code est ce qu’attendent la plupart des téléphones pour les liens.",
      },
      {
        question: "Les téléphones lisent-ils le Data Matrix ?",
        answer:
          "Beaucoup d’applications de lecture le font, ainsi que Google Lens. L’appareil photo intégré de certains téléphones ne lit que les QR codes.",
      },
      {
        question: "À quelle taille l’imprimer ?",
        answer:
          "Gardez des barres nettes et laissez-leur de l’espace : imprimez à 100 % (sans étirer), laissez une marge blanche autour du code et utilisez des barres foncées sur un fond clair.",
      },
      {
        question: "Quelque chose est-il envoyé ?",
        answer:
          "Non. Le code est créé dans votre navigateur, et ce que vous saisissez reste sur votre appareil.",
      },
    ],
  },
  "pdf417-generator": {
    name: "Générateur de code-barres PDF417",
    shortName: "PDF417",
    tagline: "Créez des codes-barres PDF417, le code empilé des billets, cartes d’identité et documents d’expédition. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Le PDF417 est le code-barres large et empilé que l’on voit sur les cartes d’embarquement, les permis de conduire et les documents d’expédition. Il contient des centaines de caractères, et les lecteurs peuvent encore le lire quand une partie est abîmée. Saisissez ou collez le texte et le code-barres apparaît ; choisissez la largeur de module adaptée à votre mise en page, puis téléchargez-le en PNG ou SVG après sa relecture par un moteur de lecture. Tout se passe dans votre navigateur, donc les données ne quittent jamais votre appareil.",
    seoTitle: "Générateur de code-barres PDF417 – Gratuit, PNG et SVG",
    seoDescription:
      "Créez des codes-barres PDF417 pour billets, cartes et documents dans votre navigateur. Texte long, testé au scan, PNG ou SVG. Gratuit, sans envoi.",
    keywords: [
      "générateur pdf417",
      "code-barres pdf417",
      "créer code pdf417",
      "code-barres empilé",
      "pdf417 en ligne",
    ],
    howToSteps: [
      {
        title: "Saisissez ou collez le texte",
        description: "Le PDF417 contient du texte long, comme plusieurs champs d’un formulaire.",
      },
      {
        title: "Choisissez la taille",
        description: "Réglez la largeur de module pour votre billet ou document.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-le en PNG ou SVG.",
      },
    ],
    features: [
      {
        title: "Contient du texte long",
        description: "Des centaines de caractères dans un seul code-barres.",
      },
      {
        title: "Résiste aux dégâts",
        description: "La correction d’erreurs intégrée le garde lisible même éraflé.",
      },
      {
        title: "Testé au scan",
        description: "Chaque code-barres est relu par un moteur de lecture, vous savez donc qu’il fonctionne avant de l’imprimer.",
      },
      {
        title: "PNG ou SVG",
        description: "PNG pour les documents et les étiquettes, SVG pour l’impression et les logiciels de mise en page, à n’importe quelle taille.",
      },
    ],
    faqs: [
      {
        question: "Puis-je créer le code-barres d’un permis de conduire ?",
        answer:
          "Le PDF417 est bien le type de code-barres utilisé, mais les documents d’identité officiels suivent des formats stricts et sont délivrés par les autorités. Utilisez cet outil pour vos propres billets, étiquettes et documents.",
      },
      {
        question: "Quels lecteurs lisent le PDF417 ?",
        answer:
          "La plupart des lecteurs 2D et beaucoup d’applications de lecture pour téléphone.",
      },
      {
        question: "À quelle taille l’imprimer ?",
        answer:
          "Gardez des barres nettes et laissez-leur de l’espace : imprimez à 100 % (sans étirer), laissez une marge blanche autour du code et utilisez des barres foncées sur un fond clair.",
      },
      {
        question: "Quelque chose est-il envoyé ?",
        answer:
          "Non. Le code est créé dans votre navigateur, et ce que vous saisissez reste sur votre appareil.",
      },
    ],
  },
  "barcode-scanner": {
    name: "Lecteur de code-barres",
    shortName: "Lecteur code-barres",
    tagline: "Lisez EAN, UPC, Code 128, Code 39, Data Matrix, PDF417, QR et plus depuis une photo ou votre caméra. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Lecteur de code-barres lit les codes-barres d’une photo, d’une capture d’écran ou de votre caméra : codes produit (EAN et UPC), ISBN des livres, étiquettes Code 128 et Code 39, cartons ITF, GS1 DataBar, et codes 2D comme Data Matrix, PDF417, Aztec et QR codes. Il trouve plusieurs codes dans une même image et affiche chacun avec son type, prêt à être copié. L’image de la caméra et les photos sont traitées dans votre navigateur et ne sont jamais envoyées. Activez « Continuer à scanner » pour lire de nombreux codes à la suite dans une liste à copier ou enregistrer en CSV. La liste compte chaque code, avec − et + pour corriger, et sert donc aussi aux inventaires ; le CSV a une colonne de quantité.",
    seoTitle: "Lecteur de code-barres en ligne – Photo ou caméra",
    seoDescription:
      "Scannez des codes EAN, UPC, Code 128, Data Matrix, PDF417 et QR depuis une photo ou votre caméra, dans votre navigateur. Gratuit, privé, sans envoi.",
    keywords: [
      "lecteur code-barres en ligne",
      "scanner code-barres",
      "lire un code-barres",
      "scanner code-barres depuis une image",
      "lecteur ean en ligne",
    ],
    howToSteps: [
      {
        title: "Ajoutez une photo ou utilisez la caméra",
        description: "Déposez une image, collez une capture d’écran ou pointez votre caméra vers le code-barres.",
      },
      {
        title: "Lisez le résultat",
        description: "Chaque code-barres trouvé est affiché avec son type, par exemple EAN-13 ou Data Matrix.",
      },
      {
        title: "Copiez-le",
        description: "Copiez le numéro ou le texte, ou ouvrez un lien qu’il contient.",
      },
    ],
    features: [
      {
        title: "Des dizaines de types",
        description: "Codes-barres 1D, codes 2D et QR codes dans un seul lecteur.",
      },
      {
        title: "Plusieurs à la fois",
        description: "Trouve plus d’un code-barres dans une image.",
      },
      {
        title: "Caméra ou photo",
        description: "Scannez en direct avec votre caméra ou depuis n’importe quelle image enregistrée.",
      },
      {
        title: "Privé",
        description: "Les images et le flux de la caméra sont lus sur votre appareil et ne sont jamais envoyés.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi mon code-barres n’est-il pas trouvé ?",
        answer:
          "Vérifiez qu’il est net, bien éclairé et qu’il occupe une bonne partie de l’image, sans reflets marqués. Les codes-barres très petits ou flous ne peuvent pas être lus.",
      },
      {
        question: "Peut-il rechercher le produit ?",
        answer:
          "Non. Il lit le numéro du code-barres mais ne consulte aucune base de données de produits, donc rien de ce que vous scannez n’est envoyé.",
      },
      {
        question: "La caméra a-t-elle besoin d’une autorisation ?",
        answer:
          "Oui, votre navigateur la demande une fois. La vidéo reste sur votre appareil et s’arrête dès qu’un code est trouvé.",
      },
      {
        question: "Quelque chose est-il envoyé ?",
        answer:
          "Non. Les photos et le flux de la caméra sont lus dans votre navigateur et restent sur votre appareil.",
      },
    ],
  },
  "wifi-qr-code-generator": {
    name: "Générateur de QR code Wi-Fi",
    shortName: "QR code Wi-Fi",
    tagline: "Créez un QR code que vos invités scannent pour se connecter à votre Wi-Fi sans taper le mot de passe. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Un QR code Wi-Fi permet à vos invités, clients et proches de se connecter à votre réseau en pointant l’appareil photo de leur téléphone : plus besoin d’épeler un long mot de passe. Saisissez le nom du réseau et le mot de passe, choisissez le type de sécurité, et le code apparaît aussitôt. Les iPhone et les téléphones Android le comprennent avec leur appareil photo intégré. Imprimez-le pour le frigo, une table de café ou une salle de réunion. Votre mot de passe est placé dans le code par votre navigateur et n’est jamais envoyé. Ou téléchargez une carte à imprimer avec le code, le nom du réseau et le mot de passe.",
    seoTitle: "QR code Wi-Fi – Partager le Wi-Fi sans mot de passe",
    seoDescription:
      "Créez un QR code Wi-Fi dans votre navigateur pour que vos invités se connectent en le scannant. Fonctionne avec l’appareil photo d’iPhone et d’Android. Gratuit.",
    keywords: [
      "qr code wifi",
      "générateur qr code wifi",
      "créer qr code wifi",
      "partager wifi qr code",
      "qr code mot de passe wifi",
    ],
    howToSteps: [
      {
        title: "Saisissez les informations du réseau",
        description: "Nom du réseau (SSID), mot de passe et type de sécurité.",
      },
      {
        title: "Personnalisez-le",
        description: "Choisissez des couleurs ou ajoutez un logo si vous le souhaitez.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-le en PNG ou SVG, puis imprimez-le ou ajoutez-le à votre maquette.",
      },
    ],
    features: [
      {
        title: "Fonctionne avec l’appareil photo",
        description: "Les appareils photo des iPhone et des Android proposent de rejoindre le réseau dès qu’ils voient le code.",
      },
      {
        title: "Vérifié avant l’enregistrement",
        description: "Le QR code est relu dès sa création, vous savez donc qu’il se scanne.",
      },
      {
        title: "Vos couleurs et votre logo",
        description: "Choisissez les couleurs et ajoutez un logo au centre ; la correction d’erreurs est renforcée pour qu’il se scanne toujours.",
      },
      {
        title: "Privé",
        description: "Le code est créé dans votre navigateur. Vos informations ne sont ni envoyées ni conservées.",
      },
    ],
    faqs: [
      {
        question: "Est-il prudent d’imprimer mon mot de passe Wi-Fi ?",
        answer:
          "Toute personne qui scanne le code peut rejoindre le réseau, comme si vous lui aviez donné le mot de passe. Utilisez un réseau invité dans les lieux publics.",
      },
      {
        question: "Quel type de sécurité choisir ?",
        answer:
          "WPA/WPA2/WPA3 pour presque tous les routeurs récents. WEP seulement pour les très anciens ; « Aucune » pour les réseaux sans mot de passe.",
      },
      {
        question: "Le QR code expire-t-il ?",
        answer:
          "Non. Les informations sont dans le code lui-même, pas sur un serveur : il fonctionne tant que les informations restent exactes.",
      },
      {
        question: "Mes informations sont-elles conservées ?",
        answer:
          "Non. Le QR code est créé dans votre navigateur et rien de ce que vous saisissez ne quitte votre appareil.",
      },
    ],
  },
  "whatsapp-qr-code-generator": {
    name: "Générateur de QR code WhatsApp",
    shortName: "QR WhatsApp",
    tagline: "Créez un QR code qui ouvre une discussion WhatsApp avec votre numéro, avec un message prêt à être envoyé. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Un QR code WhatsApp permet à vos clients de démarrer une discussion avec vous sans enregistrer votre numéro au préalable. Saisissez votre numéro de téléphone avec l’indicatif du pays et, si vous le souhaitez, un message qui sera déjà écrit pour eux, comme « Bonjour, je voudrais réserver une table ». Scanner le code ouvre WhatsApp sur cette discussion. Placez-le sur votre vitrine, votre menu, un flyer ou votre carte de visite. Le code est créé dans votre navigateur et rien n’est envoyé.",
    seoTitle: "Générateur de QR code WhatsApp – Gratuit, lien de chat",
    seoDescription:
      "Créez un QR code qui ouvre une discussion WhatsApp avec votre numéro et un message prêt. Pour boutiques, menus et cartes de visite. Gratuit, sans envoi.",
    keywords: [
      "qr code whatsapp",
      "générateur qr code whatsapp",
      "créer qr code whatsapp",
      "lien whatsapp qr code",
      "qr code wa.me",
    ],
    howToSteps: [
      {
        title: "Saisissez votre numéro",
        description: "Avec l’indicatif du pays, par exemple +44 7700 900123.",
      },
      {
        title: "Ajoutez un message",
        description: "Facultatif : un texte déjà écrit pour la personne qui scanne.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-le en PNG ou SVG, puis imprimez-le ou ajoutez-le à votre maquette.",
      },
    ],
    features: [
      {
        title: "Sans enregistrer le numéro",
        description: "Les gens vous écrivent sans vous ajouter d’abord à leurs contacts.",
      },
      {
        title: "Message prêt à l’emploi",
        description: "Lancez la conversation avec vos propres mots.",
      },
      {
        title: "Vérifié avant l’enregistrement",
        description: "Le QR code est relu dès sa création, vous savez donc qu’il se scanne.",
      },
      {
        title: "Vos couleurs et votre logo",
        description: "Choisissez les couleurs et ajoutez un logo au centre ; la correction d’erreurs est renforcée pour qu’il se scanne toujours.",
      },
    ],
    faqs: [
      {
        question: "Est-ce que ça fonctionne avec WhatsApp Business ?",
        answer:
          "Oui. Il ouvre une discussion avec le compte WhatsApp, quel qu’il soit, qui utilise ce numéro.",
      },
      {
        question: "Pourquoi faut-il l’indicatif du pays ?",
        answer:
          "Les liens WhatsApp utilisent le numéro international complet, pour que le code fonctionne depuis n’importe quel pays.",
      },
      {
        question: "Le QR code expire-t-il ?",
        answer:
          "Non. Les informations sont dans le code lui-même, pas sur un serveur : il fonctionne tant que les informations restent exactes.",
      },
      {
        question: "Mes informations sont-elles conservées ?",
        answer:
          "Non. Le QR code est créé dans votre navigateur et rien de ce que vous saisissez ne quitte votre appareil.",
      },
    ],
  },
  "vcard-qr-code-generator": {
    name: "Générateur de QR code vCard",
    shortName: "QR code vCard",
    tagline: "Créez un QR code qui enregistre votre nom, téléphone, e-mail et site web dans les contacts d’un téléphone. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Un QR code vCard transforme une carte de visite en un seul scan : on pointe l’appareil photo dessus et le téléphone propose de vous enregistrer comme contact, avec votre nom, votre numéro, votre e-mail, votre entreprise et votre site web déjà remplis. Saisissez vos informations, personnalisez le code avec vos couleurs ou votre logo, et téléchargez-le pour votre carte de visite, votre signature e-mail, votre badge ou votre stand. Les informations sont placées dans le code par votre navigateur et ne sont conservées nulle part. Le prénom et le nom sont enregistrés séparément, et vous pouvez ajouter une fonction, un téléphone professionnel, une adresse et une note.",
    seoTitle: "Générateur de QR code vCard – Carte de visite, gratuit",
    seoDescription:
      "Créez un QR code vCard qui enregistre vos coordonnées en un scan. Pour cartes de visite et badges. Couleurs et logo, gratuit, sans envoi.",
    keywords: [
      "qr code vcard",
      "qr code carte de visite",
      "qr code contact",
      "générateur qr code vcard",
      "qr code coordonnées",
    ],
    howToSteps: [
      {
        title: "Saisissez vos informations",
        description: "Nom, téléphone, e-mail, entreprise et site web.",
      },
      {
        title: "Personnalisez-le",
        description: "Choisissez des couleurs ou ajoutez votre logo.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-le en PNG ou SVG, puis imprimez-le ou ajoutez-le à votre maquette.",
      },
    ],
    features: [
      {
        title: "Enregistré en un scan",
        description: "Les téléphones proposent d’ajouter le contact avec tous les champs remplis.",
      },
      {
        title: "Vérifié avant l’enregistrement",
        description: "Le QR code est relu dès sa création, vous savez donc qu’il se scanne.",
      },
      {
        title: "Vos couleurs et votre logo",
        description: "Choisissez les couleurs et ajoutez un logo au centre ; la correction d’erreurs est renforcée pour qu’il se scanne toujours.",
      },
      {
        title: "Privé",
        description: "Le code est créé dans votre navigateur. Vos informations ne sont ni envoyées ni conservées.",
      },
    ],
    faqs: [
      {
        question: "Faut-il une application ?",
        answer:
          "Non. L’appareil photo intégré des iPhone et de la plupart des téléphones Android reconnaît les QR codes de contact.",
      },
      {
        question: "Puis-je modifier mes informations plus tard ?",
        answer:
          "Les informations sont dans le code : créez un nouveau code quand elles changent.",
      },
      {
        question: "Le QR code expire-t-il ?",
        answer:
          "Non. Les informations sont dans le code lui-même, pas sur un serveur : il fonctionne tant que les informations restent exactes.",
      },
      {
        question: "Mes informations sont-elles conservées ?",
        answer:
          "Non. Le QR code est créé dans votre navigateur et rien de ce que vous saisissez ne quitte votre appareil.",
      },
    ],
  },
  "payment-qr-code-generator": {
    name: "Générateur de QR code de paiement",
    shortName: "QR de paiement",
    tagline: "Créez un QR code pour les paiements UPI en Inde ou les virements SEPA en Europe. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Un QR code de paiement permet de vous payer en scannant plutôt qu’en tapant des coordonnées bancaires. Choisissez UPI, le système derrière Google Pay, PhonePe, Paytm et BHIM en Inde, ou un virement SEPA : le QR code EPC que lisent de nombreuses applications bancaires en Europe. Saisissez votre compte et, si vous le souhaitez, un montant fixe et une note ; les informations sont vérifiées (format de l’identifiant UPI, chiffres de contrôle de l’IBAN) avant la création du code. Rien n’est envoyé, et aucun argent ne transite par ce site.",
    seoTitle: "QR code de paiement – Virement SEPA (EPC) et UPI, gratuit",
    seoDescription:
      "Créez un QR code de virement SEPA (EPC) ou un QR code de paiement UPI dans votre navigateur. Coordonnées bancaires vérifiées. Gratuit, sans envoi.",
    keywords: [
      "qr code paiement",
      "qr code virement sepa",
      "générateur qr code epc",
      "qr code iban",
      "qr code upi",
    ],
    howToSteps: [
      {
        title: "Choisissez UPI ou SEPA",
        description: "UPI pour l’Inde ; virement SEPA pour les comptes bancaires en euros en Europe.",
      },
      {
        title: "Saisissez le compte",
        description: "Votre identifiant UPI ou votre IBAN et votre nom, plus un montant et une note facultatifs.",
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-le en PNG ou SVG, puis imprimez-le ou ajoutez-le à votre maquette.",
      },
    ],
    features: [
      {
        title: "Coordonnées vérifiées",
        description: "Le format des identifiants UPI et les chiffres de contrôle des IBAN sont vérifiés.",
      },
      {
        title: "Montant fixe facultatif",
        description: "Laissez-le vide pour que le payeur saisisse lui-même le montant.",
      },
      {
        title: "Vérifié avant l’enregistrement",
        description: "Le QR code est relu dès sa création, vous savez donc qu’il se scanne.",
      },
      {
        title: "Privé",
        description: "Le code est créé dans votre navigateur. Vos informations ne sont ni envoyées ni conservées.",
      },
    ],
    faqs: [
      {
        question: "Quelles applications le lisent ?",
        answer:
          "Les codes UPI s’ouvrent dans les applications UPI comme Google Pay, PhonePe, Paytm et BHIM. Les codes SEPA (EPC) sont lus par de nombreuses applications bancaires en Allemagne, en Autriche, aux Pays-Bas, en Belgique, en Finlande et dans d’autres pays SEPA ; toutes les banques ne les prennent pas en charge.",
      },
      {
        question: "Est-ce sûr ?",
        answer:
          "Le code ne fait que remplir les informations de paiement ; le payeur confirme toujours le paiement dans sa propre application. Vérifiez soigneusement les informations avant d’imprimer le code.",
      },
      {
        question: "Le QR code expire-t-il ?",
        answer:
          "Non. Les informations sont dans le code lui-même, pas sur un serveur : il fonctionne tant que les informations restent exactes.",
      },
      {
        question: "Mes informations sont-elles conservées ?",
        answer:
          "Non. Le QR code est créé dans votre navigateur et rien de ce que vous saisissez ne quitte votre appareil.",
      },
    ],
  },
  "bulk-qr-code-generator": {
    name: "Générateur de QR codes en masse",
    shortName: "QR codes en masse",
    tagline: "Créez des centaines de QR codes d’un coup à partir d’une liste ou d’un CSV et téléchargez-les dans un seul ZIP. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Générateur de QR codes en masse transforme une liste en QR codes : des liens vers chaque fiche produit, un code pour chaque table, des étiquettes pour tout le matériel d’un entrepôt. Collez un lien ou un texte par ligne, ou chargez un fichier CSV, et ajoutez si vous voulez un nom de fichier devant chacun pour retrouver facilement les fichiers. Choisissez PNG ou SVG et une taille, puis téléchargez-les tous dans un seul ZIP. Jusqu’à 1 000 codes sont créés dans votre navigateur ; votre liste n’est jamais envoyée. Ou placez-les tous sur une planche A4 ou Lettre US à imprimer, chaque nom sous son code, prêts à découper. Choisissez les couleurs du code et du fond, la correction d’erreurs et la marge, comme pour un code seul.",
    seoTitle: "Générateur de QR codes en masse – Gratuit, CSV vers ZIP",
    seoDescription:
      "Créez jusqu’à 1 000 QR codes d’un coup à partir d’une liste ou d’un CSV dans votre navigateur. Vos noms de fichiers, PNG ou SVG, un seul ZIP. Gratuit.",
    keywords: [
      "générateur qr code en masse",
      "créer plusieurs qr codes",
      "qr code à partir d’un csv",
      "générer des qr codes en lot",
      "qr codes en série",
    ],
    howToSteps: [
      {
        title: "Collez votre liste",
        description: "Un lien ou un texte par ligne, ou chargez un fichier CSV ou texte.",
      },
      {
        title: "Nommez les fichiers",
        description: "Commencez si vous voulez chaque ligne par un nom de fichier et une virgule.",
      },
      {
        title: "Téléchargez le ZIP",
        description: "Choisissez PNG ou SVG et une taille, puis enregistrez tous les codes d’un coup.",
      },
    ],
    features: [
      {
        title: "Jusqu’à 1 000 codes",
        description: "Créez tout un lot en une seule fois.",
      },
      {
        title: "Vos noms de fichiers",
        description: "Nommez chaque fichier d’après votre produit, votre table ou votre matériel.",
      },
      {
        title: "PNG ou SVG",
        description: "Des images pour les documents, ou des vecteurs pour l’impression.",
      },
      {
        title: "Privé",
        description: "Votre liste est traitée dans votre navigateur et n’est jamais envoyée.",
      },
    ],
    faqs: [
      {
        question: "Comment ajouter des noms de fichiers ?",
        answer:
          "Cochez l’option et écrivez chaque ligne sous la forme nom, contenu (par exemple : table-4, https://example.com/menu). Sans noms, les fichiers sont numérotés.",
      },
      {
        question: "Puis-je créer des codes Wi-Fi ou de contact en masse ?",
        answer:
          "Oui, si chaque ligne contient le contenu complet du code, comme WIFI:T:WPA;S:Name;P:password;;. Pour un code isolé, le Générateur de QR code le remplit pour vous.",
      },
      {
        question: "Y a-t-il une limite ?",
        answer:
          "1 000 codes par lot. Faites plusieurs lots pour en créer davantage.",
      },
      {
        question: "Mes informations sont-elles conservées ?",
        answer:
          "Non. Le QR code est créé dans votre navigateur et rien de ce que vous saisissez ne quitte votre appareil.",
      },
    ],
  },
  "bulk-barcode-generator": {
    name: "Générateur de codes-barres en masse",
    shortName: "Codes-barres en masse",
    tagline: "Créez des centaines de codes-barres d’un coup à partir d’une liste ou d’un CSV, vérifiés et enregistrés dans un seul ZIP. Gratuit, et tout se fait sur votre appareil.",
    intro:
      "Générateur de codes-barres en masse crée un code-barres pour chaque ligne d’une liste : codes produit pour un catalogue, étiquettes Code 128 pour un entrepôt, ISBN pour une collection de livres. Choisissez le type de code-barres, collez les numéros ou chargez un CSV, et chaque ligne est vérifiée pendant la saisie : longueurs incorrectes, lettres dans un code numérique et chiffres de contrôle erronés sont listés par ligne, et les chiffres de contrôle manquants sont ajoutés. Téléchargez les codes valides en PNG ou SVG dans un seul ZIP. Jusqu’à 1 000 codes-barres sont créés dans votre navigateur et rien n’est envoyé. Ou placez-les tous sur une planche A4 ou Lettre US à imprimer, chaque nom sous son code, prêts à découper. Sur la feuille, les codes-barres sont imprimés à leur taille standard ; si l’un est trop large pour sa colonne, l’outil indique combien ont été réduits et combien par ligne tiennent en taille réelle.",
    seoTitle: "Générateur de codes-barres en masse – CSV vers ZIP",
    seoDescription:
      "Créez jusqu’à 1 000 codes-barres d’un coup depuis une liste ou un CSV : Code 128, EAN, UPC, ISBN, Data Matrix et plus. Vérifiés, ZIP en PNG ou SVG.",
    keywords: [
      "générateur code-barres en masse",
      "créer plusieurs codes-barres",
      "code-barres à partir d’un csv",
      "générer des codes-barres en lot",
      "codes-barres en série",
    ],
    howToSteps: [
      {
        title: "Choisissez le type de code-barres",
        description: "Code 128, EAN-13, UPC-A, ISBN, Data Matrix et d’autres.",
      },
      {
        title: "Collez votre liste",
        description: "Un numéro ou un texte par ligne, éventuellement précédé d’un nom de fichier ; les problèmes sont listés par ligne.",
      },
      {
        title: "Téléchargez le ZIP",
        description: "Choisissez PNG ou SVG, puis enregistrez tous les codes-barres valides d’un coup.",
      },
    ],
    features: [
      {
        title: "Vérifié pendant la saisie",
        description: "Longueurs incorrectes, lettres dans un code numérique et chiffres de contrôle erronés sont signalés avant le téléchargement.",
      },
      {
        title: "Chiffres de contrôle ajoutés",
        description: "Les numéros EAN, UPC, ITF-14 et ISBN reçoivent leur chiffre de contrôle s’il manque.",
      },
      {
        title: "Vos noms de fichiers",
        description: "Nommez chaque fichier d’après son produit ou son article.",
      },
      {
        title: "PNG ou SVG",
        description: "PNG pour les documents et les étiquettes, SVG pour l’impression et les logiciels de mise en page, à n’importe quelle taille.",
      },
    ],
    faqs: [
      {
        question: "Que deviennent les lignes qui posent problème ?",
        answer:
          "Elles sont listées avec la raison et laissées hors du ZIP ; les autres sont créées.",
      },
      {
        question: "Dois-je enregistrer le numéro ?",
        answer:
          "Pour vendre un produit en magasin, oui : les numéros EAN et UPC sont attribués par GS1, l’organisation qui gère le système. Pour votre propre stock, vos rayonnages ou un usage interne, n’importe quel numéro convient.",
      },
      {
        question: "Y a-t-il une limite ?",
        answer:
          "1 000 codes-barres par lot. Faites plusieurs lots pour en créer davantage.",
      },
      {
        question: "Quelque chose est-il envoyé ?",
        answer:
          "Non. Le code est créé dans votre navigateur, et ce que vous saisissez reste sur votre appareil.",
      },
    ],
  },
  "word-to-pdf": {
    name: "Word en PDF",
    shortName: "Word → PDF",
    tagline: "Convertissez vos documents Word en PDF en conservant la mise en page, les polices et les images. Gratuit, sans inscription et sans filigrane.",
    intro:
      "Word en PDF transforme vos documents Word en un PDF qui s’affiche de la même façon sur tous les appareils, prêt à être envoyé par e-mail, imprimé ou déposé sur un portail. Il accepte les formats DOC, DOCX, ODT, RTF ou TXT. Les en-têtes, pieds de page, numéros de page, tableaux et images sont conservés. La conversion utilise LibreOffice sur notre serveur : votre fichier est envoyé via une connexion chiffrée et supprimé dès que le PDF revient.",
    seoTitle: "Convertir Word en PDF gratuitement, sans inscription",
    seoDescription:
      "Convertir Word en PDF en ligne et gratuitement. Mise en page, polices et images conservées. Sans inscription ni filigrane ; fichiers supprimés aussitôt.",
    keywords: [
      "convertir word en pdf",
      "word en pdf",
      "docx en pdf",
      "doc en pdf",
      "transformer word en pdf",
      "convertisseur word pdf gratuit",
    ],
    howToSteps: [
      {
        title: "Choisissez votre fichier",
        description: "Déposez ou choisissez un fichier DOC, DOCX, ODT, RTF ou TXT de 30 MB maximum.",
      },
      {
        title: "Convertissez",
        description: "Cliquez sur Convertir en PDF. Titres, liens, tableaux, en-têtes et pieds de page sont conservés ; cela prend en général quelques secondes.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Le PDF se télécharge automatiquement ; vous pouvez le télécharger à nouveau avec le bouton.",
      },
    ],
    features: [
      {
        title: "Les titres deviennent des signets",
        description: "Les titres Word deviennent des signets PDF pour aller directement à une section, et les liens restent cliquables.",
      },
      {
        title: "Mêmes retours à la ligne",
        description: "Calibri, Cambria, Arial et Times sont remplacées par des polices de même largeur exacte : le texte et les pages se coupent comme dans Word.",
      },
      {
        title: "Fichiers supprimés aussitôt",
        description: "Rien n’est stocké après la conversion.",
      },
      {
        title: "Gratuit",
        description: "Sans inscription, sans filigrane, sans limite quotidienne.",
      },
    ],
    faqs: [
      {
        question: "Mon PDF sera-t-il identique à l’original ?",
        answer:
          "En général, oui. Calibri, Cambria, Arial et Times sont remplacées par des polices de même largeur, donc le texte se répartit de la même façon. Une police rare absente de notre serveur est remplacée par une police proche et peut décaler une ligne : vérifiez le PDF avant de l’envoyer.",
      },
      {
        question: "Les modifications suivies et les commentaires apparaissent-ils dans le PDF ?",
        answer:
          "Le document est converti tel qu’il s’affiche à l’ouverture : acceptez ou refusez d’abord les modifications suivies. Les commentaires sont ajoutés comme commentaires PDF, les notes visibles dans le volet de commentaires du lecteur : supprimez-les avant s’ils ne doivent pas être partagés.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer:
          "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur.",
      },
      {
        question: "Y a-t-il une limite de taille ?",
        answer:
          "Les fichiers peuvent peser jusqu’à 30 MB. Les fichiers très volumineux ou complexes peuvent prendre jusqu’à quelques minutes.",
      },
    ],
  },
  "excel-to-pdf": {
    name: "Excel en PDF",
    shortName: "Excel → PDF",
    tagline: "Convertissez vos feuilles de calcul Excel en PDF en conservant la mise en page, les polices et les images. Gratuit, sans inscription et sans filigrane.",
    intro:
      "Excel en PDF transforme vos feuilles de calcul Excel en un PDF qui s’affiche de la même façon sur tous les appareils, prêt à être envoyé par e-mail, imprimé ou déposé sur un portail. Il accepte les formats XLS, XLSX, ODS ou CSV. Chaque feuille non vide est intégrée au PDF, selon la mise en page enregistrée dans le fichier. La conversion utilise LibreOffice sur notre serveur : votre fichier est envoyé via une connexion chiffrée et supprimé dès que le PDF revient.",
    seoTitle: "Convertir Excel en PDF gratuitement, sans inscription",
    seoDescription:
      "Convertir Excel en PDF en ligne et gratuitement. Mise en page, polices et images conservées. Sans inscription ni filigrane ; fichiers supprimés aussitôt.",
    keywords: [
      "convertir excel en pdf",
      "excel en pdf",
      "xlsx en pdf",
      "xls en pdf",
      "tableur en pdf",
      "csv en pdf",
    ],
    howToSteps: [
      {
        title: "Choisissez votre fichier",
        description: "Déposez ou choisissez un fichier XLS, XLSX, ODS ou CSV de 30 MB maximum.",
      },
      {
        title: "Convertissez",
        description: "Cochez Une feuille par page si vous voulez chaque feuille sur une seule page, puis cliquez sur Convertir en PDF.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Le PDF se télécharge automatiquement ; vous pouvez le télécharger à nouveau avec le bouton.",
      },
    ],
    features: [
      {
        title: "Le masqué reste caché",
        description: "Les feuilles et colonnes masquées sont exclues, et la zone d’impression définie dans le classeur est respectée.",
      },
      {
        title: "Une feuille par page",
        description: "Cochez Une feuille par page pour réduire chaque feuille à une seule page, comme le réglage d’impression d’Excel.",
      },
      {
        title: "Fichiers supprimés aussitôt",
        description: "Rien n’est stocké après la conversion.",
      },
      {
        title: "Gratuit",
        description: "Sans inscription, sans filigrane, sans limite quotidienne.",
      },
    ],
    faqs: [
      {
        question: "Mon PDF sera-t-il identique à l’original ?",
        answer:
          "Le plus souvent, oui. Le PDF suit la mise en page enregistrée dans le classeur (format, orientation, marges et sauts de page), et les polices comme Calibri sont remplacées par des polices de même largeur. Les feuilles très larges sont réparties sur plusieurs pages, sauf si vous mettez une feuille par page.",
      },
      {
        question: "Pourquoi ma feuille est-elle répartie sur plusieurs pages ?",
        answer:
          "Le PDF suit les réglages d’impression enregistrés dans le classeur. Pour avoir chaque feuille sur une page, cochez « Une feuille par page » : chaque feuille est réduite pour tenir sur une page, donc les grandes feuilles s’impriment en petit. Les feuilles et colonnes masquées restent exclues dans tous les cas, et la zone d’impression est respectée.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer:
          "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur.",
      },
      {
        question: "Y a-t-il une limite de taille ?",
        answer:
          "Les fichiers peuvent peser jusqu’à 30 MB. Les fichiers très volumineux ou complexes peuvent prendre jusqu’à quelques minutes.",
      },
    ],
  },
  "powerpoint-to-pdf": {
    name: "PowerPoint en PDF",
    shortName: "PPT → PDF",
    tagline: "Convertissez vos présentations PowerPoint en PDF en conservant la mise en page, les polices et les images. Gratuit, sans inscription et sans filigrane.",
    intro:
      "PowerPoint en PDF transforme vos présentations PowerPoint en un PDF qui s’affiche de la même façon sur tous les appareils, prêt à être envoyé par e-mail, imprimé ou déposé sur un portail. Il accepte les formats PPT, PPTX ou ODP. Chaque diapositive devient une page du PDF. La conversion utilise LibreOffice sur notre serveur : votre fichier est envoyé via une connexion chiffrée et supprimé dès que le PDF revient.",
    seoTitle: "Convertir PowerPoint en PDF gratuitement, sans inscription",
    seoDescription:
      "Convertir PowerPoint en PDF en ligne et gratuitement. Mise en page, polices et images conservées. Sans inscription ni filigrane ; fichiers supprimés aussitôt.",
    keywords: [
      "convertir powerpoint en pdf",
      "powerpoint en pdf",
      "ppt en pdf",
      "pptx en pdf",
      "présentation en pdf",
    ],
    howToSteps: [
      {
        title: "Choisissez votre fichier",
        description: "Déposez ou choisissez un fichier PPT, PPTX ou ODP de 30 MB maximum.",
      },
      {
        title: "Convertissez",
        description: "Cliquez sur Convertir en PDF. Chaque diapositive visible devient une page et les diapositives masquées sont ignorées.",
      },
      {
        title: "Téléchargez le PDF",
        description: "Le PDF se télécharge automatiquement ; vous pouvez le télécharger à nouveau avec le bouton.",
      },
    ],
    features: [
      {
        title: "Une diapositive par page",
        description: "Chaque diapositive visible devient une page au format de la présentation ; les diapositives masquées sont exclues.",
      },
      {
        title: "Le texte reste dans ses cadres",
        description: "Les polices Office courantes sont remplacées par des polices de même largeur : titres et puces ne débordent pas de leurs cadres.",
      },
      {
        title: "Fichiers supprimés aussitôt",
        description: "Rien n’est stocké après la conversion.",
      },
      {
        title: "Gratuit",
        description: "Sans inscription, sans filigrane, sans limite quotidienne.",
      },
    ],
    faqs: [
      {
        question: "Mon PDF sera-t-il identique à l’original ?",
        answer:
          "En général, oui. Chaque diapositive devient une page avec ses images, formes et textes à leur place, et les polices Office courantes sont remplacées par des polices de même largeur. Une police rare peut être remplacée par une police proche et couper une ligne autrement : vérifiez le PDF.",
      },
      {
        question: "Les animations et les vidéos sont-elles conservées ?",
        answer:
          "Non. Un PDF affiche chaque diapositive comme une page fixe : animations, transitions et vidéos intégrées sont exclues. Les diapositives masquées aussi.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer:
          "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur.",
      },
      {
        question: "Y a-t-il une limite de taille ?",
        answer:
          "Les fichiers peuvent peser jusqu’à 30 MB. Les fichiers très volumineux ou complexes peuvent prendre jusqu’à quelques minutes.",
      },
    ],
  },
  "pdf-to-word": {
    name: "PDF en Word",
    shortName: "PDF → Word",
    tagline: "Transformez un PDF en document Word modifiable (DOCX). Gratuit, sans inscription.",
    intro:
      "PDF en Word convertit un PDF en fichier DOCX que vous pouvez modifier dans Word, Google Docs ou LibreOffice. Il fonctionne le mieux avec les PDF créés à partir d’un document texte, comme les rapports exportés, les lettres et les formulaires ; le texte, les paragraphes et les images deviennent du contenu modifiable. Les mises en page complexes, comme les magazines, les colonnes et les formulaires, peuvent demander quelques retouches ensuite. Les PDF scannés ne sont que des images de texte : passez-les d’abord dans OCR PDF. La conversion utilise pdf2docx et LibreOffice sur notre serveur, et le fichier est supprimé juste après. Pour les pages numérisées passées par l’OCR, le fichier Word contient leur texte ; les images de ces pages ne sont pas reprises.",
    seoTitle: "PDF en Word – convertir en DOCX modifiable, gratuit",
    seoDescription:
      "PDF en Word en ligne et gratuit : convertissez un PDF en fichier DOCX modifiable. Idéal pour les PDF texte ; fichiers supprimés juste après. Sans inscription.",
    keywords: [
      "pdf en word",
      "convertir pdf en word",
      "pdf en docx",
      "pdf en word modifiable",
      "transformer pdf en word gratuit",
    ],
    howToSteps: [
      {
        title: "Choisissez votre PDF",
        description: "Déposez ou choisissez un PDF de 30 MB maximum.",
      },
      {
        title: "Convertissez",
        description: "Cliquez sur « Convertir en Word ». Le PDF est converti sur notre serveur.",
      },
      {
        title: "Modifiez le document",
        description: "Ouvrez le DOCX téléchargé dans Word, Google Docs ou LibreOffice.",
      },
    ],
    features: [
      {
        title: "Texte modifiable",
        description: "Les paragraphes et les titres deviennent du texte normal et modifiable.",
      },
      {
        title: "Images conservées",
        description: "Les images du PDF sont placées dans le document.",
      },
      {
        title: "Compatible Word et Docs",
        description: "Le DOCX s’ouvre dans Microsoft Word, Google Docs et LibreOffice.",
      },
      {
        title: "Fichiers supprimés aussitôt",
        description: "Rien n’est conservé après la conversion.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi mon document est-il différent du PDF ?",
        answer:
          "Les PDF enregistrent des positions exactes, alors que dans les documents Word le texte s’écoule librement. Les documents simples se convertissent bien ; les colonnes, les zones de texte et les formulaires complexes peuvent demander des ajustements après la conversion.",
      },
      {
        question: "Peut-il convertir un PDF scanné ?",
        answer:
          "Un PDF scanné contient des images de texte, pas du texte. Passez-le d’abord dans OCR PDF, puis convertissez en Word le PDF devenu recherchable. Les photos et les graphiques des pages numérisées sont conservés en tant qu’images ; un petit logo à côté du texte et les signatures manuscrites sont omis.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer:
          "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur.",
      },
      {
        question: "Y a-t-il une limite de taille ?",
        answer:
          "Les fichiers peuvent peser jusqu’à 30 MB. Les fichiers très volumineux ou complexes peuvent prendre jusqu’à quelques minutes.",
      },
    ],
  },
  "pdf-to-excel": {
    name: "PDF en Excel",
    shortName: "PDF → Excel",
    tagline: "Transformez les tableaux d’un PDF en feuille Excel (XLSX), avec les nombres et les dates comme vraies valeurs. Gratuit, sans inscription.",
    intro: "PDF en Excel repère les tableaux d’un PDF et les place dans une feuille XLSX que vous pouvez trier, filtrer et utiliser dans des formules avec Excel, Google Sheets ou LibreOffice. Il gère les tableaux avec des lignes et ceux faits uniquement de texte aligné, comme les relevés bancaires et les rapports, et réunit en un seul un tableau qui continue sur plusieurs pages, sans son en-tête répété. Les nombres, montants et pourcentages deviennent de vrais nombres qui gardent leur présentation, et les dates deviennent de vraies dates quand la colonne indique clairement l’ordre du jour et du mois. Un PDF sans tableau donne une ligne par ligne de texte. Les PDF scannés ne sont que des images de pages : passez-les d’abord dans OCR PDF. La conversion se fait sur notre serveur et le fichier est supprimé juste après.",
    seoTitle: "PDF en Excel – tableaux en XLSX, gratuit",
    seoDescription: "Convertissez les tableaux d’un PDF en fichier Excel XLSX modifiable, gratuitement. Relevés bancaires et rapports, nombres gardés en nombres.",
    keywords: ["pdf en excel", "convertir pdf en excel", "pdf en xlsx", "tableau pdf en excel", "relevé bancaire pdf en excel"],
    howToSteps: [
      { title: "Choisissez votre PDF", description: "Déposez ou choisissez un PDF de 30 Mo maximum." },
      { title: "Convertissez", description: "Cliquez sur Convertir en Excel. Si vous voulez, mettez d’abord chaque tableau sur sa propre feuille." },
      { title: "Utilisez la feuille", description: "Ouvrez le fichier XLSX téléchargé dans Excel, Google Sheets ou LibreOffice." },
    ],
    features: [
      { title: "Vrais nombres et dates", description: "Les montants et pourcentages fonctionnent dans les formules, et les dates peuvent être triées." },
      { title: "Tableaux sur plusieurs pages", description: "Un tableau qui continue sur la page suivante reste un seul tableau, sans l’en-tête répété." },
      { title: "Avec ou sans lignes", description: "Trouve les tableaux avec bordures et ceux faits uniquement de colonnes de texte alignées." },
      { title: "Fichiers supprimés aussitôt", description: "Rien n’est conservé après la conversion." },
    ],
    faqs: [
      { question: "Les nombres fonctionnent-ils dans les formules ?", answer: "Oui. Des montants comme 1 234,56, (45,00) ou 12 % deviennent des nombres avec la même présentation : vous pouvez les additionner et les trier. Les codes avec des zéros devant, comme 0042, et les longs numéros de compte restent du texte, pour ne rien perdre." },
      { question: "Peut-il convertir un PDF scanné ?", answer: "Un PDF scanné contient des images du texte, pas du texte. Passez-le d’abord dans OCR PDF, puis convertissez le PDF interrogeable en Excel." },
      { question: "Que deviennent les dates ?", answer: "Les dates deviennent de vraies dates quand la colonne indique clairement l’ordre : 2025-03-17, ou 17/03/2025 si un jour de la colonne dépasse 12. Une colonne de dates comme 01/02/2025, lisibles de deux façons, reste du texte, pour qu’aucune date ne soit changée par erreur." },
      { question: "Mon fichier est-il envoyé ?", answer: "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur." },
      { question: "Y a-t-il une limite de taille ?", answer: "Les fichiers peuvent peser jusqu’à 30 MB. Les fichiers très volumineux ou complexes peuvent prendre jusqu’à quelques minutes." },
    ],
  },
  "compress-pdf": {
    name: "Compresser PDF",
    shortName: "Compresser PDF",
    tagline: "Réduisez la taille d’un PDF pour l’e-mail et les formulaires d’envoi, avec trois niveaux de qualité ou vos propres réglages. Gratuit, sans inscription.",
    intro:
      "Compresser PDF réduit la taille d’un fichier PDF pour qu’il passe en pièce jointe et respecte les limites de taille des portails de dépôt. Il fonctionne le mieux avec les PDF contenant des photos et des scans, dont les images sont recompressées et réduites ; choisissez « Plus léger » pour l’écran et l’e-mail, « Équilibré » pour la plupart des usages, ou « Haute qualité » pour garder les détails à l’impression. Le résultat indique de combien le fichier a diminué, et si un PDF est déjà compact, vous récupérez l’original plutôt qu’un fichier plus lourd. La compression utilise Ghostscript sur notre serveur, et le fichier est supprimé juste après. Les PDF avec formulaires à remplir conservent leurs champs, mais sont moins réduits. Choisissez Personnalisé pour régler vous-même la résolution et la qualité des images, et cochez Noir et blanc pour passer toutes les couleurs en gris.",
    seoTitle: "Compresser PDF – réduire la taille d’un PDF, gratuit",
    seoDescription:
      "Compresser PDF en ligne et gratuitement, avec trois niveaux de qualité. Affiche le gain obtenu ; fichiers supprimés juste après. Sans inscription.",
    keywords: [
      "compresser pdf",
      "réduire taille pdf",
      "compresser un pdf gratuitement",
      "alléger un pdf",
      "réduire le poids d’un pdf",
      "compresseur pdf",
    ],
    howToSteps: [
      {
        title: "Choisissez votre PDF",
        description: "Déposez ou choisissez un PDF de 30 MB maximum.",
      },
      {
        title: "Choisissez un niveau",
        description: "Plus léger, Équilibré ou Haute qualité. Ou Personnalisé, pour régler vous-même la résolution et la qualité.",
      },
      {
        title: "Compressez et téléchargez",
        description: "Comparez la taille avant et après, puis enregistrez le PDF allégé.",
      },
    ],
    features: [
      {
        title: "Trois niveaux de qualité",
        description: "Des fichiers adaptés à l’e-mail aux documents de qualité impression.",
      },
      {
        title: "Jamais plus lourd",
        description: "Si un PDF ne peut pas être réduit, vous récupérez l’original.",
      },
      {
        title: "Une vraie compression",
        description: "Les images sont recompressées et les contenus en double fusionnés, ce que les outils dans le navigateur ne savent pas faire.",
      },
      {
        title: "Fichiers supprimés aussitôt",
        description: "Rien n’est conservé après la compression.",
      },
    ],
    faqs: [
      {
        question: "De combien mon PDF sera-t-il réduit ?",
        answer:
          "Cela dépend du contenu. Les scans et les PDF riches en photos diminuent souvent de 50 à 90 %. Les PDF contenant uniquement du texte sont déjà légers et peuvent à peine changer.",
      },
      {
        question: "Le texte restera-t-il net ?",
        answer:
          "Oui. Le texte et les graphiques vectoriels restent tels quels ; seules les images sont recompressées.",
      },
      {
        question: "Mon PDF doit rester sous une taille précise. Que faire ?",
        answer:
          "Essayez d’abord Plus léger. S’il reste trop lourd, choisissez Personnalisé avec une résolution et une qualité plus basses, ou cochez Noir et blanc. Vous pouvez aussi découper le PDF avec Diviser PDF et compresser chaque partie.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer:
          "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur.",
      },
      {
        question: "Y a-t-il une limite de taille ?",
        answer:
          "Les fichiers peuvent peser jusqu’à 30 MB. Les fichiers très volumineux ou complexes peuvent prendre jusqu’à quelques minutes.",
      },
    ],
  },
  "protect-pdf": {
    name: "Protéger PDF",
    shortName: "Protéger PDF",
    tagline: "Ajoutez un mot de passe à un PDF avec un chiffrement AES-256. Gratuit, sans inscription.",
    intro:
      "Protéger PDF verrouille un PDF avec un mot de passe : impossible de l’ouvrir sans lui. Utilisez-le avant d’envoyer par e-mail des relevés bancaires, des fiches de paie, des pièces d’identité ou des contrats. Le PDF est chiffré en AES-256, le chiffrement le plus robuste pris en charge par les lecteurs PDF, et s’ouvre normalement dans Acrobat, les navigateurs et les applis mobiles une fois le mot de passe saisi. Choisissez un mot de passe d’au moins six caractères et conservez-le en lieu sûr : personne ne peut le récupérer. Le chiffrement est effectué avec qpdf sur notre serveur ; le fichier et le mot de passe sont supprimés juste après. Vous pouvez aussi empêcher l’impression, la copie ou la modification.",
    seoTitle: "Protéger un PDF par mot de passe – AES-256, gratuit",
    seoDescription:
      "Protéger un PDF par mot de passe en ligne et gratuitement, avec un chiffrement AES-256. Fichier et mot de passe supprimés juste après. Sans inscription.",
    keywords: [
      "protéger pdf",
      "protéger un pdf par mot de passe",
      "chiffrer pdf",
      "verrouiller pdf",
      "mettre un mot de passe sur un pdf",
    ],
    howToSteps: [
      {
        title: "Choisissez votre PDF",
        description: "Déposez ou choisissez un PDF de 30 MB maximum.",
      },
      {
        title: "Définissez un mot de passe",
        description: "Saisissez-le deux fois ; utilisez au moins six caractères.",
      },
      {
        title: "Protégez et téléchargez",
        description: "Enregistrez le PDF verrouillé et gardez le mot de passe en lieu sûr.",
      },
    ],
    features: [
      {
        title: "Chiffrement AES-256",
        description: "Le chiffrement PDF le plus robuste, pris en charge par tous les lecteurs récents.",
      },
      {
        title: "S’ouvre partout",
        description: "Acrobat, les navigateurs et les applis mobiles demandent le mot de passe.",
      },
      {
        title: "Mot de passe jamais stocké",
        description: "Il sert une seule fois à chiffrer le fichier, puis il est effacé.",
      },
      {
        title: "Gratuit",
        description: "Sans inscription et sans filigrane.",
      },
    ],
    faqs: [
      {
        question: "Et si j’oublie le mot de passe ?",
        answer:
          "Il ne peut pas être récupéré, ni par nous ni par personne. Gardez une copie de l’original non protégé, ou conservez le mot de passe en lieu sûr.",
      },
      {
        question: "Puis-je retirer le mot de passe plus tard ?",
        answer:
          "Oui. Utilisez Déverrouiller PDF avec le bon mot de passe.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer:
          "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur.",
      },
      {
        question: "Y a-t-il une limite de taille ?",
        answer:
          "Les fichiers peuvent peser jusqu’à 30 MB. Les fichiers très volumineux ou complexes peuvent prendre jusqu’à quelques minutes.",
      },
    ],
  },
  "unlock-pdf": {
    name: "Déverrouiller PDF",
    shortName: "Déverrouiller PDF",
    tagline: "Retirez le mot de passe d’un PDF que vous pouvez ouvrir, pour qu’il ne le demande plus. Gratuit, sans inscription.",
    intro:
      "Déverrouiller PDF retire le mot de passe d’un PDF quand vous le connaissez : le fichier s’ouvre alors sans le demander à chaque fois et peut être modifié, fusionné ou signé avec les autres outils de ce site. Il supprime aussi les restrictions d’impression et de copie que comportent certains PDF. Vous devez saisir le bon mot de passe : cet outil ne devine pas et ne casse pas les mots de passe. Le déverrouillage est effectué avec qpdf sur notre serveur ; le fichier et le mot de passe sont supprimés juste après.",
    seoTitle: "Déverrouiller PDF – supprimer le mot de passe, gratuit",
    seoDescription:
      "Déverrouiller PDF en ligne et gratuitement : retirez le mot de passe d’un PDF que vous pouvez ouvrir. Fichier et mot de passe supprimés juste après.",
    keywords: [
      "déverrouiller pdf",
      "supprimer mot de passe pdf",
      "enlever mot de passe pdf",
      "déprotéger pdf",
      "décrypter pdf",
    ],
    howToSteps: [
      {
        title: "Choisissez votre PDF",
        description: "Déposez ou choisissez le PDF protégé.",
      },
      {
        title: "Saisissez le mot de passe",
        description: "Tapez le mot de passe qui ouvre le PDF.",
      },
      {
        title: "Déverrouillez et téléchargez",
        description: "Enregistrez une copie sans mot de passe.",
      },
    ],
    features: [
      {
        title: "Fini les demandes de mot de passe",
        description: "La copie déverrouillée s’ouvre directement.",
      },
      {
        title: "Modifiez-le ici",
        description: "Fusionnez, signez ou organisez le PDF déverrouillé avec les autres outils.",
      },
      {
        title: "Restrictions levées",
        description: "Les limites d’impression et de copie sont aussi supprimées.",
      },
      {
        title: "Mot de passe jamais stocké",
        description: "Il sert une seule fois, puis il est effacé avec le fichier.",
      },
    ],
    faqs: [
      {
        question: "Peut-il déverrouiller un PDF si je ne connais pas le mot de passe ?",
        answer:
          "Non. Il vous faut le mot de passe qui ouvre le fichier. Cet outil ne devine pas et ne casse pas les mots de passe. Si le PDF s’ouvre sans mot de passe et bloque seulement l’impression ou la copie, laissez le mot de passe vide : ces restrictions sont supprimées.",
      },
      {
        question: "Pourquoi le mot de passe est-il indiqué comme incorrect ?",
        answer:
          "Vérifiez les majuscules et les espaces. Les relevés bancaires utilisent souvent une combinaison, par exemple une partie de votre nom et votre date de naissance ; l’expéditeur explique généralement le format.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer:
          "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur.",
      },
      {
        question: "Y a-t-il une limite de taille ?",
        answer:
          "Les fichiers peuvent peser jusqu’à 30 MB. Les fichiers très volumineux ou complexes peuvent prendre jusqu’à quelques minutes.",
      },
    ],
  },
  "ocr-pdf": {
    name: "OCR PDF",
    shortName: "OCR PDF",
    tagline: "Rendez un PDF scanné recherchable et sélectionnable grâce à la reconnaissance de texte. Gratuit, sans inscription.",
    intro:
      "OCR PDF reconnaît le texte d’un PDF scanné et l’ajoute sous forme de couche invisible : vous pouvez rechercher, sélectionner et copier le texte, tandis que les pages restent exactement les mêmes. C’est utile pour les contrats, reçus, livres et anciens documents scannés. Choisissez la langue du document pour de meilleurs résultats ; les pages qui contiennent déjà du texte restent telles quelles. La reconnaissance utilise Tesseract et OCRmyPDF sur notre serveur, et le fichier est supprimé juste après. Les pages numérisées inclinées, comme la photo d’une feuille prise au téléphone, sont d’abord redressées (jusqu’à 15°), ce qui rend le texte bien plus exact ; décochez Redresser les pages inclinées pour garder chaque page telle quelle.",
    seoTitle: "OCR PDF – rendre un PDF scanné recherchable, gratuit",
    seoDescription:
      "OCR PDF en ligne et gratuit : rendez vos PDF scannés recherchables et copiables. 19 langues reconnues ; fichiers supprimés juste après le traitement.",
    keywords: [
      "ocr pdf",
      "pdf recherchable",
      "pdf scanné en texte",
      "ocr pdf en ligne",
      "rendre un pdf recherchable",
      "reconnaissance de texte pdf",
    ],
    howToSteps: [
      {
        title: "Choisissez votre PDF scanné",
        description: "Déposez ou choisissez un PDF de 30 MB maximum.",
      },
      {
        title: "Choisissez la langue",
        description: "Sélectionnez la langue dans laquelle le document est rédigé, ou deux s’il les mélange.",
      },
      {
        title: "Rendez-le recherchable",
        description: "Téléchargez le PDF avec un texte sélectionnable et recherchable.",
      },
    ],
    features: [
      {
        title: "Aspect identique",
        description: "La couche de texte est invisible ; le scan reste inchangé.",
      },
      {
        title: "19 langues",
        description: "Anglais, allemand, espagnol, français, portugais, italien, néerlandais, polonais, russe, ukrainien, japonais, coréen, chinois (simplifié et traditionnel), thaï, hindi, vietnamien, indonésien et turc. Deux à la fois pour les pages qui les mélangent.",
      },
      {
        title: "Ignore les pages texte",
        description: "Les pages qui contiennent déjà du texte ne sont pas retraitées.",
      },
      {
        title: "Fichiers supprimés aussitôt",
        description: "Rien n’est conservé après la reconnaissance.",
      },
    ],
    faqs: [
      {
        question: "Quelle est sa précision ?",
        answer:
          "Des numérisations nettes à 300 ppp donnent de très bons résultats, et les pages inclinées jusqu’à 15° sont d’abord redressées. L’écriture manuscrite, les photos en basse résolution et les polices inhabituelles sont moins bien reconnues.",
      },
      {
        question: "Puis-je convertir le résultat en Word ?",
        answer:
          "Oui. Une fois le PDF recherchable, PDF en Word peut transformer son texte en document modifiable.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer:
          "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur.",
      },
      {
        question: "Y a-t-il une limite de taille ?",
        answer:
          "Les fichiers peuvent peser jusqu’à 30 MB. Les fichiers très volumineux ou complexes peuvent prendre jusqu’à quelques minutes.",
      },
    ],
  },
  "pdf-to-pdfa": {
    name: "PDF en PDF/A",
    shortName: "PDF → PDF/A",
    tagline: "Convertissez un PDF en PDF/A pour l’archivage à long terme et les portails officiels. Gratuit, sans inscription.",
    intro:
      "PDF en PDF/A convertit un PDF au format PDF/A-2b, la version d’archivage du PDF qui intègre les polices et les informations de couleur pour que le document reste identique dans des décennies. Certains tribunaux, portails fiscaux, universités et sites administratifs n’acceptent que des dépôts au format PDF/A. La conversion utilise OCRmyPDF et Ghostscript sur notre serveur, et le fichier est supprimé juste après. Les liens et la plupart des champs à remplir sont conservés ; ceux qui ne peuvent pas respecter la norme, comme les champs masqués ou les signatures, deviennent du contenu fixe de la page. Vous pouvez aussi choisir PDF/A-1b ou PDF/A-3b.",
    seoTitle: "Convertir PDF en PDF/A – PDF/A-2b, gratuit",
    seoDescription:
      "Convertir un PDF en PDF/A-2b en ligne et gratuitement, pour l’archivage et les portails officiels. Fichiers supprimés juste après. Sans inscription.",
    keywords: [
      "pdf en pdf/a",
      "convertir pdf en pdf/a",
      "convertisseur pdf/a",
      "pdf/a-2b",
      "archiver pdf",
    ],
    howToSteps: [
      {
        title: "Choisissez votre PDF",
        description: "Déposez ou choisissez un PDF de 30 MB maximum.",
      },
      {
        title: "Convertissez",
        description: "Cliquez sur « Convertir en PDF/A ».",
      },
      {
        title: "Téléchargez",
        description: "Déposez le fichier PDF/A là où il est demandé.",
      },
    ],
    features: [
      {
        title: "PDF/A-2b",
        description: "La norme d’archivage largement acceptée.",
      },
      {
        title: "Polices intégrées",
        description: "Le texte s’affiche de la même façon sur tous les ordinateurs.",
      },
      {
        title: "Aspect inchangé",
        description: "Les pages conservent leur contenu et leur mise en page.",
      },
      {
        title: "Fichiers supprimés aussitôt",
        description: "Rien n’est conservé après la conversion.",
      },
    ],
    faqs: [
      {
        question: "Quelle version de PDF/A vais-je obtenir ?",
        answer:
          "PDF/A-2b par défaut, accepté par la plupart des portails. Si un portail ou un service d’archives demande PDF/A-1b ou PDF/A-3b, choisissez ce niveau avant de convertir.",
      },
      {
        question: "Pourquoi le fichier PDF/A est-il plus lourd ?",
        answer:
          "Le PDF/A doit intégrer chaque police et chaque profil de couleur pour que le document reste lisible de façon autonome, ce qui augmente la taille.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer:
          "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur.",
      },
      {
        question: "Y a-t-il une limite de taille ?",
        answer:
          "Les fichiers peuvent peser jusqu’à 30 MB. Les fichiers très volumineux ou complexes peuvent prendre jusqu’à quelques minutes.",
      },
    ],
  },
  "repair-pdf": {
    name: "Réparer PDF",
    shortName: "Réparer PDF",
    tagline: "Réparez un PDF endommagé qui ne s’ouvre pas ou affiche des erreurs. Gratuit, sans inscription.",
    intro:
      "Réparer PDF reconstruit la structure interne d’un PDF endommagé, celui qui ne s’ouvre pas, affiche une erreur ou s’ouvre avec des pages manquantes après un téléchargement interrompu ou un export défectueux. Il réécrit le fichier pour que les lecteurs PDF puissent de nouveau le lire, et récupère ce qui peut l’être. Les fichiers très corrompus ne peuvent pas toujours être sauvés. La réparation est effectuée sur notre serveur avec qpdf, et avec MuPDF pour les fichiers que qpdf ne peut pas lire, et le fichier est supprimé juste après.",
    seoTitle: "Réparer PDF – récupérer un fichier PDF endommagé, gratuit",
    seoDescription:
      "Réparer PDF en ligne et gratuitement : corrigez les fichiers PDF endommagés ou corrompus qui ne s’ouvrent pas. Fichiers supprimés juste après.",
    keywords: [
      "réparer pdf",
      "réparer un pdf corrompu",
      "réparer pdf en ligne",
      "pdf endommagé",
      "pdf ne s’ouvre pas",
    ],
    howToSteps: [
      {
        title: "Choisissez le PDF endommagé",
        description: "Déposez ou choisissez le PDF qui ne s’ouvre pas correctement.",
      },
      {
        title: "Réparez",
        description: "Cliquez sur « Réparer PDF » pour reconstruire sa structure.",
      },
      {
        title: "Téléchargez",
        description: "Ouvrez la copie réparée dans votre lecteur PDF.",
      },
    ],
    features: [
      {
        title: "Reconstruit la structure",
        description: "Corrige les tables de références croisées et la structure de fichier défectueuses.",
      },
      {
        title: "Garde ce qui peut l’être",
        description: "Les pages et contenus lisibles sont conservés.",
      },
      {
        title: "Rapide",
        description: "La plupart des fichiers sont réparés en quelques secondes.",
      },
      {
        title: "Fichiers supprimés aussitôt",
        description: "Rien n’est conservé après la réparation.",
      },
    ],
    faqs: [
      {
        question: "Tous les PDF peuvent-ils être réparés ?",
        answer:
          "Non. Si des parties du fichier manquent ou ont été écrasées, elles ne peuvent pas être récupérées. Si possible, téléchargez ou exportez à nouveau l’original.",
      },
      {
        question: "Pourquoi l’outil indique-t-il que le fichier n’est pas un PDF ?",
        answer:
          "Le fichier ne commence pas du tout comme un PDF : il s’agit peut-être d’un autre type de fichier, ou il est endommagé au point d’être irréparable.",
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer:
          "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur.",
      },
      {
        question: "Y a-t-il une limite de taille ?",
        answer:
          "Les fichiers peuvent peser jusqu’à 30 MB. Les fichiers très volumineux ou complexes peuvent prendre jusqu’à quelques minutes.",
      },
    ],
  },
  // PDF utilities
"pdf-to-text": {
    "name": "PDF en texte",
    "shortName": "PDF en texte",
    "tagline": "Récupérez le texte d’un PDF dans un simple fichier .txt, page par page, prêt à copier ou à modifier. Gratuit, et tout se fait sur votre appareil.",
    "intro": "PDF en texte extrait le texte d’un PDF pour que vous puissiez le copier, y faire des recherches, le modifier ou le coller ailleurs, sans copier page par page. Les lignes et les paragraphes sont conservés, et chaque page peut être signalée pour savoir d’où vient le texte. Choisissez toutes les pages ou seulement certaines, puis copiez le texte ou téléchargez-le en fichier .txt. Cela fonctionne avec les PDF qui contiennent du vrai texte, comme les documents enregistrés depuis Word ou un site web ; pour les pages scannées, utilisez OCR PDF. Tout se passe dans votre navigateur.",
    "seoTitle": "PDF en texte – Copier ou enregistrer en TXT, gratuit",
    "seoDescription": "Extrayez le texte d’un PDF dans votre navigateur et enregistrez-le en fichier .txt ou copiez-le. Choix des pages, paragraphes conservés. Gratuit, sans envoi.",
    "keywords": [
      "pdf en texte",
      "pdf en txt",
      "extraire texte pdf",
      "copier texte pdf",
      "extracteur de texte pdf"
    ],
    "howToSteps": [
      {
        "title": "Ouvrez votre PDF",
        "description": "Déposez ou choisissez un PDF ; son texte est lu tout de suite."
      },
      {
        "title": "Choisissez les pages",
        "description": "Toutes les pages, ou une plage comme 1-3, 5. Indiquez le début des pages si vous le souhaitez."
      },
      {
        "title": "Copiez ou téléchargez",
        "description": "Copiez le texte, ou enregistrez-le en fichier .txt."
      }
    ],
    "features": [
      {
        "title": "Paragraphes conservés",
        "description": "Les retours à la ligne et les espaces entre paragraphes suivent la page."
      },
      {
        "title": "Page par page",
        "description": "Indiquez le début de chaque page, ou ne prenez que certaines pages."
      },
      {
        "title": "Toutes les langues",
        "description": "Le texte, quelle que soit l’écriture utilisée dans le PDF, ressort tel quel."
      },
      {
        "title": "Privé",
        "description": "Le PDF est traité dans votre navigateur et n’est jamais envoyé."
      }
    ],
    "faqs": [
      {
        "question": "Pourquoi aucun texte n’est-il trouvé ?",
        "answer": "Le PDF est probablement un scan : des images de pages sans texte à l’intérieur. OCR PDF lit le texte à partir des images."
      },
      {
        "question": "La mise en page est-elle conservée ?",
        "answer": "Les mots et leur ordre, oui ; la mise en forme, non. Les PDF enregistrent le texte selon sa position, donc des colonnes côte à côte peuvent être lues en travers et les tableaux ressortent sous forme de lignes de texte."
      },
      {
        "question": "Puis-je obtenir du Markdown à la place ?",
        "answer": "Oui. Passez le format sur Markdown, ou utilisez PDF en Markdown, qui reconnaît aussi les titres et les listes."
      },
      {
        "question": "Mon PDF est-il envoyé ?",
        "answer": "Non. Tout se passe dans votre navigateur, donc le document reste sur votre appareil."
      }
    ]
  },
  "pdf-to-markdown": {
    "name": "PDF en Markdown",
    "shortName": "PDF en Markdown",
    "tagline": "Transformez un PDF en Markdown avec titres et listes, pour vos notes, wikis et outils d’IA. Gratuit, et tout se fait sur votre appareil.",
    "intro": "PDF en Markdown convertit le texte d’un PDF en Markdown : le texte plus grand devient des titres, les lignes à puces et numérotées deviennent des listes, les lignes coupées sont réunies en paragraphes, et les mots coupés par un trait d’union sont recollés. Le résultat est prêt pour des applications de notes comme Obsidian et Notion, pour des wikis et de la documentation, ou à coller dans un assistant IA. Choisissez les pages, copiez le Markdown ou téléchargez-le en fichier .md. Tout se passe dans votre navigateur.",
    "seoTitle": "Convertir PDF en Markdown – Titres et listes, gratuit",
    "seoDescription": "Convertissez un PDF en Markdown dans votre navigateur : titres d’après le texte plus grand, listes, paragraphes réunis. Pour notes, wikis et IA. Gratuit.",
    "keywords": [
      "pdf en markdown",
      "convertir pdf en markdown",
      "pdf en md",
      "convertisseur pdf markdown",
      "pdf vers obsidian"
    ],
    "howToSteps": [
      {
        "title": "Ouvrez votre PDF",
        "description": "Déposez ou choisissez un PDF qui contient du texte."
      },
      {
        "title": "Vérifiez le Markdown",
        "description": "Les titres et les listes sont reconnus ; choisissez les pages dont vous avez besoin."
      },
      {
        "title": "Copiez ou téléchargez",
        "description": "Copiez le Markdown, ou enregistrez-le en fichier .md."
      }
    ],
    "features": [
      {
        "title": "Titres reconnus",
        "description": "Le texte plus grand que le corps devient des titres # du bon niveau."
      },
      {
        "title": "Listes et paragraphes",
        "description": "Les puces deviennent des listes, et les lignes coupées des paragraphes entiers."
      },
      {
        "title": "Idéal pour les outils d’IA",
        "description": "Un Markdown propre est facile à lire pour les assistants et les applications de notes."
      },
      {
        "title": "Privé",
        "description": "Le PDF est traité dans votre navigateur et n’est jamais envoyé."
      }
    ],
    "faqs": [
      {
        "question": "Les tableaux sont-ils convertis ?",
        "answer": "Non. Les cellules des tableaux ressortent sous forme de lignes de texte ; remettez-les en forme à la main si vous avez besoin d’un tableau Markdown."
      },
      {
        "question": "Pourquoi aucun texte n’est-il trouvé ?",
        "answer": "Le PDF est probablement un scan : des images de pages sans texte à l’intérieur. OCR PDF lit le texte à partir des images."
      },
      {
        "question": "La mise en page est-elle conservée ?",
        "answer": "Les mots et leur ordre, oui ; la mise en forme, non. Les PDF enregistrent le texte selon sa position, donc des colonnes côte à côte peuvent être lues en travers et les tableaux ressortent sous forme de lignes de texte."
      },
      {
        "question": "Mon PDF est-il envoyé ?",
        "answer": "Non. Tout se passe dans votre navigateur, donc le document reste sur votre appareil."
      }
    ]
  },
  "text-to-pdf": {
    "name": "Texte en PDF",
    "shortName": "Texte en PDF",
    "tagline": "Transformez du texte brut ou un fichier .txt en PDF propre, avec votre police, votre taille et vos marges. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Texte en PDF transforme des notes, des journaux, des listes ou n’importe quel texte brut en un PDF soigné qui s’affiche de la même façon sur tous les appareils. Saisissez ou collez le texte, ou ouvrez un fichier .txt, puis choisissez A4 ou Letter, une police sans empattement, à empattement ou de type machine à écrire, la taille du texte et les marges. Les longues lignes sont renvoyées proprement à la ligne, les retours à la ligne sont conservés et les pages peuvent être numérotées. L’aperçu montre le PDF exactement tel qu’il sera enregistré, et son texte reste recherchable. Tout se passe dans votre navigateur.",
    "seoTitle": "Convertir texte en PDF – TXT en PDF, gratuit",
    "seoDescription": "Convertissez du texte ou un fichier .txt en PDF dans le navigateur. Police, taille, marges et numéros de page au choix ; aperçu en direct. Gratuit, sans envoi.",
    "keywords": [
      "texte en pdf",
      "txt en pdf",
      "convertir texte en pdf",
      "bloc-notes en pdf",
      "convertir fichier txt en pdf"
    ],
    "howToSteps": [
      {
        "title": "Ajoutez votre texte",
        "description": "Saisissez-le, collez-le ou ouvrez un fichier .txt."
      },
      {
        "title": "Choisissez l’apparence",
        "description": "Format de page, police, taille du texte, marges et numéros de page."
      },
      {
        "title": "Téléchargez le PDF",
        "description": "Vérifiez l’aperçu et enregistrez-le."
      }
    ],
    "features": [
      {
        "title": "Aperçu en direct",
        "description": "Voyez chaque page telle qu’elle sera enregistrée avant de télécharger."
      },
      {
        "title": "Texte recherchable",
        "description": "Le PDF contient du vrai texte, pas une image de celui-ci."
      },
      {
        "title": "De nombreuses langues",
        "description": "Le texte latin, grec, cyrillique, japonais et coréen est écrit avec des polices qui le prennent en charge."
      },
      {
        "title": "Privé",
        "description": "Le PDF est traité dans votre navigateur et n’est jamais envoyé."
      }
    ],
    "faqs": [
      {
        "question": "Les tabulations et les espaces sont-ils conservés ?",
        "answer": "Les retours à la ligne et les espaces en début de ligne sont conservés ; les tabulations deviennent quatre espaces."
      },
      {
        "question": "Puis-je mettre le texte en forme ?",
        "answer": "Pour des titres, du texte en gras et des listes, utilisez Markdown en PDF."
      },
      {
        "question": "Y a-t-il une limite de taille ?",
        "answer": "Pas de limite fixe ; les textes très longs prennent simplement quelques secondes de plus."
      },
      {
        "question": "Mon PDF est-il envoyé ?",
        "answer": "Non. Tout se passe dans votre navigateur, donc le document reste sur votre appareil."
      }
    ]
  },
  "markdown-to-pdf": {
    "name": "Markdown en PDF",
    "shortName": "Markdown en PDF",
    "tagline": "Transformez du Markdown en PDF mis en forme, avec titres, listes, code et liens fonctionnels. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Markdown en PDF transforme les fichiers README, les notes et la documentation écrits en Markdown en un PDF bien mis en forme, à partager ou à imprimer. Les titres, le texte en gras et en italique, le code en ligne, les listes, les citations, les blocs de code, les séparateurs horizontaux et les liens sont mis en page, et les liens restent cliquables dans le PDF. Collez votre Markdown ou ouvrez un fichier .md, choisissez le format de page, la police et les marges, et vérifiez l’aperçu en direct avant de télécharger. Tout se passe dans votre navigateur.",
    "seoTitle": "Convertir Markdown en PDF – Aperçu en direct, gratuit",
    "seoDescription": "Convertissez du Markdown en PDF dans votre navigateur : titres, listes, blocs de code et liens cliquables, avec aperçu en direct. Gratuit, sans envoi.",
    "keywords": [
      "markdown en pdf",
      "md en pdf",
      "convertir markdown en pdf",
      "readme en pdf",
      "convertisseur markdown pdf"
    ],
    "howToSteps": [
      {
        "title": "Ajoutez votre Markdown",
        "description": "Collez-le ou ouvrez un fichier .md."
      },
      {
        "title": "Choisissez l’apparence",
        "description": "Format de page, police, taille du texte, marges et numéros de page."
      },
      {
        "title": "Téléchargez le PDF",
        "description": "Vérifiez l’aperçu et enregistrez-le."
      }
    ],
    "features": [
      {
        "title": "Mise en forme conservée",
        "description": "Titres, gras, italique, code, listes, citations et séparateurs."
      },
      {
        "title": "Liens cliquables",
        "description": "Les liens de votre Markdown fonctionnent dans le PDF."
      },
      {
        "title": "Aperçu en direct",
        "description": "Voyez les pages avant de télécharger."
      },
      {
        "title": "Privé",
        "description": "Le PDF est traité dans votre navigateur et n’est jamais envoyé."
      }
    ],
    "faqs": [
      {
        "question": "Les tableaux et les images sont-ils pris en charge ?",
        "answer": "Pas encore. Les tableaux et les images du Markdown apparaissent sous forme de texte ; les titres, les listes, le code et les liens sont mis en page."
      },
      {
        "question": "Quel Markdown est suivi ?",
        "answer": "La syntaxe courante utilisée par GitHub et la plupart des éditeurs : # titres, **gras**, *italique*, `code`, listes, > citations, blocs de code ``` et [liens](…)."
      },
      {
        "question": "Le texte est-il recherchable ?",
        "answer": "Oui. Le PDF contient du vrai texte : il peut être sélectionné, recherché et copié."
      },
      {
        "question": "Mon PDF est-il envoyé ?",
        "answer": "Non. Tout se passe dans votre navigateur, donc le document reste sur votre appareil."
      }
    ]
  },
  "extract-images-from-pdf": {
    "name": "Extraire les images d’un PDF",
    "shortName": "Extraire images",
    "tagline": "Enregistrez toutes les images d’un PDF dans leur propre résolution, en PNG ou JPG, dans un seul ZIP. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Extraire les images d’un PDF trouve les photos, logos et illustrations intégrés à un PDF et les enregistre dans la résolution où ils sont stockés, plutôt qu’en capture d’écran de la page. Chaque image est affichée avec sa taille et les pages où elle apparaît ; une image utilisée sur plusieurs pages, comme un logo, n’est listée qu’une fois. Regardez-les en grand, décochez celles dont vous n’avez pas besoin, et téléchargez-les en PNG sans perte ou en JPG plus légers, réunis dans un seul ZIP. Tout se passe dans votre navigateur.",
    "seoTitle": "Extraire les images d’un PDF – Résolution d’origine, gratuit",
    "seoDescription": "Enregistrez les images d’un PDF dans leur résolution d’origine, dans votre navigateur. Aperçu, sélection, PNG ou JPG dans un ZIP. Gratuit, sans envoi.",
    "keywords": [
      "extraire images pdf",
      "extracteur d’images pdf",
      "enregistrer images d’un pdf",
      "récupérer les photos d’un pdf",
      "exporter images pdf"
    ],
    "howToSteps": [
      {
        "title": "Ouvrez votre PDF",
        "description": "Ses pages sont analysées à la recherche d’images."
      },
      {
        "title": "Choisissez les images",
        "description": "Regardez-les en grand et décochez celles que vous ne voulez pas."
      },
      {
        "title": "Téléchargez-les",
        "description": "Enregistrez des fichiers PNG ou JPG, réunis dans un seul ZIP."
      }
    ],
    "features": [
      {
        "title": "Résolution d’origine",
        "description": "Les images ressortent à la taille stockée dans le PDF, pas en capture d’écran."
      },
      {
        "title": "Chaque image une fois",
        "description": "Un logo répété sur chaque page n’est listé qu’une fois, avec ses pages."
      },
      {
        "title": "Sans le superflu",
        "description": "Les toutes petites images comme les icônes et les lignes peuvent être écartées."
      },
      {
        "title": "Privé",
        "description": "Le PDF est traité dans votre navigateur et n’est jamais envoyé."
      }
    ],
    "faqs": [
      {
        "question": "Pourquoi une image manque-t-elle ?",
        "answer": "Certains PDF dessinent les graphiques avec des traits et des formes plutôt qu’avec des images, et ceux-ci ne peuvent pas être extraits comme images. Pour enregistrer l’aspect d’une page, utilisez PDF en JPG."
      },
      {
        "question": "PNG ou JPG ?",
        "answer": "Le PNG conserve chaque pixel à l’identique ; le JPG donne des fichiers bien plus légers pour les photos."
      },
      {
        "question": "Est-ce que je récupère les fichiers d’origine ?",
        "answer": "Vous obtenez les données d’image stockées dans le PDF, décodées dans leur résolution. Le format et le nom du fichier d’origine ne sont pas conservés dans un PDF."
      },
      {
        "question": "Mon PDF est-il envoyé ?",
        "answer": "Non. Tout se passe dans votre navigateur, donc le document reste sur votre appareil."
      }
    ]
  },
  "delete-blank-pages-pdf": {
    "name": "Supprimer les pages blanches d’un PDF",
    "shortName": "Supprimer pages blanches",
    "tagline": "Trouvez les pages vides d’un PDF scanné et supprimez-les après une vérification rapide. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Le scan recto verso laisse des versos blancs dans vos PDF. Supprimer les pages blanches examine chaque page, coche celles qui sont vides et vous laisse vérifier avant que quoi que ce soit ne soit supprimé : affichez n’importe quelle page en grand, décochez une page que vous voulez garder ou cochez-en une vous-même. Les pages blanches scannées sont rarement d’un blanc pur : un curseur de sensibilité détermine donc combien de grain du papier, de transparence légère ou un numéro de page isolé comptent encore comme blanc. Téléchargez ensuite le PDF sans ces pages. Tout se passe dans votre navigateur.",
    "seoTitle": "Supprimer les pages blanches d’un PDF – Automatique, gratuit",
    "seoDescription": "Trouvez et supprimez les pages blanches de PDF scannés dans votre navigateur. Détection automatique, sensibilité réglable, vérification avant. Gratuit.",
    "keywords": [
      "supprimer pages blanches pdf",
      "enlever pages blanches pdf",
      "supprimer pages vides pdf",
      "retirer pages blanches pdf",
      "pdf supprimer page vide"
    ],
    "howToSteps": [
      {
        "title": "Ouvrez votre PDF",
        "description": "Le contenu de chaque page est vérifié."
      },
      {
        "title": "Vérifiez les pages cochées",
        "description": "Les pages blanches sont cochées ; ajustez la sensibilité ou cochez et décochez des pages."
      },
      {
        "title": "Téléchargez",
        "description": "Enregistrez le PDF sans les pages cochées."
      }
    ],
    "features": [
      {
        "title": "Détection automatique",
        "description": "Les pages vides sont trouvées et cochées pour vous."
      },
      {
        "title": "Sensibilité réglable",
        "description": "Décidez si les pages presque vides comptent comme blanches."
      },
      {
        "title": "Vérification avant suppression",
        "description": "Ouvrez n’importe quelle page en grand avant qu’elle soit supprimée."
      },
      {
        "title": "Privé",
        "description": "Le PDF est traité dans votre navigateur et n’est jamais envoyé."
      }
    ],
    "faqs": [
      {
        "question": "Les pages avec un peu d’écriture seront-elles supprimées ?",
        "answer": "Avec le réglage par défaut, les pages contenant une ligne de texte sont conservées. Augmentez la sensibilité pour supprimer aussi les pages avec seulement un numéro de page ou de légères marques."
      },
      {
        "question": "Pourquoi une page blanche n’est-elle pas cochée ?",
        "answer": "Le bruit du scanner, un bord sombre ou la transparence du verso peuvent ressembler à du contenu. Augmentez la sensibilité ou cochez-la vous-même."
      },
      {
        "question": "Le reste du PDF est-il modifié ?",
        "answer": "Non. Les autres pages sont copiées telles quelles."
      },
      {
        "question": "Mon PDF est-il envoyé ?",
        "answer": "Non. Tout se passe dans votre navigateur, donc le document reste sur votre appareil."
      }
    ]
  },
  "compare-pdf": {
    "name": "Comparer des PDF",
    "shortName": "Comparer PDF",
    "tagline": "Voyez ce qui a changé entre deux versions d’un PDF : le texte mot à mot, et chaque page pixel par pixel. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Comparer des PDF montre les différences entre deux versions d’un document, comme un contrat avant et après modifications, ou deux brouillons d’un rapport. La vue texte liste chaque mot supprimé et ajouté, avec seulement les passages modifiés si vous le souhaitez, et le nombre de modifications. La vue visuelle place les pages côte à côte et surligne chaque différence en magenta, pour repérer aussi les changements dans les images, la mise en page et les signatures. Téléchargez les modifications sous forme de rapport texte. Tout se passe dans votre navigateur.",
    "seoTitle": "Comparer des PDF en ligne – Trouver les différences, gratuit",
    "seoDescription": "Comparez deux PDF dans votre navigateur : mots modifiés surlignés, et pages comparées pixel par pixel. Gratuit, privé, rien n’est envoyé.",
    "keywords": [
      "comparer pdf",
      "comparer deux fichiers pdf",
      "différence entre deux pdf",
      "trouver les différences entre pdf",
      "comparer pdf en ligne"
    ],
    "howToSteps": [
      {
        "title": "Ajoutez les deux PDF",
        "description": "D’abord l’original, puis la version modifiée."
      },
      {
        "title": "Voyez les modifications",
        "description": "Lisez les modifications du texte, ou passez à la comparaison visuelle page par page."
      },
      {
        "title": "Enregistrez un rapport",
        "description": "Téléchargez les modifications du texte sous forme de rapport .txt."
      }
    ],
    "features": [
      {
        "title": "Mot à mot",
        "description": "Mots supprimés en rouge, mots ajoutés en vert, avec un total."
      },
      {
        "title": "Pixel par pixel",
        "description": "Chaque différence visuelle sur une page est surlignée en magenta."
      },
      {
        "title": "Uniquement les modifications",
        "description": "Masquez le texte inchangé pour vous concentrer sur ce qui diffère."
      },
      {
        "title": "Confidentiel",
        "description": "Les deux documents restent sur votre appareil."
      }
    ],
    "faqs": [
      {
        "question": "Les PDF doivent-ils avoir le même nombre de pages ?",
        "answer": "Non. Le texte est comparé dans son ensemble, donc les pages ajoutées ou supprimées apparaissent comme du texte ajouté ou supprimé. La vue visuelle compare les pages portant le même numéro."
      },
      {
        "question": "Pourquoi la vue visuelle montre-t-elle des changements que la vue texte ne montre pas ?",
        "answer": "Les images, la mise en page, les couleurs et les signatures ne sont pas du texte ; la vue visuelle les repère."
      },
      {
        "question": "Peut-on comparer des PDF scannés ?",
        "answer": "La vue visuelle, oui. Pour la vue texte, passez d’abord les deux PDF dans OCR PDF."
      },
      {
        "question": "Mon PDF est-il envoyé ?",
        "answer": "Non. Tout se passe dans votre navigateur, donc le document reste sur votre appareil."
      }
    ]
  },
  "overlay-pdf": {
    "name": "Superposer un PDF",
    "shortName": "Superposer PDF",
    "tagline": "Placez un papier à en-tête, un fond ou un tampon issu d’un PDF au-dessus ou en dessous des pages d’un autre. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Superposer un PDF combine deux PDF page sur page : placez le papier à en-tête de votre entreprise derrière une lettre, un fond décoratif sous un rapport, ou une feuille « Brouillon » ou « Approuvé » par-dessus chaque page. Choisissez si la superposition va au-dessus ou en dessous, quelle page de superposition va où (la première page sur chaque page, ou page par page), quelles pages couvrir et avec quelle intensité. L’aperçu montre chaque page telle qu’elle sera enregistrée. Tout se passe dans votre navigateur.",
    "seoTitle": "Superposer un PDF – Ajouter un en-tête ou un fond, gratuit",
    "seoDescription": "Placez un papier à en-tête, un fond ou un tampon PDF au-dessus ou en dessous des pages d’un autre PDF, dans le navigateur. Aperçu en direct. Gratuit.",
    "keywords": [
      "superposer pdf",
      "ajouter papier à en-tête pdf",
      "fond pdf",
      "superposer deux pdf",
      "en-tête pdf"
    ],
    "howToSteps": [
      {
        "title": "Ouvrez votre PDF",
        "description": "Le document qui reçoit la superposition."
      },
      {
        "title": "Choisissez le PDF à superposer",
        "description": "Un papier à en-tête, un fond ou une feuille de tampon ; réglez au-dessus ou en dessous, les pages et l’opacité."
      },
      {
        "title": "Téléchargez le PDF",
        "description": "Vérifiez l’aperçu et enregistrez-le."
      }
    ],
    "features": [
      {
        "title": "Au-dessus ou en dessous",
        "description": "Un tampon par-dessus le texte, ou un en-tête derrière."
      },
      {
        "title": "Correspondance des pages",
        "description": "Utilisez la première page de superposition partout, ou associez les pages une à une."
      },
      {
        "title": "Reste net",
        "description": "La superposition est placée en contenu vectoriel, pas en image."
      },
      {
        "title": "Privé",
        "description": "Le PDF est traité dans votre navigateur et n’est jamais envoyé."
      }
    ],
    "faqs": [
      {
        "question": "Pourquoi ne vois-je pas la superposition en dessous ?",
        "answer": "Certains PDF peignent un fond blanc sur chaque page, ce qui masque tout ce qui se trouve en dessous. Placez plutôt la superposition au-dessus avec une opacité plus faible."
      },
      {
        "question": "Et si les pages n’ont pas la même taille ?",
        "answer": "La superposition est mise à l’échelle pour tenir dans chaque page, en gardant ses proportions, et centrée."
      },
      {
        "question": "Puis-je utiliser une image comme superposition ?",
        "answer": "Utilisez JPG en PDF pour transformer d’abord l’image en PDF, ou Filigrane PDF pour placer directement une image."
      },
      {
        "question": "Mon PDF est-il envoyé ?",
        "answer": "Non. Tout se passe dans votre navigateur, donc le document reste sur votre appareil."
      }
    ]
  },
  // Social media sizes, print calculators, color blindness simulator
"social-media-image-resizer": {
    "name": "Redimensionner une image pour les réseaux sociaux",
    "shortName": "Réseaux sociaux",
    "tagline": "Redimensionnez une image pour Instagram, YouTube, Facebook, LinkedIn, Pinterest, X et TikTok. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Redimensionner une image pour les réseaux sociaux donne à une image la taille exacte demandée par chaque réseau. Choisissez une taille dans la liste, faites glisser l’image jusqu’à ce que la bonne partie soit dans le cadre, puis téléchargez-la. Si une image ne convient pas au format, affichez-la en entier sur une copie floutée d’elle-même ou sur la couleur de votre choix. Votre image reste sur votre appareil. Vous pouvez aussi ajouter du texte, comme un titre ou un nom, avec la police, la couleur et le contour de votre choix.",
    "seoTitle": "Taille d’image réseaux sociaux – gratuit, sans envoi",
    "seoDescription": "Redimensionnez vos images pour Instagram, YouTube, Facebook, LinkedIn, Pinterest, X et TikTok. Faites glisser, puis téléchargez. Gratuit, sans envoi.",
    "keywords": ["redimensionner image réseaux sociaux", "taille image réseaux sociaux", "format image réseaux sociaux", "taille image instagram facebook", "adapter une image aux réseaux sociaux"],
    "howToSteps": [
      { "title": "Ajoutez votre image", "description": "Déposez ou choisissez un JPG, PNG, WebP, HEIC ou TIFF." },
      { "title": "Choisissez une taille et positionnez", "description": "Choisissez le réseau et le format, puis faites glisser l’image ou utilisez les curseurs." },
      { "title": "Téléchargez", "description": "Enregistrez-la en JPG, PNG ou WebP, exactement à cette taille." }
    ],
    "features": [
      { "title": "16 tailles prêtes à l’emploi", "description": "Posts, stories, miniatures, bannières et couvertures pour les grands réseaux." },
      { "title": "Remplir ou tout afficher", "description": "Recadrez pour remplir le cadre, ou gardez toute l’image sur un fond flouté ou coloré." },
      { "title": "Privé", "description": "Tout se passe dans votre navigateur. Votre image n’est jamais envoyée." }
    ],
    "faqs": [
      { "question": "Ces tailles sont-elles à jour ?", "answer": "Ce sont les tailles publiées par les réseaux, à notre connaissance. Les réseaux les modifient de temps en temps : si un envoi semble incorrect, consultez leurs pages d’aide." },
      { "question": "Mon image va-t-elle perdre en qualité ?", "answer": "En réduisant, elle reste nette. Si votre image est plus petite que la taille choisie, elle doit être agrandie et peut paraître floue ; l’outil vous prévient dans ce cas." },
      { "question": "Que fait « Tout afficher » ?", "answer": "L’image entière tient dans le cadre, et l’espace autour est rempli par une copie floutée de l’image ou par la couleur de votre choix. Rien n’est donc coupé." },
      { "question": "Mon image est-elle envoyée ?", "answer": "Non. Elle est traitée sur votre appareil et y reste." }
    ]
  },
"instagram-post-resizer": {
    "name": "Redimensionner un post Instagram",
    "shortName": "Post Instagram",
    "tagline": "Adaptez une image au format carré, portrait, haut ou paysage des posts Instagram. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Redimensionner un post Instagram donne à une image le bon format avant de la publier, pour éviter qu’Instagram ne la recadre à votre place. Choisissez carré (1080 × 1080), portrait (1080 × 1350), haut (1080 × 1440) ou paysage (1080 × 566), puis faites glisser l’image jusqu’à ce que la partie importante soit dans le cadre. Pour publier une photo large sans recadrage, affichez-la en entier sur un fond flouté. Vous pouvez aussi ajouter du texte, comme un titre ou un nom, avec la police, la couleur et le contour de votre choix.",
    "seoTitle": "Taille post Instagram – carré, portrait, 3:4, gratuit",
    "seoDescription": "Redimensionnez vos photos pour les posts Instagram : carré 1080×1080, portrait 1080×1350, haut 3:4 ou paysage. Faites glisser pour cadrer. Gratuit, sans envoi.",
    "keywords": ["taille post instagram", "redimensionner image pour instagram", "redimensionner photo instagram", "instagram 1080x1350", "taille instagram 3:4"],
    "howToSteps": [
      { "title": "Ajoutez votre image", "description": "Déposez ou choisissez la photo à publier." },
      { "title": "Choisissez le format", "description": "Choisissez carré, portrait, haut ou paysage, puis faites glisser la photo au bon endroit." },
      { "title": "Téléchargez et publiez", "description": "Enregistrez-la et publiez-la sur Instagram comme d’habitude." }
    ],
    "features": [
      { "title": "Tous les formats de post", "description": "Carré, portrait 4:5, haut 3:4 et paysage, sur 1080 pixels de large." },
      { "title": "Aucun recadrage imposé", "description": "Affichez toute la photo sur un fond flouté ou coloré si vous ne voulez rien en perdre." },
      { "title": "Privé", "description": "Votre photo est traitée sur votre appareil et n’est jamais envoyée." }
    ],
    "faqs": [
      { "question": "Quelle taille pour un post Instagram ?", "answer": "1080 pixels de large. Instagram ne recadre pas les photos entre un format large 1,91:1 (1080 × 566) et un format haut 3:4 (1080 × 1440). Le carré fait 1080 × 1080, et 1080 × 1350 est une taille portrait très utilisée." },
      { "question": "Comment publier une photo entière sans recadrage ?", "answer": "Choisissez « Tout afficher ». La photo entière tient dans le cadre, sur une copie floutée d’elle-même ou sur la couleur de votre choix." },
      { "question": "Dans quel format enregistrer ?", "answer": "Le JPG convient aux photos. Le PNG convient aux graphiques avec du texte, mais le fichier est plus lourd." }
    ]
  },
  "instagram-story-resizer": {
    "name": "Redimensionner une story Instagram",
    "shortName": "Story Instagram",
    "tagline": "Mettez une image en 1080 × 1920 pour les stories, Reels et TikTok. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Redimensionner une story Instagram transforme n’importe quelle image au format vertical 1080 × 1920 utilisé par les stories, Reels et TikTok. Un repère en pointillés indique où se trouvent les boutons et la légende de l’application, pour que vous puissiez en écarter les visages et le texte. Les photos larges peuvent rester entières sur une copie floutée d’elles-mêmes au lieu d’être recadrées. Vous pouvez aussi ajouter du texte, comme un titre ou un nom, avec la police, la couleur et le contour de votre choix.",
    "seoTitle": "Taille story Instagram – 1080×1920, gratuit",
    "seoDescription": "Redimensionnez n’importe quelle image en 1080×1920 pour les stories Instagram, Reels et TikTok, avec repère de zone de sécurité. Gratuit, sans envoi.",
    "keywords": ["taille story instagram", "redimensionner image pour story instagram", "image 1080x1920", "taille couverture reels", "taille image tiktok"],
    "howToSteps": [
      { "title": "Ajoutez votre image", "description": "Déposez ou choisissez une photo ou un graphique." },
      { "title": "Positionnez-la", "description": "Faites-la glisser au bon endroit en gardant l’essentiel dans la zone de sécurité en pointillés." },
      { "title": "Téléchargez", "description": "Enregistrez-la en 1080 × 1920, prête à ajouter à votre story." }
    ],
    "features": [
      { "title": "Repère de zone de sécurité", "description": "Montre ce que couvrent les boutons et la légende de l’application. Le repère n’est pas enregistré dans l’image." },
      { "title": "Fond flouté", "description": "Une photo large tient en entier, et une copie floutée d’elle-même remplit le reste." },
      { "title": "Privé", "description": "Votre image reste sur votre appareil." }
    ],
    "faqs": [
      { "question": "Quelle est la taille d’une story Instagram ?", "answer": "1080 × 1920 pixels, soit un format 9:16. Les Reels et TikTok utilisent le même format." },
      { "question": "Qu’est-ce que la zone de sécurité ?", "answer": "Le milieu du cadre. Environ 250 pixels en haut et environ 340 en bas peuvent être couverts par votre nom de profil, les boutons et la légende : évitez d’y placer du texte." },
      { "question": "Le cadre en pointillés apparaîtra-t-il sur mon image ?", "answer": "Non. Il n’apparaît que dans l’aperçu et n’est jamais enregistré." }
    ]
  },
  "youtube-thumbnail-maker": {
    "name": "Créer une miniature YouTube",
    "shortName": "Miniature YouTube",
    "tagline": "Transformez une image en miniature YouTube 16:9 qui respecte les limites d’envoi de YouTube. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Créer une miniature YouTube cadre une image au format 16:9 demandé par YouTube. Choisissez 1280 × 720, qui reste sous la limite de 2 MB pour un envoi depuis un téléphone, ou 3840 × 2160, la grande taille recommandée par YouTube, pour un envoi depuis un ordinateur. Faites glisser l’image pour la cadrer, zoomez sur l’essentiel et téléchargez-la. Vous pouvez aussi ajouter du texte, comme un titre ou un nom, avec la police, la couleur et le contour de votre choix.",
    "seoTitle": "Créer une miniature YouTube – 16:9, jusqu’à 4K, gratuit",
    "seoDescription": "Créez une miniature YouTube 16:9 depuis toute image : 1280×720 sous 2 MB pour téléphone, ou 4K. Cadrez, zoomez, téléchargez. Gratuit, sans envoi.",
    "keywords": ["créer miniature youtube", "taille miniature youtube", "miniature 1280x720", "redimensionner image pour miniature youtube", "miniature youtube 2mb"],
    "howToSteps": [
      { "title": "Ajoutez votre image", "description": "Déposez ou choisissez une capture d’écran ou une photo." },
      { "title": "Choisissez une taille et cadrez", "description": "Choisissez 1280 × 720 ou 4K, puis faites glisser et zoomez jusqu’à ce que le sujet remplisse le cadre." },
      { "title": "Téléchargez", "description": "Enregistrez le fichier et importez-le dans YouTube Studio." }
    ],
    "features": [
      { "title": "Deux tailles", "description": "1280 × 720 pour un petit fichier, ou 3840 × 2160, la taille recommandée par YouTube." },
      { "title": "Dans les limites d’envoi", "description": "Les fichiers JPG et WebP restent sous 2 MB en 1280 × 720 et sous 50 MB en 4K." },
      { "title": "Privé", "description": "Votre image est traitée sur votre appareil et n’est jamais envoyée." }
    ],
    "faqs": [
      { "question": "Quelle est la taille d’une miniature YouTube ?", "answer": "YouTube demande une image 16:9 aussi grande que possible : il recommande 3840 × 2160 pixels, avec une largeur minimale de 640 pixels." },
      { "question": "Quelle est la limite de taille de fichier ?", "answer": "2 MB pour un envoi depuis un téléphone et 50 MB depuis un ordinateur." },
      { "question": "Quelle taille choisir ?", "answer": "1280 × 720 fonctionne partout et suffit pour la plupart des images. Choisissez 4K si votre image est au moins aussi grande ; agrandir une image plus petite n’ajoute aucun détail." },
      { "question": "Puis-je ajouter du texte à la miniature ?", "answer": "Oui. Activez « Mettre du texte sur l’image » pour écrire un titre : choisissez la police, la taille, la couleur, un contour ou un cadre derrière, puis faites-le glisser à sa place. Vous pouvez ajouter plusieurs textes. Le coin grisé montre où YouTube affiche la durée de la vidéo." }
    ]
  },
  "youtube-banner-maker": {
    "name": "Créer une bannière YouTube",
    "shortName": "Bannière YouTube",
    "tagline": "Créez une bannière de chaîne YouTube 2560 × 1440, avec un repère pour ce que chaque appareil affiche. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Créer une bannière YouTube met une image aux dimensions 2560 × 1440 recommandées par YouTube pour l’image de chaîne. Les téléphones et les ordinateurs n’affichent qu’une bande au milieu, tandis que les téléviseurs affichent tout : un repère en pointillés marque donc la bande toujours visible. Gardez-y votre nom et votre logo. Le fichier reste sous la limite de 6 MB de YouTube. Vous pouvez aussi ajouter du texte, comme un titre ou un nom, avec la police, la couleur et le contour de votre choix.",
    "seoTitle": "Créer une bannière YouTube – 2560×1440, zone de sécurité",
    "seoDescription": "Créez une bannière de chaîne YouTube 2560×1440 avec un repère de zone de sécurité montrant ce qu’affichent téléphones et ordinateurs. Gratuit, sans envoi.",
    "keywords": ["créer bannière youtube", "taille bannière youtube", "taille image de chaîne youtube", "bannière 2560x1440", "zone de sécurité bannière youtube"],
    "howToSteps": [
      { "title": "Ajoutez votre image", "description": "Choisissez une image large en haute résolution." },
      { "title": "Positionnez-la", "description": "Faites-la glisser pour que la partie importante soit dans la bande en pointillés." },
      { "title": "Téléchargez", "description": "Enregistrez-la et importez-la sous Personnalisation dans YouTube Studio." }
    ],
    "features": [
      { "title": "Repère de zone de sécurité", "description": "Marque la bande de 1546 × 423 affichée par tous les appareils. Il n’est pas enregistré dans l’image." },
      { "title": "Sous la limite d’envoi", "description": "Les fichiers JPG et WebP restent automatiquement sous 6 MB." },
      { "title": "Privé", "description": "Votre image reste sur votre appareil." }
    ],
    "faqs": [
      { "question": "Quelle est la taille d’une bannière YouTube ?", "answer": "YouTube recommande 2560 × 1440 pixels. La zone sûre sur tous les appareils correspond aux 1546 × 423 pixels du milieu." },
      { "question": "Pourquoi ma bannière est-elle coupée sur mon téléphone ?", "answer": "Chaque appareil en affiche une partie différente. Les téléphones et les ordinateurs n’affichent que la bande du milieu : gardez-y le texte et les logos." },
      { "question": "Mon image paraît floue. Pourquoi ?", "answer": "2560 pixels de large, c’est beaucoup, et les images plus petites doivent être agrandies. Partez de l’image en plus haute résolution dont vous disposez." }
    ]
  },
  "facebook-cover-maker": {
    "name": "Créer une couverture Facebook",
    "shortName": "Couverture Facebook",
    "tagline": "Donnez à une image la bonne taille pour une couverture ou un post Facebook. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Créer une couverture Facebook adapte une image à la taille 851 × 315 recommandée par Facebook pour les couvertures. Facebook affiche les couvertures dans des formats différents sur ordinateur et sur téléphone : gardez donc les visages et le texte près du milieu. L’outil propose aussi la taille courante 1200 × 630 pour les posts avec lien ou image. Faites glisser l’image jusqu’à ce qu’elle soit bien placée, puis téléchargez-la. Vous pouvez aussi ajouter du texte, comme un titre ou un nom, avec la police, la couleur et le contour de votre choix. Afficher la zone de sécurité indique à peu près la partie visible sur les téléphones.",
    "seoTitle": "Créer une couverture Facebook – 851×315, gratuit",
    "seoDescription": "Redimensionnez une image pour une couverture (851×315) ou un post Facebook (1200×630). Faites glisser, puis téléchargez. Gratuit, sans inscription, sans envoi.",
    "keywords": ["taille photo de couverture facebook", "créer couverture facebook", "redimensionner image couverture facebook", "851x315", "taille image post facebook"],
    "howToSteps": [
      { "title": "Ajoutez votre image", "description": "Déposez ou choisissez une image large." },
      { "title": "Choisissez et positionnez", "description": "Choisissez couverture ou post, puis faites glisser l’image au bon endroit." },
      { "title": "Téléchargez", "description": "Enregistrez-la et importez-la sur votre profil ou votre page." }
    ],
    "features": [
      { "title": "La taille recommandée par Facebook", "description": "851 × 315 pixels pour les couvertures." },
      { "title": "Tailles couverture et post", "description": "851 × 315 pour les couvertures et 1200 × 630 pour les posts." },
      { "title": "Privé", "description": "Votre image n’est jamais envoyée." }
    ],
    "faqs": [
      { "question": "Quelle est la taille d’une photo de couverture Facebook ?", "answer": "Selon Facebook, 851 × 315 pixels est la taille qui se charge le plus vite, en JPG sRGB de moins de 100 KB. Le minimum est de 400 × 150 pixels." },
      { "question": "Pourquoi ma couverture est-elle différente sur mon téléphone ?", "answer": "Facebook affiche les couvertures dans un autre format sur téléphone (2,4:1), et votre photo de profil chevauche légèrement la couverture. Gardez les visages et le texte près du milieu, et vérifiez les deux affichages après l’import." },
      { "question": "Comment passer sous 100 KB ?", "answer": "Enregistrez en JPG et baissez la qualité jusqu’à ce que la taille affichée passe sous 100 KB. Moins de 100 KB est le conseil de Facebook pour un chargement rapide, pas une limite." }
    ]
  },
  "linkedin-banner-maker": {
    "name": "Créer une bannière LinkedIn",
    "shortName": "Bannière LinkedIn",
    "tagline": "Créez une bannière de profil LinkedIn 1584 × 396 à partir de n’importe quelle image. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Créer une bannière LinkedIn recadre une image au format très large 1584 × 396 d’une bannière de profil LinkedIn. Faites glisser l’image vers le haut ou le bas pour choisir la bande voulue, et zoomez si besoin. L’outil propose aussi la taille 1200 × 627 pour les posts avec lien ou image. Votre photo de profil recouvre une partie du bas à gauche de la bannière : gardez-en les détails importants à l’écart. Vous pouvez aussi ajouter du texte, comme un titre ou un nom, avec la police, la couleur et le contour de votre choix. Activez Afficher la zone de sécurité pour voir à peu près où se place la photo.",
    "seoTitle": "Créer une bannière LinkedIn – 1584×396, gratuit",
    "seoDescription": "Créez une bannière de profil LinkedIn 1584×396 ou une image de post 1200×627 à partir de n’importe quelle image. Faites glisser. Gratuit, sans envoi.",
    "keywords": ["taille bannière linkedin", "taille photo d’arrière-plan linkedin", "créer bannière linkedin", "1584x396", "image de couverture linkedin"],
    "howToSteps": [
      { "title": "Ajoutez votre image", "description": "Déposez ou choisissez une image." },
      { "title": "Choisissez la bande", "description": "Faites glisser vers le haut ou le bas jusqu’à ce que la partie voulue soit dans le cadre." },
      { "title": "Téléchargez", "description": "Enregistrez-la et ajoutez-la à votre profil LinkedIn." }
    ],
    "features": [
      { "title": "Tailles bannière et post", "description": "1584 × 396 pour les bannières de profil et 1200 × 627 pour les posts." },
      { "title": "Glisser ou curseurs", "description": "Positionnez l’image à la souris, au doigt ou au clavier." },
      { "title": "Privé", "description": "Votre image reste sur votre appareil." }
    ],
    "faqs": [
      { "question": "Quelle est la taille d’une bannière LinkedIn ?", "answer": "1584 × 396 pixels pour un profil personnel, soit un format 4:1." },
      { "question": "Que recouvre ma photo de profil ?", "answer": "Elle chevauche le bas à gauche de la bannière : évitez d’y placer du texte ou des visages." },
      { "question": "Est-ce valable pour les pages d’entreprise ?", "answer": "Les pages d’entreprise utilisent un autre format, cette bannière y serait donc recadrée." }
    ]
  },
  "pinterest-pin-resizer": {
    "name": "Redimensionner une épingle Pinterest",
    "shortName": "Épingle Pinterest",
    "tagline": "Redimensionnez une image au format vertical 1000 × 1500 des épingles Pinterest. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Redimensionner une épingle Pinterest met une image en 1000 × 1500, le format vertical 2:3 recommandé par Pinterest pour les épingles. Recadrez pour remplir le cadre et faites glisser pour choisir ce qui s’affiche, ou gardez une photo large entière sur un fond flouté ou coloré. Vous pouvez aussi ajouter du texte, comme un titre ou un nom, avec la police, la couleur et le contour de votre choix.",
    "seoTitle": "Taille épingle Pinterest – 1000×1500, gratuit",
    "seoDescription": "Redimensionnez vos images en 1000×1500 pour les épingles Pinterest. Recadrez pour remplir ou gardez toute l’image sur un fond. Gratuit, sans envoi.",
    "keywords": ["taille épingle pinterest", "taille image pinterest", "redimensionner image pour pinterest", "1000x1500", "créer épingle pinterest"],
    "howToSteps": [
      { "title": "Ajoutez votre image", "description": "Déposez ou choisissez une photo ou un graphique." },
      { "title": "Ajustez-la", "description": "Remplissez le cadre et faites glisser, ou affichez toute l’image sur un fond." },
      { "title": "Téléchargez", "description": "Enregistrez le fichier 1000 × 1500 et épinglez-le." }
    ],
    "features": [
      { "title": "Le format recommandé", "description": "1000 × 1500 pixels, soit un format 2:3." },
      { "title": "Photos larges entières", "description": "Affichez tout sur une copie floutée de la photo ou sur une couleur." },
      { "title": "Privé", "description": "Votre image est traitée sur votre appareil." }
    ],
    "faqs": [
      { "question": "Quelle taille pour une épingle Pinterest ?", "answer": "Pinterest recommande un format 2:3, par exemple 1000 × 1500 pixels." },
      { "question": "Puis-je utiliser une photo paysage ?", "answer": "Oui. Choisissez « Tout afficher » pour garder toute la photo, ou remplissez le cadre et choisissez la partie à conserver." },
      { "question": "Mon image est-elle envoyée ?", "answer": "Non. Elle reste sur votre appareil." }
    ]
  },
  "open-graph-image-maker": {
    "name": "Créer une image Open Graph",
    "shortName": "Image Open Graph",
    "tagline": "Créez l’image 1200 × 630 affichée quand un lien est partagé. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Créer une image Open Graph prépare l’image qui apparaît quand quelqu’un partage votre page sur les réseaux sociaux ou dans une application de messagerie. L’outil met n’importe quelle image à la taille très répandue 1200 × 630. Une fois l’image sur votre site, faites-la pointer par la balise og:image de votre page. Vous pouvez aussi ajouter du texte, comme un titre ou un nom, avec la police, la couleur et le contour de votre choix. Afficher la zone de sécurité indique le carré central qu’affichent certaines applis de messagerie.",
    "seoTitle": "Créer une image Open Graph – 1200×630 og:image, gratuit",
    "seoDescription": "Créez une image Open Graph 1200×630 pour les aperçus de liens sur les réseaux sociaux et messageries. Faites glisser, téléchargez. Gratuit, sans envoi.",
    "keywords": ["taille image open graph", "générateur image og", "taille og:image", "1200x630", "image aperçu de lien"],
    "howToSteps": [
      { "title": "Ajoutez votre image", "description": "Déposez ou choisissez une image ou un graphique." },
      { "title": "Positionnez-la", "description": "Faites glisser et zoomez jusqu’à obtenir le bon rendu." },
      { "title": "Téléchargez et reliez-la", "description": "Importez le fichier sur votre site et définissez-le comme og:image de votre page." }
    ],
    "features": [
      { "title": "La taille d’aperçu habituelle", "description": "1200 × 630 pixels, utilisée par les grands réseaux et les messageries." },
      { "title": "Fichiers légers", "description": "Enregistrés avec des encodeurs efficaces, pour des aperçus qui se chargent vite." },
      { "title": "Privé", "description": "Votre image n’est jamais envoyée." }
    ],
    "faqs": [
      { "question": "Qu’est-ce qu’une image Open Graph ?", "answer": "L’image affichée dans la carte d’aperçu quand un lien vers votre page est partagé. Vous la définissez avec une balise og:image dans le HTML de la page." },
      { "question": "Quelle taille doit-elle faire ?", "answer": "1200 × 630 pixels est le choix courant, soit un format d’environ 1,91:1." },
      { "question": "Comment utiliser le fichier ?", "answer": "Importez-le sur votre site web et ajoutez <meta property=\"og:image\" content=\"the full URL of the image\"> à votre page." }
    ]
  },
  "pixels-to-inches": {
    "name": "Pixels en pouces",
    "shortName": "Pixels → pouces",
    "tagline": "Convertissez des pixels en pouces à n’importe quel DPI. Gratuit, rien à installer.",
    "intro": "Pixels en pouces vous indique la taille en pouces d’un nombre de pixels. Un pixel n’a pas de taille fixe : la réponse dépend donc du DPI, le nombre de pixels par pouce. Divisez les pixels par le DPI. Saisissez une valeur dans n’importe quel champ et les autres suivent, y compris les centimètres et les millimètres.",
    "seoTitle": "Convertir pixels en pouces – tout DPI, gratuit",
    "seoDescription": "Convertissez des pixels en pouces à 72, 96, 150, 300 ou n’importe quel DPI, avec aussi les centimètres et millimètres. Gratuit, instantané, sans inscription.",
    "keywords": ["pixels en pouces", "px en pouces", "convertir pixels en pouces", "combien de pouces font 1000 pixels", "pixels en pouces 300 dpi"],
    "howToSteps": [
      { "title": "Saisissez les pixels", "description": "Saisissez le nombre de pixels." },
      { "title": "Choisissez un DPI", "description": "Choisissez une valeur courante ou saisissez la vôtre." },
      { "title": "Lisez le résultat", "description": "Voyez aussitôt les pouces, centimètres et millimètres." }
    ],
    "features": [
      { "title": "Fonctionne dans tous les sens", "description": "Saisissez dans n’importe quel champ et les autres se mettent à jour." },
      { "title": "Tous les DPI", "description": "Les valeurs courantes en un geste, ou saisissez la vôtre." },
      { "title": "Tableau pratique", "description": "Les valeurs courantes au DPI choisi." }
    ],
    "faqs": [
      { "question": "Comment convertir des pixels en pouces ?", "answer": "Divisez les pixels par le DPI. Par exemple, 3000 pixels à 300 DPI font 3000 ÷ 300 = 10 pouces." },
      { "question": "Combien de pixels dans un pouce ?", "answer": "Autant que le DPI : 96 à 96 DPI, 300 à 300 DPI. Un pixel n’a pas de taille physique fixe." },
      { "question": "Quel DPI utiliser ?", "answer": "Utilisez 300 pour les impressions de qualité et 150 pour les impressions du quotidien. Pour les écrans, 96 est l’hypothèse habituelle sur le web, et 72 une ancienne convention." }
    ]
  },
  "inches-to-pixels": {
    "name": "Pouces en pixels",
    "shortName": "Pouces → pixels",
    "tagline": "Découvrez combien de pixels il faut pour une taille d’impression à n’importe quel DPI. Gratuit, rien à installer.",
    "intro": "Pouces en pixels vous indique combien de pixels il faut pour remplir une taille en pouces. Multipliez les pouces par le DPI : une impression de 6 pouces à 300 DPI demande 1800 pixels. C’est pratique pour vérifier qu’une photo est assez grande pour être imprimée, et pour créer un document à la bonne taille.",
    "seoTitle": "Convertir pouces en pixels – tout DPI, gratuit",
    "seoDescription": "Convertissez des pouces en pixels à 72, 96, 150, 300 ou n’importe quel DPI et voyez combien de pixels demande une impression. Gratuit, sans inscription.",
    "keywords": ["pouces en pixels", "pouce en px", "convertir pouces en pixels", "combien de pixels font 8 pouces", "pouces en pixels 300 dpi"],
    "howToSteps": [
      { "title": "Saisissez les pouces", "description": "Saisissez la taille en pouces." },
      { "title": "Choisissez un DPI", "description": "300 pour les impressions de qualité, ou saisissez le vôtre." },
      { "title": "Lisez les pixels", "description": "Voyez les pixels nécessaires, ainsi que les centimètres et millimètres." }
    ],
    "features": [
      { "title": "Préparer une impression", "description": "Voyez tout de suite combien de pixels demande une impression." },
      { "title": "Fonctionne dans tous les sens", "description": "Saisissez dans n’importe quel champ et les autres se mettent à jour." },
      { "title": "Tableau pratique", "description": "Les tailles courantes au DPI choisi." }
    ],
    "faqs": [
      { "question": "Comment convertir des pouces en pixels ?", "answer": "Multipliez les pouces par le DPI. Par exemple, 8 pouces à 300 DPI font 8 × 300 = 2400 pixels." },
      { "question": "Combien de pixels pour une photo de 4 × 6 pouces ?", "answer": "À 300 DPI, 1200 × 1800 pixels." },
      { "question": "Et si ma photo a moins de pixels ?", "answer": "Elle peut quand même être imprimée, mais à un DPI plus bas, donc peut-être moins nette. Sous environ 150 DPI, le flou se voit généralement de près." }
    ]
  },
  "pixels-to-cm": {
    "name": "Pixels en cm",
    "shortName": "Pixels → cm",
    "tagline": "Convertissez des pixels en centimètres à n’importe quel DPI. Gratuit, rien à installer.",
    "intro": "Pixels en cm vous indique la longueur en centimètres d’un nombre de pixels. Divisez les pixels par le DPI, puis multipliez par 2,54, car un pouce vaut 2,54 cm. Saisissez une valeur dans n’importe quel champ et les pouces et millimètres se mettent aussi à jour.",
    "seoTitle": "Convertir pixels en cm – tout DPI, gratuit",
    "seoDescription": "Convertissez des pixels en centimètres à 72, 96, 150, 300 ou n’importe quel DPI, avec aussi les pouces et millimètres. Gratuit, instantané, sans inscription.",
    "keywords": ["pixels en cm", "px en cm", "convertir pixels en centimètres", "pixels en cm 300 dpi", "combien de cm font 1000 pixels"],
    "howToSteps": [
      { "title": "Saisissez les pixels", "description": "Saisissez le nombre de pixels." },
      { "title": "Choisissez un DPI", "description": "Choisissez une valeur courante ou saisissez la vôtre." },
      { "title": "Lisez le résultat", "description": "Voyez aussitôt les centimètres, pouces et millimètres." }
    ],
    "features": [
      { "title": "Fonctionne dans tous les sens", "description": "Saisissez dans n’importe quel champ et les autres se mettent à jour." },
      { "title": "Tous les DPI", "description": "Les valeurs courantes en un geste, ou saisissez la vôtre." },
      { "title": "Tableau pratique", "description": "Les valeurs courantes au DPI choisi." }
    ],
    "faqs": [
      { "question": "Comment convertir des pixels en centimètres ?", "answer": "Centimètres = pixels ÷ DPI × 2,54. Par exemple, 1000 pixels à 300 DPI font environ 8,47 cm." },
      { "question": "Combien de pixels dans un centimètre ?", "answer": "DPI ÷ 2,54. Soit environ 118 pixels par cm à 300 DPI, et environ 38 à 96 DPI." },
      { "question": "Pourquoi faut-il un DPI ?", "answer": "Un pixel n’a pas de taille fixe. Le DPI indique combien de pixels tiennent dans chaque pouce à l’impression ou à l’affichage." }
    ]
  },
  "cm-to-pixels": {
    "name": "cm en pixels",
    "shortName": "cm → pixels",
    "tagline": "Découvrez combien de pixels il faut pour une taille en centimètres à n’importe quel DPI. Gratuit, rien à installer.",
    "intro": "cm en pixels vous indique combien de pixels remplissent une taille en centimètres. Divisez par 2,54 pour obtenir des pouces, puis multipliez par le DPI : 10 cm à 300 DPI font environ 1181 pixels. C’est utile quand un formulaire ou un imprimeur donne les tailles en centimètres.",
    "seoTitle": "Convertir cm en pixels – tout DPI, gratuit",
    "seoDescription": "Convertissez des centimètres en pixels à 72, 96, 150, 300 ou n’importe quel DPI et voyez combien de pixels demande une impression. Gratuit, sans inscription.",
    "keywords": ["cm en pixels", "cm en px", "convertir centimètres en pixels", "cm en pixels 300 dpi", "combien de pixels font 10 cm"],
    "howToSteps": [
      { "title": "Saisissez les centimètres", "description": "Saisissez la taille en centimètres." },
      { "title": "Choisissez un DPI", "description": "300 pour les impressions de qualité, ou saisissez le vôtre." },
      { "title": "Lisez les pixels", "description": "Voyez les pixels nécessaires, ainsi que les pouces et millimètres." }
    ],
    "features": [
      { "title": "Préparer une impression", "description": "Voyez tout de suite combien de pixels demande une taille." },
      { "title": "Fonctionne dans tous les sens", "description": "Saisissez dans n’importe quel champ et les autres se mettent à jour." },
      { "title": "Tableau pratique", "description": "Les tailles courantes au DPI choisi, y compris les largeurs A4." }
    ],
    "faqs": [
      { "question": "Comment convertir des centimètres en pixels ?", "answer": "Pixels = cm ÷ 2,54 × DPI. Par exemple, 21 cm à 300 DPI font environ 2480 pixels." },
      { "question": "Combien de pixels fait un A4 à 300 DPI ?", "answer": "Un A4 mesure 21 × 29,7 cm, soit environ 2480 × 3508 pixels à 300 DPI." },
      { "question": "Et pour un formulaire qui demande 3,5 × 4,5 cm ?", "answer": "À 300 DPI, cela fait environ 413 × 531 pixels. Créer une photo d’identité peut la préparer pour vous." }
    ]
  },
  "resolution-calculator": {
    "name": "Calculateur de résolution",
    "shortName": "Résolution",
    "tagline": "Voyez à quelle taille une image s’imprime à chaque DPI, ainsi que ses mégapixels et ses proportions. Gratuit, rien à installer.",
    "intro": "Calculateur de résolution répond à la question « à quelle taille puis-je l’imprimer ? ». Saisissez la largeur et la hauteur d’une image en pixels pour voir sa taille d’impression à chaque DPI courant, ainsi que ses mégapixels et ses proportions. À titre indicatif, 300 DPI paraît net en main, tandis que les grandes affiches vues de loin peuvent se contenter de moins.",
    "seoTitle": "Calculateur de résolution d’image – taille d’impression, DPI",
    "seoDescription": "Saisissez la taille en pixels d’une image pour voir sa taille d’impression à chaque DPI, ses mégapixels et ses proportions. Gratuit, sans inscription.",
    "keywords": ["calculateur résolution image", "calculer taille d’impression", "calculateur dpi", "à quelle taille puis-je imprimer", "mégapixels en taille d’impression"],
    "howToSteps": [
      { "title": "Saisissez la taille en pixels", "description": "Saisissez la largeur et la hauteur de l’image en pixels." },
      { "title": "Choisissez un DPI", "description": "Choisissez la qualité d’impression visée." },
      { "title": "Lisez les résultats", "description": "Voyez la taille d’impression en pouces et en centimètres, les mégapixels et les proportions." }
    ],
    "features": [
      { "title": "Taille d’impression à chaque DPI", "description": "Un tableau de 72 à 600 DPI, en pouces et en centimètres." },
      { "title": "Mégapixels et format", "description": "Voyez le nombre de mégapixels et les proportions, comme 4:3 ou 16:9." },
      { "title": "Rien à envoyer", "description": "Il suffit des chiffres." }
    ],
    "faqs": [
      { "question": "À quelle taille imprimer une photo de 12 mégapixels ?", "answer": "Une photo de 4000 × 3000 s’imprime à environ 13,3 × 10 pouces (34 × 25 cm) à 300 DPI." },
      { "question": "Quel DPI faut-il pour imprimer ?", "answer": "300 DPI est l’objectif habituel pour les photos vues de près. 150 DPI suffit pour beaucoup d’impressions du quotidien, et les grandes affiches vues de loin peuvent descendre plus bas." },
      { "question": "Où trouver la taille en pixels de mon image ?", "answer": "Dans les propriétés du fichier sur votre ordinateur, ou avec Analyseur d’image sur ce site." }
    ]
  },
  "color-blindness-simulator": {
    "name": "Simulateur de daltonisme",
    "shortName": "Daltonisme",
    "tagline": "Voyez à quoi ressemble une image, un graphique ou une maquette avec chaque type de daltonisme. Gratuit, et tout se fait sur votre appareil.",
    "intro": "Simulateur de daltonisme montre à quoi une image peut ressembler pour les personnes ayant un trouble de la vision des couleurs, ce qui concerne environ 1 homme sur 12 et 1 femme sur 200. Utilisez-le pour vérifier que les graphiques, cartes, boutons et maquettes restent compréhensibles quand le rouge et le vert, ou le bleu et le jaune, sont difficiles à distinguer. Il couvre sept types, d’après un modèle scientifique publié.",
    "seoTitle": "Simulateur de daltonisme – tester vos images, gratuit",
    "seoDescription": "Voyez à quoi ressemble une image avec la deutéranopie, la protanopie, la tritanopie et d’autres types de daltonisme. Gratuit, sans envoi.",
    "keywords": ["simulateur daltonisme", "tester image daltonisme", "simulateur deutéranopie", "simulateur protanopie", "vérifier design pour daltoniens"],
    "howToSteps": [
      { "title": "Ajoutez votre image", "description": "Déposez ou choisissez un graphique, une capture d’écran, une maquette ou une photo." },
      { "title": "Choisissez un type", "description": "Passez d’un type à l’autre, et revenez à l’original pour comparer." },
      { "title": "Téléchargez si vous voulez", "description": "Enregistrez l’image simulée en PNG pour la partager avec votre équipe." }
    ],
    "features": [
      { "title": "Sept types", "description": "Faiblesse et absence du rouge, du vert et du bleu, plus aucune couleur du tout." },
      { "title": "Fondé sur la recherche", "description": "Utilise le modèle de Machado, Oliveira et Fernandes (2009)." },
      { "title": "Privé", "description": "Votre image est traitée sur votre appareil et n’est jamais envoyée." }
    ],
    "faqs": [
      { "question": "Quel type est le plus fréquent ?", "answer": "La deutéranomalie, une sensibilité réduite au vert, est de loin la plus fréquente." },
      { "question": "Est-ce exactement ce que voit une personne daltonienne ?", "answer": "C’est une estimation fidèle. La vision des couleurs varie d’une personne à l’autre, et la sévérité aussi : considérez-la comme un guide et testez avec de vrais utilisateurs quand c’est important." },
      { "question": "Est-ce un test de daltonisme ?", "answer": "Non. L’outil montre à quoi les images peuvent ressembler ; il ne peut rien diagnostiquer. Un professionnel de la vue peut tester votre vision des couleurs." },
      { "question": "Comment rendre ma maquette accessible à tous ?", "answer": "Ne comptez pas uniquement sur la couleur. Ajoutez des libellés, des motifs ou des icônes, et choisissez des couleurs qui diffèrent aussi par la luminosité, pas seulement par la teinte." }
    ]
  },
  "morse-code-translator": {
    name: "Traducteur de code Morse",
    shortName: "Code Morse",
    tagline: "Traduisez du texte en code Morse et du Morse en texte, écoutez-le et enregistrez-le en audio ou en image. Gratuit, sur votre appareil.",
    intro: "Traducteur de code Morse convertit le texte en code Morse international, et le Morse en texte, au fil de la saisie. Écoutez-le à la vitesse et à la tonalité de votre choix, puis téléchargez-le en fichier audio WAV ou en image des points et des traits pour une carte, une affiche ou une énigme. Il suit la norme internationale (ITU) pour les lettres, les chiffres et la ponctuation.",
    seoTitle: "Traducteur Morse – texte en Morse, audio et image",
    seoDescription: "Traduisez du texte en code Morse et inversement, écoutez-le, puis téléchargez l’audio WAV ou une image PNG. Gratuit, sans inscription, dans le navigateur.",
    keywords: [
      "traducteur morse",
      "traduire en morse",
      "morse en texte",
      "code morse audio",
      "générateur code morse"
    ],
    howToSteps: [
      {
        title: "Saisissez ou collez",
        description: "Tapez du texte dans le champ du haut, ou collez du code Morse dans l’un ou l’autre champ ; l’autre se met à jour."
      },
      {
        title: "Écoutez",
        description: "Appuyez sur « Écouter » et réglez la vitesse et la tonalité à votre goût."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le Morse en fichier audio WAV ou en image PNG des points et des traits."
      }
    ],
    features: [
      {
        title: "Dans les deux sens",
        description: "Du texte au Morse et du Morse au texte, mis à jour pendant la saisie."
      },
      {
        title: "Norme internationale",
        description: "Lettres, chiffres et ponctuation tels que définis par l’ITU."
      },
      {
        title: "Son et image",
        description: "Écoutez-le, téléchargez un fichier WAV ou enregistrez un PNG du code."
      }
    ],
    faqs: [
      {
        question: "Comment écrire du code Morse ici ?",
        answer: "Utilisez des points (.) et des traits (-). Mettez une espace entre les lettres et une barre oblique (/) entre les mots, par exemple ... --- ... pour SOS."
      },
      {
        question: "Quelle vitesse choisir ?",
        answer: "Environ 5 à 10 mots par minute conviennent aux débutants ; les opérateurs expérimentés transmettent souvent à 20 ou plus. La vitesse suit la norme internationale PARIS."
      },
      {
        question: "Quels caractères existent en Morse ?",
        answer: "Les lettres de A à Z, les chiffres de 0 à 9 et la ponctuation courante. Les lettres accentuées sont écrites sans accent, et les caractères sans code Morse sont signalés et ignorés."
      },
      {
        question: "Mon texte est-il envoyé en ligne ?",
        answer: "Non. La traduction, le son et les téléchargements se font sur votre appareil."
      }
    ]
  },
  "hide-text-in-image": {
    name: "Cacher du texte dans une image",
    shortName: "Cacher du texte",
    tagline: "Cachez un message secret dans une image, avec un mot de passe facultatif, et relisez-le plus tard. Gratuit, sur votre appareil.",
    intro: "Cacher du texte dans une image écrit un message dans les pixels d’une image (stéganographie). L’image paraît identique, car chaque valeur de couleur change de 1 au maximum, mais le message peut être relu ici avec le même outil. Ajoutez un mot de passe pour le chiffrer en AES-256. Le résultat est un PNG, car seul un fichier sans perte conserve le message : une copie en JPG, un redimensionnement ou une messagerie qui recompresse les images l’efface.",
    seoTitle: "Cacher un message dans une image – stéganographie",
    seoDescription: "Cachez un message secret dans une image et relisez-le, avec chiffrement facultatif par mot de passe. Gratuit, sans inscription, sans envoi de l’image.",
    keywords: [
      "cacher un message dans une image",
      "stéganographie en ligne",
      "cacher du texte dans une image",
      "message caché dans une image",
      "décoder un message caché dans une image"
    ],
    howToSteps: [
      {
        title: "Ajoutez une image",
        description: "Choisissez « Cacher un message », puis déposez ou choisissez une photo."
      },
      {
        title: "Écrivez le message",
        description: "Tapez votre message et, si vous le souhaitez, un mot de passe."
      },
      {
        title: "Téléchargez et partagez le PNG",
        description: "Envoyez le PNG en tant que fichier. Pour le lire, ouvrez-le ici et choisissez « Lire un message »."
      }
    ],
    features: [
      {
        title: "Image identique",
        description: "Chaque valeur de couleur change de 1 au maximum, ce que l’œil ne voit pas."
      },
      {
        title: "Mot de passe facultatif",
        description: "Chiffrement AES-256 ; sans le mot de passe, le message est illisible."
      },
      {
        title: "Vérifié avant le téléchargement",
        description: "Le PNG enregistré est relu pour s’assurer que le message est intact."
      }
    ],
    faqs: [
      {
        question: "Pourquoi mon message a-t-il disparu ?",
        answer: "L’image a été modifiée après l’enregistrement : convertie en JPG, redimensionnée ou recompressée par une messagerie ou un réseau social. Partagez le PNG en tant que fichier, ou dans un zip, pour qu’il arrive intact."
      },
      {
        question: "Quelle longueur peut avoir le message ?",
        answer: "Environ 3 octets pour 8 pixels : une photo de 12 mégapixels peut contenir plusieurs mégaoctets, bien plus que n’importe quel texte. L’outil indique l’espace restant."
      },
      {
        question: "Est-ce sûr ?",
        answer: "Avec un mot de passe, le message est chiffré en AES-256 : seule une personne qui connaît le mot de passe peut le lire. Sans mot de passe, n’importe qui utilisant un outil de stéganographie comme celui-ci pourrait le trouver. Cacher un message ne le rend pas vraiment secret ; utilisez donc un mot de passe pour tout ce qui est privé."
      },
      {
        question: "Mon image est-elle envoyée en ligne ?",
        answer: "Non. La dissimulation, le chiffrement et la lecture se font sur votre appareil."
      }
    ]
  },
  "halftone-dither-effect": {
    name: "Effet trame et tramage",
    shortName: "Trame et tramage",
    tagline: "Transformez une photo en points de trame façon journal ou en image tramée rétro. Gratuit, et tout se fait sur votre appareil.",
    intro: "Effet trame et tramage donne à une photo l’aspect de l’impression ou des premiers ordinateurs. La trame (halftone) la redessine en points qui grossissent avec l’obscurité, en noir ou dans les quatre encres d’impression (CMYK) à leurs angles de trame classiques. Le tramage (dithering) la réduit à quelques couleurs et répartit les tons avec Floyd–Steinberg, Atkinson ou un motif Bayer ordonné, avec des palettes allant du noir et blanc au vert de la Game Boy. Réglez le détail, la luminosité et le contraste, puis téléchargez un PNG en taille réelle.",
    seoTitle: "Effet halftone et dithering – photo en points, gratuit",
    seoDescription: "Transformez une photo en points de trame ou en image tramée : Floyd–Steinberg, Atkinson, Bayer, palettes Game Boy et CGA. Gratuit, sans envoi.",
    keywords: [
      "effet halftone",
      "effet trame de points",
      "dithering en ligne",
      "transformer une photo en points",
      "filtre game boy"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo",
        description: "Déposez ou choisissez un fichier JPG, PNG, WebP, HEIC ou TIFF."
      },
      {
        title: "Choisissez le rendu",
        description: "Sélectionnez « Points de trame » ou « Tramage », puis les couleurs, le détail et le contraste."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le résultat en taille réelle au format PNG."
      }
    ],
    features: [
      {
        title: "Vraies trames d’impression",
        description: "Points CMYK aux angles de 15°, 75°, 0° et 45° utilisés par les imprimeurs."
      },
      {
        title: "Tramage classique",
        description: "Floyd–Steinberg, Atkinson et Bayer ordonné, avec des palettes rétro."
      },
      {
        title: "Pleine résolution",
        description: "L’aperçu est rapide ; le téléchargement est créé en taille réelle."
      }
    ],
    faqs: [
      {
        question: "Quelle est la différence entre trame et tramage ?",
        answer: "La trame imprime les tons sous forme de points de tailles différentes sur une grille régulière, comme dans un journal. Le tramage utilise des pixels de quelques couleurs fixes et les répartit pour que l’œil les mélange en tons intermédiaires."
      },
      {
        question: "Quelle méthode de tramage choisir ?",
        answer: "Floyd–Steinberg donne les tons les plus doux. Atkinson, utilisé sur les premiers Mac, offre des hautes lumières et des ombres plus nettes. Ordonné (Bayer) produit un motif quadrillé régulier."
      },
      {
        question: "Pourquoi le résultat change-t-il vu de loin ?",
        answer: "Les points et les motifs de tramage se fondent à distance ; c’est ainsi qu’ils rendent les tons. Moins de points en largeur, ou une plus grande taille de pixel, gardent le motif visible."
      },
      {
        question: "Ma photo est-elle envoyée en ligne ?",
        answer: "Non. L’effet est créé sur votre appareil."
      }
    ]
  },
  "contact-sheet-maker": {
    name: "Créateur de planche contact",
    shortName: "Planche contact",
    tagline: "Disposez de nombreuses photos en miniatures légendées sur des pages imprimables, en PDF ou en images. Gratuit, et tout se fait sur votre appareil.",
    intro: "Créateur de planche contact place une série de photos sur une page, ou sur autant qu’il en faut, sous forme de miniatures avec leur nom de fichier, comme la planche d’épreuves d’un photographe. Utilisez-le pour passer en revue une séance, choisir les favorites avec un client, cataloguer des produits ou imprimer une vue d’ensemble. Choisissez A4 ou Letter, portrait ou paysage, et le nombre de photos par ligne ; les pages sont créées à 300 DPI pour l’impression. Téléchargez un PDF de plusieurs pages, ou des images PNG ou JPG.",
    seoTitle: "Planche contact en ligne – miniatures photo en PDF",
    seoDescription: "Créez une planche contact de nombreuses photos avec leur nom, sur des pages A4 ou Letter à 300 DPI, en PDF ou en images. Gratuit, sans inscription ni envoi.",
    keywords: [
      "planche contact",
      "planche contact photo",
      "créer une planche contact",
      "planche de miniatures pdf",
      "imprimer des photos en miniatures"
    ],
    howToSteps: [
      {
        title: "Ajoutez vos photos",
        description: "Déposez ou choisissez autant de photos que vous voulez, et faites-les glisser pour les mettre dans l’ordre."
      },
      {
        title: "Mettez en page",
        description: "Choisissez le papier, l’orientation, le nombre de photos par ligne, les noms de fichier et un titre facultatif."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez un PDF avec toutes les pages, ou des images PNG ou JPG de chaque page."
      }
    ],
    features: [
      {
        title: "Prête à imprimer",
        description: "Pages A4 ou Letter à 300 DPI, avec des marges adaptées à toute imprimante."
      },
      {
        title: "Légendée",
        description: "Nom de fichier sous chaque photo, numéros de page et titre facultatif."
      },
      {
        title: "Sans recadrage",
        description: "Chaque photo est affichée en entier, ajustée à son cadre."
      }
    ],
    faqs: [
      {
        question: "Qu’est-ce qu’une planche contact ?",
        answer: "Une page avec de petits tirages de toutes les photos d’une séance ou d’une pellicule, pour les comparer côte à côte et choisir les meilleures. Les photographes argentiques les réalisaient en posant les négatifs directement sur le papier photo, d’où le nom. Aujourd’hui, c’est généralement une page imprimée ou un PDF de miniatures, souvent avec le nom de chaque fichier en dessous."
      },
      {
        question: "Comment faire une planche contact sans Photoshop ni Lightroom ?",
        answer: "Ajoutez vos photos ici, choisissez le papier et le nombre de photos par ligne, puis téléchargez le PDF. Aucun logiciel ni compte n’est nécessaire. Photoshop, Lightroom Classic et Bridge savent aussi en faire, mais demandent un abonnement Adobe."
      },
      {
        question: "Puis-je m’en servir comme modèle de planche contact ?",
        answer: "Oui. Au lieu de remplir un modèle à la main, vous choisissez le format du papier, l’orientation, le nombre de photos par ligne, les noms de fichiers et le titre, et l’outil place les photos pour vous. Si vous ajoutez des photos, des pages sont ajoutées automatiquement."
      },
      {
        question: "Combien de photos puis-je ajouter ?",
        answer: "Autant que votre appareil peut en ouvrir ; des pages sont ajoutées au besoin. Les très grandes séries de photos lourdes prennent plus de temps et utilisent plus de mémoire."
      },
      {
        question: "Les photos sont-elles recadrées ?",
        answer: "Non. Chaque photo est ajustée dans son cadre, si bien que les photos en portrait comme en paysage s’affichent en entier."
      },
      {
        question: "Quelle est la résolution des pages ?",
        answer: "300 DPI, la qualité habituelle pour l’impression. Une page A4 fait 2480 × 3508 pixels."
      },
      {
        question: "Mes photos sont-elles envoyées en ligne ?",
        answer: "Non. La planche est créée sur votre appareil."
      }
    ]
  },
  "booklet-maker": {
    name: "Créateur de livret",
    shortName: "Livret",
    tagline: "Remettez un PDF dans l’ordre d’un livret pour l’imprimer en recto verso, le plier et l’agrafer. Gratuit, sur votre appareil.",
    intro: "Créateur de livret met les pages d’un PDF dans l’ordre nécessaire pour un livret plié (piqûre à cheval). Deux pages vont sur chaque face d’une feuille : quand vous imprimez en recto verso, pliez la pile en deux et agrafez le long du pli, les pages se lisent dans l’ordre. Des pages blanches sont ajoutées à la fin quand le nombre de pages n’est pas un multiple de 4. Choisissez du papier A4, Letter, A3 ou Tabloid, ou conservez les pages en taille réelle, et la reliure à droite pour le japonais ou l’arabe. Les pages restent en contenu vectoriel net.",
    seoTitle: "Créer un livret PDF – imprimer en brochure, gratuit",
    seoDescription: "Transformez un PDF en livret à imprimer : pages disposées pour l’impression recto verso, le pliage et l’agrafage. A4, Letter, A3. Gratuit, sans envoi.",
    keywords: [
      "créer un livret pdf",
      "pdf en livret",
      "imprimer un pdf en livret",
      "impression brochure",
      "imposition piqûre à cheval"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF à transformer en livret."
      },
      {
        title: "Choisissez le papier",
        description: "Choisissez le papier sur lequel vous imprimerez et le côté de la reliure, puis vérifiez les feuilles dans l’aperçu."
      },
      {
        title: "Imprimez et pliez",
        description: "Téléchargez le PDF, imprimez-le en recto verso en retournant sur les bords courts, puis pliez et agrafez."
      }
    ],
    features: [
      {
        title: "Ordre des pages correct",
        description: "Les pages sont disposées pour que le livret plié se lise 1, 2, 3…, avec des pages blanches ajoutées à la fin."
      },
      {
        title: "Pages nettes",
        description: "Les pages sont placées en contenu vectoriel : le texte n’est pas transformé en image."
      },
      {
        title: "Reliure à gauche ou à droite",
        description: "Reliure à droite pour les langues qui se lisent de droite à gauche."
      }
    ],
    faqs: [
      {
        question: "Comment imprimer le livret ?",
        answer: "Imprimez le PDF téléchargé en recto verso avec « Retourner sur les bords courts », en taille réelle. Gardez les feuilles dans l’ordre, pliez la pile en deux et agrafez le long du pli."
      },
      {
        question: "Pourquoi des pages blanches ont-elles été ajoutées ?",
        answer: "Chaque feuille contient 4 pages (2 par face) : le nombre de pages est donc arrondi au multiple de 4 supérieur. Les pages blanches vont à la fin."
      },
      {
        question: "Mes pages seront-elles plus petites ?",
        answer: "Sur le même format de papier, oui : deux pages partagent une face, donc des pages A4 s’impriment au format A5. Choisissez « Conserver la taille des pages » ou un papier plus grand comme l’A3 pour les garder en taille réelle."
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Le livret est créé sur votre appareil."
      }
    ]
  },
  "n-up-pdf": {
    name: "Plusieurs pages par feuille (N-up PDF)",
    shortName: "N-up PDF",
    tagline: "Mettez 2, 4, 6, 8, 9 ou 16 pages d’un PDF sur chaque feuille pour économiser du papier ou faire des polycopiés. Gratuit, sur votre appareil.",
    intro: "N-up PDF place plusieurs pages d’un PDF sur chaque feuille, aussi grandes que possible : 2 diapositives côte à côte, 4 pages en grille, jusqu’à 16 par feuille. Utilisez-le pour imprimer les diapositives d’un cours en polycopié, relire un document sur moins de feuilles ou économiser du papier. La feuille pivote selon les pages, l’ordre peut aller en ligne ou en colonne, et vous pouvez ajouter de l’espace et de fines bordures entre les pages. Les pages restent en contenu vectoriel net.",
    seoTitle: "Plusieurs pages PDF par feuille – N-up gratuit",
    seoDescription: "Imprimez plusieurs pages d’un PDF sur une feuille : 2, 4, 6, 8, 9 ou 16 par page, en A4, Letter ou A3. Gratuit, sans inscription, aucun envoi du fichier.",
    keywords: [
      "plusieurs pages par feuille pdf",
      "2 pages par feuille pdf",
      "4 pages par feuille",
      "imprimer diapositives plusieurs par page",
      "n-up pdf"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF."
      },
      {
        title: "Choisissez la disposition",
        description: "Choisissez le nombre de pages par feuille, le papier, l’ordre et l’espacement, puis vérifiez l’aperçu."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le nouveau PDF et imprimez-le en taille réelle."
      }
    ],
    features: [
      {
        title: "De 2 à 16 par feuille",
        description: "La feuille pivote dans le sens qui affiche les pages le plus grand."
      },
      {
        title: "Pages nettes",
        description: "Les pages sont placées en contenu vectoriel, pas en images."
      },
      {
        title: "Votre disposition",
        description: "Ordre en ligne ou en colonne, espacement et bordures facultatives."
      }
    ],
    faqs: [
      {
        question: "Comment imprimer plusieurs pages par feuille ?",
        answer: "Ajoutez votre PDF ici, choisissez le nombre de pages par feuille, téléchargez le nouveau PDF et imprimez-le en taille réelle. Beaucoup de fenêtres d’impression, comme celle d’Adobe Acrobat Reader ou du Mac, savent aussi imprimer plusieurs pages par feuille. Un nouveau PDF est plus pratique pour partager le fichier, l’envoyer à un imprimeur ou ajouter des espaces et des bordures."
      },
      {
        question: "Quelle disposition choisir pour des diapositives ?",
        answer: "2 par feuille garde les diapositives lisibles ; 4 ou 6 par feuille conviennent aux polycopiés. L’outil fait pivoter la feuille pour que les diapositives larges tiennent au mieux."
      },
      {
        question: "Puis-je conserver la taille d’origine des pages ?",
        answer: "Oui. Choisissez « Comme les pages » pour utiliser la taille de la première page comme taille de feuille."
      },
      {
        question: "Est-ce que ça marche avec des pages de tailles différentes ?",
        answer: "Oui. Chaque page est ajustée à son emplacement sans être rognée ni déformée."
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Le nouveau PDF est créé sur votre appareil."
      }
    ]
  },
  "poster-splitter": {
    name: "Découpeur de poster",
    shortName: "Découpe poster",
    tagline: "Découpez une image sur plusieurs pages et imprimez-la sur une imprimante classique pour faire un grand poster. Gratuit, sur votre appareil.",
    intro: "Découpeur de poster agrandit une image sur plusieurs pages A4, Letter ou A3, pour imprimer un grand poster sur une imprimante ordinaire et l’assembler. Choisissez le nombre de pages en largeur ; le nombre de rangées découle des proportions de l’image. Les pages se chevauchent de la valeur choisie pour pouvoir les coller, et chaque page porte des traits de coupe et un repère comme A1 ou B2 qui indique sa place. L’outil affiche la taille finale du poster et prévient quand l’image paraîtra floue à cette taille.",
    seoTitle: "Découper une image en pages – grand poster en A4",
    seoDescription: "Découpez une image sur plusieurs pages A4, Letter ou A3 pour imprimer un grand poster, avec chevauchement, traits de coupe et repères. Gratuit, sans envoi.",
    keywords: [
      "imprimer un poster sur plusieurs pages",
      "découper une image en plusieurs pages",
      "imprimer une image en grand format a4",
      "poster en plusieurs feuilles a4",
      "agrandir une image sur plusieurs pages"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image",
        description: "Déposez ou choisissez un JPG, PNG, WebP, HEIC ou TIFF."
      },
      {
        title: "Choisissez la taille",
        description: "Réglez les pages en largeur, le papier et le chevauchement ; l’aperçu montre comment l’image est découpée."
      },
      {
        title: "Imprimez et assemblez",
        description: "Imprimez le PDF en taille réelle, coupez les bords qui se chevauchent et collez les pages dans l’ordre."
      }
    ],
    features: [
      {
        title: "Jusqu’à 10 pages en largeur",
        description: "La taille du poster s’affiche en centimètres et en pouces."
      },
      {
        title: "Chevauchement, traits et repères",
        description: "Chevauchement pour le collage, traits de coupe et repères comme A1, B2."
      },
      {
        title: "Qualité d’origine",
        description: "Les images JPG et PNG sont intégrées au PDF sans modification."
      }
    ],
    faqs: [
      {
        question: "Comment imprimer un poster sur plusieurs pages ?",
        answer: "Ajoutez votre image, choisissez le papier et le nombre de pages en largeur, puis téléchargez le PDF. Imprimez-le en taille réelle (pas « Ajuster à la page »), coupez les bords qui se chevauchent et collez les pages en suivant les repères A1, A2, B1… L’outil affiche la taille finale du poster avant l’impression."
      },
      {
        question: "Comment assembler le poster ?",
        answer: "Imprimez en taille réelle. Coupez la marge blanche sur les bords qui chevauchent une page voisine, alignez le chevauchement et collez les pages ou fixez-les avec du ruban adhésif : A1, A2… sur la rangée du haut, B1, B2… en dessous."
      },
      {
        question: "Puis-je faire un poster à partir d’un document Word, Canva ou PDF ?",
        answer: "Oui, sous forme d’image. Enregistrez d’abord le document en PNG ou JPG : dans Canva, téléchargez-le en PNG ; enregistrez un fichier Word en PDF, puis transformez la page en image avec « PDF en PNG » à 300 DPI. Ajoutez ensuite cette image ici."
      },
      {
        question: "Quelle taille peut faire le poster ?",
        answer: "Jusqu’à 10 pages en largeur ; la hauteur dépend de l’image. Pour un résultat net, visez au moins 100 pixels par pouce à la taille finale. L’outil prévient quand c’est moins."
      },
      {
        question: "Pourquoi y a-t-il une marge blanche ?",
        answer: "La plupart des imprimantes ne peuvent pas imprimer jusqu’au bord du papier. La marge garde l’image dans la zone imprimable et accueille les traits de coupe et les repères."
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. Le PDF est créé sur votre appareil."
      }
    ]
  },
  "graph-paper-maker": {
    name: "Papier quadrillé à imprimer",
    shortName: "Papier quadrillé",
    tagline: "Créez du papier quadrillé à imprimer en mm ou en pouces : carreaux, points, isométrique, hexagones ou lignes. Gratuit, en PDF ou PNG.",
    intro: "Papier quadrillé à imprimer crée une page de papier à grille prête à imprimer : quadrillage avec lignes plus épaisses en option, papier à points pour le bullet journal, grille isométrique pour le dessin en 3D, hexagones pour les jeux et la chimie, ou papier ligné. Réglez l’espacement en millimètres ou en pouces, la couleur et l’épaisseur des lignes, le format du papier et la marge. Le PDF est tracé avec des lignes vectorielles : la grille reste exacte et nette une fois imprimée en taille réelle.",
    seoTitle: "Papier quadrillé à imprimer – points, isométrique",
    seoDescription: "Créez du papier quadrillé à imprimer : carreaux, points, isométrique, hexagones ou lignes, en mm ou pouces, en A4, Letter, A3 ou A5. PDF ou PNG gratuit.",
    keywords: [
      "papier quadrillé à imprimer",
      "papier millimétré pdf",
      "papier pointillé",
      "papier isométrique",
      "papier hexagonal"
    ],
    howToSteps: [
      {
        title: "Choisissez le type de papier",
        description: "Carreaux, points, isométrique, hexagones ou lignes."
      },
      {
        title: "Réglez-le",
        description: "Choisissez l’espacement, la couleur et l’épaisseur des lignes, le format du papier et la marge."
      },
      {
        title: "Téléchargez et imprimez",
        description: "Enregistrez le PDF ou le PNG et imprimez-le en taille réelle (100 %)."
      }
    ],
    features: [
      {
        title: "Cinq types de papier",
        description: "Quadrillé, à points, isométrique, hexagonal et ligné."
      },
      {
        title: "Espacement exact",
        description: "Millimètres ou tailles courantes en pouces, avec des carreaux entiers centrés sur la page."
      },
      {
        title: "PDF vectoriel",
        description: "Des lignes nettes à toute résolution d’imprimante, ou un PNG à 300 dpi."
      }
    ],
    faqs: [
      {
        question: "Pourquoi mes carreaux n’ont-ils pas la bonne taille à l’impression ?",
        answer: "L’imprimante met la page à l’échelle. Imprimez à 100 % ou en « Taille réelle », pas avec « Ajuster à la page »."
      },
      {
        question: "Quel espacement choisir ?",
        answer: "5 mm ou 1/4 de pouce est le papier quadrillé le plus courant ; 1 mm avec une ligne plus épaisse tous les 10 convient à l’ingénierie ; 7 mm ou 9/32 de pouce correspond au papier ligné standard."
      },
      {
        question: "À quoi sert le papier isométrique ?",
        answer: "Ses lignes se croisent à 60°, ce qui facilite le dessin d’objets en 3D, comme des bâtiments, des meubles ou des blocs en pixel art."
      },
      {
        question: "Dois-je m’inscrire ?",
        answer: "Non. Le papier est créé dans votre navigateur et son utilisation est gratuite."
      }
    ]
  },
  "flatten-pdf": {
    name: "Aplatir un PDF",
    shortName: "Aplatir PDF",
    tagline: "Intégrez les champs de formulaire et les commentaires à la page pour que le PDF ne soit pas modifié par erreur. Gratuit, sur votre appareil.",
    intro: "Aplatir un PDF transforme les champs de formulaire remplis, les commentaires, les surlignages et les tampons en contenu ordinaire de la page, dessiné exactement tel qu’il apparaît maintenant. Personne ne peut ensuite modifier les réponses ni supprimer les commentaires, et le PDF s’imprime et s’affiche de la même façon dans tous les lecteurs. Choisissez d’aplatir les champs de formulaire, les commentaires, ou les deux. Les liens continuent de fonctionner, et les champs sans apparence enregistrée sont laissés tels quels et comptés.",
    seoTitle: "Aplatir un PDF – Figer formulaires et commentaires",
    seoDescription: "Aplatissez un PDF en ligne : champs remplis, commentaires et tampons font partie de la page et ne sont plus modifiables. Gratuit, sans inscription ni envoi.",
    keywords: [
      "aplatir pdf",
      "aplatir formulaire pdf",
      "aplatir annotations pdf",
      "rendre un pdf non modifiable",
      "verrouiller formulaire pdf"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez un PDF avec des champs de formulaire remplis ou des commentaires."
      },
      {
        title: "Choisissez quoi aplatir",
        description: "Les champs de formulaire, les commentaires et tampons, ou les deux."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PDF aplati."
      }
    ],
    features: [
      {
        title: "Exactement tel qu’il apparaît",
        description: "Chaque champ et commentaire est dessiné à partir de son apparence enregistrée."
      },
      {
        title: "Les liens fonctionnent toujours",
        description: "Seuls les champs et les commentaires sont aplatis."
      },
      {
        title: "Le texte reste du texte",
        description: "Les réponses saisies restent consultables et sélectionnables."
      }
    ],
    faqs: [
      {
        question: "Pourquoi aplatir un PDF ?",
        answer: "Pour que les réponses et les commentaires ne puissent plus être modifiés ni supprimés, et que le fichier s’affiche de la même façon dans tous les lecteurs PDF et à l’impression."
      },
      {
        question: "Peut-on annuler l’aplatissement ?",
        answer: "Pas dans le fichier aplati. Gardez l’original si vous risquez de devoir modifier à nouveau le formulaire."
      },
      {
        question: "Et un PDF signé numériquement ?",
        answer: "Toute modification d’un fichier signé rend la signature invalide. Aplatissez avant de signer, pas après."
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Il est traité sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "add-header-footer-pdf": {
    name: "Ajouter un en-tête et un pied de page à un PDF",
    shortName: "En-tête et pied",
    tagline: "Ajoutez du texte, des numéros de page, des dates et le nom du fichier en haut et en bas de chaque page d’un PDF. Gratuit, sur votre appareil.",
    intro: "Ajouter un en-tête et un pied de page place du texte à six endroits de chaque page : à gauche, au centre et à droite de l’en-tête et du pied de page. Utilisez {page} et {pages} pour « Page 3 sur 12 », {date} pour la date du jour et {file} pour le nom du fichier, avec vos propres mots comme un titre, un nom de société ou « Confidentiel ». Choisissez la taille du texte, la couleur et la distance au bord, laissez la couverture de côté et vérifiez chaque page dans l’aperçu avant de télécharger. Le texte en japonais, coréen, grec et cyrillique est pris en charge.",
    seoTitle: "En-tête et pied de page PDF – Numéros de page, gratuit",
    seoDescription: "Ajoutez un en-tête et un pied de page à un PDF : numéros de page, dates, nom du fichier et votre texte, à gauche, au centre ou à droite. Gratuit, sans envoi.",
    keywords: [
      "ajouter en-tête pdf",
      "pied de page pdf",
      "en-tête et pied de page pdf",
      "page x sur y pdf",
      "ajouter date pdf"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF."
      },
      {
        title: "Écrivez l’en-tête et le pied de page",
        description: "Saisissez du texte à l’un des six endroits, avec {page}, {pages}, {date} et {file}."
      },
      {
        title: "Téléchargez",
        description: "Vérifiez les pages dans l’aperçu et enregistrez le PDF."
      }
    ],
    features: [
      {
        title: "Six positions",
        description: "À gauche, au centre et à droite, en haut et en bas."
      },
      {
        title: "Page x sur y",
        description: "Les numéros de page, la date et le nom du fichier se remplissent tout seuls."
      },
      {
        title: "Nombreuses écritures",
        description: "Latin, grec, cyrillique, japonais et coréen."
      }
    ],
    faqs: [
      {
        question: "Comment écrire « Page 1 sur 10 » ?",
        answer: "Saisissez Page {page} sur {pages}. {page} devient le numéro de chaque page et {pages} celui de la dernière."
      },
      {
        question: "Puis-je laisser la couverture de côté ?",
        answer: "Oui. Dans Pages avec en-tête et pied de page, commencez à la page 2. Vous pouvez aussi vous arrêter avant les dernières pages ; {page} sur la première page incluse affiche le numéro de « Commencer à »."
      },
      {
        question: "Le texte va-t-il couvrir mon contenu ?",
        answer: "Le texte se place dans la marge, à la distance choisie. Choisissez une distance plus grande ou un texte plus petit si le contenu d’une page touche le bord."
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Il est traité sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "resize-pdf-pages": {
    name: "Redimensionner les pages PDF",
    shortName: "Redimensionner PDF",
    tagline: "Passez les pages d’un PDF en A4, Letter, A3, A5, Legal ou Tabloid, avec un contenu mis à l’échelle. Gratuit, sur votre appareil.",
    intro: "Redimensionner les pages PDF change le format de papier de chaque page, par exemple d’un document US Letter vers l’A4 pour l’imprimer en Europe, ou de l’A4 vers l’A5 pour un document plus petit. Le contenu est mis à l’échelle pour tenir dans la page et centré, ou gardé à 100 % avec des marges ajoutées. Les liens, les champs de formulaire et les commentaires suivent le contenu et sa mise à l’échelle, et le texte reste net, car les pages sont modifiées directement au lieu d’être transformées en images.",
    seoTitle: "Redimensionner un PDF – Letter vers A4 et plus, gratuit",
    seoDescription: "Changez le format des pages d’un PDF : A4, Letter, A3, A5, Legal ou Tabloid, contenu mis à l’échelle. Liens et formulaires gardés. Gratuit, sans envoi.",
    keywords: [
      "redimensionner pdf",
      "changer format page pdf",
      "pdf letter en a4",
      "pdf a4 en letter",
      "mettre un pdf au format a4"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF."
      },
      {
        title: "Choisissez le format",
        description: "Choisissez le format de papier, l’orientation et la mise à l’échelle ou non du contenu."
      },
      {
        title: "Téléchargez",
        description: "Vérifiez l’aperçu et enregistrez le PDF."
      }
    ],
    features: [
      {
        title: "Formats courants",
        description: "A4, A3, A5, Letter, Legal et Tabloid."
      },
      {
        title: "Rien n’est perdu",
        description: "Les liens, les champs de formulaire et les commentaires suivent le contenu."
      },
      {
        title: "Net",
        description: "Les pages sont modifiées directement, pas transformées en images."
      }
    ],
    faqs: [
      {
        question: "Le contenu sera-t-il étiré ?",
        answer: "Non. Il est mis à l’échelle de façon uniforme pour garder ses proportions, puis centré ; toute différence de proportions devient une marge blanche."
      },
      {
        question: "Que fait « Garder à 100 % » ?",
        answer: "Le contenu garde sa taille et seule la page change : une page plus grande reçoit des marges blanches, une page plus petite coupe les bords."
      },
      {
        question: "Puis-je convertir du Letter en A4 ?",
        answer: "Oui. Choisissez A4 : les pages Letter sont légèrement réduites pour tenir en A4, puis centrées."
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Il est traité sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "add-background-to-pdf": {
    name: "Ajouter un arrière-plan à un PDF",
    shortName: "Arrière-plan PDF",
    tagline: "Donnez une couleur de fond aux pages d’un PDF, derrière le contenu comme du papier de couleur ou en teinte. Gratuit, sur votre appareil.",
    intro: "Ajouter un arrière-plan à un PDF colore les pages d’un PDF. « Derrière le contenu » fonctionne comme du papier de couleur : le texte et les images restent au-dessus, inchangés. Beaucoup de PDF, dont les scans, peignent leur propre page blanche, qui cache la couleur placée derrière ; pour ceux-là, « Teinter la page » colore toutes les zones blanches et le texte noir reste noir. Choisissez une couleur douce ou celle que vous voulez, pour toutes les pages ou seulement certaines, et vérifiez le résultat dans l’aperçu.",
    seoTitle: "Ajouter une couleur de fond à un PDF – Gratuit",
    seoDescription: "Ajoutez une couleur de fond aux pages d’un PDF, derrière le contenu ou en teinte qui marche aussi sur les scans. Toutes ou certaines pages. Gratuit, sans envoi.",
    keywords: [
      "ajouter arrière-plan pdf",
      "couleur de fond pdf",
      "changer couleur de fond pdf",
      "fond de couleur pdf",
      "arrière-plan pdf"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF."
      },
      {
        title: "Choisissez la couleur",
        description: "Choisissez une couleur et si elle se place derrière le contenu ou teinte la page."
      },
      {
        title: "Téléchargez",
        description: "Vérifiez l’aperçu et enregistrez le PDF."
      }
    ],
    features: [
      {
        title: "Derrière ou en teinte",
        description: "Derrière le contenu comme du papier, ou une teinte qui marche aussi sur les scans."
      },
      {
        title: "N’importe quelle couleur",
        description: "Tons de papier doux ou votre propre couleur."
      },
      {
        title: "Toutes ou certaines pages",
        description: "Colorez toutes les pages ou une liste comme 1-3, 5."
      }
    ],
    faqs: [
      {
        question: "Pourquoi la couleur ne s’affiche-t-elle pas ?",
        answer: "La page peint son propre fond blanc par-dessus. Choisissez plutôt « Teinter la page »."
      },
      {
        question: "La couleur sera-t-elle imprimée ?",
        answer: "Oui, elle fait partie de la page. La plupart des imprimantes laissent une fine bordure blanche sur les bords."
      },
      {
        question: "Puis-je retirer l’arrière-plan plus tard ?",
        answer: "Pas dans le nouveau fichier. Gardez l’original si vous risquez de le vouloir sans la couleur."
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Il est traité sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "edit-pdf-metadata": {
    name: "Modifier les métadonnées PDF",
    shortName: "Modifier métadonnées",
    tagline: "Modifiez le titre, l’auteur, le sujet et les mots-clés d’un PDF, tels qu’affichés dans les lecteurs et les recherches. Gratuit, sur votre appareil.",
    intro: "Modifier les métadonnées PDF change les propriétés du document enregistrées dans un PDF : le titre affiché dans les onglets du navigateur et les résultats de recherche, l’auteur, le sujet, les mots-clés et les noms des logiciels qui l’ont créé. Les deux emplacements consultés par les lecteurs PDF (les informations du document et les métadonnées XMP) sont mis à jour ensemble, et le reste du XMP, comme l’identification PDF/A, est conservé. Laissez un champ vide pour le supprimer.",
    seoTitle: "Modifier les métadonnées PDF – Titre, auteur, mots-clés",
    seoDescription: "Modifiez en ligne le titre, l’auteur, le sujet, les mots-clés et le producteur d’un PDF. Les deux jeux de métadonnées sont mis à jour. Gratuit, sans envoi.",
    keywords: [
      "modifier métadonnées pdf",
      "changer titre pdf",
      "changer auteur pdf",
      "modifier propriétés pdf",
      "mots-clés pdf"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF ; ses propriétés actuelles sont préremplies."
      },
      {
        title: "Modifiez les propriétés",
        description: "Changez le titre, l’auteur, le sujet, les mots-clés et les noms des logiciels."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PDF avec les nouvelles propriétés."
      }
    ],
    features: [
      {
        title: "Visible là où ça compte",
        description: "Le titre apparaît dans les onglets du navigateur, les lecteurs et les résultats de recherche."
      },
      {
        title: "Toujours synchronisés",
        description: "Les informations du document et les métadonnées XMP sont mises à jour toutes les deux."
      },
      {
        title: "PDF/A conservé",
        description: "Les autres données XMP, dont l’identification PDF/A, restent en place."
      }
    ],
    faqs: [
      {
        question: "Pourquoi mon PDF affiche-t-il le mauvais titre ?",
        answer: "Les lecteurs affichent le titre enregistré dans le fichier, pas le nom du fichier. Définissez-le ici."
      },
      {
        question: "Comment supprimer une propriété ?",
        answer: "Videz le champ. Pour supprimer d’un coup toutes les propriétés et les métadonnées cachées, utilisez Supprimer les métadonnées PDF."
      },
      {
        question: "Le contenu du PDF est-il modifié ?",
        answer: "Non. Seules les propriétés et la date de modification changent."
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Il est traité sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "add-bookmarks-to-pdf": {
    name: "Ajouter des signets à un PDF",
    shortName: "Signets PDF",
    tagline: "Ajoutez, renommez, imbriquez et supprimez les signets d’un PDF pour accéder à chaque section. Gratuit, sur votre appareil.",
    intro: "Ajouter des signets à un PDF modifie le plan que les lecteurs PDF affichent dans leur panneau des signets. Les signets existants sont listés pour que vous puissiez les renommer, les réordonner, les imbriquer ou les supprimer ; ajoutez-en de nouveaux pour la page de l’aperçu, ou un pour chaque page en un clic. Choisissez la page qu’ouvre chaque signet, créez des sous-signets pour les sections des chapitres et faites s’ouvrir le panneau automatiquement à l’ouverture du PDF.",
    seoTitle: "Ajouter des signets à un PDF – Modifier le plan, gratuit",
    seoDescription: "Ajoutez, renommez, imbriquez et supprimez les signets d’un PDF en ligne, et ouvrez le panneau des signets automatiquement. Gratuit, sans inscription ni envoi.",
    keywords: [
      "ajouter signets pdf",
      "modifier signets pdf",
      "créer signets pdf",
      "créer table des matières pdf",
      "signets pdf en ligne"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF ; ses signets éventuels sont listés."
      },
      {
        title: "Modifiez les signets",
        description: "Ajoutez-les, renommez-les, choisissez les pages, imbriquez-les et réordonnez-les."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PDF avec les nouveaux signets."
      }
    ],
    features: [
      {
        title: "Modifiez l’existant",
        description: "Les signets existants sont chargés, prêts à être modifiés."
      },
      {
        title: "Sections imbriquées",
        description: "Des sous-signets pour les sections à l’intérieur des chapitres."
      },
      {
        title: "Prêt à l’ouverture",
        description: "Option pour afficher le panneau des signets à l’ouverture du PDF."
      }
    ],
    faqs: [
      {
        question: "Que sont les signets d’un PDF ?",
        answer: "Un plan cliquable dans le panneau latéral du lecteur, qui mène aux sections, comme une table des matières."
      },
      {
        question: "Pourquoi certains signets ont-ils été supprimés ?",
        answer: "Cet éditeur ne peut pas garder les signets qui mènent à un site web ou lancent un script au lieu d’aller à une page de ce fichier. Attribuez-leur une page pour les garder comme signets de page."
      },
      {
        question: "Les signets modifient-ils les pages ?",
        answer: "Non. Seul le plan est modifié."
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Il est traité sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "pdf-attachments": {
    name: "Pièces jointes PDF",
    shortName: "Pièces jointes PDF",
    tagline: "Affichez, enregistrez, ajoutez et retirez les fichiers joints à l’intérieur d’un PDF. Gratuit, sur votre appareil.",
    intro: "Pièces jointes PDF liste les fichiers contenus dans un PDF, ceux de la liste des pièces jointes du document comme ceux épinglés à une page sous forme de commentaire trombone. Enregistrez n’importe lequel, joignez de nouveaux fichiers comme des feuilles de calcul, des données sources ou des images, ou retirez des pièces jointes avant de partager le PDF. Les fichiers joints voyagent à l’intérieur du PDF et la plupart des lecteurs les affichent dans un panneau des pièces jointes.",
    seoTitle: "Pièces jointes PDF – Extraire, ajouter ou retirer",
    seoDescription: "Affichez, extrayez, ajoutez et retirez les fichiers joints à un PDF, y compris les pièces jointes trombone sur les pages. Gratuit, sans inscription ni envoi.",
    keywords: [
      "pièces jointes pdf",
      "extraire pièces jointes pdf",
      "joindre un fichier à un pdf",
      "supprimer pièces jointes pdf",
      "fichiers incorporés pdf"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF ; ses fichiers joints sont listés."
      },
      {
        title: "Enregistrez, ajoutez ou retirez",
        description: "Enregistrez un fichier joint, joignez-en de nouveaux ou marquez ceux à retirer."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PDF avec vos modifications."
      }
    ],
    features: [
      {
        title: "Trouvez les fichiers cachés",
        description: "Les pièces jointes du document comme les commentaires trombone sur les pages."
      },
      {
        title: "Enregistrez-les",
        description: "Chaque fichier joint peut être enregistré séparément."
      },
      {
        title: "Nettoyez avant de partager",
        description: "Retirez les pièces jointes que vous ne voulez pas envoyer."
      }
    ],
    faqs: [
      {
        question: "Où sont les pièces jointes dans un lecteur PDF ?",
        answer: "En général dans un panneau latéral trombone ou pièces jointes. Certaines visionneuses intégrées aux navigateurs ne les affichent pas."
      },
      {
        question: "Peut-on joindre n’importe quel fichier ?",
        answer: "Oui, de n’importe quel type. Méfiez-vous des fichiers joints envoyés par des inconnus."
      },
      {
        question: "Retirer les pièces jointes réduit-il le fichier ?",
        answer: "Oui. Les fichiers retirés sont sortis du PDF, pas seulement masqués."
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Il est traité sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "sanitize-pdf": {
    name: "Nettoyer un PDF",
    shortName: "Nettoyer PDF",
    tagline: "Retirez scripts, actions à risque, fichiers joints et métadonnées d’un PDF avant de le partager ou de l’ouvrir. Gratuit, sur votre appareil.",
    intro: "Nettoyer un PDF retire les parties d’un PDF qui peuvent exécuter du code, ouvrir d’autres programmes, envoyer des données ou cacher des informations. Il liste d’abord ce qu’il trouve : scripts, actions qui lancent des fichiers ou envoient des données, médias intégrés, données de formulaire XFA, fichiers joints, liens vers des sites web, commentaires et propriétés du document. Les scripts, les actions à risque et les médias sont toujours supprimés ; choisissez si vous voulez aussi supprimer les pièces jointes, les liens, les commentaires et les métadonnées. Le texte et les images des pages ne sont pas modifiés.",
    seoTitle: "Nettoyer un PDF – Retirer JavaScript et données cachées",
    seoDescription: "Retirez JavaScript, actions de lancement, pièces jointes, liens et métadonnées d’un PDF, et voyez ce qu’il contenait. Gratuit, sans inscription ni envoi.",
    keywords: [
      "nettoyer pdf",
      "supprimer javascript pdf",
      "assainir pdf",
      "supprimer données cachées pdf",
      "sécuriser pdf"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF ; son contenu est listé."
      },
      {
        title: "Choisissez quoi d’autre supprimer",
        description: "Pièces jointes, liens vers des sites web, commentaires et propriétés du document."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PDF nettoyé."
      }
    ],
    features: [
      {
        title: "Voyez ce qu’il contient",
        description: "Scripts, actions, médias, pièces jointes et plus sont d’abord comptés."
      },
      {
        title: "Les scripts partent toujours",
        description: "Le JavaScript et les actions qui lancent ou envoient sont supprimés."
      },
      {
        title: "Pages inchangées",
        description: "Le texte, les images et la mise en page restent tels quels."
      }
    ],
    faqs: [
      {
        question: "Un PDF nettoyé est-il sûr à ouvrir ?",
        answer: "Il n’a plus de scripts, d’actions de lancement ni de médias intégrés, ce qui supprime des moyens courants par lesquels un PDF se comporte mal. Ce n’est pas une analyse antivirus : gardez aussi votre lecteur PDF à jour."
      },
      {
        question: "Un formulaire à remplir fonctionnera-t-il encore ?",
        answer: "Les champs de formulaire classiques restent et peuvent être remplis, mais les scripts qui calculaient ou vérifiaient les réponses sont supprimés. Un formulaire créé uniquement en XFA peut afficher une page blanche."
      },
      {
        question: "Pourquoi retirer les liens et les métadonnées ?",
        answer: "Les liens peuvent mener à des sites web indésirables, et les propriétés du document peuvent révéler des noms, des logiciels et des dates que vous ne vouliez pas partager."
      },
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Il est traité sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "compare-images": {
    name: "Comparer deux images",
    shortName: "Comparer images",
    tagline: "Comparez deux images avec un curseur avant/après, côte à côte ou avec une carte qui marque chaque différence. Gratuit, sur votre appareil.",
    intro: "Comparer deux images affiche deux versions d’une image ensemble pour voir ce qui a changé : faites glisser un curseur sur elles, affichez-les côte à côte ou passez à une carte des différences qui marque chaque pixel modifié en rose vif. L’outil mesure aussi l’ampleur du changement, la plus grande différence et le PSNR, un indicateur de qualité standard. Utilisez-le pour vérifier une retouche, comparer deux exports ou réglages de compression, ou repérer ce qui diffère entre deux captures d’écran.",
    seoTitle: "Comparer deux images – Curseur avant/après, gratuit",
    seoDescription: "Comparez deux images en ligne avec un curseur avant/après, côte à côte ou une carte des différences, avec PSNR et pixels modifiés. Gratuit, sans envoi.",
    keywords: [
      "comparer deux images",
      "comparateur d’images",
      "image avant après",
      "différence entre deux images",
      "comparer des photos en ligne"
    ],
    howToSteps: [
      {
        title: "Ajoutez les deux images",
        description: "Déposez ou choisissez la première et la deuxième image."
      },
      {
        title: "Choisissez un affichage",
        description: "Curseur, côte à côte ou carte des différences."
      },
      {
        title: "Lisez le résultat",
        description: "Voyez ce qui a changé et téléchargez la carte des différences."
      }
    ],
    features: [
      {
        title: "Trois affichages",
        description: "Un curseur avant/après, côte à côte et une carte des différences."
      },
      {
        title: "Mesuré",
        description: "Pixels modifiés, plus grande différence et PSNR."
      },
      {
        title: "Réglable",
        description: "Ignorez les infimes différences comme le bruit de compression."
      }
    ],
    faqs: [
      {
        question: "Que signifie PSNR ?",
        answer: "Rapport signal sur bruit de crête (peak signal-to-noise ratio) : plus il est élevé, plus les images se ressemblent. Au-delà d’environ 40 dB, les différences sont très difficiles à voir ; des images identiques n’ont pas de PSNR."
      },
      {
        question: "Puis-je comparer des images de tailles différentes ?",
        answer: "Oui. La deuxième est mise à la taille de la première, ce qui compte déjà comme une petite différence."
      },
      {
        question: "Pourquoi des pixels qui semblent identiques sont-ils marqués ?",
        answer: "Les formats avec perte comme le JPG modifient légèrement les pixels. Augmentez « Ignorer les différences jusqu’à » pour les masquer."
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "add-drop-shadow": {
    name: "Ajouter une ombre portée à une image",
    shortName: "Ombre portée",
    tagline: "Ajoutez une ombre portée douce à une image, un logo ou un PNG transparent, avec direction, douceur et coins arrondis réglables. Gratuit.",
    intro: "Ajouter une ombre portée à une image place une ombre douce derrière une image pour la détacher de la page. Avec un PNG transparent comme un logo ou un produit détouré, l’ombre suit sa forme ; avec une photo, elle suit le rectangle, dont vous pouvez arrondir les coins. Réglez la distance, la direction, la douceur, l’intensité et la couleur, puis gardez l’arrière-plan transparent ou remplissez-le d’une couleur. Le canevas s’agrandit pour que l’ombre ne soit jamais coupée, et le téléchargement est en taille réelle.",
    seoTitle: "Ombre portée sur une image ou un PNG – Gratuit",
    seoDescription: "Ajoutez une ombre portée à une photo, un logo ou un PNG transparent : distance, angle, flou, couleur et coins arrondis. PNG transparent ou JPG. Gratuit.",
    keywords: [
      "ajouter une ombre portée à une image",
      "ombre portée png",
      "ajouter une ombre à une photo",
      "ombre portée logo",
      "effet ombre image en ligne"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image",
        description: "Déposez ou choisissez une photo ou un PNG transparent."
      },
      {
        title: "Réglez l’ombre",
        description: "Choisissez la distance, la direction, la douceur, l’intensité et la couleur."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-la en PNG transparent ou en JPG sur une couleur."
      }
    ],
    features: [
      {
        title: "Suit la forme",
        description: "Les PNG transparents projettent une ombre qui suit leur propre contour."
      },
      {
        title: "Jamais coupée",
        description: "Le canevas s’agrandit pour accueillir l’ombre."
      },
      {
        title: "Coins arrondis",
        description: "Transformez une photo en carte aux coins adoucis."
      }
    ],
    faqs: [
      {
        question: "Pourquoi l’ombre est-elle carrée autour de mon logo ?",
        answer: "Le logo a un fond plein. Rendez-le d’abord transparent avec Créateur de PNG transparent ou Supprimer l’arrière-plan."
      },
      {
        question: "Pourquoi l’image est-elle plus grande que l’originale ?",
        answer: "L’ombre a besoin d’espace autour de l’image ; l’image elle-même garde la même taille."
      },
      {
        question: "Quel format télécharger ?",
        answer: "Un PNG transparent à placer sur un site web ou un document ; un JPG sur une couleur si vous avez besoin d’un fichier léger."
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "image-histogram": {
    name: "Histogramme d’image",
    shortName: "Histogramme",
    tagline: "Affichez l’histogramme RGB et de luminosité d’une image, et voyez si les ombres ou les hautes lumières sont écrêtées. Gratuit, sur votre appareil.",
    intro: "Histogramme d’image montre comment les tons d’une image se répartissent du noir au blanc, pour la luminosité et pour les canaux rouge, vert et bleu. D’un coup d’œil, vous voyez si une photo est sous-exposée ou surexposée, et l’outil indique quelle part est noir pur ou blanc pur, là où les détails sont perdus. Un tableau donne la moyenne, la médiane, la dispersion et la plage de chaque canal, et vous pouvez télécharger le graphique ou les valeurs en CSV.",
    seoTitle: "Histogramme d’image – RGB et exposition, gratuit",
    seoDescription: "Affichez l’histogramme RGB et de luminosité d’une image en ligne, avec écrêtage, moyenne et dispersion par canal. Téléchargez en PNG ou CSV. Gratuit.",
    keywords: [
      "histogramme image",
      "histogramme rgb en ligne",
      "histogramme photo",
      "vérifier l’exposition d’une photo",
      "répartition des couleurs d’une image"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image",
        description: "Déposez ou choisissez une photo ou une image."
      },
      {
        title: "Lisez le graphique",
        description: "Passez du RGB à la luminosité et à chaque couleur."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le graphique en PNG ou les chiffres en CSV."
      }
    ],
    features: [
      {
        title: "L’exposition d’un coup d’œil",
        description: "Les tons, des ombres à gauche aux hautes lumières à droite."
      },
      {
        title: "Contrôle de l’écrêtage",
        description: "La part de noir pur ou de blanc pur."
      },
      {
        title: "Par canal",
        description: "Moyenne, médiane, dispersion et plage pour chaque couleur."
      }
    ],
    faqs: [
      {
        question: "Comment lire un histogramme ?",
        answer: "À gauche les tons sombres, à droite les tons clairs ; la hauteur indique combien de pixels ont ce ton. Une accumulation contre l’un des bords signifie des détails perdus."
      },
      {
        question: "Qu’est-ce que l’écrêtage ?",
        answer: "Des pixels en noir pur ou en blanc pur. Un peu, c’est normal ; de grandes zones signifient que les ombres ou les hautes lumières n’ont plus de détails."
      },
      {
        question: "Les pixels transparents sont-ils comptés ?",
        answer: "Non. Les pixels entièrement transparents sont exclus."
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "exif-viewer": {
    name: "Visionneuse EXIF",
    shortName: "Visionneuse EXIF",
    tagline: "Affichez les métadonnées cachées d’une photo : appareil, objectif, réglages, date de prise de vue et position GPS. Gratuit, le fichier reste sur votre appareil.",
    intro: "Visionneuse EXIF affiche les informations que les appareils photo et les téléphones enregistrent dans une photo. Un résumé indique l’appareil et l’objectif, les réglages d’exposition (ouverture, vitesse d’obturation, ISO et focale), la date de prise de vue et le logiciel utilisé, ainsi que la position GPS si elle a été enregistrée, avec un lien pour la voir sur une carte. Chaque champ est listé par section : EXIF, GPS, légendes et droits IPTC, XMP et profil colorimétrique. Téléchargez le tout en JSON, ou supprimez-le avec Supprimer les métadonnées d’une image.",
    seoTitle: "Visionneuse EXIF – Métadonnées et GPS d’une photo",
    seoDescription: "Affichez les métadonnées EXIF d’une photo en ligne : appareil, objectif, réglages, date et position GPS, plus IPTC et XMP. Gratuit, sans envoi de la photo.",
    keywords: [
      "lire les données exif",
      "voir les métadonnées d’une photo",
      "exif viewer en ligne",
      "afficher exif photo",
      "trouver le lieu d’une photo"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo",
        description: "Déposez ou choisissez un JPG, HEIC, TIFF, PNG, WebP ou AVIF."
      },
      {
        title: "Lisez les détails",
        description: "Consultez le résumé et chaque champ de métadonnées."
      },
      {
        title: "Enregistrez ou supprimez",
        description: "Téléchargez les métadonnées en JSON, ou supprimez-les avant de partager."
      }
    ],
    features: [
      {
        title: "Appareil et réglages",
        description: "Appareil, objectif, ouverture, vitesse d’obturation, ISO et focale."
      },
      {
        title: "Vérification du lieu",
        description: "Affiche la position GPS que révèle une photo."
      },
      {
        title: "Tous les champs",
        description: "EXIF, GPS, IPTC, XMP et profil colorimétrique."
      }
    ],
    faqs: [
      {
        question: "Pourquoi n’y a-t-il aucune métadonnée ?",
        answer: "Beaucoup d’applications et de sites les suppriment à l’enregistrement ou au partage, et les captures d’écran n’en ont généralement pas."
      },
      {
        question: "Les autres peuvent-ils voir où ma photo a été prise ?",
        answer: "Si elle contient des données GPS, oui, à partir du fichier d’origine. Supprimez-les avec Supprimer les métadonnées d’une image avant de la partager."
      },
      {
        question: "Ma position est-elle envoyée quelque part ?",
        answer: "Non. Le lien de carte n’ouvre OpenStreetMap que si vous cliquez dessus."
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "transparent-png-maker": {
    name: "Créateur de PNG transparent",
    shortName: "PNG transparent",
    tagline: "Rendez transparente une couleur d’arrière-plan, comme le blanc derrière un logo, et enregistrez le résultat en PNG. Gratuit, sur votre appareil.",
    intro: "Créateur de PNG transparent supprime une couleur d’arrière-plan unie et enregistre l’image en PNG avec transparence, prête à placer sur un site web, une diapositive ou une maquette. La couleur d’arrière-plan est détectée pour vous, ou choisissez n’importe quelle couleur de l’image. La tolérance définit à quel point une couleur doit être proche, la douceur des bords adoucit le contour, et « Seulement l’arrière-plan » laisse intacte la même couleur à l’intérieur de votre logo. Les pixels du bord perdent la teinte de l’ancien fond, si bien qu’aucun liseré blanc ne subsiste.",
    seoTitle: "Créateur de PNG transparent – Supprimer une couleur",
    seoDescription: "Rendez une couleur de fond transparente en ligne : supprimez le blanc derrière un logo, bords lissés, sans liseré. Enregistrez en PNG. Gratuit, sans envoi.",
    keywords: [
      "png transparent",
      "rendre le fond transparent",
      "supprimer fond blanc",
      "logo fond transparent",
      "créer un png transparent"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image",
        description: "Déposez ou choisissez un logo, une icône ou un graphisme sur fond uni."
      },
      {
        title: "Choisissez la couleur",
        description: "Gardez l’arrière-plan détecté ou choisissez une couleur, et réglez la tolérance."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PNG transparent."
      }
    ],
    features: [
      {
        title: "Détecte l’arrière-plan",
        description: "La couleur du pourtour est choisie pour vous."
      },
      {
        title: "Seulement l’arrière-plan",
        description: "La même couleur à l’intérieur du sujet est conservée."
      },
      {
        title: "Bords nets",
        description: "Des bords doux sans liseré résiduel."
      }
    ],
    faqs: [
      {
        question: "Quelles images conviennent le mieux ?",
        answer: "Les logos, icônes, signatures et graphismes sur une seule couleur unie. Pour des photos de personnes ou d’objets, utilisez Supprimer l’arrière-plan."
      },
      {
        question: "Pourquoi des parties de mon logo ont-elles disparu ?",
        answer: "Elles ont la même couleur que l’arrière-plan. Cochez « Seulement l’arrière-plan » ou baissez la tolérance."
      },
      {
        question: "Pourquoi enregistrer en PNG ?",
        answer: "Le PNG conserve la transparence ; le JPG en est incapable."
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "image-color-replacer": {
    name: "Remplacer une couleur dans une image",
    shortName: "Remplacer couleur",
    tagline: "Remplacez une couleur d’une image par une autre, en conservant ses nuances et sa texture. Gratuit, sur votre appareil.",
    intro: "Remplacer une couleur dans une image change en une nouvelle couleur toutes les parties de l’image qui ont la couleur choisie : changez la couleur d’un produit, d’un logo, d’un bouton sur une capture d’écran ou d’un mur sur une photo. Cliquez sur la couleur dans l’image, choisissez la nouvelle et réglez à quel point les couleurs doivent être proches. « Conserver les nuances et la texture » décale ensemble les tons clairs et foncés pour que le résultat reste naturel ; désactivez-le pour des couleurs unies et exactes dans les graphismes. Le téléchargement garde le format d’origine et la taille réelle.",
    seoTitle: "Remplacer une couleur dans une image – Gratuit",
    seoDescription: "Remplacez une couleur dans une image en ligne : cliquez sur une couleur, choisissez-en une autre, gardez les nuances. Photos, logos et graphismes. Gratuit.",
    keywords: [
      "changer la couleur d’une image",
      "remplacer une couleur dans une image",
      "changer la couleur d’une photo en ligne",
      "changer couleur logo",
      "modifier couleur image"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image",
        description: "Déposez ou choisissez une photo, un logo ou un graphisme."
      },
      {
        title: "Choisissez les couleurs",
        description: "Cliquez sur la couleur à remplacer et choisissez la nouvelle."
      },
      {
        title: "Téléchargez",
        description: "Réglez la tolérance et enregistrez l’image."
      }
    ],
    features: [
      {
        title: "Rendu naturel",
        description: "Les nuances et la texture suivent la couleur."
      },
      {
        title: "Exact pour les graphismes",
        description: "Des couleurs unies pour les logos et les icônes."
      },
      {
        title: "Taille réelle",
        description: "Format et résolution d’origine."
      }
    ],
    faqs: [
      {
        question: "Pourquoi toute la couleur n’a-t-elle pas changé ?",
        answer: "Les teintes trop éloignées de celle sur laquelle vous avez cliqué sont laissées telles quelles. Augmentez la tolérance."
      },
      {
        question: "Pourquoi d’autres parties ont-elles aussi changé ?",
        answer: "Elles sont proches de la couleur choisie. Baissez la tolérance ou la douceur."
      },
      {
        question: "Puis-je plutôt rendre une couleur transparente ?",
        answer: "Oui, avec Créateur de PNG transparent."
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "app-icon-generator": {
    name: "Générateur d’icônes d’application",
    shortName: "Icônes d’app",
    tagline: "Créez toutes les tailles d’icônes d’application pour iOS, Android et les applications web à partir d’une image, prêtes pour votre projet. Gratuit, en ZIP.",
    intro: "Générateur d’icônes d’application transforme une image en tous les fichiers d’icône dont une application a besoin. Pour iOS, il crée l’AppIcon.appiconset de Xcode avec toutes les tailles iPhone, iPad et App Store et son Contents.json ; pour Android, les icônes de lanceur pour chaque densité d’écran, les icônes rondes, les calques d’icône adaptative avec leur XML et l’icône Play Store ; pour les applications web, les icônes de 192 et 512 px, une icône maskable et le manifeste. Le motif est redimensionné avec un rééchantillonnage de haute qualité et reste dans la zone de sécurité de chaque plateforme.",
    seoTitle: "Générateur d’icônes d’app – iOS, Android et PWA",
    seoDescription: "Générez des icônes d’app pour iOS (AppIcon.appiconset), Android (mipmap, adaptatives) et PWA (maskable) à partir d’une image. ZIP gratuit, sans envoi.",
    keywords: [
      "générateur d’icônes d’application",
      "générateur icône ios",
      "générateur icône android",
      "créer une icône d’application",
      "icône pwa"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image",
        description: "Déposez ou choisissez une image carrée de 1024 × 1024 px ou plus."
      },
      {
        title: "Choisissez les plateformes",
        description: "iOS, Android et web, l’arrière-plan et la marge."
      },
      {
        title: "Téléchargez le ZIP",
        description: "Copiez chaque dossier dans le projet de votre application."
      }
    ],
    features: [
      {
        title: "Toutes les tailles",
        description: "iPhone, iPad, App Store, densités Android et PWA."
      },
      {
        title: "Prêt à l’emploi",
        description: "Contents.json, XML adaptatif et manifeste web inclus."
      },
      {
        title: "Zones de sécurité",
        description: "Le motif reste à l’abri des masques arrondis et circulaires."
      }
    ],
    faqs: [
      {
        question: "Quelle taille doit faire mon image ?",
        answer: "Au moins 1024 × 1024 px, carrée, pour une icône App Store nette."
      },
      {
        question: "Pourquoi les icônes iOS ont-elles un arrière-plan ?",
        answer: "Apple n’accepte pas les icônes d’application transparentes : la transparence est donc remplie avec la couleur d’arrière-plan."
      },
      {
        question: "Que sont les icônes adaptatives et maskable ?",
        answer: "Des icônes dont la forme est définie par le téléphone ou le navigateur (cercle, squircle). Le motif reste au centre pour que rien ne soit coupé."
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "image-annotator": {
    name: "Annoter une image",
    shortName: "Annoter image",
    tagline: "Ajoutez des flèches, des cadres, des cercles, du texte, des surlignages et des étapes numérotées à une capture d’écran ou une photo. Gratuit, sur votre appareil.",
    intro: "Annoter une image vous permet de marquer une capture d’écran ou une photo pour expliquer quelque chose : pointez avec des flèches, encadrez des zones avec des rectangles ou des ellipses, dessinez à main levée, surlignez du texte, ajoutez des libellés et des étapes numérotées pour des instructions. Choisissez la couleur et l’épaisseur, déplacez ou supprimez n’importe quelle annotation, et annulez ou rétablissez. Les annotations sont proportionnées à l’image, et le téléchargement est en pleine résolution, en PNG ou JPG. Floutez ou pixellisez ce qui est privé, comme des noms, des visages ou des plaques d’immatriculation.",
    seoTitle: "Annoter une image – Flèches et texte, gratuit",
    seoDescription: "Annotez des images en ligne : flèches, cadres, cercles, texte, surlignage et étapes numérotées sur captures ou photos. PNG ou JPG en taille réelle. Gratuit.",
    keywords: [
      "annoter une image",
      "annoter une capture d’écran",
      "ajouter une flèche sur une image",
      "ajouter du texte sur une photo",
      "annoter photo en ligne"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image",
        description: "Déposez ou choisissez une capture d’écran ou une photo."
      },
      {
        title: "Annotez-la",
        description: "Choisissez un outil et une couleur, puis dessinez sur l’image."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez l’image annotée en PNG ou JPG. Ou copiez-la pour la coller directement dans une discussion, un e-mail ou un document."
      }
    ],
    features: [
      {
        title: "Toutes les annotations courantes",
        description: "Flèches, cadres, ellipses, lignes, crayon, surligneur, texte et étapes numérotées."
      },
      {
        title: "Facile à corriger",
        description: "Sélectionnez, déplacez, supprimez, annulez et rétablissez."
      },
      {
        title: "Pleine résolution",
        description: "Les annotations sont dessinées sur l’image en taille réelle."
      }
    ],
    faqs: [
      {
        question: "Comment ajouter du texte ?",
        answer: "Choisissez Texte, tapez dans la zone, puis cliquez à l’endroit voulu."
      },
      {
        question: "Comment déplacer ou supprimer une annotation ?",
        answer: "Choisissez Sélectionner et déplacer, cliquez sur l’annotation, puis faites-la glisser ou appuyez sur Supprimer."
      },
      {
        question: "Puis-je masquer des informations privées ?",
        answer: "Oui. Choisissez Flouter ou Pixelliser et faites glisser sur la zone. L’effet est créé à partir de l’image elle-même : le détail masqué disparaît du fichier téléchargé, au lieu d’être recouvert par un calque qu’on pourrait retirer."
      },
      {
        question: "Mon image est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "color-converter": {
    name: "Convertisseur de couleurs",
    shortName: "Convertisseur couleurs",
    tagline: "Convertissez n’importe quelle couleur entre HEX, RGB, HSL, HSV, CMYK, Lab et OKLCH, et copiez-la en un clic. Gratuit, sur votre appareil.",
    intro: "Le convertisseur de couleurs transforme une couleur écrite dans un format en tous les autres : HEX pour le web, RGB, HSL et HSV pour les logiciels de graphisme, CMYK pour l’impression, et CIE Lab et OKLCH pour le CSS moderne et le travail de la couleur. Saisissez ou collez n’importe lequel d’entre eux, ou un nom CSS comme tomato, ou utilisez le sélecteur de couleur. Chaque valeur a un bouton pour la copier, et le nom de couleur CSS le plus proche est aussi affiché.",
    seoTitle: "Convertisseur de couleurs – HEX, RGB, HSL, CMYK, gratuit",
    seoDescription: "Convertissez des couleurs entre HEX, RGB, HSL, HSV, CMYK, Lab et OKLCH en un instant, avec boutons de copie et nom CSS le plus proche. Gratuit, sans envoi.",
    keywords: [
      "convertisseur de couleurs",
      "hex en rgb",
      "rgb en hex",
      "hex en cmjn",
      "convertir couleur hex"
    ],
    howToSteps: [
      {
        title: "Saisissez une couleur",
        description: "Tapez-la ou collez-la dans n’importe quel format, ou choisissez-la avec le sélecteur."
      },
      {
        title: "Lisez les résultats",
        description: "Voyez-la dans tous les formats, avec le nom CSS le plus proche."
      },
      {
        title: "Copiez ce qu’il vous faut",
        description: "Copiez n’importe quelle valeur en un clic."
      }
    ],
    features: [
      {
        title: "Tous les formats courants",
        description: "HEX, RGB, HSL, HSV, CMYK, CIE Lab et OKLCH."
      },
      {
        title: "Comprend ce que vous collez",
        description: "Avec ou sans #, virgules ou espaces, et les noms CSS."
      },
      {
        title: "Transparence conservée",
        description: "Les valeurs alpha sont gardées d’un format à l’autre."
      }
    ],
    faqs: [
      {
        question: "Comment convertir du HEX en RGB ?",
        answer: "Collez le code HEX, par exemple #3366CC, et lisez la ligne RGB : rgb(51 102 204). Tous les autres formats s’affichent en même temps."
      },
      {
        question: "La valeur CMYK est-elle exacte pour l’impression ?",
        answer: "C’est une conversion standard sans profil d’imprimante, donc un bon point de départ. Un imprimeur peut donner des valeurs un peu différentes pour sa presse."
      },
      {
        question: "Qu’est-ce que OKLCH ?",
        answer: "Une façon plus récente d’écrire les couleurs en CSS, fondée sur la clarté et la vivacité qu’on perçoit dans une couleur. Elle est utile pour créer des gammes de couleurs régulières."
      },
      {
        question: "Faut-il une connexion Internet ?",
        answer: "Seulement pour ouvrir la page. Tout est calculé sur votre appareil, et rien de ce que vous saisissez n’est envoyé nulle part."
      }
    ]
  },
  "color-contrast-checker": {
    name: "Vérificateur de contraste des couleurs",
    shortName: "Vérifier le contraste",
    tagline: "Vérifiez si les couleurs du texte et du fond sont assez lisibles pour WCAG AA et AAA, et obtenez la couleur la plus proche qui réussit.",
    intro: "Le vérificateur de contraste mesure le rapport de contraste entre une couleur de texte et son fond avec la formule WCAG 2.2, et indique s’il réussit AA et AAA pour le texte normal, le grand texte, et les icônes et bordures. Un aperçu en direct montre du vrai texte sur le fond. Quand une paire échoue, l’outil propose la couleur de texte la plus proche qui réussit, avec la même teinte, pour modifier votre design le moins possible.",
    seoTitle: "Vérifier le contraste des couleurs – WCAG AA et AAA",
    seoDescription: "Vérifiez le contraste des couleurs pour WCAG 2.2 AA et AAA, prévisualisez le texte sur le fond et obtenez la couleur la plus proche qui réussit. Gratuit.",
    keywords: [
      "vérificateur de contraste",
      "contraste couleur wcag",
      "calcul rapport de contraste",
      "couleurs accessibles",
      "contraste texte fond"
    ],
    howToSteps: [
      {
        title: "Choisissez deux couleurs",
        description: "Saisissez la couleur du texte et celle du fond, ou choisissez-les."
      },
      {
        title: "Lisez le résultat",
        description: "Voyez le rapport et s’il réussit AA et AAA."
      },
      {
        title: "Corrigez si besoin",
        description: "Utilisez la couleur proposée qui réussit."
      }
    ],
    features: [
      {
        title: "Niveaux WCAG 2.2",
        description: "AA et AAA pour le texte normal et le grand texte, plus les icônes et bordures."
      },
      {
        title: "Aperçu en direct",
        description: "Voyez des titres, du texte et un bouton sur le fond."
      },
      {
        title: "Correction au plus près",
        description: "La couleur la plus proche qui réussit, avec la même teinte."
      }
    ],
    faqs: [
      {
        question: "Quel rapport de contraste me faut-il ?",
        answer: "WCAG AA demande 4,5:1 pour le texte normal et 3:1 pour le grand texte, les icônes et les bordures. AAA demande 7:1 pour le texte normal et 4,5:1 pour le grand texte."
      },
      {
        question: "Qu’est-ce qu’un grand texte ?",
        answer: "24 px et plus, ou du texte en gras à partir d’environ 18,5 px (14 pt)."
      },
      {
        question: "Gère-t-il les couleurs transparentes ?",
        answer: "Oui. Une couleur de texte transparente est mesurée telle qu’elle apparaît sur le fond."
      },
      {
        question: "Faut-il une connexion Internet ?",
        answer: "Seulement pour ouvrir la page. Tout est calculé sur votre appareil, et rien de ce que vous saisissez n’est envoyé nulle part."
      }
    ]
  },
  "paper-size-converter": {
    name: "Convertisseur de formats de papier",
    shortName: "Formats de papier",
    tagline: "Tous les formats de papier standard, A4, Letter, A3 et plus, en mm, pouces, points et pixels à n’importe quel DPI. Gratuit.",
    intro: "Le convertisseur de formats de papier liste les formats standard, ISO A, B et C, les formats américains comme Letter, Legal et Tabloid, les tirages photo, les enveloppes et les formats japonais JIS, en millimètres, centimètres, pouces, points ou pixels. Réglez le DPI pour voir combien de pixels une page demande à l’impression, par exemple 2480 × 3508 pour un A4 à 300 DPI. Saisissez n’importe quelle largeur et hauteur pour la convertir et trouver le format standard le plus proche.",
    seoTitle: "Formats de papier – A4 et Letter en mm, pouces, pixels",
    seoDescription: "Tous les formats de papier standard, A0–A10, Letter, Legal, photo et enveloppes, en mm, pouces, points et pixels à n’importe quel DPI. Tableau gratuit.",
    keywords: [
      "format papier",
      "taille a4 en pixels",
      "format a4 en cm",
      "format letter en mm",
      "tableau des formats de papier"
    ],
    howToSteps: [
      {
        title: "Choisissez un groupe",
        description: "Formats A, américains, B, C, photo, enveloppes ou JIS."
      },
      {
        title: "Choisissez l’unité",
        description: "mm, cm, pouces, points ou pixels, avec votre DPI."
      },
      {
        title: "Convertissez une taille",
        description: "Saisissez une largeur et une hauteur pour la convertir et trouver le format standard le plus proche."
      }
    ],
    features: [
      {
        title: "Tous les formats courants",
        description: "ISO A, B et C, américains, photo, enveloppes et JIS."
      },
      {
        title: "Des pixels pour imprimer",
        description: "Les tailles en pixels au DPI de votre choix."
      },
      {
        title: "Le standard le plus proche",
        description: "Trouvez de quel papier une taille se rapproche le plus."
      }
    ],
    faqs: [
      {
        question: "Combien de pixels fait un A4 ?",
        answer: "À 300 DPI, un A4 fait 2480 × 3508 pixels ; à 150 DPI, 1240 × 1754."
      },
      {
        question: "Quelle différence entre A4 et Letter ?",
        answer: "L’A4 (210 × 297 mm) est utilisé presque partout dans le monde ; le Letter (8,5 × 11 in, 216 × 279 mm) aux États-Unis et au Canada. L’A4 est plus étroit et plus haut."
      },
      {
        question: "Pourquoi les formats ISO sont-ils arrondis ?",
        answer: "La norme les définit en millimètres entiers, chacun étant la moitié du format au-dessus."
      },
      {
        question: "Faut-il une connexion Internet ?",
        answer: "Seulement pour ouvrir la page. Tout est calculé sur votre appareil, et rien de ce que vous saisissez n’est envoyé nulle part."
      }
    ]
  },
  "aspect-ratio-calculator": {
    name: "Calculateur de ratio d’aspect",
    shortName: "Ratio d’aspect",
    tagline: "Trouvez le ratio d’aspect de n’importe quelle largeur et hauteur, et calculez la taille qui garde un ratio comme 16:9. Gratuit.",
    intro: "Le calculateur de ratio d’aspect simplifie n’importe quelle largeur et hauteur en ratio, par exemple 1920 × 1080 en 16:9, et indique le ratio courant correspondant : vidéo, téléphone, tirage photo ou réseaux sociaux. Pour redimensionner en gardant un ratio, saisissez le ratio et un côté pour obtenir l’autre. Une liste de ratios courants, de 1:1 à 21:9 et 9:16 pour les Stories, les remplit en un clic.",
    seoTitle: "Calculer un ratio d’aspect – 16:9, 4:3, 9:16 et plus",
    seoDescription: "Calculez le ratio d’aspect de n’importe quelle taille et la largeur ou la hauteur qui le garde : 16:9, 4:3, 3:2, 1:1, 9:16 et plus. Gratuit, dans le navigateur.",
    keywords: [
      "calculateur ratio d’aspect",
      "calcul 16:9",
      "calculer ratio image",
      "redimensionner en gardant les proportions",
      "format d’image 16:9"
    ],
    howToSteps: [
      {
        title: "Saisissez une taille",
        description: "Tapez la largeur et la hauteur pour obtenir le ratio."
      },
      {
        title: "Ou gardez un ratio",
        description: "Saisissez un ratio et un côté pour obtenir l’autre."
      },
      {
        title: "Utilisez un ratio courant",
        description: "Choisissez 16:9, 4:5, 9:16 et d’autres dans la liste."
      }
    ],
    features: [
      {
        title: "Le ratio le plus simple",
        description: "1920 × 1080 devient 16:9, avec sa valeur décimale."
      },
      {
        title: "Des ratios nommés",
        description: "Le relie aux formats vidéo, téléphone, impression et réseaux sociaux."
      },
      {
        title: "Le côté manquant",
        description: "Calcule la largeur ou la hauteur qui garde le ratio."
      }
    ],
    faqs: [
      {
        question: "Combien fait 16:9 en pixels ?",
        answer: "Les tailles 16:9 courantes sont 1280 × 720, 1920 × 1080 et 3840 × 2160. Saisissez n’importe quelle largeur pour obtenir sa hauteur en 16:9."
      },
      {
        question: "Quel ratio pour Instagram ?",
        answer: "1:1 pour les publications carrées, 4:5 pour les publications en portrait et 9:16 pour les Stories et les Reels."
      },
      {
        question: "Pourquoi mon écran n’est-il pas exactement en 16:9 ?",
        answer: "Certaines tailles en sont proches sans être exactes, comme 1366 × 768. L’outil affiche le ratio courant le plus proche et l’indique comme approximatif."
      },
      {
        question: "Faut-il une connexion Internet ?",
        answer: "Seulement pour ouvrir la page. Tout est calculé sur votre appareil, et rien de ce que vous saisissez n’est envoyé nulle part."
      }
    ]
  },
  "svg-optimizer": {
    name: "Optimiseur SVG",
    shortName: "Optimiseur SVG",
    tagline: "Allégez vos fichiers SVG sans changer leur apparence, avec des réglages qui les gardent redimensionnables. Gratuit, sur votre appareil.",
    intro: "L’optimiseur SVG nettoie les fichiers SVG exportés depuis les logiciels de graphisme, qui contiennent souvent des données d’éditeur, des commentaires, de longues décimales et des définitions inutilisées. Il utilise SVGO, l’optimiseur de référence, avec des réglages sûrs : le viewBox est conservé pour que le dessin reste redimensionnable, les titres restent pour les lecteurs d’écran et les ID ne sont pas renommés sauf si vous le demandez. Comparez côte à côte l’original et la version optimisée avec le poids gagné, puis téléchargez le fichier ou copiez le code.",
    seoTitle: "Optimiseur SVG – Allégez vos fichiers SVG, gratuit",
    seoDescription: "Optimisez vos fichiers SVG en ligne avec SVGO : retirez les données d’éditeur, arrondissez les décimales et allégez sans changer le dessin. Gratuit, sans envoi.",
    keywords: [
      "optimiser svg",
      "optimiseur svg",
      "compresser svg",
      "réduire taille svg",
      "svgo en ligne"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre SVG",
        description: "Déposez un fichier ou collez le code."
      },
      {
        title: "Ajustez les réglages",
        description: "Choisissez les décimales et ce qu’il faut garder ou retirer."
      },
      {
        title: "Téléchargez ou copiez",
        description: "Enregistrez le SVG optimisé ou copiez son code."
      }
    ],
    features: [
      {
        title: "Propulsé par SVGO",
        description: "L’optimiseur SVG de référence, dans votre navigateur."
      },
      {
        title: "Sûr par défaut",
        description: "Garde le viewBox, les titres et les ID, sauf si vous choisissez autrement."
      },
      {
        title: "Côte à côte",
        description: "Comparez avant et après, avec le poids gagné."
      }
    ],
    faqs: [
      {
        question: "Le SVG optimisé sera-t-il différent ?",
        answer: "Pas avec les réglages par défaut. Régler les décimales sur 0 peut décaler de petits détails ; comparez les deux aperçus."
      },
      {
        question: "Pourquoi garder les ID ?",
        answer: "Les sites web et les animations ciblent souvent des parties d’un SVG par leur ID. Ne les raccourcissez que si rien en dehors du fichier ne les utilise."
      },
      {
        question: "De combien sera-t-il allégé ?",
        answer: "Les fichiers issus de logiciels de graphisme s’allègent souvent de 30–70 % ; ceux écrits à la main ou déjà optimisés, moins."
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer: "Non. Il est optimisé sur votre appareil."
      }
    ]
  },
  "svg-to-pdf": {
    name: "SVG en PDF",
    shortName: "SVG → PDF",
    tagline: "Convertissez un dessin, un logo ou un graphique SVG en PDF qui reste net à tous les niveaux de zoom. Gratuit, sur votre appareil.",
    intro: "SVG en PDF convertit un SVG en PDF vectoriel : les lignes et le texte restent nets à l’impression ou au zoom au lieu de se pixeliser. Donnez à la page la taille du dessin, ou centrez-le sur une page A4 ou Letter avec une marge, et vérifiez le résultat dans l’aperçu avant de télécharger. Quelques effets SVG, comme les filtres de flou et le contenu web intégré, ne peuvent pas être dessinés dans un PDF ; la page explique ce qui change.",
    seoTitle: "SVG en PDF – PDF vectoriel toujours net, gratuit",
    seoDescription: "Convertissez un SVG en PDF vectoriel en ligne : lignes et texte nets, page à la taille du dessin ou A4/Letter. Gratuit, sans inscription, sans envoi.",
    keywords: [
      "svg en pdf",
      "convertir svg en pdf",
      "svg en pdf vectoriel",
      "logo svg en pdf",
      "convertisseur svg pdf"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre SVG",
        description: "Déposez un fichier ou collez le code."
      },
      {
        title: "Choisissez la page",
        description: "Taille du dessin, A4 ou Letter, et la marge."
      },
      {
        title: "Téléchargez",
        description: "Vérifiez l’aperçu et enregistrez le PDF."
      }
    ],
    features: [
      {
        title: "Sortie vectorielle",
        description: "Reste net à tous les niveaux de zoom et à toutes les tailles d’impression."
      },
      {
        title: "La page comme vous voulez",
        description: "Taille du dessin, A4 ou Letter, avec marges."
      },
      {
        title: "Vrai aperçu",
        description: "L’aperçu est le PDF que vous téléchargez."
      }
    ],
    faqs: [
      {
        question: "Le PDF sera-t-il net à l’impression ?",
        answer: "Oui. Les formes et le texte restent vectoriels, ils s’impriment donc nettement à toutes les tailles."
      },
      {
        question: "Pourquoi une partie de mon dessin est-elle différente ?",
        answer: "Le PDF ne sait pas dessiner certains effets SVG, comme les filtres de flou et d’ombre ou le HTML intégré. Les formes simples, les dégradés et le texte se convertissent bien."
      },
      {
        question: "Et les polices ?",
        answer: "Les polices courantes fonctionnent ; les polices inhabituelles sont remplacées par une police standard. Convertissez le texte en tracés dans votre logiciel de graphisme pour un rendu exact."
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer: "Non. Le PDF est créé sur votre appareil."
      }
    ]
  },
  "webp-to-pdf": {
    name: "WebP en PDF",
    shortName: "WebP → PDF",
    tagline: "Transformez une ou plusieurs images WebP en un seul PDF, dans l’ordre de votre choix. Gratuit, sur votre appareil.",
    intro: "WebP en PDF réunit des images WebP, le format qu’enregistrent beaucoup de sites web et de téléphones, dans un seul PDF, une image par page, dans l’ordre de votre choix. Les pages peuvent être au format A4, Letter ou à la taille de chaque image, avec des marges si vous le souhaitez. Les images WebP sans perte et transparentes sont placées sans perte et gardent leur transparence ; les photos sont ajoutées en haute qualité. Rien n’est envoyé.",
    seoTitle: "WebP en PDF – Assembler des images WebP, gratuit",
    seoDescription: "Convertissez des images WebP en PDF en ligne : une ou plusieurs, dans votre ordre, en pages A4, Letter ou à la taille de l’image. Gratuit, sans envoi.",
    keywords: [
      "webp en pdf",
      "convertir webp en pdf",
      "images webp en pdf",
      "fusionner webp en pdf",
      "convertisseur webp pdf"
    ],
    howToSteps: [
      {
        title: "Ajoutez vos images WebP",
        description: "Déposez ou choisissez un ou plusieurs fichiers WebP."
      },
      {
        title: "Organisez les pages",
        description: "Faites-les glisser dans l’ordre et choisissez le format de page."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PDF."
      }
    ],
    features: [
      {
        title: "Plusieurs images, un PDF",
        description: "Une image par page, dans l’ordre que vous fixez."
      },
      {
        title: "Qualité préservée",
        description: "Les WebP sans perte et transparents sont placés sans perte."
      },
      {
        title: "Formats de page",
        description: "A4, Letter ou la taille propre de chaque image."
      }
    ],
    faqs: [
      {
        question: "Puis-je mélanger des WebP avec d’autres formats ?",
        answer: "Oui. Des images JPG, PNG, HEIC et TIFF peuvent aller dans le même PDF."
      },
      {
        question: "La transparence est-elle conservée ?",
        answer: "Oui, pour les images WebP transparentes."
      },
      {
        question: "Y a-t-il une limite d’images ?",
        answer: "Seulement la mémoire de votre appareil ; des dizaines d’images passent sans problème sur la plupart des ordinateurs et téléphones."
      },
      {
        question: "Mes images sont-elles envoyées ?",
        answer: "Non. Le PDF est créé sur votre appareil."
      }
    ]
  },
  "pdf-link-checker": {
    name: "Vérificateur de liens PDF",
    shortName: "Vérifier les liens",
    tagline: "Trouvez tous les liens d’un PDF et vérifiez quels liens web sont cassés, redirigés ou injoignables. Gratuit.",
    intro: "Le vérificateur de liens PDF liste tous les liens d’un PDF : liens web et e-mail cliquables, liens vers des pages du document et adresses web écrites dans le texte. Il vérifie chaque lien web et indique lesquels fonctionnent, lesquels sont cassés (comme l’erreur 404), lesquels sont redirigés et vers où, et lesquels sont injoignables ; les liens vers des pages qui n’existent pas dans le PDF sont aussi signalés. Affichez uniquement les problèmes et téléchargez un rapport CSV. Votre PDF reste sur votre appareil ; seules les adresses web sont envoyées à notre serveur pour les vérifier.",
    seoTitle: "Vérifier les liens d’un PDF – Liens cassés, gratuit",
    seoDescription: "Vérifiez tous les liens d’un PDF : liens web cassés, redirigés ou injoignables, et liens vers des pages manquantes. Rapport CSV. Gratuit, PDF non envoyé.",
    keywords: [
      "vérifier liens pdf",
      "liens cassés pdf",
      "vérificateur de liens pdf",
      "tester les liens d’un pdf",
      "pdf link checker"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez le PDF ; ses liens s’affichent."
      },
      {
        title: "Vérifiez les liens web",
        description: "Voyez lesquels fonctionnent, sont redirigés, cassés ou injoignables."
      },
      {
        title: "Corrigez et exportez",
        description: "Filtrez les problèmes et téléchargez un rapport CSV."
      }
    ],
    features: [
      {
        title: "Tous les liens trouvés",
        description: "Liens cliquables, liens vers des pages et adresses écrites dans le texte."
      },
      {
        title: "Résultats clairs",
        description: "Fonctionne, redirigé, cassé avec le code d’erreur, ou injoignable."
      },
      {
        title: "Rapport CSV",
        description: "Partagez la liste ou corrigez les liens dans votre document source."
      }
    ],
    faqs: [
      {
        question: "Mon PDF est-il envoyé ?",
        answer: "Non. Les liens sont lus sur votre appareil. Seules les adresses web sont envoyées à notre serveur, qui visite chacune une fois pour la vérifier."
      },
      {
        question: "Pourquoi un lien qui marche apparaît-il comme injoignable ?",
        answer: "Certains sites bloquent les vérifications automatiques ou répondent lentement. Ouvrez le lien pour le vérifier vous-même."
      },
      {
        question: "Que veut dire « redirigé » ?",
        answer: "L’adresse renvoie vers une autre. Elle fonctionne encore, mais il vaut mieux la remplacer par la nouvelle adresse."
      },
      {
        question: "Les liens e-mail sont-ils vérifiés ?",
        answer: "Non. Les liens e-mail, téléphone et fichier sont listés, mais ne peuvent pas être vérifiés automatiquement."
      }
    ]
  },
  "sharpen-image": {
    name: "Rendre une image nette",
    shortName: "Netteté",
    tagline: "Rendez plus nette une photo un peu floue et vérifiez le résultat en taille réelle avant de la télécharger. Gratuit, sur votre appareil.",
    intro: "Rendre une image nette accentue les contours et les détails fins des photos qui manquent un peu de piqué : photo de téléphone, image redimensionnée ou mise au point légèrement ratée. Choisissez l’intensité, la taille des détails à faire ressortir et le degré de protection des zones lisses comme la peau et le ciel. Une vue côte à côte à 100 % montre exactement ce qui change, car la netteté ne se juge pas sur un petit aperçu. Seule la luminosité est accentuée, donc aucune frange colorée n’apparaît, et la photo garde son format.",
    seoTitle: "Améliorer la netteté d’une photo en ligne, gratuit",
    seoDescription: "Rendez une photo plus nette en ligne : intensité et taille des détails réglables, avant/après en taille réelle, sans franges colorées. Gratuit, sans envoi.",
    keywords: [
      "rendre une image nette",
      "améliorer la netteté d’une photo",
      "déflouter une image",
      "rendre une photo plus nette en ligne",
      "accentuer la netteté"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo",
        description: "Déposez ou choisissez une photo JPG, PNG, WebP, HEIC ou autre."
      },
      {
        title: "Réglez et vérifiez",
        description: "Choisissez l’intensité et cliquez sur la photo pour voir les détails à 100 %."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-la dans le même format que l’original."
      }
    ],
    features: [
      {
        title: "Aperçu en taille réelle",
        description: "Avant et après à 100 %, là où la netteté se voit."
      },
      {
        title: "Aucune frange colorée",
        description: "Seule la luminosité est accentuée."
      },
      {
        title: "Zones lisses protégées",
        description: "La peau, le ciel et le bruit peuvent être épargnés."
      }
    ],
    faqs: [
      {
        question: "Peut-il corriger une photo très floue ?",
        answer: "Aucun outil ne peut recréer des détails jamais capturés. L’accentuation aide les photos un peu floues ; une photo très floue ou bougée paraîtra seulement un peu plus nette."
      },
      {
        question: "Quels réglages utiliser ?",
        answer: "Commencez par les valeurs par défaut. Choisissez une petite taille de détails pour les éléments fins comme les cheveux et le texte, et augmentez « Protéger les zones lisses » si la peau ou le ciel deviennent granuleux."
      },
      {
        question: "Le fichier sera-t-il beaucoup plus lourd ?",
        answer: "Un peu : des détails plus nets prennent un peu plus de place dans un JPG. La photo garde son format et sa taille en pixels."
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "upscale-image": {
    name: "Agrandir une image avec l’IA",
    shortName: "Agrandir avec l’IA",
    tagline: "Agrandissez une image petite ou floue en 2x ou 4x avec une IA qui fonctionne sur votre appareil, pour des détails nets au lieu du flou.",
    intro: "Agrandir une image avec l’IA rend une image à la fois plus grande et plus nette. Un redimensionnement classique ne fait qu’étirer les pixels, si bien qu’une photo agrandie paraît floue. Cet outil utilise Real-ESRGAN, un modèle d’IA entraîné sur de vraies photos, pour redessiner les contours et les détails fins à la nouvelle taille, et pour nettoyer le flou et les blocs JPEG. Il fonctionne sur la carte graphique de votre appareil dans Chrome ou Edge, sur un ordinateur ou un téléphone Android : vos images ne sont donc jamais envoyées. Choisissez 2x ou 4x, comparez n’importe quelle zone en taille réelle avec un agrandissement classique, puis téléchargez le résultat dans le format d’origine de l’image.",
    seoTitle: "Agrandir une image avec l’IA en 2x ou 4x – Gratuit",
    seoDescription: "Agrandissez vos images en 2x ou 4x par IA, gratuitement : contours et détails plus nets qu’un redimensionnement classique. Sans envoi, dans Chrome ou Edge.",
    keywords: [
      "agrandir une image avec l’ia",
      "upscale image ia",
      "augmenter la résolution d’une image",
      "agrandir une image sans perte de qualité",
      "améliorer la qualité d’une image gratuit",
      "upscaler photo en ligne gratuit",
      "rendre une image floue plus nette"
    ],
    howToSteps: [
      {
        title: "Ajoutez une image",
        description: "Déposez une image JPG, PNG, WebP, HEIC, AVIF ou TIFF, ou cliquez pour en choisir une. Les images petites et floues y gagnent le plus."
      },
      {
        title: "Choisissez 2x ou 4x",
        description: "4x rend l’image quatre fois plus large et quatre fois plus haute. Le résultat est limité à 16,7 mégapixels : les images plus grandes peuvent donc être agrandies en 2x."
      },
      {
        title: "Vérifiez une zone en taille réelle",
        description: "Cliquez sur l’image pour choisir une zone, puis comparez l’agrandissement classique avec la version de l’IA à 100 %."
      },
      {
        title: "Téléchargez",
        description: "Cliquez sur Télécharger. L’image entière est agrandie sur votre carte graphique, avec l’avancement affiché, puis enregistrée dans son propre format."
      }
    ],
    features: [
      {
        title: "De vrais détails, pas juste des pixels plus gros",
        description: "L’IA redessine les contours, le texte et les textures à la nouvelle taille, et supprime le flou et les blocs JPEG qu’un redimensionnement classique ne ferait qu’agrandir."
      },
      {
        title: "Aucun envoi",
        description: "Le modèle d’IA (2,4 MB) est téléchargé une seule fois et fonctionne dans votre navigateur. Vos images restent sur votre appareil."
      },
      {
        title: "Voyez le résultat avant de télécharger",
        description: "Comparez n’importe quelle zone de l’image en taille réelle, l’agrandissement classique à côté de la version de l’IA, avant que l’image entière soit agrandie."
      },
      {
        title: "Transparence conservée",
        description: "Les images PNG et WebP avec des zones transparentes restent transparentes, avec des contours lisses."
      }
    ],
    faqs: [
      {
        question: "Quelle différence avec Redimensionner une image ?",
        answer: "Redimensionner une image agrandit une image en étalant les pixels qu’elle contient déjà, si bien que le résultat paraît flou. Cet outil utilise l’IA pour ajouter des détails nets et crédibles. Pour de petits agrandissements d’images déjà nettes, Redimensionner une image est plus rapide."
      },
      {
        question: "Sur quels navigateurs et appareils fonctionne-t-il ?",
        answer: "Chrome et Edge sur ordinateur et sur téléphone Android, en passant par la carte graphique grâce à WebGPU, que la plupart des appareils de ces dernières années prennent en charge. Safari, y compris sur iPhone, et Firefox ne peuvent pas encore l’exécuter. La page vous prévient quand votre navigateur ne le peut pas, et Redimensionner une image fonctionne partout."
      },
      {
        question: "Combien de temps cela prend-il ?",
        answer: "Cela dépend de la carte graphique et de la taille de l’image. Une image de 1 mégapixel prend environ 40 secondes avec la puce graphique intégrée d’un ordinateur portable, et environ une minute sur un téléphone récent. Après le premier aperçu, la page affiche une estimation pour votre appareil."
      },
      {
        question: "Quelle taille peut atteindre le résultat ?",
        answer: "Jusqu’à 16,7 mégapixels, le maximum qu’un navigateur de téléphone peut afficher dans une seule image. Le 4x fonctionne donc pour les images d’environ 1 mégapixel au plus, comme 1150 × 860 pixels, et le 2x pour les images d’environ 4 mégapixels au plus."
      },
      {
        question: "Peut-il restaurer des visages ou des détails manquants ?",
        answer: "Il rend plus net ce qui est là : contours, texte, cheveux et textures. Il ne reconstruit pas les visages ni les détails complètement absents, et les textures très fines comme l’herbe ou un tissu peuvent ressortir un peu lissées."
      },
      {
        question: "Mes images sont-elles envoyées ?",
        answer: "Non. Seul le modèle d’IA est téléchargé dans votre navigateur. Vos images sont traitées sur votre appareil et ne sont envoyées nulle part."
      }
    ]
  },
  "denoise-image": {
    name: "Réduire le bruit d’une image",
    shortName: "Réduire le bruit",
    tagline: "Supprimez le grain et les taches de couleur des photos de nuit et de téléphone en gardant des contours nets. Gratuit, sur votre appareil.",
    intro: "Réduire le bruit d’une image nettoie le grain et les taches colorées qui apparaissent sur les photos prises en faible lumière ou à ISO élevé. L’outil mesure le bruit de votre photo et suggère des réglages adaptés, si bien que les photos propres sont à peine modifiées. Le grain et les taches de couleur ont des réglages séparés, et les contours restent nets tandis que les zones unies sont lissées. Une vue côte à côte à 100 % montre le résultat là où le bruit est vraiment visible.",
    seoTitle: "Réduire le bruit d’une photo en ligne – Gratuit",
    seoDescription: "Supprimez le bruit et le grain de vos photos en ligne : réglages automatiques, grain et couleur séparés, contours nets, aperçu à 100 %. Gratuit, sans envoi.",
    keywords: [
      "réduire le bruit d’une photo",
      "débruiter une image",
      "enlever le grain d’une photo",
      "réduction de bruit en ligne",
      "bruit photo de nuit"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo",
        description: "Le niveau de bruit est mesuré et des réglages sont suggérés."
      },
      {
        title: "Vérifiez en taille réelle",
        description: "Cliquez sur la photo pour comparer les détails à 100 %."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez-la dans le même format que l’original."
      }
    ],
    features: [
      {
        title: "Réglages automatiques",
        description: "Suggérés d’après le niveau de bruit mesuré."
      },
      {
        title: "Grain et couleur séparés",
        description: "Les taches de couleur disparaissent sans lisser les détails."
      },
      {
        title: "Contours nets",
        description: "Les zones unies sont lissées, pas les contours."
      }
    ],
    faqs: [
      {
        question: "Ma photo va-t-elle avoir l’air plastique ?",
        answer: "Pas avec les réglages suggérés : ils sont calibrés pour rapprocher la photo d’un original propre, pas pour la rendre plus lisse que lui. Des réglages très forts peuvent lisser des textures fines comme l’herbe ou un tissu, ce que montre la vue à 100 %."
      },
      {
        question: "D’où vient le bruit ?",
        answer: "Du manque de lumière. Les petits capteurs des téléphones et les réglages ISO élevés ajoutent du grain et des taches colorées, surtout dans les ombres."
      },
      {
        question: "Pourquoi deux réglages de bruit ?",
        answer: "Les taches de couleur peuvent être fortement supprimées sans perte de détails, alors que le grain de luminosité demande plus de douceur pour garder la texture."
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "fix-white-balance": {
    name: "Corriger la balance des blancs",
    shortName: "Balance des blancs",
    tagline: "Supprimez les dominantes jaunes, bleues ou vertes de vos photos automatiquement ou en choisissant un point gris. Gratuit, sur votre appareil.",
    intro: "Corriger la balance des blancs rectifie les photos aux couleurs faussées : jaunes sous un éclairage intérieur, bleues à l’ombre, vertes sous certaines lampes. Cliquez sur Auto pour une correction rapide, ou cliquez sur un élément de la photo qui devrait être gris ou blanc, comme un mur, une feuille de papier ou un nuage, pour un résultat exact. Des curseurs de température, de teinte et de saturation permettent d’affiner, et vous pouvez maintenir un bouton pour comparer avec l’original. Les corrections se font en lumière linéaire, comme dans les appareils photo, pour que les hautes lumières ne se colorent pas.",
    seoTitle: "Corriger la balance des blancs en ligne, gratuit",
    seoDescription: "Corrigez la balance des blancs en ligne : correction auto ou point gris, plus température, teinte et saturation. Enlève les dominantes jaunes et bleues.",
    keywords: [
      "corriger la balance des blancs",
      "correction couleur en ligne",
      "enlever le jaune d’une photo",
      "balance des blancs photo",
      "photo trop bleue"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo",
        description: "Déposez ou choisissez la photo qui a une dominante."
      },
      {
        title: "Corrigez-la",
        description: "Cliquez sur Auto, ou choisissez un élément qui devrait être gris."
      },
      {
        title: "Affinez et téléchargez",
        description: "Réglez la température, la teinte et la saturation, puis enregistrez."
      }
    ],
    features: [
      {
        title: "Choisir un point gris",
        description: "La méthode la plus précise pour fixer les couleurs neutres."
      },
      {
        title: "Correction automatique",
        description: "Une correction rapide pour les scènes courantes."
      },
      {
        title: "Rendu naturel",
        description: "Corrigé en lumière linéaire ; les hautes lumières restent propres."
      }
    ],
    faqs: [
      {
        question: "Pourquoi le mode Auto se trompe-t-il parfois ?",
        answer: "La balance des blancs automatique devine l’éclairage d’après les couleurs de la photo. Quand une seule couleur remplit la scène, comme un coucher de soleil, un champ vert ou un mur rouge, elle se trompe. Choisir un point gris ou blanc est toujours précis."
      },
      {
        question: "Sur quoi cliquer avec « Choisir un gris » ?",
        answer: "Sur tout ce qui devrait être neutre : une feuille blanche, un mur gris, une chemise blanche ou un nuage. Évitez les zones très claires qui sont d’un blanc pur sur la photo."
      },
      {
        question: "Le format du fichier change-t-il ?",
        answer: "Non. Un JPG reste un JPG de haute qualité, et un PNG reste un PNG sans perte."
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "perspective-correction": {
    name: "Corriger la perspective",
    shortName: "Perspective",
    tagline: "Redressez la photo d’un document, d’un tableau blanc ou d’un panneau prise de biais en faisant glisser ses quatre coins. Gratuit.",
    intro: "Corriger la perspective redresse tout ce qui a été photographié de biais : un document posé sur un bureau, un tableau blanc, une affiche, un tableau ou l’enseigne d’un bâtiment. Faites glisser les quatre coins sur ceux de l’objet, et l’outil le transforme en un rectangle propre en gardant autant de détails que la photo en contient. Gardez la forme de la sélection ou choisissez A4, Letter ou carré. L’aperçu se met à jour pendant que vous déplacez les coins.",
    seoTitle: "Corriger la perspective d’une photo en ligne, gratuit",
    seoDescription: "Corrigez la perspective d’une photo en ligne : faites glisser quatre coins pour redresser un document, un tableau blanc ou un panneau, en A4 ou Letter. Gratuit.",
    keywords: [
      "corriger la perspective",
      "corriger la perspective d’une photo",
      "redresser une photo de document",
      "correction trapèze",
      "redresser une photo de feuille"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre photo",
        description: "Une photo prise de biais."
      },
      {
        title: "Faites glisser les coins",
        description: "Placez les quatre poignées sur les coins de l’objet."
      },
      {
        title: "Téléchargez",
        description: "Choisissez la forme et enregistrez l’image redressée."
      }
    ],
    features: [
      {
        title: "Contrôle des quatre coins",
        description: "À la souris ou au doigt, ou avec les flèches du clavier."
      },
      {
        title: "Détails conservés",
        description: "Le résultat est aussi grand que la zone sélectionnée le permet."
      },
      {
        title: "Formats papier",
        description: "Gardez la forme, ou choisissez A4, Letter ou carré."
      }
    ],
    faqs: [
      {
        question: "Puis-je transformer une page redressée en PDF ?",
        answer: "Téléchargez l’image redressée, puis utilisez JPG en PDF pour créer un PDF d’une ou plusieurs pages."
      },
      {
        question: "Pourquoi mon résultat semble-t-il étiré ?",
        answer: "Choisissez la bonne forme : « Comme la sélection » l’estime à partir des coins, mais pour une page photographiée très en biais, mieux vaut choisir A4 ou Letter."
      },
      {
        question: "Sera-t-elle aussi nette que l’original ?",
        answer: "Les parties éloignées de l’appareil ont moins de pixels et ressortent donc un peu plus floues. Prendre la photo le plus droit possible donne le meilleur résultat."
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "photo-collage-maker": {
    name: "Créer un collage photo",
    shortName: "Collage",
    tagline: "Réunissez 2 à 9 photos dans un collage avec des dispositions prêtes, des espacements et des coins arrondis. Gratuit, sans inscription.",
    intro: "Créer un collage photo assemble 2 à 9 photos en un collage. Choisissez une disposition, un format pour Instagram, les Stories, une publication panoramique ou une impression A4, et réglez l’espace entre les photos, la bordure, les coins arrondis et la couleur de fond. Cliquez sur une photo du collage pour zoomer ou choisir la partie visible. Le collage mesure 2400 pixels sur son plus grand côté, assez pour une impression nette, et il est créé entièrement sur votre appareil.",
    seoTitle: "Créer un collage photo en ligne – Gratuit, sans inscription",
    seoDescription: "Créez un collage photo en ligne : 2 à 9 photos, dispositions prêtes, formats carré, 4:5, 9:16 et A4, espacement et coins arrondis. Gratuit, sans envoi.",
    keywords: [
      "créer un collage photo",
      "montage photo en ligne",
      "collage photo gratuit",
      "collage photo instagram",
      "assembler plusieurs photos"
    ],
    howToSteps: [
      {
        title: "Ajoutez vos photos",
        description: "2 à 9 photos, dans l’ordre souhaité."
      },
      {
        title: "Choisissez une disposition",
        description: "Choisissez la disposition, le format, l’espacement et les couleurs."
      },
      {
        title: "Cadrez et téléchargez",
        description: "Cliquez sur une photo pour ajuster son cadrage, puis enregistrez."
      }
    ],
    features: [
      {
        title: "Dispositions prêtes",
        description: "Grilles et dispositions avec photo mise en avant, pour 2 à 9 photos."
      },
      {
        title: "Formats réseaux sociaux et impression",
        description: "1:1, 4:5, 9:16, 16:9 et A4."
      },
      {
        title: "Cadrage photo par photo",
        description: "Zoomez et déplacez chaque photo dans son emplacement."
      }
    ],
    faqs: [
      {
        question: "Quelle est la taille du collage ?",
        answer: "2400 pixels sur son plus grand côté, par exemple 2400 × 2400 pour un collage carré, assez pour une impression de 20 cm à 300 DPI."
      },
      {
        question: "Puis-je utiliser un fond transparent ?",
        answer: "Oui : choisissez PNG et cochez Transparent."
      },
      {
        question: "Puis-je changer l’ordre ?",
        answer: "Oui. Montez ou descendez les photos dans la liste ; la première photo va dans le premier emplacement de la disposition."
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "duplicate-photo-finder": {
    name: "Détecteur de photos en double",
    shortName: "Doublons",
    tagline: "Trouvez les photos en double et presque identiques, y compris les copies redimensionnées et recompressées. Gratuit, et rien n’est envoyé.",
    intro: "Le détecteur de photos en double compare un ensemble de photos et regroupe celles qui sont des copies les unes des autres : fichiers identiques, copies réenregistrées, et versions redimensionnées ou recompressées comme les photos envoyées par une messagerie. Le réglage « Similaires » trouve aussi les prises presque identiques, comme les rafales. Dans chaque groupe, la copie la plus grande et la moins compressée est gardée par défaut, et vous pouvez changer celles à garder. Téléchargez les photos sans doublons dans un ZIP, ou une liste pour les supprimer vous-même. Les photos sont comparées sur votre appareil et jamais envoyées.",
    seoTitle: "Trouver des photos en double – Images similaires, gratuit",
    seoDescription: "Trouvez les photos en double en ligne : copies exactes, versions redimensionnées ou recompressées et prises similaires. Gardez la meilleure, téléchargez un ZIP.",
    keywords: [
      "trouver des photos en double",
      "supprimer les doublons photos",
      "détecteur d’images similaires",
      "photos en double",
      "rechercher des images en double"
    ],
    howToSteps: [
      {
        title: "Ajoutez vos photos",
        description: "Déposez d’un coup les photos de tout un dossier."
      },
      {
        title: "Examinez les groupes",
        description: "Vérifiez chaque groupe et choisissez les copies à garder."
      },
      {
        title: "Téléchargez",
        description: "Récupérez les photos sans doublons dans un ZIP, ou la liste."
      }
    ],
    features: [
      {
        title: "Trouve les vraies copies",
        description: "Repère les photos redimensionnées, recompressées et réenregistrées, pas seulement les fichiers identiques."
      },
      {
        title: "Meilleure copie gardée",
        description: "La copie la plus grande et la moins compressée est choisie par défaut."
      },
      {
        title: "Confidentiel",
        description: "Les photos sont comparées sur votre appareil."
      }
    ],
    faqs: [
      {
        question: "Peut-il supprimer mes doublons ?",
        answer: "Un site web ne peut pas supprimer de fichiers sur votre appareil. Téléchargez les photos sans doublons dans un ZIP, ou utilisez la liste pour supprimer vous-même les copies en trop."
      },
      {
        question: "Comment sait-il que deux photos sont identiques ?",
        answer: "Il crée une petite empreinte de l’apparence de chaque photo, si bien qu’une copie redimensionnée ou recompressée correspond toujours. Les fichiers identiques sont repérés à l’octet près."
      },
      {
        question: "Combien de photos puis-je vérifier ?",
        answer: "Des centaines à la fois sur la plupart des ordinateurs. Chaque photo est réduite à une minuscule empreinte juste après sa lecture, donc la mémoire utilisée reste faible."
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "batch-rename-files": {
    name: "Renommer des fichiers par lot",
    shortName: "Renommer",
    tagline: "Renommez de nombreux fichiers d’un coup avec des numéros, des dates ou rechercher-remplacer, et téléchargez-les dans un ZIP. Gratuit, sur votre appareil.",
    intro: "Renommer des fichiers par lot donne de nouveaux noms à tout un ensemble de fichiers en une seule fois : les photos d’un voyage en Vacances-001.jpg, Vacances-002.jpg et ainsi de suite, des numérisations nommées d’après leur date de création, ou un mot remplacé dans tous les noms. Composez le nouveau nom à partir du nom d’origine, d’un numéro, de la date et de l’heure de prise de vue d’une photo (lues dans la photo elle-même) et de votre propre texte, et vérifiez chaque nouveau nom avant de télécharger. Les navigateurs ne peuvent pas renommer les fichiers sur votre ordinateur : vous obtenez donc des copies renommées dans un ZIP, et vos originaux restent tels quels. Tous les types de fichiers sont acceptés, et rien n’est envoyé.",
    seoTitle: "Renommer plusieurs fichiers à la fois en ligne, gratuit",
    seoDescription: "Renommez plusieurs fichiers d’un coup : numéros, date de prise de vue des photos ou rechercher-remplacer, puis téléchargez un ZIP. Tout format, sans envoi.",
    keywords: [
      "renommer plusieurs fichiers",
      "renommer des fichiers en masse",
      "renommer fichiers par lot",
      "renommer photos par date",
      "renommer plusieurs fichiers en même temps",
      "numéroter des fichiers"
    ],
    howToSteps: [
      {
        title: "Ajoutez vos fichiers",
        description: "Déposez ou choisissez jusqu’à 500 fichiers de tout type : photos, numérisations, documents."
      },
      {
        title: "Composez le nouveau nom",
        description: "Combinez votre propre texte avec le nom d’origine, un numéro et la date de prise de vue, et utilisez rechercher-remplacer si besoin."
      },
      {
        title: "Vérifiez et téléchargez",
        description: "Les anciens et les nouveaux noms sont affichés côte à côte. Téléchargez les copies renommées dans un seul ZIP."
      }
    ],
    features: [
      {
        title: "Numéros et dates",
        description: "Numérotés dans l’ordre de votre choix, avec des zéros devant, ou nommés d’après la date et l’heure de prise de vue de chaque photo."
      },
      {
        title: "Rechercher et remplacer",
        description: "Changez un mot dans tous les noms à la fois, ou supprimez-le."
      },
      {
        title: "Tous les noms affichés d’abord",
        description: "La liste complète des nouveaux noms, avec les doublons numérotés pour que rien ne soit écrasé."
      },
      {
        title: "Tout type de fichier",
        description: "Photos, fichiers RAW, PDF, documents ou musique. L’extension du fichier est toujours conservée."
      }
    ],
    faqs: [
      {
        question: "Pourquoi est-ce que j’obtiens un ZIP au lieu de fichiers renommés ?",
        answer: "Pour votre sécurité, les sites web ne peuvent pas modifier ni renommer les fichiers de votre ordinateur ou de votre téléphone. Vous obtenez des copies renommées dans un ZIP : décompressez-le là où vous voulez les fichiers, et supprimez les originaux si vous n’en avez plus besoin. Les fichiers eux-mêmes sont copiés sans modification, donc les photos ne perdent pas en qualité."
      },
      {
        question: "Comment numéroter des fichiers dans l’ordre ?",
        answer: "Mettez {n} dans le nom, par exemple Vacances-{n}, et choisissez le premier numéro et le nombre de chiffres (3 chiffres donnent 001, 002…). Choisissez si les fichiers sont numérotés dans l’ordre où vous les avez ajoutés, par nom ou par date de prise de vue des photos."
      },
      {
        question: "D’où vient la date ?",
        answer: "Pour les photos, de la date et de l’heure enregistrées par l’appareil photo dans la photo (ses données EXIF), dans les fichiers JPG, HEIC, TIFF et de nombreux fichiers RAW. Si un fichier n’a pas cette date, c’est la date de sa dernière modification qui est utilisée."
      },
      {
        question: "Puis-je renommer des fichiers qui ne sont pas des photos ?",
        answer: "Oui. Tous les types de fichiers sont acceptés : PDF, documents, musique ou vidéos. La date de prise de vue n’est disponible que pour les photos ; les autres balises fonctionnent pour tout. L’extension (.pdf, .mp3) est toujours conservée."
      },
      {
        question: "Que se passe-t-il si deux fichiers reçoivent le même nom ?",
        answer: "Le second reçoit un numéro, par exemple « Vacances (2).jpg », pour qu’aucun fichier ne soit perdu dans le ZIP. La liste signale ces noms pour que vous puissiez modifier le modèle si vous préférez."
      },
      {
        question: "Mes fichiers sont-ils envoyés ?",
        answer: "Non. Les fichiers sont lus et compressés dans votre navigateur et ne quittent jamais votre appareil."
      }
    ]
  },
  "pixel-art-converter": {
    name: "Convertisseur pixel art",
    shortName: "Pixel art",
    tagline: "Transformez une photo ou un dessin en pixel art avec la taille de grille, la palette de couleurs et l’ombrage de votre choix. Gratuit, sur votre appareil.",
    intro: "Le convertisseur pixel art transforme n’importe quelle image en pixel art. Choisissez sa largeur en pixels, d’une minuscule icône de 8 pixels à une scène détaillée de 256 pixels, et le nombre de couleurs : une palette adaptée à votre image, noir et blanc, niveaux de gris ou quatre verts rétro. Un ombrage en aplat, doux ou en motif change le rendu. Téléchargez-le agrandi avec des pixels carrés bien nets et une grille en option, ou à 1 pixel chacun pour les jeux et les éditeurs de pixel art.",
    seoTitle: "Convertir une photo en pixel art en ligne, gratuit",
    seoDescription: "Convertissez une photo en pixel art en ligne : taille de grille, couleurs et ombrage au choix, PNG net ou original à 1 pixel. Gratuit, sans envoi.",
    keywords: [
      "convertisseur pixel art",
      "photo en pixel art",
      "image en pixel art",
      "pixeliser une image",
      "convertir image en 8 bits"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre image",
        description: "Une photo, un dessin ou un logo."
      },
      {
        title: "Choisissez la taille et les couleurs",
        description: "Réglez la largeur en pixels, la palette et l’ombrage."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez en PNG, agrandi ou à 1 pixel chacun."
      }
    ],
    features: [
      {
        title: "Palettes adaptées",
        description: "De 4 à 32 couleurs tirées de votre image."
      },
      {
        title: "Ombrage rétro",
        description: "Tramage en aplat, doux ou en motif."
      },
      {
        title: "Rendu net",
        description: "Des pixels carrés sans flou, avec une grille en option."
      }
    ],
    faqs: [
      {
        question: "Quelle largeur choisir ?",
        answer: "16 à 32 pour les icônes et les sprites, 64 pour des portraits reconnaissables, 128 ou plus pour des scènes détaillées."
      },
      {
        question: "À quoi sert l’option d’ombrage ?",
        answer: "Doux et Motif mélangent les couleurs de la palette en petits points pour suggérer plus de nuances, comme dans les anciens jeux vidéo. Aplat utilise chaque couleur telle quelle."
      },
      {
        question: "Puis-je l’utiliser dans un jeu ?",
        answer: "Oui. « 1 pixel chacun » télécharge l’image à sa vraie taille en pixels, prête pour les moteurs de jeu et les éditeurs de pixel art."
      },
      {
        question: "Ma photo est-elle envoyée ?",
        answer: "Non. Elle est traitée sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "pdf-to-grayscale": {
    name: "PDF en niveaux de gris",
    shortName: "PDF → Gris",
    tagline: "Convertissez un PDF couleur en noir et blanc pour l’impression, avec un texte net et sélectionnable. Gratuit.",
    intro: "PDF en niveaux de gris transforme toutes les couleurs d’un PDF en nuances de gris : texte, formes, graphiques et photos. C’est utile pour voir comment un document s’imprime sur une imprimante noir et blanc, pour économiser l’encre couleur, ou quand un portail demande un fichier en niveaux de gris. Le texte reste du vrai texte sélectionnable et les formes restent nettes, car seules les couleurs changent, pas le contenu. Les photos sont converties en pleine résolution et en haute qualité.",
    seoTitle: "PDF en niveaux de gris – Convertir un PDF en noir et blanc",
    seoDescription: "Convertissez un PDF couleur en niveaux de gris en ligne : texte net et sélectionnable, photos en pleine résolution. Pour imprimer et économiser l’encre.",
    keywords: [
      "pdf en niveaux de gris",
      "convertir pdf en noir et blanc",
      "pdf noir et blanc",
      "pdf en noir et blanc en ligne",
      "enlever la couleur d’un pdf"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre PDF",
        description: "Déposez ou choisissez un PDF de 30 MB maximum."
      },
      {
        title: "Convertissez",
        description: "Chaque couleur devient une nuance de gris."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez le PDF en niveaux de gris."
      }
    ],
    features: [
      {
        title: "Le texte reste du texte",
        description: "Sélectionnable et consultable, pas transformé en images."
      },
      {
        title: "Photos en pleine résolution",
        description: "Les images sont converties sans être réduites."
      },
      {
        title: "Prêt à imprimer",
        description: "Voyez et imprimez exactement ce que donnerait une imprimante noir et blanc."
      }
    ],
    faqs: [
      {
        question: "Le texte sera-t-il toujours sélectionnable ?",
        answer: "Oui. Seules les couleurs changent : le texte, les liens et la mise en page restent tels quels. Les champs de formulaire remplissables sont aplatis : ce qui y est saisi reste sur la page, mais ils ne peuvent plus être remplis."
      },
      {
        question: "Mon PDF sera-t-il plus lourd ?",
        answer: "Cela dépend. Les PDF avec des photos ou des scans deviennent souvent plus légers, car les images en gris demandent moins de données ; un PDF surtout composé de texte peut grossir légèrement."
      },
      {
        question: "Puis-je convertir un PDF protégé par mot de passe ?",
        answer: "Retirez d’abord le mot de passe avec Déverrouiller PDF, puis convertissez-le."
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer: "Oui. Cet outil a besoin de notre serveur : le fichier est donc envoyé via une connexion chiffrée, traité, puis supprimé dès que le résultat vous est renvoyé. Il n’est jamais stocké, partagé ni consulté. La plupart des autres outils de ce site fonctionnent entièrement dans votre navigateur."
      }
    ]
  },
  "scan-to-pdf": {
    name: "Scanner en PDF",
    shortName: "Scanner en PDF",
    tagline: "Transformez des photos de pages papier prises au téléphone en un PDF propre et droit. Les bords sont trouvés pour vous. Gratuit, rien n’est envoyé.",
    intro: "Scanner en PDF transforme des photos de documents, de reçus, de lettres ou de notes en un PDF qui a l’air scanné. Il trouve les bords de chaque page, redresse les pages photographiées de biais et atténue les ombres et l’éclairage inégal pour que le papier ressorte blanc. Choisissez couleur, niveaux de gris ou noir et blanc, A4, Letter ou la forme de la page elle-même, mettez les pages dans l’ordre et téléchargez un seul PDF. Si un bord n’est pas trouvé, faites glisser les coins à leur place. Tout se passe sur votre appareil.",
    seoTitle: "Scanner en PDF : photos de téléphone en PDF net, gratuit",
    seoDescription: "Transformez des photos de documents en PDF propre en ligne : bords trouvés, angles redressés, ombres supprimées, A4 ou Letter. Gratuit, sans envoi ni appli.",
    keywords: [
      "scanner en pdf",
      "scanner un document avec son téléphone",
      "photo en pdf scanner",
      "convertir une photo de document en pdf",
      "scanner de documents en ligne"
    ],
    howToSteps: [
      {
        title: "Ajoutez des photos des pages",
        description: "Prenez-les avec votre téléphone ou choisissez des photos existantes."
      },
      {
        title: "Vérifiez chaque page",
        description: "Les bords sont trouvés pour vous ; faites glisser un coin si besoin."
      },
      {
        title: "Téléchargez le PDF",
        description: "Choisissez le rendu et le format de page, puis enregistrez un seul PDF."
      }
    ],
    features: [
      {
        title: "Bords trouvés automatiquement",
        description: "Les pages sont trouvées et redressées, même de biais."
      },
      {
        title: "Ombres supprimées",
        description: "L’éclairage inégal est atténué et le papier devient blanc."
      },
      {
        title: "Privé",
        description: "Les pages ne quittent jamais votre appareil."
      }
    ],
    faqs: [
      {
        question: "Faut-il une appli ?",
        answer: "Non. Ouvrez cette page sur votre téléphone, ajoutez des photos des pages et téléchargez le PDF."
      },
      {
        question: "Puis-je rechercher ou copier le texte du PDF ?",
        answer: "Pas tout de suite : les pages sont des images. Passez le PDF dans OCR PDF pour ajouter une couche de texte que vous pourrez rechercher et copier."
      },
      {
        question: "Quel rendu choisir ?",
        answer: "Couleur conserve les tampons, les signatures et le surlignage. Niveaux de gris convient à la plupart des textes. Noir et blanc donne les fichiers les plus légers, mais peut perdre le texte pâle ou très petit."
      },
      {
        question: "Et si la page n’est pas trouvée ?",
        answer: "La photo entière est utilisée et rien n’est coupé. Faites glisser les quatre coins sur les coins de la page, ou touchez à nouveau Trouver les bords."
      }
    ]
  },
  "scan-cleaner": {
    name: "Nettoyer un scan",
    shortName: "Nettoyer un scan",
    tagline: "Nettoyez un scan ou une photo de page : ombres atténuées, papier blanc, texte net. Gratuit, sur votre appareil.",
    intro: "Nettoyer un scan rend une page scannée ou une photo de document plus facile à lire et à imprimer. Il atténue les ombres, les coins sombres et l’éclairage inégal, blanchit le papier gris ou jauni et fonce le texte, en couleur, en niveaux de gris ou en noir et blanc. Les photos prises de biais peuvent aussi être redressées. Maintenez le bouton pour comparer avec l’original et vérifiez le résultat en taille réelle avant de télécharger.",
    seoTitle: "Nettoyer un scan : blanchir et améliorer, gratuit",
    seoDescription: "Nettoyez vos documents scannés en ligne : ombres supprimées, papier gris ou jauni blanchi, texte plus foncé, photos redressées. Couleur, gris ou N&B. Gratuit.",
    keywords: [
      "nettoyer un document scanné",
      "blanchir le fond d’un scan",
      "enlever l’ombre d’une photo de document",
      "rendre un scan plus lisible",
      "améliorer un document scanné"
    ],
    howToSteps: [
      {
        title: "Ajoutez votre scan ou votre photo",
        description: "Un scan, ou une photo d’une page."
      },
      {
        title: "Choisissez le rendu",
        description: "Couleur, niveaux de gris ou noir et blanc, et l’intensité."
      },
      {
        title: "Téléchargez",
        description: "Enregistrez la page nettoyée en JPG, ou en PNG pour le noir et blanc."
      }
    ],
    features: [
      {
        title: "Ombres supprimées",
        description: "L’éclairage inégal et les coins sombres sont atténués."
      },
      {
        title: "Papier blanc",
        description: "Le papier gris ou jauni devient blanc ; le texte reste foncé."
      },
      {
        title: "Redressement en plus",
        description: "Les photos prises de biais peuvent être redressées en même temps."
      }
    ],
    faqs: [
      {
        question: "Mon texte sera-t-il plus facile à lire ?",
        answer: "La page paraît plus propre et s’imprime mieux. Le texte pâle, flou ou très petit ne peut pas être récupéré ; pour ces cas, utilisez Niveaux de gris plutôt que Noir et blanc."
      },
      {
        question: "Pourquoi le papier de mon scan est-il gris ?",
        answer: "Les scanners et les appareils photo enregistrent rarement le papier en blanc pur. Le nettoyage mesure la luminosité du papier lui-même sur toute la page et le rend blanc."
      },
      {
        question: "Puis-je nettoyer plusieurs pages à la fois ?",
        answer: "Nettoyer un scan traite une page à la fois. Pour plusieurs pages dans un seul PDF, utilisez Scanner en PDF, qui nettoie chaque page."
      },
      {
        question: "Mon fichier est-il envoyé ?",
        answer: "Non. Il est nettoyé sur votre appareil et ne le quitte jamais."
      }
    ]
  },
  "ocr-multiple-images": {
    name: "OCR de plusieurs images",
    shortName: "OCR d’images",
    tagline: "Extrayez le texte de nombreuses images à la fois, en 19 langues, et téléchargez-le en un seul fichier texte ou un fichier par image. Gratuit.",
    intro: "OCR de plusieurs images lit d’un coup le texte d’une série d’images : photos de documents, captures d’écran, scans ou reçus. Choisissez la langue et, pour les photos de pages papier, faites d’abord trouver et redresser chaque page, ce qui rend la lecture bien plus précise quand une photo a été prise de biais. Copiez chaque texte, ou téléchargez le tout en un seul fichier texte ou en ZIP avec un fichier texte par image. La lecture se fait sur votre appareil : vos images ne sont pas envoyées.",
    seoTitle: "OCR de plusieurs images : extraire le texte en lot",
    seoDescription: "Extrayez le texte de plusieurs images à la fois par OCR : 19 langues, photos de pages redressées d’abord, téléchargement en TXT ou ZIP. Gratuit, sans envoi.",
    keywords: [
      "ocr plusieurs images",
      "ocr par lot",
      "extraire le texte de plusieurs images",
      "image en texte",
      "convertir des images en texte"
    ],
    howToSteps: [
      {
        title: "Ajoutez vos images",
        description: "Photos, captures d’écran ou scans, autant qu’il vous faut."
      },
      {
        title: "Choisissez la langue",
        description: "Et cochez la case s’il s’agit de photos de pages papier."
      },
      {
        title: "Lisez et téléchargez",
        description: "Copiez chaque texte, ou téléchargez un TXT ou un ZIP."
      }
    ],
    features: [
      {
        title: "Plusieurs à la fois",
        description: "Chaque image est lue à son tour, avec la progression affichée."
      },
      {
        title: "19 langues",
        description: "Dont le chinois, le japonais, le coréen, le thaï, le hindi et le russe."
      },
      {
        title: "Photos redressées",
        description: "Les pages photographiées de biais sont trouvées et aplanies avant la lecture."
      }
    ],
    faqs: [
      {
        question: "Quelle est la précision ?",
        answer: "Le texte imprimé net est très bien lu. L’écriture manuscrite, le texte très petit et les photos floues sont mal lus ; vérifiez les noms, les chiffres et les montants avant de les utiliser."
      },
      {
        question: "Quand cocher « Ce sont des photos de pages papier » ?",
        answer: "Quand les images sont des photos de documents prises avec un téléphone, surtout de biais. Laissez décoché pour les captures d’écran et les scans, qui sont déjà à plat."
      },
      {
        question: "Puis-je obtenir un PDF consultable à la place ?",
        answer: "Oui : mettez les images dans un PDF avec Scanner en PDF ou JPG en PDF, puis utilisez OCR PDF."
      },
      {
        question: "Mes images sont-elles envoyées ?",
        answer: "Non. Le texte est lu sur votre appareil ; seules les données de langue sont téléchargées, une fois."
      }
    ]
  },
};
