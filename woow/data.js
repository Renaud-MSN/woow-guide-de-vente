// Base documentaire WOOW — modifier ce fichier pour mettre à jour l'application.
// Niveaux : O = information officielle, A = argument commercial, C = à confirmer.
const SITE='https://www.wooweyewear.com/optical/', M='https://www.wooweyewear.com/media/';
const PR='https://www.mynewsdesk.com/design-eyewear-group/pressreleases/woow-new-collection-trick-it-love-it-play-it-asymmetric-3457487';
const CONCEPTS=[
{id:'vice-versa',n:'VICE VERSA',c:'#7a2ff2',tag:'La couleur se renverse.',mat:'Acétate',
 facts:['Montures très légères (communiqué officiel ; poids non communiqué).','Touches de couleur asymétriques au-dessus et au-dessous du tenon.','Accents de couleur inversés sur les embouts de branches, avec un nouvel embout WOOW.'],
 show:['Le dessus puis le dessous du tenon.','Les deux embouts côte à côte : les couleurs sont inversées.','La monture dans la main, puis sur le visage.'],
 short:'Regardez le tenon : la couleur n’est pas la même au-dessus et au-dessous. Et sur les embouts, elle s’inverse. C’est VICE VERSA.',
 long:'WOOW est une marque française, née en 2011 dans un studio parisien. Parmi ses créations, les nouveautés ASYMMETRIC! ont un thème : l’asymétrie. VICE VERSA en fait partie, et ici tout se joue dans la couleur. Regardez le tenon : une touche au-dessus, une autre au-dessous, et elles ne se répètent pas. Suivez ensuite la branche jusqu’à l’embout : les accents de couleur y sont inversés, avec un nouvel embout signé WOOW. De face, vous gardez une monture lisible ; en regardant mieux, on découvre le jeu. Essayez-la : la marque la présente comme une monture très légère. Bougez la tête, regardez-vous de trois quarts, puis de l’autre côté : c’est là qu’elle se révèle. Il existe trois VICE VERSA, chacune avec ses coloris et sa taille. Nous allons chercher celle qui respecte votre visage, puis la couleur qui vous ressemble. Vous la voulez plutôt discrète, ou franchement joyeuse ?',
 who:'La personne qui veut de la couleur avec une construction facile à comprendre, et qui aime qu’on remarque un détail.',
 diff:'La différence se voit au tenon et aux embouts, pas sur un logo.',
 story:'Deux côtés, deux humeurs : faites découvrir un profil, puis l’autre.',
 tips:['Présenter la monture ouverte, les deux embouts visibles.','La poser à côté d’une monture unie pour faire voir le jeu de couleurs.']},
{id:'on-off',n:'ON OFF',c:'#1b0f33',tag:'Un tenon haut, un tenon bas.',mat:'Acétate',
 facts:['Montures monocolores au dessin asymétrique.','Tenon supérieur marqué « ON », tenon inférieur « OFF ».','ON OFF 1 : pantos ou ronde, tenon droit plus haut, tenon gauche plus bas.','ON OFF 2 : pan coupé haut-bas.'],
 show:['La différence de hauteur entre les deux tenons.','Les mentions ON et OFF.','Sur ON OFF 2, le pan coupé.'],
 short:'Une seule couleur, mais regardez les tenons : l’un est haut, l’autre bas. ON d’un côté, OFF de l’autre. L’audace est dans la ligne.',
 long:'Avec ON OFF, la surprise ne vient pas de la couleur : la monture est monochrome. Elle vient du dessin. Regardez les tenons : l’un est placé plus haut, l’autre plus bas. En haut, il est signé ON ; en bas, OFF, comme les deux positions d’un interrupteur. C’est un détail que l’on ne remarque pas toujours au premier regard, et c’est justement ce qui le rend amusant. La monture est en acétate, avec deux modèles. ON OFF 1 laisse planer le doute : pantos ou ronde ? Son calibre de 48 en fait le plus petit des deux. ON OFF 2 ajoute un pan coupé haut-bas, pour un effet plus affirmé, en calibre 51, et il est indiqué unisexe. Essayez-la d’abord en noir, si vous préférez la discrétion : la forme fait déjà tout le travail. Ensuite, nous pourrons oser une couleur. Alors, aujourd’hui, vous êtes plutôt ON ou plutôt OFF ?',
 who:'La personne qui cherche de l’original mais discret : en coloris sombre, l’asymétrie se découvre de près.',
 diff:'L’originalité vient du dessin de la monture, même en monochrome.',
 story:'On / Off : deux positions d’un interrupteur, réunies sur un même visage.',
 tips:['Faire essayer d’abord sans rien annoncer, puis faire remarquer les tenons.','Proposer le noir (100, sur les deux modèles) aux clients prudents.']},
{id:'sweet-salty',n:'SWEET SALTY',c:'#cf3f12',tag:'Douce, avec un tenon pimenté.',mat:'Acier inoxydable',
 facts:['Monture métal aux formes douces.','Petit tenon coloré découpé de façon asymétrique, avec une légère torsion angulaire.','Accent de couleur contrasté sur l’embout.'],
 show:['Le tenon coloré, de près.','La torsion légère de la découpe.','L’embout contrasté.'],
 short:'Des formes douces en métal, et un petit tenon coloré taillé en biais : le sucré et le salé sur la même monture.',
 long:'SWEET SALTY, c’est le sucré-salé appliqué aux lunettes. Le sucré, ce sont les formes douces de la monture, en acier inoxydable. Le salé, c’est le petit tenon coloré, découpé de façon asymétrique. Regardez-le de près : sa coupe donne une légère torsion à la ligne, comme un angle que l’on n’attendait pas. Suivez ensuite la branche jusqu’à l’embout : une touche de couleur contrastée vient répondre au tenon. Rien n’est envahissant. La couleur est concentrée sur de petits détails, et c’est ce qui permet de l’oser sans changer complètement de style. La monture a des plaquettes, et elle existe en deux modèles. SWEET SALTY 1 est la version compacte, en calibre 47. SWEET SALTY 2 est en calibre 51, avec une branche un peu plus courte. Essayons celle qui respecte le mieux votre visage, puis choisissons la couleur. Vous êtes plutôt d’humeur sucrée, ou salée ?',
 who:'La cliente qui hésite à franchir le pas de la couleur : ici elle est concentrée sur de petits détails.',
 diff:'La couleur et l’asymétrie sont concentrées sur le tenon.',
 story:'Le sucré : les formes douces. Le salé : le tenon pimenté.',
 tips:['La montrer en premier à une cliente qui porte habituellement du métal fin.','Orienter la lumière sur le tenon.']},
{id:'with-out',n:'WITH OUT',c:'#007c83',tag:'Avec ou sans couleur.',mat:'Acier inoxydable',
 facts:['Concept homme, décliné en trois formes.','Pont bicolore ou double pont.','Manchons asymétriques, avec ou sans couleur.','Un embout supplémentaire de la même couleur est fourni avec chaque monture (communiqué officiel).'],
 show:['Le pont bicolore ou double.','Les manchons.','L’embout supplémentaire fourni, à vérifier dans la livraison.'],
 short:'Un pont travaillé, et des embouts avec ou sans couleur : un embout supplémentaire est fourni, le porteur choisit son style.',
 long:'WITH OUT, c’est le concept homme, et son nom dit tout : avec ou sans couleur. La monture est en acier inoxydable. Regardez d’abord le pont : selon le modèle, il est bicolore ou double, et c’est lui qui donne du caractère de face. Passez ensuite aux branches. Les embouts jouent l’asymétrie, et la couleur y est une option. Surtout, chaque monture est livrée avec un embout supplémentaire de la même couleur. Vous ne choisissez pas seulement vos lunettes, vous choisissez votre degré d’audace. Il existe trois formes. WITH OUT 1 est en calibre 47, WITH OUT 2 en calibre 53 et WITH OUT 3 en calibre 54, toutes avec des branches de 150. Il y a des plaquettes, que nous ajusterons ensemble. Essayons d’abord la forme qui convient à votre visage, puis décidons de la couleur. Alors, plutôt avec, ou plutôt sans ?',
 who:'L’homme qui veut une monture en métal avec de la personnalité, sans excentricité de face.',
 diff:'L’embout supplémentaire permet de varier entre sobriété et couleur.',
 story:'With or without you : la couleur est une option, le caractère est de série.',
 tips:['Faire la démonstration avec et sans couleur.','Proposer les trois tailles côte à côte.']}];

