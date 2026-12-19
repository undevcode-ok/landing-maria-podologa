// Registra las plataformas de colectivo de OpenStreetMap dentro de 500 m del punto de Georef.
import type { TransportStop } from '../types/contact.types';

// Consulta: 10 de diciembre de 2026. Fuente: https://www.openstreetmap.org/copyright
// Cada osmId identifica la plataforma. Los routeIds identifican las relaciones que respaldan la línea y el destino.
// routeRefs conserva la referencia publicada de cada ramal cuando se distingue del número de línea.
// Editá nombre, coordenadas [longitud, latitud] y servicios cuando la fuente confirme el cambio.
export const TRANSPORT_STOPS: readonly TransportStop[] = [
	{
		osmId: 11136343243,
		name: "San Martín y General Paz",
		coordinates: [-58.3620654,-34.6663079],
		services: [
			{ line: "247", routeIds: [16269703], routeRefs: ["247-7"] },
		],
	},
	{
		osmId: 9284776425,
		name: "Italia y San Martín",
		coordinates: [-58.3630443,-34.6655454],
		services: [
			{ line: "10", destination: "Terminal Wilde Líneas 10 y 17", routeIds: [13406537] },
			{ line: "33", destination: "Retiro", routeIds: [13812686], routeRefs: ["33R"] },
			{ line: "178", routeIds: [19690064], routeRefs: ["178-B"] },
			{ line: "197", destination: "Barrio Marítimo", routeIds: [3781499], routeRefs: ["197-B"] },
			{ line: "197", destination: "Ingeniero Allan", routeIds: [3783294], routeRefs: ["197-A"] },
			{ line: "247", routeIds: [16269642,16269664,16269665], routeRefs: ["247-2", "247-5S", "247-5"] },
		],
	},
	{
		osmId: 14054243301,
		name: "Arenales y San Martin",
		coordinates: [-58.3617184,-34.6668478],
		services: [
			{ line: "100", destination: "Edificio Cóndor", routeIds: [13458953,16454484], routeRefs: ["100-1G", "100-3"] },
		],
	},
	{
		osmId: 10796251741,
		name: "Italia y Brandsen",
		coordinates: [-58.3640125,-34.6662635],
		services: [
			{ line: "134", destination: "Dock Sud", routeIds: [54342] },
			{ line: "247", routeIds: [16269642,16269664,16269665], routeRefs: ["247-2", "247-5S", "247-5"] },
			{ line: "373", routeIds: [16323329], routeRefs: ["373-5"] },
		],
	},
	{
		osmId: 11136434605,
		name: "Hospital Fiorito",
		coordinates: [-58.3650981,-34.6666995],
		services: [
			{ line: "247", routeIds: [16269663], routeRefs: ["247-7"] },
		],
	},
	{
		osmId: 11118990730,
		name: "Mitre e Italia",
		coordinates: [-58.3612259,-34.6646034],
		services: [
			{ line: "178", routeIds: [19690064], routeRefs: ["178-B"] },
			{ line: "247", routeIds: [16269642,16269664,16269665], routeRefs: ["247-2", "247-5S", "247-5"] },
		],
	},
	{
		osmId: 9284776442,
		name: "Mitre e Italia",
		coordinates: [-58.3613303,-34.6645428],
		services: [
			{ line: "373", routeIds: [16323329], routeRefs: ["373-5"] },
		],
	},
	{
		osmId: 11136434606,
		name: "Plaza Lolita Torres",
		coordinates: [-58.364061,-34.6681535],
		services: [
			{ line: "247", routeIds: [16269663], routeRefs: ["247-7"] },
		],
	},
	{
		osmId: 11798938181,
		name: "Hospital Fiorito",
		coordinates: [-58.3653054,-34.6663407],
		services: [
			{ line: "74", routeIds: [3781539] },
		],
	},
	{
		osmId: 11136343242,
		name: "Plaza Ucrania",
		coordinates: [-58.3636668,-34.6683844],
		services: [
			{ line: "247", routeIds: [16269703], routeRefs: ["247-7"] },
		],
	},
	{
		osmId: 3540319839,
		name: "Arenales y Mitre",
		coordinates: [-58.3599329,-34.6656806],
		services: [
			{ line: "74", destination: "Terminal Puerto Madero", routeIds: [3781540] },
		],
	},
	{
		osmId: 9284776426,
		name: "Hospital Fiorito",
		coordinates: [-58.3654958,-34.6660605],
		services: [
			{ line: "17", routeIds: [13406598] },
			{ line: "22", routeIds: [13920426] },
			{ line: "33", destination: "Retiro", routeIds: [13812686], routeRefs: ["33R"] },
		],
	},
	{
		osmId: 11136343244,
		name: "Mitre y 12 de Octubre",
		coordinates: [-58.3608475,-34.6644987],
		services: [
			{ line: "24", destination: "Estación Villa del Parque", routeIds: [373790,373845], routeRefs: ["24-1", "24-2"] },
			{ line: "197", destination: "Plaza Miserere", routeIds: [3781498,3783293], routeRefs: ["197-B", "197-A"] },
			{ line: "247", routeIds: [16269666,16269703,16269704,16269705], routeRefs: ["247-2", "247-7", "247-5S", "247-5"] },
			{ line: "271", routeIds: [16201443] },
		],
	},
	{
		osmId: 9918248937,
		name: "Mitre y 12 de Octubre",
		coordinates: [-58.3606088,-34.6646244],
		services: [
			{ line: "74", destination: "Terminal Puerto Madero", routeIds: [3781540] },
			{ line: "100", destination: "Edificio Cóndor", routeIds: [13458953,16454484], routeRefs: ["100-1G", "100-3"] },
			{ line: "154", destination: "Estación Constitución", routeIds: [16327039] },
			{ line: "178", destination: "Plazoleta Estación Puente Alsina", routeIds: [19787482], routeRefs: ["178-B"] },
		],
	},
	{
		osmId: 13168811232,
		name: "Mitre y 12 de Octubre",
		coordinates: [-58.3617434,-34.6640497],
		services: [
			{ line: "17", destination: "Facultad de Derecho", routeIds: [13406599] },
			{ line: "22", routeIds: [14220731] },
			{ line: "33", destination: "Pabellón 3", routeIds: [14165146], routeRefs: ["33CB"] },
			{ line: "98", destination: "Plaza Miserere", routeIds: [16240470,16247761,16339304,17232353,17250697,17260420,18965296], routeRefs: ["98-1", "98-116", "98-2", "98-3", "98-5", "98-116R", "98-116RN"] },
		],
	},
	{
		osmId: 9284776441,
		name: "Mitre y Laprida",
		coordinates: [-58.3619647,-34.6639493],
		services: [
			{ line: "178", destination: "Plazoleta Estación Puente Alsina", routeIds: [19787482], routeRefs: ["178-B"] },
		],
	},
	{
		osmId: 9284776445,
		name: "Mitre y Arenales",
		coordinates: [-58.3598978,-34.6652906],
		services: [
			{ line: "17", routeIds: [13406598] },
			{ line: "22", routeIds: [13920426] },
			{ line: "98", routeIds: [16240361,17226991,17260421,18965297], routeRefs: ["98-116", "98-3", "98-116R", "98-116RN"] },
			{ line: "98", destination: "Quilmes", routeIds: [16240402,16339305,17256100], routeRefs: ["98-1", "98-2", "98-5"] },
			{ line: "148", routeIds: [17666455], routeRefs: ["148-A"] },
			{ line: "178", routeIds: [19690064], routeRefs: ["178-B"] },
		],
	},
	{
		osmId: 11798938179,
		name: "Avenida Mitre",
		coordinates: [-58.3610621,-34.6641258],
		services: [
			{ line: "134", destination: "Dock Sud", routeIds: [54342] },
		],
	},
	{
		osmId: 11553027920,
		name: "Mitre y Laprida",
		coordinates: [-58.3628552,-34.6635246],
		services: [
			{ line: "24", destination: "Estación Villa del Parque", routeIds: [373790,373845], routeRefs: ["24-1", "24-2"] },
			{ line: "95", destination: "Zapiola y Matienzo", routeIds: [16408104], routeRefs: ["95-2"] },
			{ line: "148", routeIds: [17666449], routeRefs: ["148-A"] },
			{ line: "154", destination: "Estación Constitución", routeIds: [16327039] },
			{ line: "197", destination: "Plaza Miserere", routeIds: [3781498,3783293], routeRefs: ["197-B", "197-A"] },
		],
	},
	{
		osmId: 9918248935,
		name: "Mitre y Laprida",
		coordinates: [-58.3631315,-34.6633757],
		services: [
			{ line: "98", destination: "Plaza Miserere", routeIds: [16240470,16247761,16339304,17232353,17250697,17260420,18965296], routeRefs: ["98-1", "98-116", "98-2", "98-3", "98-5", "98-116R", "98-116RN"] },
			{ line: "100", destination: "Edificio Cóndor", routeIds: [13458953,16454484], routeRefs: ["100-1G", "100-3"] },
			{ line: "134", destination: "Estación Devoto", routeIds: [54331] },
		],
	},
	{
		osmId: 11118899669,
		name: "Belgrano y Piaggio",
		coordinates: [-58.3661599,-34.6650092],
		services: [
			{ line: "247", routeIds: [16269642,16269663,16269664,16269665], routeRefs: ["247-2", "247-7", "247-5S", "247-5"] },
		],
	},
	{
		osmId: 9284776447,
		name: "Mitre al 1400",
		coordinates: [-58.358746,-34.6658631],
		services: [
			{ line: "33", routeIds: [13889858,14165144], routeRefs: ["33MB", "33CB"] },
			{ line: "148", routeIds: [17666455], routeRefs: ["148-A"] },
			{ line: "178", routeIds: [19690064], routeRefs: ["178-B"] },
			{ line: "197", destination: "Barrio Marítimo", routeIds: [3781499], routeRefs: ["197-B"] },
			{ line: "197", destination: "Ingeniero Allan", routeIds: [3783294], routeRefs: ["197-A"] },
			{ line: "247", routeIds: [16269642,16269664,16269665], routeRefs: ["247-2", "247-5S", "247-5"] },
		],
	},
	{
		osmId: 13168811230,
		name: "Mitre y Piaggio",
		coordinates: [-58.3635968,-34.6631474],
		services: [
			{ line: "271", routeIds: [16201443] },
			{ line: "293", routeIds: [19791181], routeRefs: ["293B"] },
		],
	},
	{
		osmId: 9284776427,
		name: "Belgrano y Alsina",
		coordinates: [-58.3662656,-34.6648273],
		services: [
			{ line: "17", routeIds: [13406598] },
			{ line: "22", routeIds: [13920426] },
			{ line: "33", routeIds: [13889858,14165144], routeRefs: ["33MB", "33CB"] },
			{ line: "33", destination: "Retiro", routeIds: [13812686], routeRefs: ["33R"] },
			{ line: "154", destination: "Estación Lanús", routeIds: [16327041] },
		],
	},
	{
		osmId: 11114626507,
		name: "Mitre y Olavarría",
		coordinates: [-58.3586224,-34.6656142],
		services: [
			{ line: "178", destination: "Plazoleta Estación Puente Alsina", routeIds: [19787482], routeRefs: ["178-B"] },
			{ line: "247", routeIds: [16269666,16269704,16269705], routeRefs: ["247-2", "247-5S", "247-5"] },
		],
	},
	{
		osmId: 11803925188,
		name: "Mitre y Olavarría",
		coordinates: [-58.358463,-34.66569],
		services: [
			{ line: "17", destination: "Facultad de Derecho", routeIds: [13406599] },
			{ line: "22", routeIds: [14220731] },
			{ line: "33", destination: "Pabellón 3", routeIds: [14033907,14165146], routeRefs: ["33MB", "33CB"] },
			{ line: "134", destination: "Estación Devoto", routeIds: [54331] },
		],
	},
	{
		osmId: 11136434607,
		name: "Belgrano y Velez Sársfield",
		coordinates: [-58.3628902,-34.6699233],
		services: [
			{ line: "247", routeIds: [16269663], routeRefs: ["247-7"] },
		],
	},
	{
		osmId: 11136343240,
		name: "Belgrano y Velez Sársfield",
		coordinates: [-58.362526,-34.6701352],
		services: [
			{ line: "247", routeIds: [16269703], routeRefs: ["247-7"] },
		],
	},
	{
		osmId: 9284776449,
		name: "Mitre y Olavarría",
		coordinates: [-58.3580433,-34.6659117],
		services: [
			{ line: "98", destination: "Plaza Miserere", routeIds: [16240470,16247761,16339304,17232353,17250697,17260420,18965296], routeRefs: ["98-1", "98-116", "98-2", "98-3", "98-5", "98-116R", "98-116RN"] },
			{ line: "148", routeIds: [17666449], routeRefs: ["148-A"] },
			{ line: "197", destination: "Plaza Miserere", routeIds: [3781498,3783293], routeRefs: ["197-B", "197-A"] },
		],
	},
	{
		osmId: 9284776431,
		name: "Belgrano y Alsina",
		coordinates: [-58.3666746,-34.6641952],
		services: [
			{ line: "98", routeIds: [16240361,17226991,17260421,18965297], routeRefs: ["98-116", "98-3", "98-116R", "98-116RN"] },
			{ line: "98", destination: "Quilmes", routeIds: [16240402,16339305,17256100], routeRefs: ["98-1", "98-2", "98-5"] },
			{ line: "197", destination: "Barrio Marítimo", routeIds: [3781499], routeRefs: ["197-B"] },
			{ line: "197", destination: "Ingeniero Allan", routeIds: [3783294], routeRefs: ["197-A"] },
		],
	},
	{
		osmId: 9284776429,
		name: "Belgrano y Alsina",
		coordinates: [-58.366735,-34.6640993],
		services: [
			{ line: "74", routeIds: [3781539] },
			{ line: "95", destination: "Terminal Empresa Antártida Argentina", routeIds: [4750790,16408175], routeRefs: ["95-1", "95-2"] },
			{ line: "100", destination: "Estación Lanús", routeIds: [6041220], routeRefs: ["100-1G"] },
			{ line: "100", destination: "Plaza Aguapey", routeIds: [16476321], routeRefs: ["100-3"] },
			{ line: "134", destination: "Dock Sud", routeIds: [54342] },
			{ line: "295", destination: "Estación Lanús", routeIds: [20169434,20325505], routeRefs: ["295-4", "295-5"] },
		],
	},
	{
		osmId: 4371614236,
		name: "Plaza Alsina",
		coordinates: [-58.3646294,-34.6625462],
		services: [
			{ line: "74", destination: "Terminal Puerto Madero", routeIds: [3781540] },
		],
	},
	{
		osmId: 11803925187,
		name: "Plaza Alsina",
		coordinates: [-58.3648923,-34.662341],
		services: [
			{ line: "24", destination: "Estación Villa del Parque", routeIds: [373790,373845], routeRefs: ["24-1", "24-2"] },
			{ line: "33", destination: "Pabellón 3", routeIds: [14033907,14165146], routeRefs: ["33MB", "33CB"] },
			{ line: "95", destination: "Zapiola y Matienzo", routeIds: [4750789,16408104], routeRefs: ["95-1", "95-2"] },
			{ line: "154", destination: "Estación Constitución", routeIds: [16327039] },
		],
	},
];
