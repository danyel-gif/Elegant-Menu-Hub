(function () {
  'use strict';

  // ─── DATA ──────────────────────────────────────────────────────────

  var softDrinks = [
    { name: 'Acqua 0,5', price: '€ 1,50' },
    { name: 'Succo di Frutta', price: '€ 3,00' },
    { name: "Spremuta d'Arancia", price: '€ 3,50' },
    { name: 'Coca Cola', price: '€ 3,50' },
    { name: 'Coca Cola Zero / Zero Zero', price: '€ 3,50' },
    { name: 'Fanta', price: '€ 3,50' },
    { name: 'Sprite', price: '€ 3,50' },
    { name: 'Estathe Limone / Pesca', price: '€ 3,50' },
    { name: 'Estathe Limone Zero / Pesca Zero', price: '€ 3,50' },
    { name: 'Red Bull', price: '€ 4,00' },
    { name: 'Ginger Beer', price: '€ 4,00' },
  ];

  var beers = [
    { name: 'Nastro Azzurro', price: '€ 3,00' },
    { name: "Tennent's", price: '€ 3,50' },
    { name: 'Corona', price: '€ 4,00' },
  ];

  var craftBeers = [
    { name: 'Steen Brugge Blonde / Brown', price: '€ 5,00' },
    { name: 'Keychain Pils', price: '€ 6,00', note: 'Gluten Free' },
    { name: 'Keychain Tripel', price: '€ 6,00', note: 'Gluten Free' },
    { name: 'Keychain Double IPA', price: '€ 6,00', note: 'Gluten Free' },
    { name: 'Tuka Neipa', price: '€ 6,00' },
    { name: 'Weihenstephaner Weiss', price: '€ 6,00' },
    { name: 'Weihenstephaner Vitus', price: '€ 6,00' },
  ];

  var draftBeers = [
    { name: 'Löwenbräu 0,2L', price: '€ 2,50' },
    { name: 'Löwenbräu 0,4L', price: '€ 4,50' },
    { name: 'Leffe Rituel 9° 0,33L', price: '€ 5,00' },
  ];

  var aperitifs = [
    { name: 'Bitter Rosso', price: '€ 3,50' },
    { name: 'Bitter Bianco', price: '€ 3,50' },
    { name: 'Crodino XL', price: '€ 4,00' },
    { name: 'San Pellegrino Rosso', price: '€ 4,00' },
    { name: 'San Pellegrino Bianco', price: '€ 4,00' },
    { name: 'Schweppes Lemon', price: '€ 4,00' },
    { name: 'Schweppes Orange', price: '€ 4,00' },
    { name: 'Tassoni', price: '€ 3,50' },
    { name: 'Campari Soda', price: '€ 3,50' },
    { name: 'Aperol Soda', price: '€ 3,50' },
    { name: 'Toniche Premium', price: '€ 4,00' },
    { name: 'Spritz', price: '€ 6,00' },
    { name: 'Spritz Campari', price: '€ 6,00' },
    { name: 'Hugo', price: '€ 7,00' },
  ];

  var amari = [
    { name: 'Amaro del Capo', price: '€ 4,00' },
    { name: 'Jägermeister', price: '€ 4,00' },
    { name: 'Montenegro', price: '€ 4,00' },
    { name: 'Petrus', price: '€ 4,00' },
    { name: 'Unicum', price: '€ 4,00' },
    { name: 'Fernet Branca', price: '€ 4,00' },
    { name: 'Branca Menta', price: '€ 4,00' },
    { name: 'Amaretto di Saronno', price: '€ 4,00' },
    { name: 'Baileys', price: '€ 4,00' },
    { name: 'Cherry', price: '€ 4,00' },
    { name: 'Frangelico', price: '€ 4,00' },
    { name: 'Altri Amari', price: '€ 5,00' },
  ];

  var signatureCocktails = [
    { name: 'Il Parallelo', price: '€ 9,00', descriptions: { it: 'Gin Bulldog, Maraschino, Citric Blend, Sciroppo di Aperol, Acqua Faba', en: 'Gin Bulldog, Maraschino, Citric Blend, Aperol Syrup, Aquafaba', es: 'Gin Bulldog, Maraschino, Mezcla Cítrica, Jarabe de Aperol, Aquafaba', de: 'Gin Bulldog, Maraschino, Zitruszubereitung, Aperol-Sirup, Aquafaba', fr: "Gin Bulldog, Maraschino, Mélange Citrique, Sirop d'Aperol, Aquafaba" } },
    { name: 'Malocchio', price: '€ 11,00', descriptions: { it: 'Tanqueray No 10, Vermouth Extra Dry, Fill di Prosecco Extra Dry, Gocce di Olio al Basilico', en: 'Tanqueray No 10, Extra Dry Vermouth, Prosecco Extra Dry, Drops of Basil Oil', es: 'Tanqueray No 10, Vermut Extra Seco, Prosecco Extra Seco, Gotas de Aceite de Albahaca', de: 'Tanqueray No 10, Extra Dry Vermouth, Prosecco Extra Dry, Basilikumöl-Tropfen', fr: "Tanqueray No 10, Vermouth Extra Dry, Prosecco Extra Dry, Gouttes d'Huile de Basilic" } },
    { name: 'Masaniello', price: '€ 9,00', descriptions: { it: 'Pampero Bianco infuso al Melone Retato, Succo di Lime, Sciroppo di Zucchero, Marmellata H.M. Passion Fruit', en: 'Pampero Bianco infused with Cantaloupe Melon, Lime Juice, Sugar Syrup, Passion Fruit Jam H.M.', es: 'Pampero Bianco macerado en Melón Cantalupo, Zumo de Lima, Jarabe de Azúcar, Mermelada de Maracuyá H.M.', de: 'Pampero Bianco mit Honigmelone infusiert, Limettensaft, Zuckersirup, Passionsfrucht-Konfitüre H.M.', fr: 'Pampero Bianco infusé au Melon Cantaloup, Jus de Citron Vert, Sirop de Sucre, Confiture Passion H.M.' } },
    { name: 'Munaciello', price: '€ 10,00', descriptions: { it: 'Wild Turkey Rye, Vermouth del Professore, Angostura Bitter, Miele Sciolto alla Vaniglia', en: 'Wild Turkey Rye, Vermouth del Professore, Angostura Bitters, Vanilla-Infused Honey', es: 'Wild Turkey Rye, Vermouth del Professore, Angostura Bitter, Miel con Vainilla', de: 'Wild Turkey Rye, Vermouth del Professore, Angostura Bitters, Vanillehonig', fr: 'Wild Turkey Rye, Vermouth del Professore, Angostura Bitter, Miel à la Vanille' } },
    { name: 'Kamille', price: '€ 9,00', descriptions: { it: 'Gin infuso ai Fiori di Camomilla, Miele di Castagno, Succo di Lime, Soda', en: 'Chamomile Flower-Infused Gin, Chestnut Honey, Lime Juice, Soda Water', es: 'Gin Macerado en Flores de Manzanilla, Miel de Castaño, Zumo de Lima, Soda', de: 'Kamillenbüten-Gin, Kastanienhonig, Limettensaft, Sodawasser', fr: 'Gin Infusé à la Camomille, Miel de Châtaignier, Jus de Citron Vert, Soda' } },
    { name: 'Kentucky Derby', price: '€ 11,00', descriptions: { it: 'Bulleit 10 Anni, Sciroppo di Zucchero alla Cannella, Foglie di Menta', en: 'Bulleit 10 Year, Cinnamon Sugar Syrup, Fresh Mint Leaves', es: 'Bulleit 10 Años, Jarabe de Azúcar y Canela, Hojas de Menta Fresca', de: 'Bulleit 10 Jahre, Zimtzuckersirup, Frische Minzblätter', fr: 'Bulleit 10 Ans, Sirop de Sucre à la Cannelle, Feuilles de Menthe Fraîche' } },
    { name: 'Papa Doble 2°', price: '€ 9,00', descriptions: { it: 'Clairin Commun Four, Agrumi Sour Mix, Maraschino', en: 'Clairin Commun Four, Citrus Sour Mix, Maraschino', es: 'Clairin Commun Four, Mezcla Agria Cítrica, Maraschino', de: 'Clairin Commun Four, Zitrus-Sour-Mix, Maraschino', fr: 'Clairin Commun Four, Mélange Agrumes Sour, Maraschino' } },
    { name: 'Canchanchara Moderna', price: '€ 10,00', descriptions: { it: 'Hampden 8 Anni, Agrumi Sour Mix, Miele, Top di Tonica', en: 'Hampden 8 Year, Citrus Sour Mix, Honey, Tonic Water', es: 'Hampden 8 Años, Mezcla Agria Cítrica, Miel, Tónica', de: 'Hampden 8 Jahre, Zitrus-Sour-Mix, Honig, Tonic Water', fr: 'Hampden 8 Ans, Mélange Agrumes Sour, Miel, Eau Tonique' } },
    { name: "Fruits d'Amour", price: '€ 9,00', descriptions: { it: 'Whisky infuso alla Banana, Sciroppo di Zucchero, Soda', en: 'Banana-Infused Whisky, Sugar Syrup, Soda Water', es: 'Whisky Macerado en Plátano, Jarabe de Azúcar, Soda', de: 'Bananen-Whisky, Zuckersirup, Sodawasser', fr: 'Whisky Infusé à la Banane, Sirop de Sucre, Soda' } },
    { name: 'Negroni in Botte', price: '€ 9,00', descriptions: { it: 'Negroni invecchiato in botte (almeno 3 mesi)', en: 'Barrel-aged Negroni (minimum 3 months)', es: 'Negroni Envejecido en Barrica (mínimo 3 meses)', de: 'Fassgelagerter Negroni (mindestens 3 Monate)', fr: 'Negroni Vieilli en Fût (minimum 3 mois)' } },
    { name: 'ZOE Espresso', price: '€ 8,00', descriptions: { it: 'Ciroc Vodka, Liquore al Caffè, Espresso Napoletano alla Nocciola, Sciroppo di Zucchero', en: 'Ciroc Vodka, Coffee Liqueur, Neapolitan Hazelnut Espresso, Sugar Syrup', es: 'Ciroc Vodka, Licor de Café, Espresso Napolitano de Avellana, Jarabe de Azúcar', de: 'Ciroc Vodka, Kaffeelikör, Neapolitanischer Haselnuss-Espresso, Zuckersirup', fr: 'Ciroc Vodka, Liqueur de Café, Espresso Napolitain Noisette, Sirop de Sucre' } },
    { name: 'Daikiwi', price: '€ 8,00', descriptions: { it: 'Rum Barcelon Blanco, Estratto di Kiwi, Sciroppo di Zucchero, Succo di Lime', en: 'Barcelon Blanco Rum, Kiwi Extract, Sugar Syrup, Lime Juice', es: 'Ron Barcelon Blanco, Extracto de Kiwi, Jarabe de Azúcar, Zumo de Lima', de: 'Barcelon Blanco Rum, Kiwi-Extrakt, Zuckersirup, Limettensaft', fr: 'Rhum Barcelon Blanco, Extrait de Kiwi, Sirop de Sucre, Jus de Citron Vert' } },
    { name: 'Il Duro', price: '€ 9,00', descriptions: { it: 'Rare Breed Kentucky Straight Bourbon Whiskey, Angostura, Zolletta di Zucchero', en: 'Rare Breed Kentucky Straight Bourbon Whiskey, Angostura Bitters, Sugar Cube', es: 'Rare Breed Kentucky Straight Bourbon, Angostura Bitter, Terrón de Azúcar', de: 'Rare Breed Kentucky Straight Bourbon, Angostura Bitters, Zuckerwürfel', fr: 'Rare Breed Kentucky Straight Bourbon, Angostura Bitters, Morceau de Sucre' } },
    { name: 'Tokyo Drift', price: '€ 9,00', descriptions: { it: 'Ketel One Premium Vodka, Midori, Sciroppo di Zucchero, Estratto di Cetriolo e Mela Verde, Succo di Lime', en: 'Ketel One Premium Vodka, Midori, Sugar Syrup, Cucumber & Green Apple Extract, Lime Juice', es: 'Ketel One Premium Vodka, Midori, Jarabe de Azúcar, Extracto de Pepino y Manzana Verde, Zumo de Lima', de: 'Ketel One Premium Vodka, Midori, Zuckersirup, Gurken- & Grünapfel-Extrakt, Limettensaft', fr: 'Ketel One Premium Vodka, Midori, Sirop de Sucre, Extrait Concombre & Pomme Verte, Jus de Citron Vert' } },
    { name: 'Borbone', price: '€ 9,00', descriptions: { it: 'J. Walker Double Black Whiskey, Knob Creek Rye, Carpano Antica Formula, Campari Bitter, Angostura', en: 'J. Walker Double Black Whiskey, Knob Creek Rye, Carpano Antica Formula, Campari Bitter, Angostura', es: 'J. Walker Double Black Whiskey, Knob Creek Rye, Carpano Antica Formula, Campari Bitter, Angostura', de: 'J. Walker Double Black Whiskey, Knob Creek Rye, Carpano Antica Formula, Campari Bitter, Angostura', fr: 'J. Walker Double Black Whiskey, Knob Creek Rye, Carpano Antica Formula, Campari Bitter, Angostura' } },
    { name: 'Peach & Love', price: '€ 8,00', descriptions: { it: 'Tequila Don Julio Blanco, Peach Cordial, Succo di Lime', en: 'Don Julio Blanco Tequila, Peach Cordial, Lime Juice', es: 'Tequila Don Julio Blanco, Cordial de Melocotón, Zumo de Lima', de: 'Don Julio Blanco Tequila, Pfirsich-Cordial, Limettensaft', fr: 'Tequila Don Julio Blanco, Cordial de Pêche, Jus de Citron Vert' } },
    { name: 'Vasinicola', price: '€ 9,00', descriptions: { it: 'Rum Clairin Communal, Rum Scuro Hechicera, Lime, Sciroppo, Foglie di Basilico', en: 'Clairin Communal Rum, Hechicera Dark Rum, Lime, Syrup, Fresh Basil Leaves', es: 'Ron Clairin Communal, Ron Oscuro Hechicera, Lima, Jarabe, Hojas de Albahaca', de: 'Clairin Communal Rum, Hechicera Dunkler Rum, Limette, Sirup, Basilikumblätter', fr: 'Rhum Clairin Communal, Rhum Brun Hechicera, Citron Vert, Sirop, Feuilles de Basilic' } },
    { name: "L'Orcula", price: '€ 9,00', descriptions: { it: 'Gin alla Melannurca H.M., Lime, Sciroppo, Bitter al Cacao', en: 'Annurca Apple Gin H.M., Lime, Syrup, Cocoa Bitters', es: 'Gin de Manzana Annurca H.M., Lima, Jarabe, Bitter de Cacao', de: 'Annurca-Apfel-Gin H.M., Limette, Sirup, Kakao-Bitters', fr: 'Gin à la Pomme Annurca H.M., Citron Vert, Sirop, Bitter Cacao' } },
    { name: 'Essenza', price: '€ 8,00', descriptions: { it: 'Amaro Locale, Vodka Absolut, Top di Soda, Succo di Arancia, Foglie di Menta', en: 'Local Amaro, Absolut Vodka, Soda, Orange Juice, Fresh Mint Leaves', es: 'Amaro Local, Vodka Absolut, Soda, Zumo de Naranja, Hojas de Menta', de: 'Lokaler Amaro, Absolut Vodka, Soda, Orangensaft, Frische Minzblätter', fr: "Amaro Local, Vodka Absolut, Soda, Jus d'Orange, Feuilles de Menthe" } },
    { name: "Fico d'India", price: '€ 8,00', descriptions: { it: "Altos Tequila, Liquore di Fico d'India, Succo di Lime, Sciroppo d'Agave", en: 'Altos Tequila, Prickly Pear Liqueur, Lime Juice, Agave Syrup', es: 'Tequila Altos, Licor de Higo Chumbo, Zumo de Lima, Jarabe de Agave', de: 'Altos Tequila, Kaktusfeigenlikör, Limettensaft, Agavensirup', fr: "Tequila Altos, Liqueur de Figue de Barbarie, Jus de Citron Vert, Sirop d'Agave" } },
  ];

  var mocktails = [
    { name: 'Sprizzato', price: '€ 7,00', descriptions: { it: 'Sciroppo di Aperol, Tonica Mediterranea, Soda', en: 'Aperol Syrup, Mediterranean Tonic, Soda Water', es: 'Jarabe de Aperol, Tónica Mediterránea, Soda', de: 'Aperol-Sirup, Mediterrane Tonic, Sodawasser', fr: "Sirop d'Aperol, Tonic Méditerranéen, Soda" } },
    { name: 'Il Conte', price: '€ 8,00', descriptions: { it: 'Vibrante Martini, Gin "O" Sabatini, Vermouth Analcolico', en: 'Vibrante Martini, Sabatini "O" Gin (alcohol-free), Non-Alcoholic Vermouth', es: 'Vibrante Martini, Gin "O" Sabatini (sin alcohol), Vermut sin Alcohol', de: 'Vibrante Martini, Sabatini "O" Gin (alkoholfrei), Alkoholfreier Vermouth', fr: 'Vibrante Martini, Gin "O" Sabatini (sans alcool), Vermouth sans Alcool' } },
    { name: 'Tandem', price: '€ 7,00', descriptions: { it: "Riduzione di Campari Bitter, Succo d'Arancia, Top di Soda", en: 'Campari Bitter Reduction, Orange Juice, Soda Water', es: 'Reducción de Campari Bitter, Zumo de Naranja, Soda', de: 'Campari-Bitter-Reduktion, Orangensaft, Sodawasser', fr: "Réduction de Campari Bitter, Jus d'Orange, Soda" } },
    { name: "O' Re", price: '€ 7,00', descriptions: { it: 'Melone Retato, Sciroppo di Zucchero, Succo di Pompelmo', en: 'Cantaloupe Melon, Sugar Syrup, Grapefruit Juice', es: 'Melón Cantalupo, Jarabe de Azúcar, Zumo de Pomelo', de: 'Honigmelone, Zuckersirup, Grapefruitsaft', fr: 'Melon Cantaloup, Sirop de Sucre, Jus de Pamplemousse' } },
    { name: 'Zia Pina', price: '€ 7,00', descriptions: { it: "Estratto di Ananas, Gelato al Cocco, Acqua d'Ananas", en: 'Pineapple Extract, Coconut Ice Cream, Pineapple Water', es: 'Extracto de Piña, Helado de Coco, Agua de Piña', de: 'Ananas-Extrakt, Kokoseis, Ananaswater', fr: "Extrait d'Ananas, Glace à la Noix de Coco, Eau d'Ananas" } },
    { name: 'Mulan', price: '€ 7,00', descriptions: { it: 'Ginger Beer, Succo di Lime, Menta, Sciroppo allo Zenzero', en: 'Ginger Beer, Lime Juice, Fresh Mint, Ginger Syrup', es: 'Ginger Beer, Zumo de Lima, Menta Fresca, Jarabe de Jengibre', de: 'Ginger Beer, Limettensaft, Frische Minze, Ingwersirup', fr: 'Ginger Beer, Jus de Citron Vert, Menthe Fraîche, Sirop de Gingembre' } },
    { name: 'Pink Lady', price: '€ 7,00', descriptions: { it: 'Tonica al Pompelmo Rosa, Marmellata di Arancia, Sciroppo ai Frutti Rossi', en: 'Pink Grapefruit Tonic, Orange Marmalade, Red Fruits Syrup', es: 'Tónica de Pomelo Rosa, Mermelada de Naranja, Jarabe de Frutas Rojas', de: 'Rosa Grapefruit Tonic, Orangenmarmelade, Rote-Früchte-Sirup', fr: "Tonic au Pamplemousse Rose, Confiture d'Orange, Sirop aux Fruits Rouges" } },
  ];

  var ginTonics = [
    { name: 'Gin Tonic base', price: '€ 7,00' }, { name: 'Portofino', price: '€ 10,00' },
    { name: 'Roku', price: '€ 10,00' }, { name: 'Adamus', price: '€ 13,00' },
    { name: 'Aviation', price: '€ 8,00' }, { name: 'Bombay', price: '€ 8,00' },
    { name: 'Bombay Star', price: '€ 10,00' }, { name: 'Bulldog', price: '€ 9,00' },
    { name: 'Caorunn', price: '€ 10,00' }, { name: 'Caprisius', price: '€ 9,00' },
    { name: 'Capsicum', price: '€ 9,00' }, { name: 'Citadelle', price: '€ 9,00' },
    { name: 'Engine', price: '€ 11,00' }, { name: 'Fifty Pounds', price: '€ 10,00' },
    { name: "Hendrick's", price: '€ 10,00' }, { name: 'Juniper', price: '€ 9,00' },
    { name: 'Komasa Mandarino', price: '€ 11,00' }, { name: 'Komasa The', price: '€ 11,00' },
    { name: 'Gin Mare', price: '€ 9,00' }, { name: 'Mediterraneo', price: '€ 8,00' },
    { name: 'Monkey 47', price: '€ 11,00' }, { name: 'Eden Mill', price: '€ 8,00' },
    { name: 'Plymouth', price: '€ 8,00' }, { name: 'Sakurao', price: '€ 11,00' },
    { name: 'Seven Hills', price: '€ 9,00' }, { name: 'Tanqueray', price: '€ 8,00' },
    { name: 'Tanqueray No. 10', price: '€ 11,00' }, { name: 'Elephant', price: '€ 10,00' },
    { name: 'Nordes', price: '€ 10,00' },
  ];

  var vodkaTonics = [
    { name: 'Vodka Tonic base', price: '€ 7,00' }, { name: 'Absolut', price: '€ 8,00' },
    { name: 'Bellissima', price: '€ 8,00' }, { name: 'Belvedere', price: '€ 10,00' },
    { name: 'Cîroc', price: '€ 9,00' }, { name: 'Grey Goose', price: '€ 10,00' },
    { name: 'Ketel One', price: '€ 9,00' }, { name: 'Maskawskaya', price: '€ 7,00' },
    { name: 'Stolichnaya', price: '€ 7,00' }, { name: 'Stolichnaya Elite', price: '€ 9,00' },
    { name: 'Stolichnaya Gold', price: '€ 8,00' }, { name: 'Danzka', price: '€ 8,00' },
  ];

  var rums = [
    { name: 'Pampero Especial', price: '€ 4,00' }, { name: 'Pampero Anniversario', price: '€ 7,00' },
    { name: 'Don Papa', price: '€ 10,00' }, { name: 'Appleton 12', price: '€ 10,00' },
    { name: 'Barcelon Blanco', price: '€ 6,00' }, { name: 'Barcelon Imperial', price: '€ 8,00' },
    { name: 'Brugal Añejo', price: '€ 8,00' }, { name: 'Diplomatico', price: '€ 9,00' },
    { name: 'El Dorado 12', price: '€ 10,00' }, { name: 'El Dorado 15', price: '€ 13,00' },
    { name: 'Goslings', price: '€ 6,00' }, { name: 'Havana Club 7', price: '€ 7,00' },
    { name: 'J. Bally', price: '€ 9,00' }, { name: 'Kraken', price: '€ 10,00' },
    { name: 'Matusalem 7', price: '€ 8,00' }, { name: 'Matusalem 15', price: '€ 10,00' },
    { name: 'Plantation', price: '€ 9,00' }, { name: 'Saint James', price: '€ 9,00' },
    { name: 'Zacapa 23', price: '€ 10,00' }, { name: 'Zacapa XO', price: '€ 16,00' },
    { name: 'Hampden 4 Anni', price: '€ 8,00' }, { name: 'Hampden 8 Anni', price: '€ 10,00' },
  ];

  var whiskeys = [
    { name: "Ballantine's", price: '€ 6,00' }, { name: 'Black Label', price: '€ 9,00' },
    { name: 'Green Label', price: '€ 10,00' }, { name: 'Double Black Label', price: '€ 8,00' },
    { name: 'Red Label', price: '€ 6,00' }, { name: 'Bulleit', price: '€ 9,00' },
    { name: 'Bulleit 10', price: '€ 13,00' }, { name: 'Caol Ila 12', price: '€ 11,00' },
    { name: 'Gold Label', price: '€ 9,00' }, { name: 'J&B', price: '€ 6,00' },
    { name: "Jack Daniel's No. 7", price: '€ 8,00' }, { name: "Jack Daniel's Honey", price: '€ 7,00' },
    { name: "Jack Daniel's Gentleman", price: '€ 10,00' }, { name: 'Jameson', price: '€ 6,00' },
    { name: 'Knob Creek', price: '€ 9,00' }, { name: 'Lagavulin 16', price: '€ 11,00' },
    { name: 'Lagavulin 10', price: '€ 13,00' }, { name: 'Suntory', price: '€ 11,00' },
    { name: 'Talisker 10', price: '€ 14,00' }, { name: 'The Chita', price: '€ 13,00' },
    { name: 'Monkey Shoulder', price: '€ 8,00' }, { name: "Myers's", price: '€ 7,00' },
    { name: 'Lot No. 40 Rye', price: '€ 9,00' }, { name: 'Macallan', price: '€ 14,00' },
    { name: "Michter's American", price: '€ 12,00' }, { name: "Michter's Single Barrel Rye", price: '€ 12,00' },
    { name: 'Wild Turkey Bourbon', price: '€ 8,00' }, { name: 'Wild Turkey Rye', price: '€ 9,00' },
    { name: 'Long Branch Wild Turkey', price: '€ 10,00' },
  ];

  var grappas = [
    { name: 'Vite d\'Oro Tosolini', price: '€ 4,50' }, { name: 'Diciotto Lune', price: '€ 4,50' },
    { name: '903', price: '€ 3,50' }, { name: 'Berta Bric del Gaian', price: '€ 12,00' },
    { name: 'Berta Roccaniva', price: '€ 13,00' }, { name: 'Berta Tre Soli Tre', price: '€ 11,00' },
    { name: 'Courvoisier', price: '€ 8,00' }, { name: 'Hennessy', price: '€ 8,00' },
    { name: 'Janneau', price: '€ 8,00' }, { name: 'Nardini', price: '€ 3,50' },
    { name: 'Grappa Bepi Tosolini Ex Cherry', price: '€ 10,00' },
    { name: 'Grappa Bepi Tosolini Ex Rum', price: '€ 10,00' },
    { name: 'Grappa Bepi Tosolini Ex Whiskey', price: '€ 10,00' },
    { name: 'Grappa Bepi Tosolini Ex Porto', price: '€ 10,00' },
  ];

  var tequilas = [
    { name: 'Mezcal Beneva', price: '€ 9,00' }, { name: 'Mezcal Monte Alban', price: '€ 9,00' },
    { name: 'Jose Cuervo', price: '€ 5,00' }, { name: 'Espolon', price: '€ 7,00' },
    { name: 'Olmega Altos', price: '€ 8,00' }, { name: 'Casamigos', price: '€ 9,00' },
  ];

  var redWines = [
    { name: 'Aglianico Vantanara IGP San Teodoro', priceGlass: '€ 6,00', priceBottle: '€ 22,00' },
    { name: 'Aglianico Fappiano', priceGlass: '€ 6,00', priceBottle: '€ 22,00' },
    { name: 'Aglianico del Sannio Fidelis Cantine del Taburno', priceGlass: '€ 6,00', priceBottle: '€ 24,00' },
    { name: 'Negramaro Cantina Fiorentina', priceGlass: '€ 6,00', priceBottle: '€ 24,00' },
    { name: 'Nero di Troia Podere 29', priceGlass: '€ 6,00', priceBottle: '€ 26,00' },
    { name: 'Nero di Troia Gelso Nero', priceGlass: '€ 6,00', priceBottle: '€ 26,00' },
    { name: 'Primitivo di Manduria', priceGlass: '€ 6,00', priceBottle: '€ 26,00' },
    { name: 'Chianti C.S. Primo Colle Villa Cerna', priceBottle: '€ 26,00' },
    { name: 'Ciliegiolo Principio IGT Antonio Camillo', priceGlass: '€ 7,00', priceBottle: '€ 28,00' },
    { name: 'Falerno del Massico – Conclave', priceBottle: '€ 28,00' },
    { name: 'Falerno del Massico – Campantuono', priceBottle: '€ 50,00' },
    { name: 'Falerno del Massico – Angelus', priceBottle: '€ 40,00' },
    { name: 'Falerno del Massico – Voluptas', priceBottle: '€ 35,00' },
    { name: 'Aglianico Feudi San Gregorio, Sabbie Nere', priceBottle: '€ 28,00' },
    { name: 'Taurasi Mastro Bernardino Radici', priceBottle: '€ 45,00' },
    { name: 'Taurasi Riserva Due Principati', priceBottle: '€ 40,00' },
    { name: 'Taurasi Rue 333 Nativ', priceBottle: '€ 35,00' },
    { name: 'Valpolicella C.S. Zenato', priceBottle: '€ 25,00' },
    { name: 'Chianti Banfi', priceBottle: '€ 20,00' },
    { name: 'Chianti C.S. Riserva Carpineto', priceBottle: '€ 32,00' },
    { name: "Montepulciano d'Abruzzo Tirabuccio", priceBottle: '€ 18,00' },
    { name: 'Brunello di Montalcino Banfi', priceBottle: '€ 65,00' },
    { name: 'Solaia Antinori', priceBottle: '€ 320,00' },
    { name: 'Ornellaia Bolgheri', priceBottle: '€ 320,00' },
    { name: 'Pinot Nero Meran', priceBottle: '€ 25,00' },
    { name: "Dolcetto d'Alba Cascina Fontana", priceBottle: '€ 32,00' },
    { name: 'Chateau Musar Jeune Red 2021', priceBottle: '€ 36,00' },
  ];

  var whiteWines = [
    { name: 'Falanghina Femmena – Telaro', priceGlass: '€ 6,00', priceBottle: '€ 22,00' },
    { name: 'Aglianico Rosé Bella Femmena Telaro', priceGlass: '€ 6,00', priceBottle: '€ 22,00' },
    { name: 'Falanghina Vantanara San Teodoro', priceGlass: '€ 6,00', priceBottle: '€ 22,00' },
    { name: 'Greco di Tufo Cutizzi Feudi San Gregorio', priceGlass: '€ 6,00', priceBottle: '€ 26,00' },
    { name: 'Fiano Pietra Calda Feudi San Gregorio', priceGlass: '€ 6,00', priceBottle: '€ 26,00' },
    { name: 'Falerno del Massico Fattoria Pagano', priceGlass: '€ 6,00', priceBottle: '€ 24,00' },
    { name: 'Traminer Torre Rosazza', priceGlass: '€ 6,00', priceBottle: '€ 28,00' },
    { name: 'Sauvignon Torre Rosazza', priceGlass: '€ 6,00', priceBottle: '€ 26,00' },
    { name: 'Pinot Grigio Torre Rosazza', priceGlass: '€ 6,00', priceBottle: '€ 24,00' },
    { name: 'Chardonnay Torre Rosazza', priceGlass: '€ 6,00', priceBottle: '€ 24,00' },
    { name: 'Gewurztraminer Hartweg Dambach La Ville 2020', priceBottle: '€ 40,00' },
    { name: 'Chateau Musar Jeune Blanche', priceBottle: '€ 36,00' },
    { name: 'Bordeaux Rosé Lamarotte', priceBottle: '€ 32,00' },
    { name: 'Falanghina Quinto Decimo', priceBottle: '€ 60,00' },
    { name: 'Fiano di Avellino Quinto Decimo', priceBottle: '€ 70,00' },
    { name: 'Greco di Tufo Quinto Decimo', priceBottle: '€ 70,00' },
    { name: 'Galluccio Bianco Consiglio di Volpe', priceBottle: '€ 22,00' },
  ];

  var sparkling = [
    { name: 'Prosecco DOCG Varaschin Brut', priceGlass: '€ 5,00', priceBottle: '€ 30,00' },
    { name: 'Prosecco DOCG Varaschin Extra Dry', priceGlass: '€ 5,00', priceBottle: '€ 30,00' },
    { name: 'Ferrari Brut', priceBottle: '€ 35,00' },
    { name: 'Franciacorta Spensierata Brut', priceBottle: '€ 30,00' },
    { name: 'Franciacorta Berlucchi Extra Brut', priceBottle: '€ 45,00' },
    { name: 'Franciacorta Berlucchi Brut', priceBottle: '€ 45,00' },
    { name: 'Franciacorta Berlucchi Saten', priceBottle: '€ 50,00' },
    { name: 'Franciacorta Ricci Curbastro Brut', priceBottle: '€ 40,00' },
    { name: 'Franciacorta Ricci Curbastro Saten', priceBottle: '€ 45,00' },
    { name: 'Franciacorta Bellavista Brut', priceBottle: '€ 90,00' },
    { name: 'Franciacorta Bellavista Saten', priceBottle: '€ 90,00' },
    { name: "Ca' del Bosco", priceBottle: '€ 70,00' },
    { name: 'Mumm Champagne Grand Cordon', priceBottle: '€ 70,00' },
    { name: 'Mumm Champagne 100% Pinot Nero', priceBottle: '€ 130,00' },
    { name: 'Moët & Chandon Brut', priceBottle: '€ 70,00' },
    { name: 'Moët Ice Imperial', priceBottle: '€ 110,00' },
    { name: 'Cazals Champagne', priceBottle: '€ 90,00' },
    { name: 'Veuve Clicquot Champagne', priceBottle: '€ 75,00' },
    { name: 'Jean Call Champagne Brut', priceBottle: '€ 180,00' },
    { name: 'Jean Call Champagne Reserve Brut', priceBottle: '€ 220,00' },
    { name: 'Perrier-Jouët Grand Brut', priceBottle: '€ 110,00' },
    { name: 'Bollinger Champagne', priceBottle: '€ 90,00' },
    { name: 'Perrier-Jouët Belle Époque', priceBottle: '€ 320,00' },
  ];

  var coffees = [
    { name: 'Espresso', price: '€ 1,50' }, { name: 'Espresso Macchiato', price: '€ 1,50' },
    { name: 'Espresso Decaffeinato', price: '€ 2,00' }, { name: 'Espresso alla Nocciola', price: '€ 3,00' },
    { name: 'Caffè Corretto', price: '€ 2,00' }, { name: 'Ginseng Small', price: '€ 2,00' },
    { name: 'Ginseng Large', price: '€ 2,50' }, { name: 'Orzo Small', price: '€ 2,00' },
    { name: 'Orzo Large', price: '€ 2,50' }, { name: 'Cappuccino', price: '€ 2,00' },
    { name: 'Latte Bianco', price: '€ 2,00' }, { name: 'Shakerato', price: '€ 3,00' },
    { name: 'Crema Caffè', price: '€ 2,50' },
  ];

  var coffeeSpecials = [
    { name: 'Kinder', price: '€ 3,50', descriptions: { it: 'Crema caffè, Nutella, cioccolato bianco e panna', en: 'Coffee cream, Nutella, white chocolate and cream', es: 'Crema de café, Nutella, chocolate blanco y nata', de: 'Kaffee-Creme, Nutella, weiße Schokolade und Sahne', fr: 'Crème café, Nutella, chocolat blanc et crème' } },
    { name: 'Rocher', price: '€ 3,50', descriptions: { it: 'Crema caffè, Nutella, granella di nocciole e panna', en: 'Coffee cream, Nutella, chopped hazelnuts and cream', es: 'Crema de café, Nutella, granillo de avellanas y nata', de: 'Kaffee-Creme, Nutella, gehackte Haselnüsse und Sahne', fr: 'Crème café, Nutella, éclats de noisettes et crème' } },
    { name: 'Raffaello', price: '€ 4,00', descriptions: { it: 'Crema caffè, cioccolato bianco, granella di cocco e panna', en: 'Coffee cream, white chocolate, shredded coconut and cream', es: 'Crema de café, chocolate blanco, coco rallado y nata', de: 'Kaffee-Creme, weiße Schokolade, Kokosraspeln und Sahne', fr: 'Crème café, chocolat blanc, noix de coco râpée et crème' } },
    { name: 'Brontese', price: '€ 4,00', descriptions: { it: 'Crema caffè, crema di pistacchio, granella di pistacchio e panna', en: 'Coffee cream, pistachio cream, chopped pistachios and cream', es: 'Crema de café, crema de pistacho, granillo de pistacho y nata', de: 'Kaffee-Creme, Pistaziencreme, gehackte Pistazien und Sahne', fr: 'Crème café, crème de pistache, éclats de pistaches et crème' } },
  ];

  var hotChocolates = [
    { name: 'Cioccolata al Latte', price: '€ 4,00' }, { name: 'Cioccolata Bianca', price: '€ 4,00' },
    { name: 'Cioccolata Fondente', price: '€ 4,00' }, { name: 'Cioccolata a Modo Mio', price: '€ 5,00' },
  ];

  var milkMugs = [
    { name: 'Leccese', price: '€ 6,00', image: '/milkmug-leccese.jpg', descriptions: { it: 'Fondo cioccolato fondente, espresso, latte di mandorla, panna', en: 'Dark chocolate base, espresso, almond milk, whipped cream', es: 'Base de chocolate negro, espresso, leche de almendra, nata', de: 'Zartbitterschokolade-Basis, Espresso, Mandelmilch, Sahne', fr: "Base chocolat noir, espresso, lait d'amande, crème fouettée" } },
    { name: 'Vegan Exotic', price: '€ 7,00', image: '/milkmug-veganexotic.jpg', descriptions: { it: "Fondo cioccolato bianco, latte di cocco, ananas sciroppata, passion fruit", en: 'White chocolate base, coconut milk, pineapple in syrup, passion fruit', es: 'Base de chocolate blanco, leche de coco, piña en almíbar, maracuyá', de: 'Weiße Schokoladen-Basis, Kokosmilch, Ananas in Sirup, Passionsfrucht', fr: 'Base chocolat blanc, lait de coco, ananas au sirop, fruit de la passion' } },
    { name: 'Gran Caramel', price: '€ 5,00', image: '/milkmug-grancaramel.jpg', descriptions: { it: 'Espresso, latte, sciroppo vaniglia, topping al caramello', en: 'Espresso, milk, vanilla syrup, caramel topping', es: 'Espresso, leche, sirope de vainilla, topping de caramelo', de: 'Espresso, Milch, Vanillesirup, Karamell-Topping', fr: 'Espresso, lait, sirop vanille, topping caramel' } },
    { name: 'Mocha', price: '€ 5,00', image: '/milkmug-mocha.jpg', descriptions: { it: 'Espresso, latte, cioccolato al latte, panna montata', en: 'Espresso, milk, milk chocolate, whipped cream', es: 'Espresso, leche, chocolate con leche, nata montada', de: 'Espresso, Milch, Milchschokolade, Schlagsahne', fr: 'Espresso, lait, chocolat au lait, crème fouettée' } },
  ];

  var desserts = [
    { name: 'Cheesecake "A Modo Mio"', price: '€ 6,00' },
    { name: 'Pancakes', price: '€ 4,50' }, { name: 'Waffle', price: '€ 4,50' },
    { name: 'Soufflé', price: '€ 4,50' }, { name: 'Soufflé "A Modo Mio"', price: '€ 5,00' },
    { name: 'Straccetti Fritti Nutella / Cioccolato Bianco', price: '€ 5,00' },
    { name: 'Straccetti Fritti Pistacchio', price: '€ 7,00' },
  ];

  var fruits = [
    { name: 'Tagliata di Frutta 2 Pax', price: '€ 14,00' },
    { name: 'Tagliata di Frutta 4 Pax', price: '€ 25,00' },
    { name: 'Tagliata di Frutta', price: '€ 8,00' },
    { name: 'Tagliata di Stagione', price: '€ 6,00' },
  ];

  var snacks = [
    { name: 'Patatine Fritte Cheddar + Bacon', price: '€ 6,00', note: 'da condividere' },
    { name: 'Patatine Fritte', price: '€ 5,00', note: 'da condividere' },
    { name: 'Patatine Fritte con Stracciata di Bufala e Bacon', price: '€ 6,00', note: 'da condividere' },
    { name: 'Patate Fritte con Mortadella, Stracciata di Bufala e Pistacchio Salato', price: '€ 6,00', note: 'da condividere' },
    { name: 'Coppetta di Olive', price: '€ 3,50' },
    { name: 'Montanara Classica', price: '€ 5,00' },
    { name: 'Montanara a Modo Mio', price: '€ 7,00' },
  ];

  var bruschette = [
    { name: 'Classica', price: '€ 4,00' },
    { name: 'Guanciale e Noci', price: '€ 5,00' },
    { name: 'Pesto di Pistacchio e Pomodoro Secco', price: '€ 5,00' },
    { name: 'Broccoli, Salsiccia e Provola', price: '€ 5,00' },
    { name: 'Spuma di Mozzarella e Prosciutto Crudo Essiccato', price: '€ 6,00' },
    { name: 'Bruschetta Fritta con Provola di Bufala e Croccante di Pancetta', price: '€ 6,00' },
    { name: 'Bruschetta Fritta con Ricotta di Bufala, Cipolla Caramellata e Pancetta', price: '€ 6,00' },
    { name: 'Bruschette Mix 4 pz.', price: '€ 8,00', note: 'Selezione dello Chef' },
  ];

  var pinse = [
    { name: 'Margherita', price: '€ 6,00', descriptions: { it: 'Pomodoro, mozzarella, basilico', en: 'Tomato, mozzarella, basil', es: 'Tomate, mozzarella, albahaca', de: 'Tomate, Mozzarella, Basilikum', fr: 'Tomate, mozzarella, basilic' } },
    { name: 'La Fresca', price: '€ 8,00', descriptions: { it: 'Prosciutto crudo, rucola, parmigiano, pomodorini, aceto balsamico', en: 'Cured ham, rocket, parmesan, cherry tomatoes, balsamic vinegar', es: 'Jamón crudo, rúcula, parmesano, tomates cherry, vinagre balsámico', de: 'Rohschinken, Rucola, Parmesan, Kirschtomaten, Balsamico-Essig', fr: 'Jambon cru, roquette, parmesan, tomates cerises, vinaigre balsamique' } },
    { name: 'Mortazza', price: '€ 8,00', descriptions: { it: 'Mortadella, stracciatella di bufala, pistacchio', en: 'Mortadella, buffalo stracciatella cheese, pistachio', es: 'Mortadela, stracciatella de búfala, pistacho', de: 'Mortadella, Büffel-Stracciatella-Käse, Pistazie', fr: 'Mortadelle, stracciatella de bufflonne, pistache' } },
    { name: 'Conciata Male', price: '€ 12,00', descriptions: { it: 'Guanciale di maialino nero, pecorino toscano conciato, pomodori secchi, nocciole', en: 'Black piglet guanciale, seasoned Tuscan pecorino, sun-dried tomatoes, hazelnuts', es: 'Guanciale de cerdo negro, pecorino toscano curado, tomates secos, avellanas', de: 'Schwarzferkel-Guanciale, gereifter toskanischer Pecorino, getrocknete Tomaten, Haselnüsse', fr: 'Guanciale de cochon noir, pecorino toscan affiné, tomates séchées, noisettes' } },
    { name: 'Vegana', price: '€ 10,00', descriptions: { it: 'Pesto di pistacchio, zucchine fritte, melanzane arrostite, rucola, noci', en: 'Pistachio pesto, fried courgette, roasted aubergine, rocket, walnuts', es: 'Pesto de pistacho, calabacín frito, berenjena asada, rúcula, nueces', de: 'Pistazien-Pesto, gebratene Zucchini, geröstete Aubergine, Rucola, Walnüsse', fr: 'Pesto de pistache, courgette frite, aubergine rôtie, roquette, noix' } },
  ];

  var taglieri = [
    { name: 'Salumi – Selezione della Casa', price: '€ 12,00' },
    { name: 'Formaggi – Selezione della Casa', price: '€ 14,00' },
    { name: 'Mix (consigliato per 2 persone)', price: '€ 18,00' },
    { name: 'Mix + Sfizi del Giorno (per 2 persone)', price: '€ 26,00' },
  ];

  var GALLERY_PHOTOS = ['/gallery/g1.jpg','/gallery/g2.jpg','/gallery/g3.jpg','/gallery/g4.jpg','/gallery/g5.jpg','/gallery/g6.jpg','/gallery/g7.jpg','/gallery/g8.jpg','/gallery/g9.jpg','/gallery/g10.jpg','/gallery/g11.jpg','/gallery/g12.jpg'];
  var EVENTI_PHOTOS = ['/eventi/e1.jpg','/eventi/e2.jpg','/eventi/e3.jpg','/eventi/e4.jpg','/eventi/e5.jpg','/eventi/e6.jpg','/eventi/e7.jpg','/eventi/e8.jpg','/eventi/e9.jpg','/eventi/e10.jpg','/eventi/e11.jpg','/eventi/e12.jpg','/eventi/e13.jpg','/eventi/e14.jpg','/eventi/e15.jpg','/eventi/e16.jpg','/eventi/e17.jpg'];
  var COCKTAIL_STRIP_PHOTOS = ['/cocktail-photo1.jpg','/cocktail-photo2.jpg','/cocktail-photo3.jpg'];

  // ─── TRANSLATIONS ─────────────────────────────────────────────────

  var translations = {
    it: { tagline: 'Premium Bar & Restaurant', openingHours: 'Orari di Apertura', monday: 'Lunedì', tuesday: 'Martedì', wednesday: 'Mercoledì', thursday: 'Giovedì', friday: 'Venerdì', saturday: 'Sabato', sunday: 'Domenica', monHours: '16:00 – 02:00', tueHours: 'Chiuso', wedHours: '07:00 – 02:00', thuHours: '07:00 – 02:00', friHours: '07:00 – 02:00', satHours: '07:00 – 02:00', sunHours: '07:00 – 02:00', followUs: 'Seguici su Instagram', contactUs: 'Scrivici su WhatsApp', leaveReview: 'Lascia una recensione su Google', cat_bar: 'Bar', cat_cocktails: 'Cocktails', cat_spirits: 'Spirits', cat_wine: 'Vini & Bollicine', cat_food: 'Cucina', cat_coffee: 'Caffetteria', sub_softDrinks: 'Bibite', sub_beers: 'Birre', sub_craftBeers: 'Birre Artigianali', sub_draftBeers: 'Birre alla Spina', sub_aperitifs: 'Aperitivi', sub_amari: 'Amari', sub_signature: 'Signature', sub_mocktails: 'Analcolici', sub_gin: 'Gin Tonic', sub_vodka: 'Vodka Tonic', sub_rum: 'Rum', sub_whiskey: 'Whiskey', sub_grappa: 'Grappe & Cognac', sub_tequila: 'Mezcal & Tequila', sub_red: 'Rossi', sub_white: 'Bianchi', sub_sparkling: 'Bollicine', sub_snacks: 'Gli Sfizi', sub_bruschette: 'Bruschette', sub_pinse: 'Le Pinse', sub_taglieri: 'I Taglieri', sub_coffee: 'Caffetteria', sub_specialCoffee: 'Caffè Speciali', sub_hotChoc: 'Cioccolata Calda', sub_milkMugs: 'Milk Mugs', sub_dessert: 'Dessert', sub_fruit: 'Frutta', glass: 'Calice', bottle: 'Bottiglia', ibaNotes: 'Cocktail IBA — € 7,00', premiumIba: 'Premium IBA — € 9,00', signatureNote: 'La nostra Signature è sempre alla costante ricerca di nuovi ingredienti e abbinamenti. Saremo, comunque, lieti di soddisfare tutte le vostre richieste.', correctionFee: 'Ad ogni correzione viene applicato il costo di € 1,00', servingGuide: 'Come si serve', comingSoon: 'Immagini in arrivo...', taiglieriNote: 'Lavorando sempre con il massimo della freschezza, la selezione può variare di giorno in giorno. Ogni tagliere potrebbe presentare abbinamenti e prodotti sempre diversi.', coffeeHoursNote: 'La caffetteria chiude alle 22:00. Caffè e bevande calde restano disponibili al bar fino alle 00:00.' },
    en: { tagline: 'Premium Bar & Restaurant', openingHours: 'Opening Hours', monday: 'Monday', tuesday: 'Tuesday', wednesday: 'Wednesday', thursday: 'Thursday', friday: 'Friday', saturday: 'Saturday', sunday: 'Sunday', monHours: '4:00 PM – 2:00 AM', tueHours: 'Closed', wedHours: '7:00 AM – 2:00 AM', thuHours: '7:00 AM – 2:00 AM', friHours: '7:00 AM – 2:00 AM', satHours: '7:00 AM – 2:00 AM', sunHours: '7:00 AM – 2:00 AM', followUs: 'Follow us on Instagram', contactUs: 'Message us on WhatsApp', leaveReview: 'Leave us a Google Review', cat_bar: 'Bar', cat_cocktails: 'Cocktails', cat_spirits: 'Spirits', cat_wine: 'Wine & Bubbles', cat_food: 'Food', cat_coffee: 'Coffee & Dessert', sub_softDrinks: 'Soft Drinks', sub_beers: 'Beers', sub_craftBeers: 'Craft Beers', sub_draftBeers: 'Draft Beers', sub_aperitifs: 'Aperitifs', sub_amari: 'Digestifs', sub_signature: 'Signature', sub_mocktails: 'Non-Alcoholic', sub_gin: 'Gin & Tonic', sub_vodka: 'Vodka & Tonic', sub_rum: 'Rum', sub_whiskey: 'Whiskey', sub_grappa: 'Grappa & Cognac', sub_tequila: 'Mezcal & Tequila', sub_red: 'Red Wines', sub_white: 'White Wines', sub_sparkling: 'Sparkling', sub_snacks: 'Snacks', sub_bruschette: 'Bruschette', sub_pinse: 'Pinse', sub_taglieri: 'Charcuterie Boards', sub_coffee: 'Coffee', sub_specialCoffee: 'Special Coffee', sub_hotChoc: 'Hot Chocolate', sub_milkMugs: 'Milk Mugs', sub_dessert: 'Dessert', sub_fruit: 'Fruit', glass: 'Glass', bottle: 'Bottle', ibaNotes: 'IBA Cocktail — € 7.00', premiumIba: 'Premium IBA — € 9.00', signatureNote: 'Our signature menu is constantly evolving. We will be happy to accommodate all your requests.', correctionFee: 'Each addition/correction: + € 1.00', servingGuide: "How it's served", comingSoon: 'Images coming soon...', taiglieriNote: 'We always work with the freshest ingredients, so our selection may vary day by day. Each board may feature different products and pairings every time.', coffeeHoursNote: 'The coffee bar closes at 10:00 PM. Coffee and hot drinks remain available at the bar until midnight.' },
    es: { tagline: 'Bar & Restaurante Premium', openingHours: 'Horario de Apertura', monday: 'Lunes', tuesday: 'Martes', wednesday: 'Miércoles', thursday: 'Jueves', friday: 'Viernes', saturday: 'Sábado', sunday: 'Domingo', monHours: '16:00 – 02:00', tueHours: 'Cerrado', wedHours: '07:00 – 02:00', thuHours: '07:00 – 02:00', friHours: '07:00 – 02:00', satHours: '07:00 – 02:00', sunHours: '07:00 – 02:00', followUs: 'Síguenos en Instagram', contactUs: 'Contáctanos en WhatsApp', leaveReview: 'Déjanos una reseña en Google', cat_bar: 'Bar', cat_cocktails: 'Cócteles', cat_spirits: 'Spirits', cat_wine: 'Vinos & Burbujas', cat_food: 'Cocina', cat_coffee: 'Café & Postre', sub_softDrinks: 'Refrescos', sub_beers: 'Cervezas', sub_craftBeers: 'Artesanales', sub_draftBeers: 'Barril', sub_aperitifs: 'Aperitivos', sub_amari: 'Digestivos', sub_signature: 'Signature', sub_mocktails: 'Sin Alcohol', sub_gin: 'Gin & Tónica', sub_vodka: 'Vodka & Tónica', sub_rum: 'Ron', sub_whiskey: 'Whisky', sub_grappa: 'Grappa & Coñac', sub_tequila: 'Mezcal & Tequila', sub_red: 'Tintos', sub_white: 'Blancos', sub_sparkling: 'Espumosos', sub_snacks: 'Aperitivos', sub_bruschette: 'Bruschettas', sub_pinse: 'Pinse', sub_taglieri: 'Tablas', sub_coffee: 'Café', sub_specialCoffee: 'Café Especial', sub_hotChoc: 'Chocolate Caliente', sub_milkMugs: 'Milk Mugs', sub_dessert: 'Postre', sub_fruit: 'Fruta', glass: 'Copa', bottle: 'Botella', ibaNotes: 'Cóctel IBA — € 7,00', premiumIba: 'IBA Premium — € 9,00', signatureNote: 'Nuestra carta signature está en constante evolución. Estaremos encantados de satisfacer todas sus peticiones.', correctionFee: 'Cada corrección: + € 1,00', servingGuide: 'Cómo se sirve', comingSoon: 'Imágenes próximamente...', taiglieriNote: 'Trabajamos siempre con ingredientes frescos, por lo que la selección puede variar cada día.', coffeeHoursNote: 'La cafetería cierra a las 22:00. El café y las bebidas calientes siguen disponibles en el bar hasta la medianoche.' },
    de: { tagline: 'Premium Bar & Restaurant', openingHours: 'Öffnungszeiten', monday: 'Montag', tuesday: 'Dienstag', wednesday: 'Mittwoch', thursday: 'Donnerstag', friday: 'Freitag', saturday: 'Samstag', sunday: 'Sonntag', monHours: '16:00 – 02:00 Uhr', tueHours: 'Geschlossen', wedHours: '07:00 – 02:00 Uhr', thuHours: '07:00 – 02:00 Uhr', friHours: '07:00 – 02:00 Uhr', satHours: '07:00 – 02:00 Uhr', sunHours: '07:00 – 02:00 Uhr', followUs: 'Folg uns auf Instagram', contactUs: 'Schreib uns auf WhatsApp', leaveReview: 'Bewerte uns auf Google', cat_bar: 'Bar', cat_cocktails: 'Cocktails', cat_spirits: 'Spirits', cat_wine: 'Wein & Sekt', cat_food: 'Speisen', cat_coffee: 'Kaffee & Dessert', sub_softDrinks: 'Getränke', sub_beers: 'Biere', sub_craftBeers: 'Craft Biere', sub_draftBeers: 'Fassbiere', sub_aperitifs: 'Aperitifs', sub_amari: 'Digestifs', sub_signature: 'Signature', sub_mocktails: 'Alkoholfrei', sub_gin: 'Gin & Tonic', sub_vodka: 'Vodka & Tonic', sub_rum: 'Rum', sub_whiskey: 'Whisky', sub_grappa: 'Grappa & Cognac', sub_tequila: 'Mezcal & Tequila', sub_red: 'Rotweine', sub_white: 'Weißweine', sub_sparkling: 'Sekt', sub_snacks: 'Snacks', sub_bruschette: 'Bruschette', sub_pinse: 'Pinse', sub_taglieri: 'Wurstplatten', sub_coffee: 'Kaffee', sub_specialCoffee: 'Spezialkaffee', sub_hotChoc: 'Heiße Schokolade', sub_milkMugs: 'Milk Mugs', sub_dessert: 'Nachspeise', sub_fruit: 'Obst', glass: 'Glas', bottle: 'Flasche', ibaNotes: 'IBA Cocktail — € 7,00', premiumIba: 'Premium IBA — € 9,00', signatureNote: 'Unsere Signature-Karte entwickelt sich ständig weiter. Wir erfüllen gerne alle Ihre Wünsche.', correctionFee: 'Jede Korrektur: + € 1,00', servingGuide: 'Wie es serviert wird', comingSoon: 'Bilder folgen in Kürze...', taiglieriNote: 'Da wir stets mit frischesten Zutaten arbeiten, kann die Auswahl täglich variieren.', coffeeHoursNote: 'Die Kaffeebar schließt um 22:00 Uhr. Kaffee und Heißgetränke bleiben bis Mitternacht an der Bar erhältlich.' },
    fr: { tagline: 'Bar & Restaurant Premium', openingHours: "Horaires d'ouverture", monday: 'Lundi', tuesday: 'Mardi', wednesday: 'Mercredi', thursday: 'Jeudi', friday: 'Vendredi', saturday: 'Samedi', sunday: 'Dimanche', monHours: '16h00 – 02h00', tueHours: 'Fermé', wedHours: '07h00 – 02h00', thuHours: '07h00 – 02h00', friHours: '07h00 – 02h00', satHours: '07h00 – 02h00', sunHours: '07h00 – 02h00', followUs: 'Suivez-nous sur Instagram', contactUs: 'Contactez-nous sur WhatsApp', leaveReview: 'Laissez-nous un avis Google', cat_bar: 'Bar', cat_cocktails: 'Cocktails', cat_spirits: 'Spiritueux', cat_wine: 'Vins & Bulles', cat_food: 'Restauration', cat_coffee: 'Café & Dessert', sub_softDrinks: 'Boissons', sub_beers: 'Bières', sub_craftBeers: 'Artisanales', sub_draftBeers: 'Pression', sub_aperitifs: 'Apéritifs', sub_amari: 'Digestifs', sub_signature: 'Signature', sub_mocktails: 'Sans Alcool', sub_gin: 'Gin & Tonic', sub_vodka: 'Vodka & Tonic', sub_rum: 'Rhum', sub_whiskey: 'Whisky', sub_grappa: 'Grappa & Cognac', sub_tequila: 'Mezcal & Tequila', sub_red: 'Vins Rouges', sub_white: 'Vins Blancs', sub_sparkling: 'Pétillants', sub_snacks: 'Snacks', sub_bruschette: 'Bruschette', sub_pinse: 'Pinse', sub_taglieri: 'Planches', sub_coffee: 'Café', sub_specialCoffee: 'Café Spécial', sub_hotChoc: 'Chocolat Chaud', sub_milkMugs: 'Milk Mugs', sub_dessert: 'Dessert', sub_fruit: 'Fruits', glass: 'Verre', bottle: 'Bouteille', ibaNotes: 'Cocktail IBA — € 7,00', premiumIba: 'IBA Premium — € 9,00', signatureNote: 'Notre carte signature évolue en permanence. Nous serons heureux de répondre à toutes vos demandes.', correctionFee: 'Chaque correction : + € 1,00', servingGuide: "Comment c'est servi", comingSoon: 'Images bientôt disponibles...', taiglieriNote: 'Nous travaillons toujours avec les ingrédients les plus frais, donc la sélection peut varier chaque jour.', coffeeHoursNote: "Le bar à café ferme à 22h00. Café et boissons chaudes restent disponibles au bar jusqu'à minuit." },
  };

  // ─── STATE ─────────────────────────────────────────────────────────

  var lang = 'it';
  var mainCat = 'bar';
  var subKey = { bar: 'softDrinks', cocktails: 'signature', spirits: 'gin', wine: 'red', food: 'snacks', coffee: 'coffee' };
  var _modalStore = [];

  function T() { return translations[lang]; }

  // ─── SVG HELPERS ──────────────────────────────────────────────────

  var INFO_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';

  function infoBtn(idx, extraClass) {
    var cls = 'info-btn' + (extraClass ? ' ' + extraClass : '');
    return '<button class="' + cls + '" onclick="ZOE.openModal(' + idx + ')" title="Info" aria-label="Info">' + INFO_SVG + '</button>';
  }
  var INFO_SPACER = '<div class="info-spacer"></div>';

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ─── HTML BUILDERS ─────────────────────────────────────────────────

  function secHeaderHtml(title, note) {
    return '<div class="sec-header"><div class="sec-rule"></div><h2 class="sec-title">' + esc(title) + '</h2>' +
      (note ? '<p class="sec-note">' + esc(note) + '</p>' : '') +
      '<div class="sec-rule"></div></div>';
  }

  function itemRowHtml(item, infoIdx) {
    var hasInfo = (infoIdx !== null && infoIdx !== undefined);
    return '<div class="item-row">' +
      (hasInfo ? infoBtn(infoIdx) : INFO_SPACER) +
      '<div class="item-left"><span class="item-name">' + esc(item.name) + '</span>' +
      (item.note ? '<span class="item-badge">' + esc(item.note) + '</span>' : '') +
      '</div><div class="item-right">' +
      (item.price ? '<span class="item-price">' + esc(item.price) + '</span>' : '') +
      '</div></div>';
  }

  function sigCardHtml(item, infoIdx) {
    var desc = item.descriptions ? item.descriptions[lang] : '';
    return '<div class="sig-card">' +
      (infoIdx !== null && infoIdx !== undefined ? infoBtn(infoIdx, 'sig-info-btn') : INFO_SPACER) +
      '<div class="sig-body"><div class="sig-name">' + esc(item.name) + '</div>' +
      (desc ? '<div class="sig-ingredients">' + esc(desc) + '</div>' : '') +
      '</div><span class="sig-price">' + esc(item.price) + '</span></div>';
  }

  function wineRowHtml(item) {
    return '<div class="wine-row"><div class="wine-name">' + esc(item.name) + '</div>' +
      '<div class="wine-price-glass">' + esc(item.priceGlass || '—') + '</div>' +
      '<div class="wine-price-bottle">' + esc(item.priceBottle || '—') + '</div></div>';
  }

  function cocktailPhotoStripHtml() {
    return '<div class="cph-wrapper"><p class="cph-title">I più amati</p><div class="cph-strip">' +
      COCKTAIL_STRIP_PHOTOS.map(function(src, i) {
        return '<div class="cph-cell"><img src="' + src + '" alt="Cocktail ' + (i+1) + '" class="cph-img" /></div>';
      }).join('') + '</div></div>';
  }

  // ─── SUBTABS MAP ───────────────────────────────────────────────────

  function getSubTabsMap() {
    var t = T();
    return {
      bar: [
        { key: 'softDrinks', label: t.sub_softDrinks },
        { key: 'aperitifs', label: t.sub_aperitifs },
        { key: 'beers', label: t.sub_beers },
        { key: 'craftBeers', label: t.sub_craftBeers },
        { key: 'draftBeers', label: t.sub_draftBeers },
      ],
      cocktails: [
        { key: 'signature', label: t.sub_signature },
        { key: 'mocktails', label: t.sub_mocktails },
      ],
      spirits: [
        { key: 'gin', label: t.sub_gin },
        { key: 'vodka', label: t.sub_vodka },
        { key: 'rum', label: t.sub_rum },
        { key: 'whiskey', label: t.sub_whiskey },
        { key: 'grappa', label: t.sub_grappa },
        { key: 'tequila', label: t.sub_tequila },
        { key: 'amari', label: t.sub_amari },
      ],
      wine: [
        { key: 'red', label: t.sub_red },
        { key: 'white', label: t.sub_white },
        { key: 'sparkling', label: t.sub_sparkling },
      ],
      food: [
        { key: 'snacks', label: t.sub_snacks },
        { key: 'bruschette', label: t.sub_bruschette },
        { key: 'pinse', label: t.sub_pinse },
        { key: 'taglieri', label: t.sub_taglieri },
      ],
      coffee: [
        { key: 'coffee', label: t.sub_coffee },
        { key: 'specialCoffee', label: t.sub_specialCoffee },
        { key: 'hotChoc', label: t.sub_hotChoc },
        { key: 'milkMugs', label: t.sub_milkMugs },
        { key: 'dessert', label: t.sub_dessert },
        { key: 'fruit', label: t.sub_fruit },
      ],
    };
  }

  // ─── CONTENT HTML ─────────────────────────────────────────────────

  function getContentHtml() {
    _modalStore = [];
    var t = T();
    var tabsMap = getSubTabsMap();
    var cur = subKey[mainCat];
    var html = '';

    function addModal(name, desc, image) {
      var idx = _modalStore.length;
      _modalStore.push({ name: name, description: desc, image: image });
      return idx;
    }

    if (mainCat === 'bar') {
      var secTitle = (tabsMap.bar.find(function(s) { return s.key === cur; }) || {}).label || '';
      if (cur === 'softDrinks') {
        html += secHeaderHtml(secTitle);
        softDrinks.forEach(function(i) { html += itemRowHtml(i); });
      } else if (cur === 'beers') {
        html += secHeaderHtml(secTitle);
        beers.forEach(function(i) { html += itemRowHtml(i); });
      } else if (cur === 'craftBeers') {
        html += secHeaderHtml(secTitle);
        craftBeers.forEach(function(i) { html += itemRowHtml(i); });
      } else if (cur === 'draftBeers') {
        html += secHeaderHtml(secTitle);
        draftBeers.forEach(function(i) { html += itemRowHtml(i); });
      } else if (cur === 'aperitifs') {
        html += secHeaderHtml(secTitle, t.correctionFee);
        aperitifs.forEach(function(i) { html += itemRowHtml(i); });
      }
    }

    if (mainCat === 'cocktails') {
      if (cur === 'signature') {
        html += secHeaderHtml(tabsMap.cocktails[0].label);
        html += '<p class="small-note">' + esc(t.ibaNotes) + ' &nbsp;·&nbsp; ' + esc(t.premiumIba) + '</p>';
        signatureCocktails.forEach(function(i) {
          var idx = addModal(i.name, i.descriptions[lang]);
          html += sigCardHtml(i, idx);
        });
        html += '<p class="small-note" style="margin-top:1.5rem">' + esc(t.signatureNote) + '</p>';
        html += cocktailPhotoStripHtml();
      } else if (cur === 'mocktails') {
        html += secHeaderHtml(tabsMap.cocktails[1].label);
        mocktails.forEach(function(i) {
          var idx = addModal(i.name, i.descriptions[lang]);
          html += sigCardHtml(i, idx);
        });
        html += cocktailPhotoStripHtml();
      }
    }

    if (mainCat === 'spirits') {
      var secTitle2 = (tabsMap.spirits.find(function(s) { return s.key === cur; }) || {}).label || '';
      var spiritsMap = { gin: ginTonics, vodka: vodkaTonics, rum: rums, whiskey: whiskeys, grappa: grappas, tequila: tequilas, amari: amari };
      var items = spiritsMap[cur] || [];
      html += secHeaderHtml(secTitle2);
      items.forEach(function(i) { html += itemRowHtml(i); });
    }

    if (mainCat === 'wine') {
      var secTitle3 = (tabsMap.wine.find(function(s) { return s.key === cur; }) || {}).label || '';
      var wineMap = { red: redWines, white: whiteWines, sparkling: sparkling };
      var wItems = wineMap[cur] || [];
      html += secHeaderHtml(secTitle3);
      html += '<div class="wine-header"><span class="wine-header-label"></span><span class="wine-header-label">' + esc(t.glass) + '</span><span class="wine-header-label">' + esc(t.bottle) + '</span></div>';
      wItems.forEach(function(i) { html += wineRowHtml(i); });
    }

    if (mainCat === 'food') {
      if (cur === 'snacks') {
        html += secHeaderHtml(t.sub_snacks);
        snacks.forEach(function(i) { html += itemRowHtml(i); });
      } else if (cur === 'bruschette') {
        html += secHeaderHtml(t.sub_bruschette, '2 pezzi');
        bruschette.forEach(function(i) {
          var idx = addModal(i.name);
          html += itemRowHtml(i, idx);
        });
      } else if (cur === 'pinse') {
        html += secHeaderHtml(t.sub_pinse);
        pinse.forEach(function(i) {
          var idx = addModal(i.name, i.descriptions[lang]);
          html += sigCardHtml(i, idx);
        });
      } else if (cur === 'taglieri') {
        html += secHeaderHtml(t.sub_taglieri);
        html += '<p class="taglieri-note">' + esc(t.taiglieriNote) + '</p>';
        taglieri.forEach(function(i) { html += itemRowHtml(i); });
      }
    }

    if (mainCat === 'coffee') {
      var secTitle4 = (tabsMap.coffee.find(function(s) { return s.key === cur; }) || {}).label || '';
      var coffeeNote = '<p class="coffee-hours-note">' + esc(t.coffeeHoursNote) + '</p>';
      if (cur === 'coffee') {
        html += coffeeNote + secHeaderHtml(secTitle4);
        coffees.forEach(function(i) { html += itemRowHtml(i); });
      } else if (cur === 'hotChoc') {
        html += coffeeNote + secHeaderHtml(secTitle4);
        hotChocolates.forEach(function(i) { html += itemRowHtml(i); });
      } else if (cur === 'fruit') {
        html += coffeeNote + secHeaderHtml(secTitle4);
        fruits.forEach(function(i) { html += itemRowHtml(i); });
      } else if (cur === 'dessert') {
        html += coffeeNote + secHeaderHtml(secTitle4);
        desserts.forEach(function(i) {
          var idx = addModal(i.name);
          html += itemRowHtml(i, idx);
        });
      } else if (cur === 'specialCoffee') {
        html += coffeeNote + secHeaderHtml(secTitle4);
        coffeeSpecials.forEach(function(i) {
          var idx = addModal(i.name, i.descriptions[lang]);
          html += sigCardHtml(i, idx);
        });
      } else if (cur === 'milkMugs') {
        html += coffeeNote + secHeaderHtml(secTitle4);
        milkMugs.forEach(function(i) {
          var idx = addModal(i.name, i.descriptions[lang], i.image);
          html += sigCardHtml(i, idx);
        });
      }
    }

    return html;
  }

  // ─── RENDER: CONTENT ──────────────────────────────────────────────

  function renderContent() {
    var html = getContentHtml();
    var mount = document.getElementById('content-mount');
    var div = document.createElement('div');
    div.className = 'content-area';
    div.innerHTML = html;
    mount.innerHTML = '';
    mount.appendChild(div);
  }

  // ─── RENDER: SUB TABS ─────────────────────────────────────────────

  function renderSubTabs() {
    var tabsMap = getSubTabsMap();
    var tabs = tabsMap[mainCat] || [];
    var cur = subKey[mainCat];
    var html = tabs.map(function(tab) {
      return '<button class="sub-tab' + (cur === tab.key ? ' active' : '') + '" onclick="ZOE.setSubTab(\'' + tab.key + '\')">' + esc(tab.label) + '</button>';
    }).join('');
    document.getElementById('sub-tabs').innerHTML = html;
  }

  // ─── RENDER: CATEGORY GRID ────────────────────────────────────────

  var CAT_ICONS = {
    bar: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8 H19 L18 21 H6 Z"/></svg>',
    cocktails: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="4" x2="21" y2="4"/><line x1="3" y1="4" x2="12" y2="15"/><line x1="21" y1="4" x2="12" y2="15"/><line x1="12" y1="15" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/><circle cx="12" cy="8" r="1" fill="white" stroke="none"/></svg>',
    spirits: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8 H20 L19 20 Q19 21 18 21 H6 Q5 21 5 20 Z"/><line x1="5" y1="14" x2="19" y2="14"/></svg>',
    wine: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="18" y2="3"/><path d="M6 3 Q4 13 12 17 Q20 13 18 3"/><line x1="12" y1="17" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>',
    food: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 15 Q2 6 12 6 Q22 6 22 15"/><line x1="2" y1="15" x2="22" y2="15"/><line x1="1" y1="18" x2="23" y2="18"/><line x1="12" y1="6" x2="12" y2="4"/><line x1="10" y1="4" x2="14" y2="4"/></svg>',
    coffee: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11 L6 19 Q6 21 8 21 H16 Q18 21 18 19 L19 11 Z"/><path d="M19 13 Q23 13 23 16 Q23 19 19 19"/><path d="M3 22 Q12 24 21 22"/><path d="M9 8 Q10 6 9 4"/><path d="M15 8 Q16 6 15 4"/></svg>',
  };

  var CATS = [
    { id: 'bar', labelKey: 'cat_bar' },
    { id: 'cocktails', labelKey: 'cat_cocktails' },
    { id: 'spirits', labelKey: 'cat_spirits' },
    { id: 'wine', labelKey: 'cat_wine' },
    { id: 'food', labelKey: 'cat_food' },
    { id: 'coffee', labelKey: 'cat_coffee' },
  ];

  function renderCategoryGrid() {
    var t = T();
    var html = CATS.map(function(cat) {
      return '<button class="cat-btn' + (mainCat === cat.id ? ' active' : '') + '" onclick="ZOE.setMainCat(\'' + cat.id + '\')">' +
        '<span class="cat-icon">' + CAT_ICONS[cat.id] + '</span>' +
        '<span class="cat-label">' + esc(t[cat.labelKey]) + '</span>' +
        '</button>';
    }).join('');
    document.getElementById('category-grid').innerHTML = html;
  }

  // ─── RENDER: FOOTER ───────────────────────────────────────────────

  function renderFooter() {
    var t = T();
    var today = new Date().getDay(); // 0=Sun

    var hoursRows = [
      { key: 'mon', day: t.monday, hours: t.monHours, open: true, dayIndex: 1 },
      { key: 'tue', day: t.tuesday, hours: t.tueHours, open: false, dayIndex: 2 },
      { key: 'wed', day: t.wednesday, hours: t.wedHours, open: true, dayIndex: 3 },
      { key: 'thu', day: t.thursday, hours: t.thuHours, open: true, dayIndex: 4 },
      { key: 'fri', day: t.friday, hours: t.friHours, open: true, dayIndex: 5 },
      { key: 'sat', day: t.saturday, hours: t.satHours, open: true, dayIndex: 6 },
      { key: 'sun', day: t.sunday, hours: t.sunHours, open: true, dayIndex: 0 },
    ];

    var hoursHtml = hoursRows.map(function(row) {
      var isToday = today === row.dayIndex;
      return '<div class="hours-row' + (isToday ? ' today' : '') + '">' +
        '<span class="hours-day">' + esc(row.day) + '</span>' +
        '<span class="hours-time' + (!row.open ? ' closed' : '') + '">' + esc(row.hours) + '</span>' +
        '</div>';
    }).join('');

    var galleryHtml = GALLERY_PHOTOS.map(function(src, i) {
      return '<img src="' + src + '" alt="ZOE ' + (i+1) + '" class="bc-slide" data-bc-idx="' + i + '" />';
    }).join('');

    var footerHtml =
      '<p class="footer-section-title">' + esc(t.openingHours) + '</p>' +
      '<div class="hours-grid">' + hoursHtml + '</div>' +
      '<hr class="footer-rule" />' +
      '<div class="social-btns">' +
        '<a href="https://www.instagram.com/zoepremiumbar" target="_blank" rel="noopener noreferrer" class="social-btn social-instagram">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>' +
          esc(t.followUs) +
        '</a>' +
        '<a href="https://wa.me/393275845006" target="_blank" rel="noopener noreferrer" class="social-btn social-whatsapp">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>' +
          esc(t.contactUs) +
        '</a>' +
        '<a href="https://www.google.com/search?sca_esv=0693a25b4e112fe7&q=zoepremium+bar&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOU1H1kqhZ06tnsIXfm3CDVMBnPbtGsEsCEx4Si143STTzd1UAswU9Q_9MJcmwV2n1Z6XbKA%3D&uds=ALYpb_mM1P_6lpjjfowRxWEKPgkk8GFlb5q-DBThKe8ZQ4HuClR6nVCuD0MHXkrL-1hUnbFCidzr2HNKDNV_IB1Bqo7PwvQwxyuon7N37V4q6fpgKiPCLMI&sa=X&ved=2ahUKEwij0-ChlL6TAxVOhf0HHZiYBdAQ3PALegQIGhAE" target="_blank" rel="noopener noreferrer" class="social-btn social-review">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="var(--gold)"/></svg>' +
          esc(t.leaveReview) +
        '</a>' +
      '</div>' +
      '<div class="bc-wrapper">' +
        '<button class="bc-btn" id="bc-prev">&#8249;</button>' +
        '<div class="bc-viewport" id="bc-viewport">' + galleryHtml + '</div>' +
        '<button class="bc-btn" id="bc-next">&#8250;</button>' +
      '</div>' +
      '<div class="footer-address">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;opacity:0.6"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
        '<div><div>Via Funara lato Padre Pio 5/7 · 81054 San Prisco (CE)</div>' +
        '<div class="footer-address-sub">Affianco all\'uscita San Prisco della Variante Capua–Maddaloni</div></div>' +
      '</div>' +
      '<p class="footer-copy">© ZOE Premium Bar &amp; Restaurant</p>';

    document.getElementById('footer').innerHTML = footerHtml;
    initBottomCarousel();
  }

  // ─── RENDER: LANG BAR ─────────────────────────────────────────────

  var _langOpen = false;

  function renderLangBar() {
    var html = '<button class="lang-trigger" id="lang-trigger" onclick="ZOE.toggleLang()" aria-label="Change language">' +
      lang.toUpperCase() +
      '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-left:4px;opacity:0.7"><polyline points="6 9 12 15 18 9"/></svg>' +
      '</button>';
    document.getElementById('lang-bar').innerHTML = html;
    updateLangDropdown();
  }

  function updateLangDropdown() {
    var existing = document.getElementById('lang-dropdown');
    if (existing) existing.remove();
    if (!_langOpen) return;

    var btn = document.getElementById('lang-trigger');
    if (!btn) return;
    var rect = btn.getBoundingClientRect();

    var langs = ['it', 'en', 'es', 'de', 'fr'];
    var html = langs.map(function(l) {
      return '<button class="lang-option' + (lang === l ? ' active' : '') + '" onmousedown="ZOE.selectLang(\'' + l + '\')">' + l.toUpperCase() + '</button>';
    }).join('');

    var drop = document.createElement('div');
    drop.className = 'lang-dropdown';
    drop.id = 'lang-dropdown';
    drop.style.top = (rect.bottom + 6) + 'px';
    drop.style.right = (window.innerWidth - rect.right) + 'px';
    drop.innerHTML = html;
    drop.addEventListener('mousedown', function(e) { e.stopPropagation(); });
    document.body.appendChild(drop);
  }

  // ─── GALLERY CAROUSEL ─────────────────────────────────────────────

  var _bcIdx = 0;
  var _bcDir = 1;
  var _bcTimer = null;
  var _lbIdx = null;

  function bcSlideClass(i) {
    var total = GALLERY_PHOTOS.length;
    var rel = (i - _bcIdx + total) % total;
    if (rel === 0) return 'bc-slide bc-current';
    if (rel === 1) return 'bc-slide bc-next';
    if (rel === total - 1) return 'bc-slide bc-prev';
    return _bcDir > 0 ? 'bc-slide bc-far-right' : 'bc-slide bc-far-left';
  }

  function bcUpdateSlides() {
    var slides = document.querySelectorAll('[data-bc-idx]');
    slides.forEach(function(el, i) {
      el.className = bcSlideClass(i);
      if (i === _bcIdx) {
        el.style.cursor = 'zoom-in';
      } else {
        el.style.cursor = '';
      }
    });
  }

  function bcAdvance() {
    _bcDir = 1;
    _bcIdx = (_bcIdx + 1) % GALLERY_PHOTOS.length;
    bcUpdateSlides();
  }

  function bcResetTimer() {
    if (_bcTimer) clearInterval(_bcTimer);
    if (_lbIdx === null) _bcTimer = setInterval(bcAdvance, 3500);
  }

  function initBottomCarousel() {
    if (_bcTimer) clearInterval(_bcTimer);
    _bcIdx = 0; _bcDir = 1;

    // Wait a tick for DOM to settle after footer render
    setTimeout(function() {
      var prev = document.getElementById('bc-prev');
      var next = document.getElementById('bc-next');
      var viewport = document.getElementById('bc-viewport');
      if (!prev || !next || !viewport) return;

      bcUpdateSlides();
      _bcTimer = setInterval(bcAdvance, 3500);

      prev.onclick = function() {
        _bcDir = -1; _bcIdx = (_bcIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
        bcUpdateSlides(); bcResetTimer();
      };
      next.onclick = function() {
        _bcDir = 1; _bcIdx = (_bcIdx + 1) % GALLERY_PHOTOS.length;
        bcUpdateSlides(); bcResetTimer();
      };

      viewport.onclick = function(e) {
        var slide = e.target.closest('[data-bc-idx]');
        if (!slide) return;
        var i = parseInt(slide.dataset.bcIdx);
        if (i !== _bcIdx) return;
        openLightbox(i);
      };

      var bcTouchX = 0;
      viewport.addEventListener('touchstart', function(e) { bcTouchX = e.touches[0].clientX; }, { passive: true });
      viewport.addEventListener('touchend', function(e) {
        var dx = e.changedTouches[0].clientX - bcTouchX;
        if (dx < -40) { _bcDir = 1; _bcIdx = (_bcIdx + 1) % GALLERY_PHOTOS.length; bcUpdateSlides(); bcResetTimer(); }
        else if (dx > 40) { _bcDir = -1; _bcIdx = (_bcIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length; bcUpdateSlides(); bcResetTimer(); }
      }, { passive: true });
    }, 0);
  }

  // ─── LIGHTBOX ─────────────────────────────────────────────────────

  function openLightbox(i) {
    _lbIdx = i;
    if (_bcTimer) clearInterval(_bcTimer);
    var total = GALLERY_PHOTOS.length;

    var html = '<div class="lb-overlay" id="lb-overlay">' +
      '<div class="lb-box" id="lb-box">' +
        '<button class="lb-close" id="lb-close">✕</button>' +
        '<img class="lb-img" id="lb-img" src="' + GALLERY_PHOTOS[_lbIdx] + '" alt="ZOE ' + (_lbIdx+1) + '" />' +
        '<button class="lb-arrow lb-arrow-prev" id="lb-arrow-prev">&#8249;</button>' +
        '<button class="lb-arrow lb-arrow-next" id="lb-arrow-next">&#8250;</button>' +
        '<p class="lb-counter" id="lb-counter">' + (_lbIdx+1) + ' / ' + total + '</p>' +
      '</div></div>';

    document.getElementById('lb-wrap').innerHTML = html;

    var overlay = document.getElementById('lb-overlay');
    var box = document.getElementById('lb-box');

    overlay.addEventListener('mousedown', function() { closeLightbox(); });
    box.addEventListener('mousedown', function(e) { e.stopPropagation(); });

    document.getElementById('lb-close').onclick = function(e) { e.stopPropagation(); closeLightbox(); };
    document.getElementById('lb-arrow-prev').onclick = function(e) { e.stopPropagation(); _lbIdx = (_lbIdx - 1 + total) % total; updateLightbox(); };
    document.getElementById('lb-arrow-next').onclick = function(e) { e.stopPropagation(); _lbIdx = (_lbIdx + 1) % total; updateLightbox(); };

    var lbTouchX = 0;
    box.addEventListener('touchstart', function(e) { lbTouchX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function(e) {
      var dx = e.changedTouches[0].clientX - lbTouchX;
      if (dx < -40) { _lbIdx = (_lbIdx + 1) % total; updateLightbox(); }
      else if (dx > 40) { _lbIdx = (_lbIdx - 1 + total) % total; updateLightbox(); }
    }, { passive: true });
  }

  function updateLightbox() {
    var total = GALLERY_PHOTOS.length;
    var img = document.getElementById('lb-img');
    var counter = document.getElementById('lb-counter');
    if (img) { img.src = GALLERY_PHOTOS[_lbIdx]; img.alt = 'ZOE ' + (_lbIdx+1); }
    if (counter) counter.textContent = (_lbIdx+1) + ' / ' + total;
  }

  function closeLightbox() {
    _lbIdx = null;
    document.getElementById('lb-wrap').innerHTML = '';
    bcResetTimer();
  }

  // ─── EVENTI CAROUSEL ──────────────────────────────────────────────

  var _evIdx = 0;
  var _evDir = 1;
  var _evTimer = null;

  function evSlideClass(i) {
    var total = EVENTI_PHOTOS.length;
    var rel = (i - _evIdx + total) % total;
    if (rel === 0) return 'ev-slide ev-current';
    if (rel === 1) return 'ev-slide ev-next';
    if (rel === total - 1) return 'ev-slide ev-prev';
    return _evDir > 0 ? 'ev-slide ev-far-right' : 'ev-slide ev-far-left';
  }

  function evUpdateSlides() {
    var slides = document.querySelectorAll('[data-ev-idx]');
    slides.forEach(function(el, i) { el.className = evSlideClass(i); });
    var counter = document.getElementById('ev-counter');
    if (counter) counter.textContent = (_evIdx+1) + ' / ' + EVENTI_PHOTOS.length;
  }

  function evAdvance() {
    _evDir = 1; _evIdx = (_evIdx + 1) % EVENTI_PHOTOS.length;
    evUpdateSlides();
  }

  function evResetTimer() {
    if (_evTimer) clearInterval(_evTimer);
    _evTimer = setInterval(evAdvance, 4500);
  }

  function openEventi() {
    _evIdx = 0; _evDir = 1;
    var total = EVENTI_PHOTOS.length;

    var slidesHtml = EVENTI_PHOTOS.map(function(src, i) {
      return '<img src="' + src + '" alt="Evento ' + (i+1) + '" class="ev-slide" data-ev-idx="' + i + '" />';
    }).join('');

    var html = '<div class="eventi-overlay" id="eventi-overlay">' +
      '<div class="eventi-modal" id="eventi-modal">' +
        '<button class="eventi-close" id="eventi-close">✕</button>' +
        '<p class="eventi-title">EVENTI</p>' +
        '<div class="ev-track">' + slidesHtml + '</div>' +
        '<button class="eventi-arrow eventi-prev" id="ev-prev">&#8249;</button>' +
        '<button class="eventi-arrow eventi-next" id="ev-next">&#8250;</button>' +
        '<p class="ev-counter" id="ev-counter">1 / ' + total + '</p>' +
      '</div></div>';

    document.getElementById('eventi-wrap').innerHTML = html;

    setTimeout(function() {
      evUpdateSlides();
      _evTimer = setInterval(evAdvance, 4500);

      var overlay = document.getElementById('eventi-overlay');
      var modal = document.getElementById('eventi-modal');
      overlay.addEventListener('mousedown', function() { closeEventi(); });
      modal.addEventListener('mousedown', function(e) { e.stopPropagation(); });

      document.getElementById('eventi-close').onclick = function(e) { e.stopPropagation(); closeEventi(); };

      document.getElementById('ev-prev').onclick = function(e) {
        e.stopPropagation();
        _evDir = -1; _evIdx = (_evIdx - 1 + total) % total;
        evUpdateSlides(); evResetTimer();
      };
      document.getElementById('ev-next').onclick = function(e) {
        e.stopPropagation();
        _evDir = 1; _evIdx = (_evIdx + 1) % total;
        evUpdateSlides(); evResetTimer();
      };

      var evTouchX = 0;
      modal.addEventListener('touchstart', function(e) { evTouchX = e.touches[0].clientX; }, { passive: true });
      modal.addEventListener('touchend', function(e) {
        var dx = e.changedTouches[0].clientX - evTouchX;
        if (dx < -40) { _evDir = 1; _evIdx = (_evIdx + 1) % total; evUpdateSlides(); evResetTimer(); }
        else if (dx > 40) { _evDir = -1; _evIdx = (_evIdx - 1 + total) % total; evUpdateSlides(); evResetTimer(); }
      }, { passive: true });
    }, 0);
  }

  function closeEventi() {
    if (_evTimer) clearInterval(_evTimer);
    _evTimer = null;
    document.getElementById('eventi-wrap').innerHTML = '';
  }

  // ─── INFO MODAL ───────────────────────────────────────────────────

  function openModal(idx) {
    var data = _modalStore[idx];
    if (!data) return;
    var t = T();
    var bodyContent = '';
    if (data.image) {
      bodyContent += '<img src="' + data.image + '" alt="' + esc(data.name) + '" class="modal-photo" />';
    } else {
      bodyContent += '<div class="modal-img-placeholder"><span class="placeholder-icon">🍹</span><span>' + esc(t.comingSoon) + '</span></div>';
    }
    if (data.description) {
      bodyContent += '<div class="modal-ingredients">' + esc(data.description) + '</div>';
    }

    var html = '<div class="modal-overlay" id="info-modal-overlay">' +
      '<div class="modal-box" id="info-modal-box">' +
        '<div class="modal-head">' +
          '<div><div class="modal-title-small">' + esc(t.servingGuide) + '</div>' +
          '<div class="modal-name">' + esc(data.name) + '</div></div>' +
          '<button class="modal-close" onclick="ZOE.closeModal()">✕</button>' +
        '</div>' +
        '<div class="modal-body">' + bodyContent + '</div>' +
      '</div></div>';

    document.getElementById('modal-wrap').innerHTML = html;

    document.getElementById('info-modal-overlay').addEventListener('click', function() { ZOE.closeModal(); });
    document.getElementById('info-modal-box').addEventListener('click', function(e) { e.stopPropagation(); });
  }

  function closeModal() {
    document.getElementById('modal-wrap').innerHTML = '';
  }

  // ─── PUBLIC API ───────────────────────────────────────────────────

  window.ZOE = {
    setMainCat: function(cat) {
      mainCat = cat;
      renderCategoryGrid();
      renderSubTabs();
      renderContent();
    },
    setSubTab: function(key) {
      subKey[mainCat] = key;
      renderSubTabs();
      renderContent();
    },
    setLang: function(l) {
      lang = l;
      _langOpen = false;
      renderLangBar();
      document.getElementById('header-tagline').textContent = T().tagline;
      renderCategoryGrid();
      renderSubTabs();
      renderContent();
      renderFooter();
    },
    toggleLang: function() {
      _langOpen = !_langOpen;
      updateLangDropdown();
      if (_langOpen) {
        setTimeout(function() {
          document.addEventListener('mousedown', function closeDrop(e) {
            var btn = document.getElementById('lang-trigger');
            var drop = document.getElementById('lang-dropdown');
            if ((btn && btn.contains(e.target)) || (drop && drop.contains(e.target))) return;
            _langOpen = false;
            updateLangDropdown();
            document.removeEventListener('mousedown', closeDrop);
          });
        }, 0);
      }
    },
    selectLang: function(l) {
      ZOE.setLang(l);
    },
    openModal: openModal,
    closeModal: closeModal,
    openEventi: openEventi,
    closeEventi: closeEventi,
  };

  // ─── INIT ─────────────────────────────────────────────────────────

  document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('header-tagline').textContent = T().tagline;
    document.getElementById('eventi-btn').addEventListener('click', openEventi);
    renderLangBar();
    renderCategoryGrid();
    renderSubTabs();
    renderContent();
    renderFooter();
  });

})();