// [id, concept, nom, réf, style, calibre, nez, branche, plaquettes, coloris, images, argument propre au modèle]
const RAW=[
['vv1','vice-versa','VICE VERSA 1','4040849','Féminin',52,17,145,'Non','0257:Purple Red Blue Granite,0306,0591,100,1127,8909','i43nr3yq/syncedimage_746169 mu3fnyna/syncedimage_746454 kaippipr/syncedimage_746366','Calibre 52 et nez 17 : la proposition intermédiaire en calibre des trois VICE VERSA.'],
['vv2','vice-versa','VICE VERSA 2','4040850','Féminin',51,19,145,'Non','100:Black,1708,2222,3602,4340,5422','45ylujqg/syncedimage_746362 dvjdkkbh/syncedimage_746168 bdxaruve/syncedimage_746361','Le plus petit calibre des VICE VERSA (51), avec un nez de 19.'],
['vv3','vice-versa','VICE VERSA 3','4040851','Féminin',54,17,145,'Non','0367:Opaque Marine Blue,100,1708,4340,5122,7436','jqepp4qy/syncedimage_746264 exfftq2i/syncedimage_746382 bifm4k2x/syncedimage_746461','Le plus grand calibre des VICE VERSA (54) : à proposer quand on veut plus de volume.'],
['oo1','on-off','ON OFF 1','4040839','Féminin',48,21,145,'Non','100:Black,1127,1276,2222,4340','uzklu3yd/syncedimage_746163 wqnjtz5j/syncedimage_746423 qaol2rli/syncedimage_746316','Petit calibre (48), entre pantos et ronde, avec le tenon droit plus haut que le gauche.'],
['oo2','on-off','ON OFF 2','4040840','Unisexe',51,20,145,'Non','0257:Purple Red Blue Granite,100,1127,5122,5422','ngudqkwz/syncedimage_746323 h14pcxej/syncedimage_746231 ydllgeha/syncedimage_746322','La version au pan coupé haut-bas, plus affirmée, indiquée unisexe.'],
['ss1','sweet-salty','SWEET SALTY 1','4040846','Féminin',47,20,145,'Oui','9199:Bright Violet,9298,933,9330,9445,9910','cvxbaju5/syncedimage_746344 lbcnffqt/syncedimage_746345 zzwpqmco/syncedimage_746245','Calibre 47 : la version compacte du concept.'],
['ss2','sweet-salty','SWEET SALTY 2','4040847','Féminin',51,19,140,'Oui','9076:Rust,9086,933,9330,9445,TM01','kfacowo1/syncedimage_746358 pzfl1yqp/syncedimage_746251 bkgdaeti/syncedimage_746357','Calibre 51 avec une branche de 140.'],
['wo1','with-out','WITH OUT 1','4040853','Masculin',47,21,150,'Oui','930:Petrol Blue,933,9913,TM01','0uybffhf/syncedimage_746388 3pxb5jmt/syncedimage_746267 xiebhnn4/syncedimage_746387','Calibre 47 avec une branche longue de 150.'],
['wo2','with-out','WITH OUT 2','4040854','Masculin',53,20,150,'Oui','930:Petrol Blue,933M,9620M,TM01','aocidl2b/syncedimage_746170 rbqfcydt/syncedimage_746462 2ubp1lgt/syncedimage_746389','Calibre 53 : la taille intermédiaire du concept.'],
['wo3','with-out','WITH OUT 3','4040855','Masculin',54,20,150,'Oui','930:Petrol Blue,9309,933M,TM01','3dyjypvh/syncedimage_746391 ybyboisc/syncedimage_746269 fyrjbrvf/syncedimage_746390','Calibre 54 : le plus grand des WITH OUT.']];
const MODELS=RAW.map(r=>{const c=CONCEPTS.find(x=>x.id===r[1]);const slug=r[1];return{id:r[0],c,n:r[2],ref:r[3],style:r[4],cal:r[5],nez:r[6],br:r[7],plq:r[8],
 cols:r[9].split(',').map(s=>{const[a,b]=s.split(':');return{code:a,name:b||''}}),
 imgs:r[10].split(' ').map(p=>M+p+'.jpg'),note:r[11],
 url:SITE+(c.mat==='Acétate'?'acetate':'stainless-steel')+'/'+slug+'/'+slug+'-'+r[3]}});

