/* Zaplaz Studio - idioma automatico segun el dispositivo (navigator.languages).
   Idiomas: en, es, pt, fr, de, it. Si no hay coincidencia, se usa ingles.
   Para probar: agrega ?lang=es (o pt, fr, de, it, en) a la URL. */
(function(){
var D={
en:{
title:"Zaplaz Studio | YouTube Thumbnail Design",
desc:"Zaplaz Studio designs professional YouTube thumbnails that help your videos stand out. $7 USD per thumbnail, 3 revisions included.",
ogdesc:"Professional YouTube thumbnails designed to make your content stand out.",
brandAria:"Zaplaz Studio, home",mainAria:"Main",logoAlt:"Zaplaz Studio logo",heroLogoAlt:"Zaplaz Studio",
navWork:"Work",navProcess:"Process",navSize:"Size test",navAbout:"About",navServices:"Services",navContact:"Contact",
h1:"THUMBNAILS THAT GET ATTENTION.",heroP:"Professional YouTube thumbnails designed to make your content stand out.",heroBtn:"Explore My Work",
workH:"Selected thumbnails",viewAria:"View mode",tThumbs:"Thumbnails",tYT:"YouTube view",
note:"Sample titles, descriptions and durations to show how each thumbnail looks on YouTube.",enlarge:"Enlarge",
vids:[
["Iron Man's Power Is INSANE (Marvel Gameplay)","Testing every suit power in a full Marvel Iron Man run.","Thumbnail design: Iron Man firing a beam beside the Marvel Iron Man title"],
["I Survived the Backrooms for 24 Hours","Lost in endless yellow halls, with something following me.","Thumbnail design: shocked creator in a yellow Backrooms hallway with a figure in a hazmat suit"],
["GTA 6 Gameplay #1: The Story Begins","First hours of the new open world. Part 1 of the series.","Thumbnail design: gameplay #1 of Grand Theft Auto VI with a smiling creator holding a controller"],
["Minecraft, But the Earth Is a Giant Block","A trip to space to find out what is hiding on the cube planet.","Thumbnail design: Minecraft Steve in space aiming a laser at a cube-shaped Earth"],
["I'm Done With This Game... Enough","Why I'm walking away after this treasure hunt.","Thumbnail design: creator holding his head beside the word ENOUGH, with a treasure chest and cartoon characters"],
["Who You Are Matters More Than You Think","A short story about identity and finding your place.","Thumbnail design: black and white portrait with neon text asking Who You are?"],
["Why Am I Awake at 3:30 AM?!","The nights I can't sleep, and what I do about it.","Thumbnail design: tired young woman resting her head on her hand beside the text 3:30 AM and why?!"],
["My Story","How I got started, and where I'm going next.","Thumbnail design: young creator sitting in his bedroom with blue LED lights behind the large text My Story"]],
procH:"Before and after",procLead:"Every thumbnail starts as a rough sketch. Drag the slider to see how it turns into the final design.",
aiNote:"AI-generated people",
pauseAria:"Pause autoplay",playAria:"Resume autoplay",
finalAlt:"Final thumbnail",sketchAlt:"Original sketch",tagSketch:"Sketch",tagFinal:"Final",rangeAria:"Compare the sketch and the final thumbnail",chooseAria:"Choose a thumbnail",
tabs:["Iron Man","Backrooms","GTA VI","Minecraft space","ENOUGH","Who You are?","3:30 AM","My Story"],
sizeH:"Small-size test",sizeLead:"Most people see a thumbnail small, on a phone. Pick a design and check that it still reads at real YouTube sizes.",
themeAria:"YouTube theme",dark:"Dark",light:"Light",blur:"Blur test",capHome:"Home feed, about 360 px wide",capSug:"Suggested videos, about 168 px wide",capCompact:"Compact list, about 120 px wide",
channel:"Your channel",smallAlt:"Thumbnail at small size",tip:"Tip: if you can't read the main idea at the smallest size, or with the blur on, the design needs bigger shapes and less text.",
aboutH:"Behind the Designs",aboutP:"I'm a young creative designer passionate about YouTube thumbnails, visual storytelling and digital creativity. I focus on creating eye-catching designs that help content creators present their videos professionally.",
servH:"What I Offer",priceSub:"per thumbnail, 3 revisions included",
o1b:"YouTube Thumbnail Design",o1:"A thumbnail made for your video.",
o2b:"Custom designs",o2:"Based on your video and your idea.",
o3b:"3 revisions included",o3:"Up to three rounds of changes on each thumbnail.",
o4b:"Creative concepts",o4:"Visual composition that guides the eye.",
o5b:"Professional communication",o5:"Clear and friendly from brief to delivery.",
cmpH:"How the price compares",cmpTyp:"Typical starting prices",cmpTypV:"$5 to $20",cmpAvg:"Average price",cmpAvgV:"about $18",cmpHigh:"Higher-end orders",cmpHighV:"$50 and up",
cmpSrc:"Price per YouTube thumbnail on Fiverr, from public listings checked in December 2026. Prices vary by designer, level and extras.",
contH:"LET'S WORK TOGETHER",contP:"Have a video that needs an eye-catching thumbnail? Let's create something great.",subj:"Thumbnail request",
socialAria:"Social media",lbAria:"Enlarged thumbnail",close:"Close",prev:"Previous",next:"Next"
},
es:{
title:"Zaplaz Studio | Diseño de miniaturas para YouTube",
desc:"Zaplaz Studio diseña miniaturas profesionales de YouTube que hacen que tus videos destaquen. 7 USD por miniatura, 3 revisiones incluidas.",
ogdesc:"Miniaturas profesionales de YouTube diseñadas para que tu contenido destaque.",
brandAria:"Zaplaz Studio, inicio",mainAria:"Principal",logoAlt:"Logo de Zaplaz Studio",heroLogoAlt:"Zaplaz Studio",
navWork:"Trabajos",navProcess:"Proceso",navSize:"Prueba de tamaño",navAbout:"Sobre mí",navServices:"Servicios",navContact:"Contacto",
h1:"MINIATURAS QUE LLAMAN LA ATENCIÓN.",heroP:"Miniaturas profesionales de YouTube diseñadas para que tu contenido destaque.",heroBtn:"Ver mis trabajos",
workH:"Miniaturas seleccionadas",viewAria:"Modo de vista",tThumbs:"Miniaturas",tYT:"Vista de YouTube",
note:"Títulos, descripciones y duraciones de ejemplo para mostrar cómo se ve cada miniatura en YouTube.",enlarge:"Ampliar",
vids:[
["El poder de Iron Man es una LOCURA (Gameplay de Marvel)","Probando todos los poderes del traje en una partida completa de Marvel Iron Man.","Diseño de miniatura: Iron Man disparando un rayo junto al título de Marvel Iron Man"],
["Sobreviví 24 horas en los Backrooms","Perdido en pasillos amarillos interminables, con algo siguiéndome.","Diseño de miniatura: creador sorprendido en un pasillo amarillo de los Backrooms con una figura en traje de protección"],
["GTA 6 Gameplay #1: Comienza la historia","Las primeras horas del nuevo mundo abierto. Parte 1 de la serie.","Diseño de miniatura: gameplay #1 de Grand Theft Auto VI con un creador sonriente sosteniendo un mando"],
["Minecraft, pero la Tierra es un bloque gigante","Un viaje al espacio para descubrir qué se esconde en el planeta cubo.","Diseño de miniatura: Steve de Minecraft en el espacio apuntando un láser a una Tierra con forma de cubo"],
["Ya no aguanto este juego... Basta","Por qué me voy después de esta búsqueda del tesoro.","Diseño de miniatura: creador agarrándose la cabeza junto a la palabra ENOUGH, con un cofre del tesoro y personajes de dibujos animados"],
["Quién eres importa más de lo que crees","Una historia corta sobre la identidad y encontrar tu lugar.","Diseño de miniatura: retrato en blanco y negro con texto neón que pregunta Who You are?"],
["¿Por qué me despierto siempre a las 3:30 AM?","Las noches en que no puedo dormir y qué hago al respecto.","Diseño de miniatura: joven cansada apoyando la cabeza en la mano junto al texto 3:30 AM y why?!"],
["Mi historia","Cómo empecé y hacia dónde voy.","Diseño de miniatura: joven creador sentado en su cuarto con luces LED azules detrás del texto grande My Story"]],
procH:"Antes y después",procLead:"Cada miniatura empieza como un boceto. Arrastra el control para ver cómo se convierte en el diseño final.",
aiNote:"Personas generadas por IA",
pauseAria:"Pausar reproducción automática",playAria:"Reanudar reproducción automática",
finalAlt:"Miniatura final",sketchAlt:"Boceto original",tagSketch:"Boceto",tagFinal:"Final",rangeAria:"Comparar el boceto con la miniatura final",chooseAria:"Elige una miniatura",
tabs:["Iron Man","Backrooms","GTA VI","Minecraft en el espacio","ENOUGH","Who You are?","3:30 AM","Mi historia"],
sizeH:"Prueba de tamaño pequeño",sizeLead:"La mayoría de la gente ve las miniaturas en pequeño, en el celular. Elige un diseño y comprueba que se lea bien en los tamaños reales de YouTube.",
themeAria:"Tema de YouTube",dark:"Oscuro",light:"Claro",blur:"Prueba de desenfoque",capHome:"Página de inicio, unos 360 px de ancho",capSug:"Videos sugeridos, unos 168 px de ancho",capCompact:"Lista compacta, unos 120 px de ancho",
channel:"Tu canal",smallAlt:"Miniatura en tamaño pequeño",tip:"Consejo: si no puedes entender la idea principal en el tamaño más pequeño, o con el desenfoque activado, el diseño necesita formas más grandes y menos texto.",
aboutH:"Detrás de los diseños",aboutP:"Soy un joven diseñador creativo apasionado por las miniaturas de YouTube, la narrativa visual y la creatividad digital. Me enfoco en crear diseños llamativos que ayudan a los creadores de contenido a presentar sus videos de forma profesional.",
servH:"Lo que ofrezco",priceSub:"por miniatura, 3 revisiones incluidas",
o1b:"Diseño de miniaturas de YouTube",o1:"Una miniatura hecha para tu video.",
o2b:"Diseños personalizados",o2:"Basados en tu video y tu idea.",
o3b:"3 revisiones incluidas",o3:"Hasta tres rondas de cambios en cada miniatura.",
o4b:"Conceptos creativos",o4:"Composición visual que guía la mirada.",
o5b:"Comunicación profesional",o5:"Clara y amable, desde el pedido hasta la entrega.",
cmpH:"Cómo se compara el precio",cmpTyp:"Precios iniciales típicos",cmpTypV:"$5 a $20",cmpAvg:"Precio promedio",cmpAvgV:"unos $18",cmpHigh:"Pedidos de gama alta",cmpHighV:"$50 o más",
cmpSrc:"Precio por miniatura de YouTube en Fiverr, según publicaciones públicas revisadas en diciembre de 2026. Los precios varían según el diseñador, el nivel y los extras.",
contH:"TRABAJEMOS JUNTOS",contP:"¿Tienes un video que necesita una miniatura llamativa? Creemos algo genial.",subj:"Pedido de miniatura",
socialAria:"Redes sociales",lbAria:"Miniatura ampliada",close:"Cerrar",prev:"Anterior",next:"Siguiente"
},
pt:{
title:"Zaplaz Studio | Design de miniaturas para YouTube",
desc:"A Zaplaz Studio cria miniaturas profissionais de YouTube que fazem seus vídeos se destacarem. 7 USD por miniatura, 3 revisões incluídas.",
ogdesc:"Miniaturas profissionais de YouTube criadas para fazer seu conteúdo se destacar.",
brandAria:"Zaplaz Studio, início",mainAria:"Principal",logoAlt:"Logotipo da Zaplaz Studio",heroLogoAlt:"Zaplaz Studio",
navWork:"Trabalhos",navProcess:"Processo",navSize:"Teste de tamanho",navAbout:"Sobre",navServices:"Serviços",navContact:"Contato",
h1:"MINIATURAS QUE CHAMAM ATENÇÃO.",heroP:"Miniaturas profissionais de YouTube criadas para fazer seu conteúdo se destacar.",heroBtn:"Ver meus trabalhos",
workH:"Miniaturas selecionadas",viewAria:"Modo de exibição",tThumbs:"Miniaturas",tYT:"Visão do YouTube",
note:"Títulos, descrições e durações de exemplo para mostrar como cada miniatura aparece no YouTube.",enlarge:"Ampliar",
vids:[
["O poder do Homem de Ferro é INSANO (Gameplay Marvel)","Testando todos os poderes da armadura em uma jogatina completa de Marvel Iron Man.","Design de miniatura: Homem de Ferro disparando um raio ao lado do título Marvel Iron Man"],
["Sobrevivi 24 horas nos Backrooms","Perdido em corredores amarelos sem fim, com algo me seguindo.","Design de miniatura: criador chocado em um corredor amarelo dos Backrooms com uma figura em traje de proteção"],
["GTA 6 Gameplay #1: A história começa","As primeiras horas do novo mundo aberto. Parte 1 da série.","Design de miniatura: gameplay #1 de Grand Theft Auto VI com um criador sorrindo segurando um controle"],
["Minecraft, mas a Terra é um bloco gigante","Uma viagem ao espaço para descobrir o que se esconde no planeta cubo.","Design de miniatura: Steve do Minecraft no espaço apontando um laser para uma Terra em forma de cubo"],
["Cansei desse jogo... Chega","Por que estou indo embora depois dessa caça ao tesouro.","Design de miniatura: criador com as mãos na cabeça ao lado da palavra ENOUGH, com um baú do tesouro e personagens de desenho"],
["Quem você é importa mais do que você pensa","Uma história curta sobre identidade e encontrar o seu lugar.","Design de miniatura: retrato em preto e branco com texto neon perguntando Who You are?"],
["Por que eu acordo às 3:30 da manhã?","As noites em que não consigo dormir e o que eu faço a respeito.","Design de miniatura: jovem cansada apoiando a cabeça na mão ao lado do texto 3:30 AM e why?!"],
["Minha história","Como eu comecei e para onde estou indo.","Design de miniatura: jovem criador sentado no quarto com luzes de LED azuis atrás do texto grande My Story"]],
procH:"Antes e depois",procLead:"Toda miniatura começa como um esboço. Arraste o controle para ver como ela vira o design final.",
aiNote:"Pessoas geradas por IA",
pauseAria:"Pausar reprodução automática",playAria:"Retomar reprodução automática",
finalAlt:"Miniatura final",sketchAlt:"Esboço original",tagSketch:"Esboço",tagFinal:"Final",rangeAria:"Comparar o esboço com a miniatura final",chooseAria:"Escolha uma miniatura",
tabs:["Homem de Ferro","Backrooms","GTA VI","Minecraft no espaço","ENOUGH","Who You are?","3:30 AM","Minha história"],
sizeH:"Teste de tamanho pequeno",sizeLead:"A maioria das pessoas vê a miniatura pequena, no celular. Escolha um design e confira se ele continua legível nos tamanhos reais do YouTube.",
themeAria:"Tema do YouTube",dark:"Escuro",light:"Claro",blur:"Teste de desfoque",capHome:"Página inicial, cerca de 360 px de largura",capSug:"Vídeos sugeridos, cerca de 168 px de largura",capCompact:"Lista compacta, cerca de 120 px de largura",
channel:"Seu canal",smallAlt:"Miniatura em tamanho pequeno",tip:"Dica: se você não consegue entender a ideia principal no menor tamanho, ou com o desfoque ligado, o design precisa de formas maiores e menos texto.",
aboutH:"Por trás dos designs",aboutP:"Sou um jovem designer criativo apaixonado por miniaturas de YouTube, narrativa visual e criatividade digital. Meu foco é criar designs chamativos que ajudam criadores de conteúdo a apresentar seus vídeos de forma profissional.",
servH:"O que eu ofereço",priceSub:"por miniatura, 3 revisões incluídas",
o1b:"Design de miniaturas de YouTube",o1:"Uma miniatura feita para o seu vídeo.",
o2b:"Designs personalizados",o2:"Baseados no seu vídeo e na sua ideia.",
o3b:"3 revisões incluídas",o3:"Até três rodadas de alterações em cada miniatura.",
o4b:"Conceitos criativos",o4:"Composição visual que guia o olhar.",
o5b:"Comunicação profissional",o5:"Clara e simpática, do briefing à entrega.",
cmpH:"Como o preço se compara",cmpTyp:"Preços iniciais típicos",cmpTypV:"$5 a $20",cmpAvg:"Preço médio",cmpAvgV:"cerca de $18",cmpHigh:"Pedidos de alto nível",cmpHighV:"$50 ou mais",
cmpSrc:"Preço por miniatura de YouTube no Fiverr, com base em anúncios públicos consultados em dezembro de 2026. Os preços variam conforme o designer, o nível e os extras.",
contH:"VAMOS TRABALHAR JUNTOS",contP:"Tem um vídeo que precisa de uma miniatura chamativa? Vamos criar algo incrível.",subj:"Pedido de miniatura",
socialAria:"Redes sociais",lbAria:"Miniatura ampliada",close:"Fechar",prev:"Anterior",next:"Próxima"
},
fr:{
title:"Zaplaz Studio | Design de miniatures YouTube",
desc:"Zaplaz Studio conçoit des miniatures YouTube professionnelles qui font ressortir vos vidéos. 7 USD par miniature, 3 retouches incluses.",
ogdesc:"Des miniatures YouTube professionnelles pour faire ressortir votre contenu.",
brandAria:"Zaplaz Studio, accueil",mainAria:"Principal",logoAlt:"Logo de Zaplaz Studio",heroLogoAlt:"Zaplaz Studio",
navWork:"Réalisations",navProcess:"Processus",navSize:"Test de taille",navAbout:"À propos",navServices:"Services",navContact:"Contact",
h1:"DES MINIATURES QUI ATTIRENT L'ATTENTION.",heroP:"Des miniatures YouTube professionnelles pour faire ressortir votre contenu.",heroBtn:"Voir mes réalisations",
workH:"Miniatures sélectionnées",viewAria:"Mode d'affichage",tThumbs:"Miniatures",tYT:"Vue YouTube",
note:"Titres, descriptions et durées d'exemple pour montrer l'aspect de chaque miniature sur YouTube.",enlarge:"Agrandir",
vids:[
["Les pouvoirs d'Iron Man sont INCROYABLES (Gameplay Marvel)","Test de tous les pouvoirs de l'armure dans une partie complète de Marvel Iron Man.","Design de miniature : Iron Man tirant un rayon à côté du titre Marvel Iron Man"],
["J'ai survécu 24 heures dans les Backrooms","Perdu dans des couloirs jaunes sans fin, avec quelque chose qui me suit.","Design de miniature : créateur choqué dans un couloir jaune des Backrooms avec une silhouette en combinaison de protection"],
["GTA 6 Gameplay #1 : L'histoire commence","Les premières heures du nouveau monde ouvert. Partie 1 de la série.","Design de miniature : gameplay #1 de Grand Theft Auto VI avec un créateur souriant tenant une manette"],
["Minecraft, mais la Terre est un bloc géant","Un voyage dans l'espace pour découvrir ce qui se cache sur la planète cube.","Design de miniature : Steve de Minecraft dans l'espace pointant un laser sur une Terre en forme de cube"],
["J'en ai fini avec ce jeu... Ça suffit","Pourquoi je pars après cette chasse au trésor.","Design de miniature : créateur se tenant la tête à côté du mot ENOUGH, avec un coffre au trésor et des personnages de dessin animé"],
["Qui tu es compte plus que tu ne le crois","Une courte histoire sur l'identité et la recherche de sa place.","Design de miniature : portrait en noir et blanc avec un texte néon demandant Who You are?"],
["Pourquoi je me réveille à 3 h 30 du matin ?","Ces nuits où je n'arrive pas à dormir, et ce que j'y fais.","Design de miniature : jeune femme fatiguée la tête appuyée sur la main à côté du texte 3:30 AM et why?!"],
["Mon histoire","Comment j'ai commencé et où je vais.","Design de miniature : jeune créateur assis dans sa chambre avec des LED bleues derrière le grand texte My Story"]],
procH:"Avant et après",procLead:"Chaque miniature commence par un croquis. Faites glisser le curseur pour voir comment il devient le design final.",
aiNote:"Personnes générées par IA",
pauseAria:"Mettre en pause le défilement automatique",playAria:"Reprendre le défilement automatique",
finalAlt:"Miniature finale",sketchAlt:"Croquis d'origine",tagSketch:"Croquis",tagFinal:"Final",rangeAria:"Comparer le croquis et la miniature finale",chooseAria:"Choisir une miniature",
tabs:["Iron Man","Backrooms","GTA VI","Minecraft dans l'espace","ENOUGH","Who You are?","3:30 AM","Mon histoire"],
sizeH:"Test en petite taille",sizeLead:"La plupart des gens voient les miniatures en petit, sur un téléphone. Choisissez un design et vérifiez qu'il reste lisible aux tailles réelles de YouTube.",
themeAria:"Thème YouTube",dark:"Sombre",light:"Clair",blur:"Test de flou",capHome:"Page d'accueil, environ 360 px de large",capSug:"Vidéos suggérées, environ 168 px de large",capCompact:"Liste compacte, environ 120 px de large",
channel:"Votre chaîne",smallAlt:"Miniature en petite taille",tip:"Astuce : si vous ne comprenez pas l'idée principale à la plus petite taille, ou avec le flou activé, le design a besoin de formes plus grandes et de moins de texte.",
aboutH:"Derrière les designs",aboutP:"Je suis un jeune designer créatif passionné par les miniatures YouTube, la narration visuelle et la créativité numérique. Je me concentre sur la création de designs accrocheurs qui aident les créateurs de contenu à présenter leurs vidéos de façon professionnelle.",
servH:"Ce que je propose",priceSub:"par miniature, 3 retouches incluses",
o1b:"Design de miniatures YouTube",o1:"Une miniature conçue pour votre vidéo.",
o2b:"Designs sur mesure",o2:"Basés sur votre vidéo et votre idée.",
o3b:"3 retouches incluses",o3:"Jusqu'à trois séries de modifications par miniature.",
o4b:"Concepts créatifs",o4:"Une composition visuelle qui guide le regard.",
o5b:"Communication professionnelle",o5:"Claire et chaleureuse, du brief à la livraison.",
cmpH:"Comparaison des prix",cmpTyp:"Prix de départ habituels",cmpTypV:"5 à 20 $",cmpAvg:"Prix moyen",cmpAvgV:"environ 18 $",cmpHigh:"Commandes haut de gamme",cmpHighV:"50 $ et plus",
cmpSrc:"Prix par miniature YouTube sur Fiverr, d'après des annonces publiques consultées en décembre 2026. Les prix varient selon le designer, le niveau et les options.",
contH:"TRAVAILLONS ENSEMBLE",contP:"Une vidéo a besoin d'une miniature accrocheuse ? Créons quelque chose de génial.",subj:"Demande de miniature",
socialAria:"Réseaux sociaux",lbAria:"Miniature agrandie",close:"Fermer",prev:"Précédent",next:"Suivant"
},
de:{
title:"Zaplaz Studio | YouTube-Thumbnail-Design",
desc:"Zaplaz Studio gestaltet professionelle YouTube-Thumbnails, mit denen deine Videos auffallen. 7 USD pro Thumbnail, 3 Überarbeitungen inklusive.",
ogdesc:"Professionelle YouTube-Thumbnails, damit dein Content auffällt.",
brandAria:"Zaplaz Studio, Startseite",mainAria:"Hauptmenü",logoAlt:"Zaplaz-Studio-Logo",heroLogoAlt:"Zaplaz Studio",
navWork:"Arbeiten",navProcess:"Ablauf",navSize:"Größentest",navAbout:"Über mich",navServices:"Leistungen",navContact:"Kontakt",
h1:"THUMBNAILS, DIE AUFFALLEN.",heroP:"Professionelle YouTube-Thumbnails, damit dein Content auffällt.",heroBtn:"Meine Arbeiten ansehen",
workH:"Ausgewählte Thumbnails",viewAria:"Ansichtsmodus",tThumbs:"Thumbnails",tYT:"YouTube-Ansicht",
note:"Beispieltitel, Beschreibungen und Laufzeiten, die zeigen, wie jedes Thumbnail auf YouTube aussieht.",enlarge:"Vergrößern",
vids:[
["Die Kraft von Iron Man ist WAHNSINN (Marvel-Gameplay)","Alle Anzug-Fähigkeiten in einem kompletten Marvel-Iron-Man-Durchgang getestet.","Thumbnail-Design: Iron Man schießt einen Strahl neben dem Titel Marvel Iron Man"],
["Ich habe 24 Stunden in den Backrooms überlebt","Verloren in endlosen gelben Gängen, und etwas folgt mir.","Thumbnail-Design: schockierter Creator in einem gelben Backrooms-Gang mit einer Gestalt im Schutzanzug"],
["GTA 6 Gameplay #1: Die Story beginnt","Die ersten Stunden der neuen offenen Welt. Teil 1 der Serie.","Thumbnail-Design: Gameplay #1 von Grand Theft Auto VI mit einem lächelnden Creator mit Controller"],
["Minecraft, aber die Erde ist ein riesiger Block","Eine Reise ins All, um herauszufinden, was auf dem Würfelplaneten steckt.","Thumbnail-Design: Minecraft-Steve im Weltall, der einen Laser auf eine würfelförmige Erde richtet"],
["Ich bin fertig mit diesem Spiel... Genug","Warum ich nach dieser Schatzsuche aufhöre.","Thumbnail-Design: Creator, der sich an den Kopf fasst, neben dem Wort ENOUGH, mit Schatztruhe und Cartoon-Figuren"],
["Wer du bist, ist wichtiger, als du denkst","Eine kurze Geschichte über Identität und darüber, seinen Platz zu finden.","Thumbnail-Design: Schwarz-Weiß-Porträt mit Neontext, der fragt: Who You are?"],
["Warum bin ich um 3:30 Uhr nachts wach?!","Die Nächte, in denen ich nicht schlafen kann, und was ich dagegen tue.","Thumbnail-Design: müde junge Frau, die den Kopf in die Hand stützt, neben dem Text 3:30 AM und why?!"],
["Meine Geschichte","Wie ich angefangen habe und wohin es geht.","Thumbnail-Design: junger Creator in seinem Zimmer mit blauen LEDs hinter dem großen Text My Story"]],
procH:"Vorher und nachher",procLead:"Jedes Thumbnail beginnt als grobe Skizze. Ziehe den Regler, um zu sehen, wie daraus das fertige Design wird.",
aiNote:"KI-generierte Personen",
pauseAria:"Automatischen Wechsel pausieren",playAria:"Automatischen Wechsel fortsetzen",
finalAlt:"Fertiges Thumbnail",sketchAlt:"Originalskizze",tagSketch:"Skizze",tagFinal:"Fertig",rangeAria:"Skizze und fertiges Thumbnail vergleichen",chooseAria:"Thumbnail auswählen",
tabs:["Iron Man","Backrooms","GTA VI","Minecraft im All","ENOUGH","Who You are?","3:30 AM","Meine Geschichte"],
sizeH:"Test in kleiner Größe",sizeLead:"Die meisten sehen ein Thumbnail klein, auf dem Handy. Wähle ein Design und prüfe, ob es in den echten YouTube-Größen noch lesbar ist.",
themeAria:"YouTube-Design",dark:"Dunkel",light:"Hell",blur:"Unschärfetest",capHome:"Startseite, etwa 360 px breit",capSug:"Vorgeschlagene Videos, etwa 168 px breit",capCompact:"Kompakte Liste, etwa 120 px breit",
channel:"Dein Kanal",smallAlt:"Thumbnail in kleiner Größe",tip:"Tipp: Wenn du die Hauptidee in der kleinsten Größe oder mit Unschärfe nicht erkennst, braucht das Design größere Formen und weniger Text.",
aboutH:"Hinter den Designs",aboutP:"Ich bin ein junger kreativer Designer und begeistere mich für YouTube-Thumbnails, visuelles Storytelling und digitale Kreativität. Mein Fokus liegt auf auffälligen Designs, mit denen Creator ihre Videos professionell präsentieren.",
servH:"Mein Angebot",priceSub:"pro Thumbnail, 3 Überarbeitungen inklusive",
o1b:"YouTube-Thumbnail-Design",o1:"Ein Thumbnail, gemacht für dein Video.",
o2b:"Individuelle Designs",o2:"Basierend auf deinem Video und deiner Idee.",
o3b:"3 Überarbeitungen inklusive",o3:"Bis zu drei Änderungsrunden pro Thumbnail.",
o4b:"Kreative Konzepte",o4:"Bildaufbau, der den Blick lenkt.",
o5b:"Professionelle Kommunikation",o5:"Klar und freundlich, vom Briefing bis zur Lieferung.",
cmpH:"So steht der Preis im Vergleich",cmpTyp:"Typische Einstiegspreise",cmpTypV:"5 bis 20 $",cmpAvg:"Durchschnittspreis",cmpAvgV:"etwa 18 $",cmpHigh:"Hochwertige Aufträge",cmpHighV:"ab 50 $",
cmpSrc:"Preis pro YouTube-Thumbnail auf Fiverr, laut öffentlichen Angeboten, geprüft im Dezember 2026. Die Preise variieren je nach Designer, Level und Extras.",
contH:"LASS UNS ZUSAMMENARBEITEN",contP:"Du hast ein Video, das ein auffälliges Thumbnail braucht? Lass uns etwas Großartiges erschaffen.",subj:"Thumbnail-Anfrage",
socialAria:"Soziale Medien",lbAria:"Vergrößertes Thumbnail",close:"Schließen",prev:"Zurück",next:"Weiter"
},
it:{
title:"Zaplaz Studio | Design di miniature per YouTube",
desc:"Zaplaz Studio crea miniature YouTube professionali che fanno risaltare i tuoi video. 7 USD per miniatura, 3 revisioni incluse.",
ogdesc:"Miniature YouTube professionali pensate per far risaltare i tuoi contenuti.",
brandAria:"Zaplaz Studio, home",mainAria:"Principale",logoAlt:"Logo di Zaplaz Studio",heroLogoAlt:"Zaplaz Studio",
navWork:"Lavori",navProcess:"Processo",navSize:"Test di dimensione",navAbout:"Chi sono",navServices:"Servizi",navContact:"Contatti",
h1:"MINIATURE CHE CATTURANO L'ATTENZIONE.",heroP:"Miniature YouTube professionali pensate per far risaltare i tuoi contenuti.",heroBtn:"Scopri i miei lavori",
workH:"Miniature selezionate",viewAria:"Modalità di visualizzazione",tThumbs:"Miniature",tYT:"Vista YouTube",
note:"Titoli, descrizioni e durate di esempio per mostrare come appare ogni miniatura su YouTube.",enlarge:"Ingrandisci",
vids:[
["Il potere di Iron Man è FOLLE (Gameplay Marvel)","Provo tutti i poteri dell'armatura in una partita completa di Marvel Iron Man.","Design della miniatura: Iron Man che spara un raggio accanto al titolo Marvel Iron Man"],
["Sono sopravvissuto 24 ore nei Backrooms","Perso in corridoi gialli infiniti, con qualcosa che mi segue.","Design della miniatura: creator sotto shock in un corridoio giallo dei Backrooms con una figura in tuta protettiva"],
["GTA 6 Gameplay #1: Inizia la storia","Le prime ore del nuovo mondo aperto. Parte 1 della serie.","Design della miniatura: gameplay #1 di Grand Theft Auto VI con un creator sorridente che tiene un controller"],
["Minecraft, ma la Terra è un blocco gigante","Un viaggio nello spazio per scoprire cosa si nasconde sul pianeta cubo.","Design della miniatura: Steve di Minecraft nello spazio che punta un laser su una Terra a forma di cubo"],
["Ne ho abbastanza di questo gioco... Basta","Perché me ne vado dopo questa caccia al tesoro.","Design della miniatura: creator con le mani sulla testa accanto alla parola ENOUGH, con uno scrigno del tesoro e personaggi dei cartoni"],
["Chi sei conta più di quanto pensi","Una breve storia sull'identità e sul trovare il proprio posto.","Design della miniatura: ritratto in bianco e nero con testo al neon che chiede Who You are?"],
["Perché mi sveglio alle 3:30 di notte?!","Le notti in cui non riesco a dormire e cosa faccio al riguardo.","Design della miniatura: giovane donna stanca con la testa appoggiata alla mano accanto al testo 3:30 AM e why?!"],
["La mia storia","Come ho iniziato e dove sto andando.","Design della miniatura: giovane creator seduto in camera con luci LED blu dietro il grande testo My Story"]],
procH:"Prima e dopo",procLead:"Ogni miniatura nasce come uno schizzo. Trascina il cursore per vedere come diventa il design finale.",
aiNote:"Persone generate dall'IA",
pauseAria:"Metti in pausa la riproduzione automatica",playAria:"Riprendi la riproduzione automatica",
finalAlt:"Miniatura finale",sketchAlt:"Schizzo originale",tagSketch:"Schizzo",tagFinal:"Finale",rangeAria:"Confronta lo schizzo e la miniatura finale",chooseAria:"Scegli una miniatura",
tabs:["Iron Man","Backrooms","GTA VI","Minecraft nello spazio","ENOUGH","Who You are?","3:30 AM","La mia storia"],
sizeH:"Test in formato ridotto",sizeLead:"La maggior parte delle persone vede le miniature piccole, sul telefono. Scegli un design e verifica che resti leggibile alle dimensioni reali di YouTube.",
themeAria:"Tema di YouTube",dark:"Scuro",light:"Chiaro",blur:"Test sfocatura",capHome:"Home, circa 360 px di larghezza",capSug:"Video suggeriti, circa 168 px di larghezza",capCompact:"Elenco compatto, circa 120 px di larghezza",
channel:"Il tuo canale",smallAlt:"Miniatura in formato ridotto",tip:"Consiglio: se non riesci a capire l'idea principale alla dimensione più piccola, o con la sfocatura attiva, il design ha bisogno di forme più grandi e meno testo.",
aboutH:"Dietro i design",aboutP:"Sono un giovane designer creativo appassionato di miniature YouTube, storytelling visivo e creatività digitale. Mi concentro su design accattivanti che aiutano i creator a presentare i propri video in modo professionale.",
servH:"Cosa offro",priceSub:"per miniatura, 3 revisioni incluse",
o1b:"Design di miniature YouTube",o1:"Una miniatura realizzata per il tuo video.",
o2b:"Design personalizzati",o2:"Basati sul tuo video e sulla tua idea.",
o3b:"3 revisioni incluse",o3:"Fino a tre giri di modifiche per ogni miniatura.",
o4b:"Concept creativi",o4:"Una composizione visiva che guida lo sguardo.",
o5b:"Comunicazione professionale",o5:"Chiara e cordiale, dal brief alla consegna.",
cmpH:"Confronto dei prezzi",cmpTyp:"Prezzi di partenza tipici",cmpTypV:"da 5 a 20 $",cmpAvg:"Prezzo medio",cmpAvgV:"circa 18 $",cmpHigh:"Ordini di fascia alta",cmpHighV:"50 $ e oltre",
cmpSrc:"Prezzo per miniatura YouTube su Fiverr, da annunci pubblici consultati a dicembre 2026. I prezzi variano in base al designer, al livello e agli extra.",
contH:"LAVORIAMO INSIEME",contP:"Hai un video che ha bisogno di una miniatura accattivante? Creiamo qualcosa di grande.",subj:"Richiesta di miniatura",
socialAria:"Social media",lbAria:"Miniatura ingrandita",close:"Chiudi",prev:"Precedente",next:"Successiva"
}};

function pick(){
  var q=new URLSearchParams(location.search).get('lang');
  var l=(q?[q]:[]).concat(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'en']);
  for(var i=0;i<l.length;i++){var b=String(l[i]).toLowerCase().split(/[-_]/)[0];if(D[b])return b}
  return 'en';
}
var L=pick(),S=D[L],E=D.en;
function T(k){return S[k]!==undefined?S[k]:E[k]}
window.T=T;window.LANG=L;
var doc=document;
doc.documentElement.lang=L;

[].forEach.call(doc.querySelectorAll('[data-i18n]'),function(e){e.textContent=T(e.getAttribute('data-i18n'))});
[].forEach.call(doc.querySelectorAll('[data-i18n-html]'),function(e){e.innerHTML=T(e.getAttribute('data-i18n-html'))});
[].forEach.call(doc.querySelectorAll('[data-i18n-attr]'),function(e){
  e.getAttribute('data-i18n-attr').split(';').forEach(function(p){var kv=p.split(':');if(kv.length===2)e.setAttribute(kv[0],T(kv[1]))})});

var vids=T('vids');
[].forEach.call(doc.querySelectorAll('.vid'),function(v,k){
  var d=vids[k];if(!d)return;
  v.dataset.title=d[0];v.dataset.desc=d[1];
  v.querySelector('h3').textContent=d[0];v.querySelector('.meta p').textContent=d[1];
  var c=v.querySelector('.card');c.setAttribute('aria-label',T('enlarge')+': '+d[0]);
  c.querySelector('img').alt=d[2];
});
var tabs=T('tabs');
[].forEach.call(doc.querySelectorAll('#process .tab'),function(t){var n=+t.dataset.n-1;if(tabs[n])t.setAttribute('aria-label',tabs[n])});
var mail=doc.querySelector('.contact .btn');
if(mail)mail.href='mailto:vantacreativestudios1@gmail.com?subject='+encodeURIComponent(T('subj'));
})();
