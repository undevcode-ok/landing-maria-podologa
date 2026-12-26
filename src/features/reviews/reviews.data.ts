// Reseñas copiadas de Google. Las que tengan nombre o texto vacío no se muestran.
export const REVIEWS_LINK = 'https://maps.google.com/maps?cid=1876930093668499049';

export const REVIEWS: readonly { name: string; rating: 4 | 5; text: string; photo?: string }[] = [
	{ name: 'Monica Graciela', rating: 5, text: 'Excelente profesional..muy amable y calida en su atención...altamente recomendable', photo: '/reviews/monica.png' },
	{ name: 'Ivana Prokopez', rating: 5, text: 'Excelente atención. Calidez y seguimiento de los pacientes de manera profesional. La recomiendo.', photo: '/reviews/ivana.png' },
	{ name: 'Fabian Martinelli', rating: 5, text: 'Excelente atención , profesional con amplios conocimientos. Totalmente recomendable. Inmejorable trato.', photo: '/reviews/fabian.png' },
	{ name: 'Juliana Paredes', rating: 5, text: 'María Elena es una profesional de excelencia y una persona muy amable y cálida ! Su atención es impecable de principio a fin! Hace muchos años que cuida mis pies ! La súper recomiendo!', photo: '' },
	{ name: 'Nora Lotito', rating: 5, text: 'Excelente profesional. Me atiende hace años. Logró que mis uñas no se encarnen. Atiendo sus sugerencia siempre atinadas. La recomiendo 100 %', photo: '' },
	
];