const BRAND=[['O','WOOW est une marque française de lunettes, fondée en 2011 dans un studio parisien.'],
['O','La marque veut faire du quotidien une fête et s’adresse aux personnes aventurières et optimistes.'],
['O','Signature maison : des messages en forme de bulles sur les branches (à vérifier sur chaque monture).'],
['O','Nouveautés « Trick it, love it, play it : ASYMMETRIC! » : leur thème est l’asymétrie. Les lunettes sont une attitude.'],
['O','Palette annoncée pour ASYMMETRIC! : lilas, caramel, menthe, corail et violet électrique.'],
['O','Cofondateurs : Nadine Roth et Pascal Jaulent, cofondateurs de Face à Face.']];


const FAQ=[
['Pourquoi choisir WOOW ?','Une marque française à l’esprit joyeux et optimiste.','WOOW est une marque française qui veut mettre de la joie dans le quotidien. Et ses nouveautés ASYMMETRIC! jouent sur l’asymétrie.'],
['Qu’est-ce qui différencie cette monture ?','Montrer le détail propre au concept plutôt que le décrire.','Regardez ici : ce détail fait la personnalité de ce modèle. Prenez-la en main, puis essayez-la.'],
['Comment justifier son prix ?','Aucun prix public n’est confirmé. Justifier par ce qui se voit et se touche : dessin, matière, détail propre au concept.','Ce que vous choisissez, c’est un dessin travaillé jusque dans les détails. Je vous les montre.'],
['Est-elle facile à porter au quotidien ?','Le confort dépend de l’ajustage. Seule VICE VERSA est décrite comme très légère par la marque.','Essayez-la quelques minutes, je l’ajuste, et nous verrons comment vous la sentez.'],
['Quelle est son originalité ?','Nommer le détail du concept. Sur ASYMMETRIC! : couleur (VICE VERSA), tenons (ON OFF, SWEET SALTY), embouts (WITH OUT), double halo (IN OUT).','Son originalité tient dans un détail que je vais vous montrer.'],
['Comment la comparer à une monture plus classique ?','Ne pas dénigrer le classique : proposer l’essai comparé.','Gardons votre style habituel à côté. La classique est rassurante ; celle-ci ajoute une touche à vous. Laquelle vous ressemble le plus aujourd’hui ?'],
['J’ai peur que ce soit trop coloré.','Commencer par le discret puis monter en intensité : ON OFF noir, puis SWEET SALTY, puis VICE VERSA.','Commençons en douceur : la même idée en noir. L’originalité est dans la ligne. Ensuite, si l’envie vient, on ajoute de la couleur.'],
['Quels sont ses détails techniques ?','Ouvrir la fiche du modèle : matière, calibre, nez, branche, plaquettes.','Je vous donne la matière et les dimensions, puis nous vérifions l’ajustage sur vous.']];

