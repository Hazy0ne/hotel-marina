// Fonti: hotelmarinacesenatico.com (listino 2026) e visitcesenatico.it, letti il 28.12.2026
const HOTEL={tel:'+39 0547 80799',telh:'+39054780799',mail:'info@hotelmarinacesenatico.com',cin:'IT040008A1HSR4DN6W',map:'https://www.google.com/maps/search/?api=1&query=Hotel+Marina+Viale+dei+Mille+93+Cesenatico'};
// [inizio MMGG, fine MMGG, pensione completa a persona]
// Il listino riporta "24/08 - 23/08" a 70 euro: qui letto come 24/08 - 30/08, da confermare con l'hotel.
const RATES=[[403,522,58],[523,612,63],[613,731,70],[801,823,83],[824,830,70],[831,919,58]];
const SINGLE=10,BABY=16,MINN=3; // supplemento singola, fino a 2 anni, notti minime
// id: [gruppo, larghezza, altezza, esempio?, it, de, en, fr]
const PH={
hall:['hotel',600,183,0,'La hall con il bar','Die Lobby mit Bar','The lobby and bar','Le hall et le bar'],
giochi:['hotel',427,320,0,'I giochi in giardino','Der Spielplatz im Garten','The garden play area','Les jeux dans le jardin'],
sala:['tavola',482,306,0,'La sala da pranzo','Der Speisesaal','The dining room','La salle à manger'],
solarium:['hotel',350,142,0,'Il solarium in terrazza','Die Sonnenterrasse','The roof sun terrace','Le solarium en terrasse'],
arco:['hotel',233,180,0,"L'ingresso",'Der Eingang','The entrance',"L'entrée"],
bici:['hotel',200,185,0,'Le biciclette per gli ospiti','Fahrräder für Gäste','Bicycles for guests','Les vélos pour les clients'],
camera:['camere',600,176,0,'Una camera matrimoniale','Ein Doppelzimmer','A double room','Une chambre double'],
mb_doppia:['camere',1664,1088,1,'Matrimoniale','Doppelzimmer','Double room','Chambre double'],
mb_famiglia:['camere',1664,1088,1,'Camera per la famiglia','Familienzimmer','Family room','Chambre familiale'],
mb_singola:['camere',1664,1088,1,'Camera singola','Einzelzimmer','Single room','Chambre simple'],
mb_balcone:['camere',1664,1088,1,'Il balcone verso sera','Der Balkon am Abend','The balcony towards evening','Le balcon en fin de journée'],
ma_bagno:['camere',1280,854,1,'Il bagno con doccia','Das Bad mit Dusche','The shower room','La salle de bains avec douche'],
mb_mattina:['tavola',1088,1360,1,'Colazione','Frühstück','Breakfast','Petit-déjeuner'],
mb_cena:['tavola',1088,1360,1,'Cena di pesce','Fisch am Abend','Fish for dinner','Dîner de poisson'],
mb_spiaggia:['mare',1088,1360,1,'In spiaggia','Am Strand','On the beach','À la plage'],
mb_bici:['mare',1088,1360,1,'In bicicletta tra i pini','Mit dem Rad durch die Pinien','Cycling through the pines','À vélo sous les pins'],
mc_walk:['mare',1792,1536,1,'La spiaggia dall’alto','Der Strand von oben','The beach from above','La plage vue du ciel']};
const ROOMS=[
{id:'matrimoniale',ph:['mb_doppia','camera','mb_balcone','ma_bagno'],n:['Matrimoniale','Doppelzimmer','Double room','Chambre double'],
 d:['Per due persone, con balcone.','Für zwei Personen, mit Balkon.','For two people, with a balcony.','Pour deux personnes, avec balcon.']},
{id:'famiglia',ph:['mb_famiglia','mb_balcone','ma_bagno'],n:['Famiglia','Familienzimmer','Family room','Chambre familiale'],
 d:['Da tre persone in su. Fino a 5 anni i bambini in camera con i genitori pagano ridotto.','Ab drei Personen. Kinder bis 5 Jahre im Zimmer der Eltern zahlen weniger.','For three people or more. Children up to 5 sharing with their parents pay less.','À partir de trois personnes. Les enfants jusqu’à 5 ans dans la chambre des parents paient moins.']},
{id:'singola',ph:['mb_singola','ma_bagno','mb_balcone'],n:['Singola','Einzelzimmer','Single room','Chambre simple'],
 d:['Per chi viaggia da solo.','Für Alleinreisende.','For solo travellers.','Pour les voyageurs seuls.']}];
