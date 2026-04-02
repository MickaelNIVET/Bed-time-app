const movies = [
    {
        "title": "Abominable",
        "duration": 97,
        "age": 6,
        "ageMax": null,
        "poster": "https://cdn.sortiraparis.com/images/80/66131/458264-abominable-decouvrez-la-bande-annonce.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Aladdin",
        "duration": 90,
        "age": 5,
        "ageMax": null,
        "poster": "https://m.media-amazon.com/images/I/71l4J6bAdtL._AC_UF894,1000_QL80_.jpg",
        "studio": "Disney"
    },
    {
        "title": "Alerte Rouge",
        "duration": 100,
        "age": 8,
        "ageMax": null,
        "poster": "https://cinedweller.com/wp-content/uploads/2022/03/alerte-rouge-affiche.jpg.webp",
        "studio": "Pixar"
    },
    {
        "title": "Alice au Pays des Merveilles",
        "duration": 75,
        "age": 5,
        "ageMax": null,
        "poster": "https://blob.cede.com/catalog/15991000/15991170_1_92.jpg?v=6",
        "studio": "Disney"
    },
    {
        "title": "Bambi",
        "duration": 70,
        "age": 3,
        "ageMax": 8,
        "poster": "https://m.media-amazon.com/images/I/81sK-6KLcpL._AC_UF1000,1000_QL80_.jpg",
        "studio": "Disney"
    },
    {
        "title": "Cars",
        "duration": 117,
        "age": 4,
        "ageMax": 12,
        "poster": "https://m.media-amazon.com/images/I/71+mhWHnBdL._AC_UF894,1000_QL80_.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Cars 2",
        "duration": 106,
        "age": 4,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/medias/nmedia/18/71/72/07/19770156.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Cars 3",
        "duration": 102,
        "age": 4,
        "ageMax": null,
        "poster": "https://www.filmspourenfants.net/wp-content/uploads/2017/08/499210.jpg-r_1920_1080-f_jpg-q_x-xxyxx.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Cendrillon",
        "duration": 74,
        "age": 4,
        "ageMax": 10,
        "poster": "https://www.filmspourenfants.net/wp-content/uploads/2018/03/cendrillon-a.jpg",
        "studio": "Disney"
    },
    {
        "title": "Cigognes et Compagnie",
        "duration": 87,
        "age": 5,
        "ageMax": null,
        "poster": "https://www.avoir-alire.com/IMG/logo/arton33013.jpg",
        "studio": "Warner Bros"
    },
    {
        "title": "Coco",
        "duration": 105,
        "age": 6,
        "ageMax": null,
        "poster": "https://lumiere-a.akamaihd.net/v1/images/p_coco_19736_fd5fa537.jpeg?region=0,0,540,810",
        "studio": "Pixar"
    },
    {
        "title": "Comme des Bêtes",
        "duration": 87,
        "age": 5,
        "ageMax": null,
        "poster": "https://doublanim.fr/media/posters/60b1b3b4-9a0f-4196-a8f0-9a3612d457e1.jpg",
        "studio": "Illumination"
    },
    {
        "title": "Comme des Bêtes 2",
        "duration": 86,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/pictures/19/01/16/13/55/1979607.jpg",
        "studio": "Illumination"
    },
    {
        "title": "Dragons",
        "duration": 98,
        "age": 7,
        "ageMax": null,
        "poster": "https://images.justwatch.com/poster/258246691/s718/dragons.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Dragons 2",
        "duration": 102,
        "age": 7,
        "ageMax": null,
        "poster": "https://static.wikia.nocookie.net/how-to-train-your-dragon/images/3/3c/Dragons_2_Poster.jpg/revision/latest/scale-to-width-down/1200?cb=20180531174337&path-prefix=fr",
        "studio": "Dreamworks"
    },
    {
        "title": "Dragons 3 : Le Monde caché",
        "duration": 104,
        "age": 7,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/pictures/18/12/13/23/29/4823925.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Dumbo",
        "duration": 64,
        "age": 3,
        "ageMax": 7,
        "poster": "https://fr.web.img5.acsta.net/pictures/20/03/18/14/48/2034393.jpg",
        "studio": "Disney"
    },
    {
        "title": "Élémentaire",
        "duration": 101,
        "age": 6,
        "ageMax": null,
        "poster": "https://lumiere-a.akamaihd.net/v1/images/image_eab51ae0.jpeg?region=0,0,540,810",
        "studio": "Pixar"
    },
    {
        "title": "Encanto",
        "duration": 102,
        "age": 5,
        "ageMax": null,
        "poster": "https://cdn.kobo.com/book-images/60d9a328-9679-4ea7-8f38-f22fe9e436a5/1200/1200/False/encanto-17.jpg",
        "studio": "Disney"
    },
    {
        "title": "Hercule",
        "duration": 93,
        "age": 6,
        "ageMax": null,
        "poster": "https://m.media-amazon.com/images/I/51C5PMXQ6VL._AC_UF894,1000_QL80_.jpg",
        "studio": "Disney"
    },
    {
        "title": "Hôtel Transylvanie",
        "duration": 91,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/medias/nmedia/18/90/37/26/20366411.jpg",
        "studio": "Sony"
    },
    {
        "title": "Hôtel Transylvanie 2",
        "duration": 89,
        "age": 6,
        "ageMax": null,
        "poster": "https://m.media-amazon.com/images/S/pv-target-images/957c98e6cabd4715077e39d025ec3ffdf629f4a5bf0ff5594127a63c3b9403e4.jpg",
        "studio": "Sony"
    },
    {
        "title": "Hôtel Transylvanie 3",
        "duration": 97,
        "age": 6,
        "ageMax": null,
        "poster": "https://m.media-amazon.com/images/I/81Q5gsNcguL._AC_UF894,1000_QL80_.jpg",
        "studio": "Sony"
    },
    {
        "title": "Hôtel Transylvanie 4 : Changements monstres",
        "duration": 87,
        "age": 6,
        "ageMax": null,
        "poster": "https://m.media-amazon.com/images/M/MV5BNGYyN2Q5NGQtYWI3OS00MDMxLTlhNTktNjBkOWIwMTIzNGZkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        "studio": "Sony"
    },
    {
        "title": "Kung Fu Panda",
        "duration": 92,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img2.acsta.net/c_310_420/medias/nmedia/18/36/20/29/18944269.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Kung Fu Panda 2",
        "duration": 90,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/medias/nmedia/18/81/96/03/19723216.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Kung Fu Panda 3",
        "duration": 95,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img2.acsta.net/c_310_420/pictures/15/12/22/16/33/057277.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Kung Fu Panda 4",
        "duration": 94,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/pictures/24/02/20/12/28/5505684.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "L'Âge de Glace",
        "duration": 81,
        "age": 4,
        "ageMax": null,
        "poster": "https://fr.web.img4.acsta.net/c_310_420/medias/nmedia/00/02/47/01/affiche.jpg",
        "studio": "Blue Sky"
    },
    {
        "title": "L'Âge de Glace 2",
        "duration": 91,
        "age": 4,
        "ageMax": null,
        "poster": "https://fr.web.img2.acsta.net/medias/nmedia/18/35/82/41/18603091.jpg",
        "studio": "Blue Sky"
    },
    {
        "title": "L'Âge de Glace 3 : Le Temps des Dinosaures",
        "duration": 94,
        "age": 4,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/medias/nmedia/18/66/21/19/19099924.jpg",
        "studio": "Blue Sky"
    },
    {
        "title": "L'Âge de Glace 4 : La Dérive des continents",
        "duration": 88,
        "age": 4,
        "ageMax": null,
        "poster": "https://fr.web.img4.acsta.net/c_310_420/medias/nmedia/18/86/68/30/20093574.jpg",
        "studio": "Blue Sky"
    },
    {
        "title": "L'Âge de Glace 5 : Les Lois de l'Univers",
        "duration": 94,
        "age": 4,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/pictures/16/06/06/17/22/067515.jpg",
        "studio": "Blue Sky"
    },
    {
        "title": "La Belle et la Bête",
        "duration": 84,
        "age": 5,
        "ageMax": null,
        "poster": "https://www.lesgrandsclassiques.fr/images/036_0.jpg",
        "studio": "Disney"
    },
    {
        "title": "La Belle et le Clochard",
        "duration": 76,
        "age": 3,
        "ageMax": 10,
        "poster": "https://fr.web.img6.acsta.net/medias/nmedia/18/35/90/85/18798038.jpg",
        "studio": "Disney"
    },
    {
        "title": "La Grande Aventure LEGO",
        "duration": 100,
        "age": 6,
        "ageMax": null,
        "poster": "https://m.media-amazon.com/images/I/71qpR1sSfVL.jpg",
        "studio": "Warner Bros"
    },
    {
        "title": "La Reine des Neiges",
        "duration": 102,
        "age": 5,
        "ageMax": null,
        "poster": "https://cinedweller.com/wp-content/uploads/2021/10/affiche-elsa-la-reine-des-neiges.jpg.webp",
        "studio": "Disney"
    },
    {
        "title": "La Reine des Neiges 2",
        "duration": 103,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/pictures/19/10/25/15/08/5952325.jpg",
        "studio": "Disney"
    },
    {
        "title": "Là-Haut",
        "duration": 96,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/c_310_420/medias/nmedia/18/66/97/50/19104240.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Le Chat Potté 2",
        "duration": 102,
        "age": 7,
        "ageMax": null,
        "poster": "https://cinemalelidoprades.com/wp-content/uploads/2022/12/chat-potte.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Le Grinch",
        "duration": 85,
        "age": 5,
        "ageMax": null,
        "poster": "https://play-lh.googleusercontent.com/IHlU3rzVpGTxzmEYvki8legf3M2MMctioUdVPujzI06LfW4pkKUvjnh_c42FksiXAnhz",
        "studio": "Illumination"
    },
    {
        "title": "Le Livre de la Jungle",
        "duration": 78,
        "age": 4,
        "ageMax": null,
        "poster": "https://www.filmspourenfants.net/wp-content/uploads/2018/05/le-livre-de-la-jungle-1967-a-333x500.jpg",
        "studio": "Disney"
    },
    {
        "title": "Le Monde de Dory",
        "duration": 97,
        "age": 4,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/pictures/16/03/14/16/21/478890.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Le Monde de Nemo",
        "duration": 100,
        "age": 5,
        "ageMax": null,
        "poster": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEqhlhFBlTnRjA_nnu9CCpi2--L_6qxQbuZg&s",
        "studio": "Pixar"
    },
    {
        "title": "Le Roi Lion",
        "duration": 88,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/c_310_420/pictures/22/09/20/12/10/2512840.jpg",
        "studio": "Disney"
    },
    {
        "title": "Le Roi Lion 2",
        "duration": 81,
        "age": 6,
        "ageMax": null,
        "poster": "https://i0.wp.com/www.filmspourenfants.net/wp-content/uploads/2018/06/le-roi-lion-2-a.jpg?fit=555%2C833&ssl=1",
        "studio": "Disney"
    },
    {
        "title": "Les Bad Guys",
        "duration": 100,
        "age": 7,
        "ageMax": null,
        "poster": "https://medias.boutique.lab.arte.tv/prod/medias/posters/fe/e5/fee5ba8f-ef80-48e8-99e0-ede41a2605bf.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Les Indestructibles",
        "duration": 115,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/medias/nmedia/18/35/23/97/18391267.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Les Indestructibles 2",
        "duration": 118,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/c_310_420/pictures/18/04/13/15/09/0323902.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Les Minions",
        "duration": 91,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/c_310_420/pictures/15/06/11/09/20/080813.jpg",
        "studio": "Illumination"
    },
    {
        "title": "Les Nouveaux Héros",
        "duration": 102,
        "age": 7,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/pictures/14/11/26/17/15/278188.jpg",
        "studio": "Disney"
    },
    {
        "title": "Lilo & Stitch",
        "duration": 85,
        "age": 6,
        "ageMax": null,
        "poster": "https://play-lh.googleusercontent.com/Zy1PXAxVYAMKliX094RjrxURo-bmG9uOYWos1WXLBUs3QK6XMjSt7uTryhqcnj7d1no8t4LPW4Ps3rcwyAg",
        "studio": "Disney"
    },
    {
        "title": "Luca",
        "duration": 95,
        "age": 5,
        "ageMax": null,
        "poster": "https://lumiere-a.akamaihd.net/v1/images/image_2ff75a5c.jpeg?region=0,0,540,810",
        "studio": "Pixar"
    },
    {
        "title": "Madagascar",
        "duration": 86,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img4.acsta.net/c_310_420/medias/nmedia/18/35/50/69/18424059.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Madagascar 2",
        "duration": 89,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img2.acsta.net/medias/nmedia/18/65/42/58/18995214.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Madagascar 3",
        "duration": 93,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/medias/nmedia/18/89/65/55/20063546.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Maman, j'ai encore raté l'avion",
        "duration": 120,
        "age": 6,
        "ageMax": null,
        "poster": "https://i0.wp.com/www.filmspourenfants.net/wp-content/uploads/2018/06/maman-jai-encore-rate-lavion-a.jpg?fit=555%2C799&ssl=1",
        "studio": "20th Century"
    },
    {
        "title": "Maman, j'ai raté l'avion",
        "duration": 103,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/pictures/17/11/15/15/14/4627669.jpg",
        "studio": "20th Century"
    },
    {
        "title": "Moi, Moche et Méchant",
        "duration": 95,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/medias/nmedia/18/73/23/03/19494202.jpg",
        "studio": "Illumination"
    },
    {
        "title": "Moi, Moche et Méchant 2",
        "duration": 98,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img4.acsta.net/medias/nmedia/18/89/40/05/20532087.jpg",
        "studio": "Illumination"
    },
    {
        "title": "Moi, Moche et Méchant 3",
        "duration": 90,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/c_310_420/pictures/17/06/26/15/36/527507.jpg",
        "studio": "Illumination"
    },
    {
        "title": "Moi, Moche et Méchant 4",
        "duration": 95,
        "age": 5,
        "ageMax": null,
        "poster": "https://m.media-amazon.com/images/S/pv-target-images/39df68654661d797609c0b1e19e61da532704c47d995c46031e78977b22fa7c4.jpg",
        "studio": "Illumination"
    },
    {
        "title": "Mon Voisin Totoro",
        "duration": 86,
        "age": 3,
        "ageMax": 12,
        "poster": "https://cdn.cultura.com/cdn-cgi/image/width=830/media/pim/TITELIVE/45_9782344030257_1_75.jpg",
        "studio": "Ghibli"
    },
    {
        "title": "Mulan",
        "duration": 88,
        "age": 6,
        "ageMax": null,
        "poster": "https://m.media-amazon.com/images/S/pv-target-images/51a86822bc18d4192d80015e652b6e4c43d472dcd0e3300c98ee15ec53163fbe.jpg",
        "studio": "Disney"
    },
    {
        "title": "Peter Pan",
        "duration": 77,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img2.acsta.net/pictures/14/03/27/15/34/467713.jpg",
        "studio": "Disney"
    },
    {
        "title": "Pinocchio",
        "duration": 88,
        "age": 5,
        "ageMax": null,
        "poster": "https://m.media-amazon.com/images/I/71+Jx8BR+VL._AC_UF1000,1000_QL80_.jpg",
        "studio": "Disney"
    },
    {
        "title": "Pirates des Caraïbes 1",
        "duration": 143,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img4.acsta.net/medias/nmedia/18/35/07/46/affiche2.jpg",
        "studio": "Disney"
    },
    {
        "title": "Pirates des Caraïbes 2",
        "duration": 151,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/medias/nmedia/18/36/00/56/18604499.jpg",
        "studio": "Disney"
    },
    {
        "title": "Pirates des Caraïbes 3",
        "duration": 169,
        "age": 11,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/medias/nmedia/18/62/88/97/18754731.jpg",
        "studio": "Disney"
    },
    {
        "title": "Pirates des Caraïbes 4",
        "duration": 137,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/medias/nmedia/18/79/98/60/19713505.jpg",
        "studio": "Disney"
    },
    {
        "title": "Pirates des Caraïbes 5",
        "duration": 129,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/c_310_420/pictures/17/03/02/10/13/106609.jpg",
        "studio": "Disney"
    },
    {
        "title": "Raiponce",
        "duration": 100,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img4.acsta.net/c_310_420/medias/nmedia/18/78/47/32/19539636.jpg",
        "studio": "Disney"
    },
    {
        "title": "Ratatouille",
        "duration": 111,
        "age": 6,
        "ageMax": null,
        "poster": "https://i0.wp.com/www.filmspourenfants.net/wp-content/uploads/2018/07/ratatouille-a.jpg?fit=555%2C833&ssl=1",
        "studio": "Pixar"
    },
    {
        "title": "Rio",
        "duration": 96,
        "age": 4,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/medias/nmedia/18/78/25/22/19699752.jpg",
        "studio": "Blue Sky"
    },
    {
        "title": "Shrek",
        "duration": 90,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img2.acsta.net/medias/nmedia/00/00/00/66/69199338_af.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Shrek 2",
        "duration": 93,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img2.acsta.net/medias/nmedia/18/35/17/28/18381073.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Shrek 4 : Il était une fin",
        "duration": 93,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/medias/nmedia/18/71/56/64/19451582.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Shrek le troisième",
        "duration": 93,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/medias/nmedia/18/63/15/86/18767239.jpg",
        "studio": "Dreamworks"
    },
    {
        "title": "Sonic 2",
        "duration": 122,
        "age": 7,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/c_310_420/pictures/22/03/14/15/39/4137538.jpg",
        "studio": "Paramount"
    },
    {
        "title": "Sonic le Film",
        "duration": 99,
        "age": 7,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/pictures/20/02/10/17/16/0746079.jpg",
        "studio": "Paramount"
    },
    {
        "title": "Soul",
        "duration": 100,
        "age": 8,
        "ageMax": null,
        "poster": "https://imusic.b-cdn.net/images/item/original/898/8717418573898.jpg?disney-pixar-s-soul-2021-soul-dvd-dvd&class=scaled&v=1691755034",
        "studio": "Pixar"
    },
    {
        "title": "Spider-Man",
        "duration": 121,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/medias/nmedia/00/00/00/33/spiderman.jpg",
        "studio": "Marvel/Sony"
    },
    {
        "title": "Spider-Man 2",
        "duration": 127,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img2.acsta.net/c_310_420/medias/nmedia/18/35/16/02/18380826.jpg",
        "studio": "Marvel/Sony"
    },
    {
        "title": "Spider-Man 3",
        "duration": 139,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/c_310_420/medias/nmedia/18/35/62/65/18754165.jpg",
        "studio": "Marvel/Sony"
    },
    {
        "title": "Spider-Man: Across the Spider-Verse",
        "duration": 140,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/c_310_420/pictures/23/05/11/10/00/1986933.jpg",
        "studio": "Marvel/Sony"
    },
    {
        "title": "Spider-Man: Far From Home",
        "duration": 129,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/c_310_420/pictures/19/06/13/15/28/4575985.jpg",
        "studio": "Marvel/Sony"
    },
    {
        "title": "Spider-Man: Homecoming",
        "duration": 133,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/c_310_420/pictures/17/05/30/13/13/145510.jpg",
        "studio": "Marvel/Sony"
    },
    {
        "title": "Spider-Man: Into the Spider-Verse",
        "duration": 117,
        "age": 8,
        "ageMax": null,
        "poster": "https://upload.wikimedia.org/wikipedia/en/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png",
        "studio": "Marvel/Sony"
    },
    {
        "title": "Spider-Man: No Way Home",
        "duration": 148,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/pictures/22/08/23/09/37/1541299.jpg",
        "studio": "Marvel/Sony"
    },
    {
        "title": "Super Mario Bros. Le Film",
        "duration": 92,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img5.acsta.net/pictures/23/03/20/14/57/4979368.jpg",
        "studio": "Nintendo/Illumination"
    },
    {
        "title": "Tarzan",
        "duration": 88,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img4.acsta.net/pictures/16/08/05/12/32/144623.jpg",
        "studio": "Disney"
    },
    {
        "title": "The Amazing Spider-Man",
        "duration": 136,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img4.acsta.net/c_310_420/medias/nmedia/18/83/19/35/20158079.jpg",
        "studio": "Marvel/Sony"
    },
    {
        "title": "The Amazing Spider-Man 2",
        "duration": 142,
        "age": 10,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/pictures/14/01/08/18/54/426954.jpg",
        "studio": "Marvel/Sony"
    },
    {
        "title": "Tous en Scène",
        "duration": 108,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/pictures/17/01/17/09/17/537433.jpg",
        "studio": "Illumination"
    },
    {
        "title": "Tous en Scène 2",
        "duration": 110,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img2.acsta.net/pictures/21/11/16/13/58/5571803.jpg",
        "studio": "Illumination"
    },
    {
        "title": "Toy Story",
        "duration": 81,
        "age": 3,
        "ageMax": 12,
        "poster": "https://cdn.shopify.com/s/files/1/0398/4202/1535/products/00719ToyStory_Blackstone__Rounded_1200x630.png?v=1628182841",
        "studio": "Pixar"
    },
    {
        "title": "Toy Story 2",
        "duration": 92,
        "age": 3,
        "ageMax": null,
        "poster": "https://fr.web.img2.acsta.net/medias/nmedia/18/64/42/85/18778483.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Toy Story 3",
        "duration": 103,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/medias/nmedia/18/63/96/06/19415330.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Toy Story 4",
        "duration": 100,
        "age": 3,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/c_310_420/pictures/19/06/12/17/42/4485647.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Trolls",
        "duration": 92,
        "age": 4,
        "ageMax": 12,
        "poster": "https://play-lh.googleusercontent.com/lMVRPW21bCe1css__B_DD4rshiFUlFHE9hjGbOR77HjmbDNjhszt85JslYfZA6vi3zZMLxo1K5nm23J_G576=w240-h480-rw",
        "studio": "Dreamworks"
    },
    {
        "title": "Vaiana",
        "duration": 107,
        "age": 5,
        "ageMax": null,
        "poster": "https://recreatiloups.com/wp-content/uploads/2016/12/vaiana-film-jeune-public.jpg",
        "studio": "Disney"
    },
    {
        "title": "Vaiana 2",
        "duration": 100,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img4.acsta.net/c_310_420/img/9e/c9/9ec9a076d8516b78e1923dd76806f13e.jpg",
        "studio": "Disney"
    },
    {
        "title": "Vice-Versa",
        "duration": 95,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img3.acsta.net/c_310_420/pictures/15/04/16/13/58/571071.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Vice-Versa 2",
        "duration": 96,
        "age": 6,
        "ageMax": null,
        "poster": "https://lumiere-a.akamaihd.net/v1/images/image_bf57bd74.jpeg",
        "studio": "Pixar"
    },
    {
        "title": "Wall-E",
        "duration": 98,
        "age": 5,
        "ageMax": null,
        "poster": "https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/WALL-E_poster.jpg/250px-WALL-E_poster.jpg",
        "studio": "Pixar"
    },
    {
        "title": "Winnie l'Ourson",
        "duration": 63,
        "age": 3,
        "ageMax": 6,
        "poster": "https://m.media-amazon.com/images/I/81LWCRuzINL._AC_UF1000,1000_QL80_.jpg",
        "studio": "Disney"
    },
    {
        "title": "Wish : Asha et la Bonne Étoile",
        "duration": 95,
        "age": 5,
        "ageMax": null,
        "poster": "https://fr.web.img4.acsta.net/c_310_420/pictures/23/11/02/16/59/5607521.jpg",
        "studio": "Disney"
    },
    {
        "title": "Yéti & Compagnie",
        "duration": 96,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img4.acsta.net/c_310_420/pictures/18/07/24/10/49/2195759.jpg",
        "studio": "Warner Bros"
    },
    {
        "title": "Zootopie",
        "duration": 108,
        "age": 6,
        "ageMax": null,
        "poster": "https://lumiere-a.akamaihd.net/v1/images/image_ae66986c.jpeg?region=0,0,540,810",
        "studio": "Disney"
    },
    {
        "title": "Zootopie 2",
        "duration": 105,
        "age": 6,
        "ageMax": null,
        "poster": "https://fr.web.img6.acsta.net/c_310_420/img/45/ac/45ac77474bfae505033a30909e4eda41.jpg",
        "studio": "Disney"
    }
];