CONCEPTS.push({id:'in-out',n:'IN OUT',c:'#d6006c',tag:'Une couleur dedans, une couleur dehors.',mat:'Acétate',
 facts:['Montures optiques à la fois enveloppantes et nettes.','Une couleur à l’intérieur, une autre à l’extérieur : un double halo qui crée un effet de clignement.','Embouts de branches en forme de flèche.'],
 show:['Le double halo de face.','Les embouts en flèche.'],
 short:'Une couleur dedans, une couleur dehors : un double halo autour du regard, qui semble cligner quand vous bougez. Et les embouts en flèche signent le nom : IN OUT.',
 long:'Avec IN OUT, tout se passe entre l’intérieur et l’extérieur. Une couleur est à l’intérieur, une autre à l’extérieur, et ensemble elles dessinent un double halo autour du regard. Regardez la monture de face, puis bougez légèrement la tête : la seconde couleur apparaît et disparaît, comme un clignement. La forme joue sur deux tableaux, à la fois enveloppante et nette. Suivez ensuite la branche jusqu’au bout : l’embout est en forme de flèche. C’est un clin d’œil au nom, une invitation à aller dans la direction que vous voulez. Cette monture en acétate fait partie des nouveautés ASYMMETRIC de WOOW. Elle convient à celles et ceux qui aiment la couleur, mais qui veulent la découvrir en nuances plutôt qu’en bloc. Essayons-la devant le miroir, de face puis de trois quarts. Quelle couleur voulez-vous montrer, et laquelle préférez-vous laisser deviner ?',
 who:'Les amateurs de couleur en nuances.',
 diff:'La couleur change entre l’intérieur et l’extérieur.',
 story:'IN ou OUT : aller dans la direction de son choix.',
 tips:['Faire essayer face au miroir, de face puis de trois quarts.']});

const GM={id:'good-move',n:'GOOD MOVE',c:'#a85d00',tag:'Un coup d’avance.',mat:'Métal et acétate',
 facts:['Tenon épais qui donne son caractère au concept.','Contour graphique fin et contrasté ; contrastes subtils de couleurs et d’épaisseurs.','Deux formes : ronde et hexagonale.'],
 show:['Le tenon épais.','Le contour contrasté.'],
 short:'Un tenon épais, un contour fin et contrasté : GOOD MOVE joue sur les couleurs et les épaisseurs, avec une douceur taquine. Deux formes : ronde ou hexagonale.',
 long:'GOOD MOVE, c’est une monture pensée pour une femme qui aime avoir un coup d’avance. Chez WOOW, les noms parlent de jeu, et celui-ci évoque le bon coup, la stratégie avec une pointe d’espièglerie. Regardez d’abord le tenon : il est épais, et c’est lui qui donne son caractère à la monture. Suivez ensuite le contour : il est fin et graphique, avec un contraste net. Tout le concept tient dans cette opposition entre les couleurs et les épaisseurs. Le résultat reste doux et raffiné, avec un côté taquin qui se découvre en s’approchant. Il existe deux formes, une ronde et une hexagonale. La ronde adoucit, l’hexagonale affirme davantage le regard. Essayons les deux l’une après l’autre, vous verrez tout de suite laquelle vous ressemble. Ensuite nous choisirons la couleur, avec plusieurs coloris pour chaque modèle. Alors, quel sera votre prochain coup : la douceur ou le caractère ?',
 who:'Une femme qui aime avoir un coup d’avance.',
 diff:'L’opposition des couleurs et des épaisseurs.',
 story:'Le bon coup, entre stratégie et espièglerie.',
 tips:['Essayer la ronde et l’hexagonale l’une après l’autre.']};
CONCEPTS.push(GM);
[['gm1','GOOD MOVE 1','4040835',49,22,'0210:Gradient Black Turquoise,1015,3177,3603,5465,7436','d5ro4hbk/syncedimage_739388 iqhpcc53/syncedimage_739389 djugwhlx/syncedimage_739387'],
 ['gm2','GOOD MOVE 2','4040836',51,21,'0124:Gradient Grey Pink,0313,100,1050,2264,4006','rtgob5wu/syncedimage_739406 3l0hms2e/syncedimage_739407 mrshu0ua/syncedimage_739405']]
.forEach(r=>MODELS.push({id:r[0],c:GM,n:r[1],ref:r[2],style:'Féminin',cal:r[3],nez:r[4],br:140,plq:'Oui (PVC)',
 cols:r[5].split(',').map(s=>{const[a,b]=s.split(':');return{code:a,name:b||''}}),imgs:r[6].split(' ').map(p=>M+p+'.jpg'),note:'',
 url:SITE+'stainless-steel/good-move/good-move-'+r[2]}));

const RV={id:'recto-verso',n:'RECTO VERSO',c:'#1457e0',tag:'Trois looks, trois humeurs.',mat:'Acétate',
 facts:['Concept homme à double face.','Acétate laminé : des couleurs différentes devant et derrière, et une couleur audacieuse en doublure.','Trois looks en une monture, pour trois humeurs.'],
 show:['La face avant.','Puis l’intérieur.'],
 short:'Une couleur devant, une autre derrière, et une doublure audacieuse : RECTO VERSO, c’est trois looks en une monture, pour trois humeurs.',
 long:'RECTO VERSO, comme son nom l’indique, a deux faces. La monture est en acétate laminé : une couleur devant, une autre derrière, et une couleur audacieuse en doublure. L’idée de WOOW, c’est d’avoir trois looks dans une seule monture, pour trois humeurs différentes. Regardez-la d’abord de face, comme vous la verriez sur quelqu’un. Retournez-la ensuite : l’intérieur raconte autre chose. C’est le genre de détail que vous êtes le seul à connaître, jusqu’au moment où vous posez vos lunettes sur la table. Elle s’adresse à un homme qui aime les montures affirmées, mais qui n’a pas envie de montrer la même chose tous les jours. Il existe trois modèles, avec trois tailles différentes, pour trouver celle qui respecte votre visage. Essayons-la, puis choisissons ensemble la combinaison de couleurs. Et vous, aujourd’hui, vous êtes plutôt recto ou verso ?',
 who:'Un homme qui aime les montures affirmées.',
 diff:'Des couleurs différentes devant et derrière.',
 story:'Trois humeurs, une monture.',
 tips:['Retourner la monture devant le client.']};
CONCEPTS.push(RV);
[['rv1','RECTO VERSO 1','4040842',49,21,'0149:Bleu Flash Transparent,1382,1504,5003','hd4atuve/syncedimage_746237 t4qlxfoc/syncedimage_746433 bk1hcjvd/syncedimage_746432'],
 ['rv2','RECTO VERSO 2','4040843',52,20,'0402:Transparent Light Grey,0412,2502,3502','ge1fpcvu/syncedimage_746332 f4domjoc/syncedimage_746239 uuymijtb/syncedimage_746331'],
 ['rv3','RECTO VERSO 3','4040844',56,19,'0509:Dark Aubergine Red,0702,1112,2695','y3lnf531/syncedimage_746241 xckgj25z/syncedimage_746438 qryoh1cy/syncedimage_746437']]
.forEach(r=>MODELS.push({id:r[0],c:RV,n:r[1],ref:r[2],style:'Masculin',cal:r[3],nez:r[4],br:150,plq:'Non',
 cols:r[5].split(',').map(s=>{const[a,b]=s.split(':');return{code:a,name:b||''}}),imgs:r[6].split(' ').map(p=>M+p+'.jpg'),note:'',
 url:SITE+'acetate/recto-verso/recto-verso-'+r[2]}));