const mainView = document.getElementById('main-view');
const detailViewContainer = document.getElementById('detail-view');
const ageSelect = document.getElementById('child-age');
const bedtimeInput = document.getElementById('bedtime');
const searchInput = document.getElementById('search-movie');
const movieListContainer = document.getElementById('movie-list');
const bedtimeSlider = document.getElementById('bedtime-slider');
const bedtimeDisplay = document.getElementById('bedtime-display');

// Nav items
const navHome = document.getElementById('nav-home');
const navFavorites = document.getElementById('nav-favorites');

let currentView = 'home';
let favorites = JSON.parse(localStorage.getItem('bedtimeFavs')) || [];

function calculateStartTime(bedtimeStr, durationMins) {
    const [hours, minutes] = bedtimeStr.split(':').map(Number);
    let totalMinutes = hours * 60 + minutes;
    let startMinutes = totalMinutes - durationMins;
    if (startMinutes < 0) startMinutes += 24 * 60;
    const startH = Math.floor(startMinutes / 60);
    const startM = startMinutes % 60;
    return `${startH.toString().padStart(2, '0')}h${startM.toString().padStart(2, '0')}`;
}

function showMovieDetail(movie) {
    mainView.style.display = 'none';
    detailViewContainer.style.display = 'block';
    
    const bedtime = bedtimeInput.value;
    const startTime = calculateStartTime(bedtime, movie.duration);
    const hours = Math.floor(movie.duration / 60);
    const mins = movie.duration % 60;
    const durationText = hours > 0 ? `${hours}h${mins > 0 ? mins : ''}` : `${mins}min`;

    detailViewContainer.innerHTML = `
        <div class="detail-container">
            <button class="back-btn" onclick="backToMain()">
                <span>←</span> Retour à la liste
            </button>
            <div class="detail-content">
                <div class="detail-visual">
                    <img src="${movie.poster}" alt="${movie.title}" class="detail-poster">
                </div>
                <div class="detail-info">
                    <h2 style="font-size: 3.5rem; margin-bottom: 1rem; color: #fff;">${movie.title}</h2>
                    <div class="detail-stats" style="display: flex; gap: 2rem; margin-bottom: 2rem; color: #94a3b8;">
                        <span>🎬 ${movie.studio}</span>
                        <span>⏱️ ${durationText}</span>
                        <span>👶 ${movie.age}+ ans</span>
                    </div>
                    
                    <div class="detail-calculator" style="margin-top: 3rem; padding: 2rem; background: rgba(255,255,255,0.05); border-radius: 24px; border: 1px solid rgba(255,255,255,0.1);">
                        <p style="color: #94a3b8; font-weight: 600;">Pour un dodo à <strong id="res-bedtime" style="color: #fff;">${bedtime.replace(':', 'h')}</strong></p>
                        <p style="margin-top: 1rem; color: #94a3b8;">Lancer le film à :</p>
                        <span class="time-display" id="res-start">${startTime}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function backToMain() {
    detailViewContainer.style.display = 'none';
    mainView.style.display = 'block';
    renderMovies();
}

function toggleFavorite(movieTitle, event) {
    event.stopPropagation();
    const index = favorites.indexOf(movieTitle);
    const isAdding = index === -1;
    
    if (isAdding) {
        favorites.push(movieTitle);
    } else {
        favorites.splice(index, 1);
    }
    
    localStorage.setItem('bedtimeFavs', JSON.stringify(favorites));

    // If we are in favorites view, we MUST re-render to remove the film
    if (currentView === 'favorites') {
        renderMovies();
    } else {
        // If we are in home view, just update the icon state to avoid flicker
        const btn = event.currentTarget;
        btn.classList.toggle('active');
        const icon = btn.querySelector('i');
        if (isAdding) {
            icon.classList.replace('fa-regular', 'fa-solid');
        } else {
            icon.classList.replace('fa-solid', 'fa-regular');
        }
    }
}

function renderMovies() {
    const rawAge = ageSelect.value;
    const selectedAge = rawAge === 'all' ? null : parseInt(rawAge);
    const query = searchInput.value.toLowerCase();

    let filteredMovies = movies.filter(movie => {
        const ageOk = selectedAge === null || (movie.age <= selectedAge && (!movie.ageMax || selectedAge <= movie.ageMax));
        const searchOk = movie.title.toLowerCase().includes(query);
        const favOk = currentView === 'favorites' ? favorites.includes(movie.title) : true;
        return ageOk && searchOk && favOk;
    });

    filteredMovies.sort((a, b) => a.title.localeCompare(b.title));
    movieListContainer.innerHTML = '';

    if (filteredMovies.length === 0) {
        movieListContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);">
                ${currentView === 'favorites' ? "Vous n'avez pas encore de favoris. <br>Cliquez sur le coeur d'un film pour l'ajouter." : "Aucun film trouvé."}
            </div>
        `;
        return;
    }

    filteredMovies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        
        // Mock rating and duration
        const rating = (4.5 + Math.random() * 0.4).toFixed(1);
        const hours = Math.floor(movie.duration / 60);
        const mins = movie.duration % 60;
        const durationText = hours > 0 ? `${hours}h ${mins > 0 ? mins : ''}min` : `${mins}min`;
        const isFav = favorites.includes(movie.title);

        card.innerHTML = `
            <div class="poster-container">
                <div class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite('${movie.title.replace(/'/g, "\\'")}', event)">
                    <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
                </div>
                <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
            </div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="card-meta">
                    <span class="rating">★ ${rating}</span>
                    <span>${durationText}</span>
                </div>
            </div>
        `;
        card.onclick = () => showMovieDetail(movie);
        movieListContainer.appendChild(card);
    });
}

// Nav switching
function setActiveTab(tab) {
    [navHome, navFavorites].forEach(item => item.classList.remove('active'));
    tab.classList.add('active');
}

navHome.addEventListener('click', () => {
    currentView = 'home';
    setActiveTab(navHome);
    renderMovies();
});

navFavorites.addEventListener('click', () => {
    currentView = 'favorites';
    setActiveTab(navFavorites);
    renderMovies();
});

// Slider logic
bedtimeSlider.addEventListener('input', () => {
    const totalMinutes = parseInt(bedtimeSlider.value);
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    const timeStr = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
    
    bedtimeDisplay.textContent = timeStr;
    bedtimeInput.value = timeStr;
    renderMovies();
});

ageSelect.addEventListener('change', renderMovies);
searchInput.addEventListener('input', renderMovies);

function createStars() {
    const container = document.querySelector('.background-elements');
    for (let i = 0; i < 80; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}vw`;
        star.style.top = `${Math.random() * 100}vh`;
        star.style.setProperty('--duration', `${2 + Math.random() * 4}s`);
        star.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(star);
    }
}

createStars();
renderMovies();