const BJ={id:'black-jack',n:'BLACK JACK',c:'#0b7a4b',tag:'La bonne carte.',mat:'Acétate',
 facts:['Monture élégante, joueuse et sensuelle, en acétate bicolore.','Un détail latéral conçu pour attirer l’œil.','Deux formes : œil de chat et œil de chat hexagonal.'],
 show:['La forme œil de chat.','Le détail de côté.'],
 short:'Un acétate bicolore, deux formes œil de chat, et un détail sur le côté qui accroche l’œil comme un éclair : BLACK JACK, élégante et joueuse.',
 long:'BLACK JACK, c’est la monture qui sort la bonne carte. WOOW l’a imaginée élégante, joueuse et sensuelle, pour un regard sûr de lui. Elle est en acétate bicolore et joue à la fois sur la couleur et sur la ligne. Regardez d’abord la forme : un œil de chat, qui étire le regard vers le haut. Puis regardez le côté : un détail y accroche l’œil, comme un petit éclair. On le remarque surtout quand vous tournez la tête. Il existe deux formes, un œil de chat et un œil de chat hexagonal, en calibre cinquante ou cinquante-deux, pour ajuster la monture à votre visage. Nous avons ensuite plusieurs coloris, des plus sages au camouflage. Essayez-la devant le miroir, d’abord de face, puis légèrement de profil. Vous verrez, elle donne de l’assurance sans en faire trop. Alors, prêt à tenter le vingt-et-un ?',
 who:'Une femme qui aime un regard assuré.',
 diff:'Le détail latéral et l’acétate bicolore.',
 story:'La bonne carte, le vingt-et-un.',
 tips:['Faire essayer de face, puis de profil.']};
CONCEPTS.push(BJ);
[['bj1','BLACK JACK 1','4040832',50,'0008:Dégradé Violet Gris Brun,0134,0157,100,1127,8939','ptoku2iq/syncedimage_739304 ahwjpekc/syncedimage_739305 4xzj5z3p/syncedimage_739303'],
 ['bj2','BLACK JACK 2','4040833',52,'0131:Caramel Blue Camouflage,0309,0313,100,2218,3602','buzptjzz/syncedimage_739322 bnxhkz4h/syncedimage_739323 rk1hr2oq/syncedimage_739321']]
.forEach(r=>MODELS.push({id:r[0],c:BJ,n:r[1],ref:r[2],style:'Féminin',cal:r[3],nez:18,br:145,plq:'Non',
 cols:r[4].split(',').map(s=>{const[a,b]=s.split(':');return{code:a,name:b||''}}),imgs:r[5].split(' ').map(p=>M+p+'.jpg'),note:'',
 url:SITE+'acetate/black-jack/black-jack-'+r[2]}));

const IO=CONCEPTS.find(c=>c.id==='in-out');
[1,2].forEach(i=>MODELS.push({id:'io'+i,c:IO,n:'IN OUT '+i,tbc:true,ref:'',style:'',cal:null,cols:[],imgs:[],note:''}));

// Solaires LET'S PLAY (AGAIN)!
const SUN='https://www.wooweyewear.com/suns/sun-glasses';
function solaire(id,n,c,ref,cal,nez,cols,imgs,short,long){
 const slug='super-'+id.slice(2);
 const o={id,sol:true,n,c,tag:'Solaire · Acétate',mat:'Acétate',facts:[],short,long};
 CONCEPTS.push(o);
 MODELS.push({id:'sol-'+id.slice(2),c:o,n,ref,style:'Féminin',cal,nez,br:145,plq:'Non',cols:cols.split(',').map(s=>{const[a,b]=s.split(':');return{code:a,name:b||''}}),imgs:imgs.split(' ').map(p=>M+p+'.jpg'),note:'',url:SUN+'/'+slug+'/'+slug+'-'+ref});
}
solaire('s-curved','SUPER CURVED','#c2185b','4040866',46,25,'0210:Gradient Black Turquoise,061,100,3053,7083','3ogndrpp/syncedimage_757702 3tmjgu1q/syncedimage_757703 rlep1mah/syncedimage_757701','Une face mi-ronde, mi-pantos : SUPER CURVED est une solaire asymétrique, joueuse et audacieuse, en acétate.','SUPER CURVED, c’est une solaire qui ne fait rien tout à fait comme les autres. Regardez la face : elle mêle une courbe demi-ronde et une courbe demi-pantos, pour une asymétrie assumée. La monture est en acétate, cerclée, avec une expression à la fois audacieuse et joueuse. C’est la solaire à choisir quand on a envie qu’on la remarque, sans passer par un logo. Faites le test : mettez-la, puis regardez le côté droit et le côté gauche. Chacun a sa personnalité, et l’ensemble reste harmonieux. Elle existe en calibre 46, avec un pont large de 25 et des branches de 145. Nous avons plusieurs coloris, dont un dégradé noir et turquoise qui attire tout de suite l’œil. Essayez-la dehors si vous le pouvez, la lumière du jour lui va très bien. Alors, prêt à voir l’été sous un autre angle ?');
solaire('s-straight','SUPER STRAIGHT','#2e6b4f','4040867',51,20,'0483:Transparent Pine Green,100,1348,2017,3420','sokpsgof/syncedimage_757711 04fpd43o/syncedimage_757712 5w3nmb1b/syncedimage_757710','Une ligne franche qui encadre le visage : SUPER STRAIGHT, la solaire en acétate faite pour faire tourner les têtes.','SUPER STRAIGHT, comme son nom le suggère, joue la carte de la ligne. Sa forme est franche, audacieuse, très mode, et elle encadre le visage avec netteté. La monture est en acétate, cerclée, et WOOW l’a pensée pour faire tourner les têtes. Regardez-la d’abord de face : la ligne structure le regard immédiatement. Puis mettez-la et tournez-vous vers le miroir. Elle donne une allure affirmée, même avec une tenue très simple. Elle existe en calibre 51, avec un pont de 20 et des branches de 145. Côté couleurs, plusieurs coloris sont proposés, dont un vert pin transparent, profond et lumineux à la fois. C’est une belle option pour qui veut de la couleur sans renoncer à l’élégance. Comparez-la avec SUPER CURVED : l’une joue la courbe, l’autre la droite. De quel côté penchez-vous aujourd’hui ?');
solaire('s-east','SUPER EAST','#5b2a86','4040869',49,23,'0309:Gradient Purple Blue,0425,100,2530,3420','cgqha5c4/syncedimage_757729 tvimmxju/syncedimage_757730 yrxdu0hy/syncedimage_757728','Des lignes en pointe et un acétate brillant sur les côtés qui accroche la lumière : voici SUPER EAST.','SUPER EAST, c’est la solaire qui regarde vers l’est. Sa forme part en pointe et donne tout de suite une direction au regard. Regardez les côtés : une couche d’acétate brillant vient y prendre la lumière, soulignée par une fine touche de couleur électrique. Bougez légèrement la tête devant le miroir, et vous verrez les reflets se promener. La monture est en acétate, cerclée, et son esprit est joyeux sans être compliqué. Elle existe en calibre 49, avec un pont de 23 et des branches de 145. Plusieurs coloris sont proposés, dont un dégradé violet et bleu, parfait pour celles qui veulent sortir du noir. Et si elle vous plaît, je vous montre sa voisine, SUPER WEST : même idée, autre direction. Alors, plutôt lever ou coucher de soleil ?');
solaire('s-west','SUPER WEST','#b0452a','4040870',51,22,'0306:Gradient Blue On Red To Purple,100,1127,2530,4259','apzjzesl/syncedimage_757723 tmol1msy/syncedimage_757724 ovxpglrt/syncedimage_757722','La même brillance que SUPER EAST, dans l’autre direction : SUPER WEST, en acétate, pour un été en couleur.','Après l’est, l’ouest. SUPER WEST reprend l’idée des lignes en pointe et de l’acétate brillant sur les deux côtés, qui renvoie la lumière. Une fine touche de couleur électrique vient réveiller l’ensemble. C’est une solaire que l’on remarque de face, mais aussi de trois quarts, grâce à ces reflets. Elle est en acétate, cerclée, en calibre 51, avec un pont de 22 et des branches de 145. Parmi les coloris, il y a un dégradé qui va du bleu sur rouge au violet : autant dire un vrai coucher de soleil sur le nez. Essayez-la, puis comparez avec SUPER EAST. L’une est en 49, l’autre en 51 : au-delà du style, nous choisissons celle qui respecte votre visage. Laquelle vous donne le plus envie de partir en vacances ?');
solaire('s-round','SUPER ROUND','#a05a00','4040872',47,25,'5122:Beige Grey Transparent,5422,6444,7436,8210','3bsaecca/syncedimage_757762 zfxbytvx/syncedimage_757763 jt2pe2yy/syncedimage_757761','Une forme ronde et un trait de couleur en diagonale autour d’une large charnière : SUPER ROUND, la solaire qui joue.','SUPER ROUND, c’est le rond avec un twist. La forme est douce, et elle pourrait rester sage. Mais regardez : un trait de couleur la traverse en diagonale. Ce détail asymétrique vient s’enrouler autour d’une large charnière, et c’est lui qui donne tout son caractère à la monture. Les embouts des branches sont ronds, eux aussi, pour aller au bout de l’idée. La monture est en acétate, cerclée, pensée dans un esprit d’été et de jeu. Elle existe en calibre 47, avec un pont de 25 et des branches de 145. Plusieurs coloris sont proposés, dont un beige et gris transparent, lumineux et facile à porter. Essayez-la, puis regardez-vous d’un côté et de l’autre : le détail n’est pas là pour passer inaperçu. Et si vous préférez les angles, sa jumelle carrée vous attend. Plutôt rond ou carré ?');
solaire('s-square','SUPER SQUARE','#1f4f8b','4040873',50,22,'0750:Grey Black Tortoise,1085,1348,3193,5036','h0zpnply/syncedimage_757768 nykg0qnc/syncedimage_757769 bw4cmaom/syncedimage_757767','Des angles et un trait de couleur en diagonale : SUPER SQUARE, la version carrée qui ne manque pas de piquant.','SUPER SQUARE reprend le jeu de SUPER ROUND, mais avec des angles. La forme carrée affirme le regard. Un trait de couleur en diagonale vient la bousculer, avec un détail asymétrique autour d’une large charnière. Regardez jusqu’au bout des branches : les embouts sont carrés, assortis à la face. C’est ce genre de détail que l’on découvre monture en main. Elle est en acétate, cerclée, et son esprit est joueur et estival. Elle existe en calibre 50, avec un pont de 22 et des branches de 145. Parmi les coloris, il y a une écaille gris et noir, pour qui aime la couleur avec retenue. Essayez les deux sœurs l’une après l’autre : la ronde adoucit, la carrée structure. Vous verrez vite laquelle vous ressemble. Alors, vous êtes plutôt courbes ou angles aujourd’hui ?');
// SUPER UP / DOWN : matière et plaquettes propres à ces deux modèles.
solaire('s-up','SUPER UP','#0a6c8f','4040875',47,24,'0287:Transparent Mediterranean Blue,061,100,1106,1127','tjpbt5xl/syncedimage_757789 4t2mfhid/syncedimage_757790 hjth2vlh/syncedimage_757788','Deux tons qui jouent l’ombre et la lumière, soulignés d’un fin cerclage métal : voici SUPER UP.','SUPER UP, c’est la rencontre du soleil et de la lune. Regardez la face : une couleur en haut, une autre en bas, et entre les deux un jeu d’ombre et de lumière. La forme est allongée et généreuse, mais elle reste légère à l’œil grâce aux fins cerclages en métal. Ce contraste entre la couleur et la finesse du métal fait tout son charme. Elle a des plaquettes, ce qui permet de l’ajuster sur le nez. Elle existe en calibre 47, avec un pont de 24 et des branches de 145. Plusieurs coloris sont proposés, dont un bleu méditerranée transparent qui sent déjà les vacances. Essayez-la et regardez-vous en levant légèrement le menton : la lumière change, la couleur aussi. Et sa complice s’appelle SUPER DOWN. Alors, on commence par le haut ?');
{const c=CONCEPTS[CONCEPTS.length-1];c.mat='Métal et acétate';c.tag='Solaire · Métal et acétate';MODELS[MODELS.length-1].plq='Oui';}
solaire('s-down','SUPER DOWN','#8a2f5d','4040876',49,25,'0223:Pink Powder,0257,100,1127,1348','qx5h4dya/syncedimage_757810 33ujriqm/syncedimage_757811 n4hi0eza/syncedimage_757809','L’autre moitié du duo : SUPER DOWN, deux tons, des formes généreuses et un fin cerclage métal.','Après UP, voici DOWN. SUPER DOWN joue le même duo d’ombre et de lumière, avec deux tons qui se rencontrent sur la face. Ses formes sont généreuses et allongées, encadrées par de fins cerclages en métal. On obtient une solaire présente sur le visage, avec une finition délicate. Regardez-la de près : la couleur donne le volume, le métal donne la ligne. Elle a des plaquettes pour l’ajuster confortablement sur le nez. Elle existe en calibre 49, avec un pont de 25 et des branches de 145. Parmi les coloris, il y a un rose poudré, doux et lumineux. Comparez-la avec SUPER UP, l’une après l’autre : la taille et la forme changent, l’esprit reste. C’est votre visage qui tranche. Alors, plutôt up ou plutôt down ?');
{const c=CONCEPTS[CONCEPTS.length-1];c.mat='Métal et acétate';c.tag='Solaire · Métal et acétate';MODELS[MODELS.length-1].plq='Oui';}

// Photos officielles dans img/.
MODELS.forEach(m=>m.imgs=m.imgs.map(u=>'../img/'+u.split('/').pop()));
