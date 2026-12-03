export interface ArticleSource {
	title: string;
	organization: string;
	url: string;
}

export const ARTICLE_SOURCES: Record<string, ArticleSource[]> = {
	'amenager-coin-chat-petit-appartement': [
		{ title: 'Your Cat’s Environmental Needs', organization: 'Feline Veterinary Medical Association', url: 'https://catvets.com/wp-content/uploads/2026/02/FelineVMA-Environmental-Needs-2026-PrintFormat.pdf' },
		{ title: 'Indoor/Outdoor Lifestyle Position Statement', organization: 'Feline Veterinary Medical Association', url: 'https://catvets.com/resource/2024-indoor-outdoor-lifestyle-position-statement/' },
	],
	'chat-appartement-copropriete-reglementation': [
		{ title: 'Article 10 de la loi du 9 juillet 1970', organization: 'Légifrance', url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000025576932' },
		{ title: 'Article 1243 du Code civil : responsabilité du fait des animaux', organization: 'Légifrance', url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032041553' },
		{ title: 'Article 1253 du Code civil : troubles anormaux du voisinage', organization: 'Légifrance', url: 'https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070721/LEGISCTA000049419511/' },
		{ title: 'Cour de cassation, 3e chambre civile, 13 octobre 1981', organization: 'Légifrance', url: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007008313' },
	],
	'chat-miaule-nuit-appartement-causes-solutions': [
		{ title: 'Cognitive Dysfunction', organization: 'Cornell Feline Health Center', url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/cognitive-dysfunction' },
		{ title: 'Hyperthyroidism in Cats', organization: 'Cornell Feline Health Center', url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/hyperthyroidism-cats' },
	],
	'chat-appartement-canicule': [
		{ title: 'Canicule : recommandations pour protéger les animaux', organization: 'Anses', url: 'https://www.anses.fr/system/files/ANSES-Ft-CaniculeRecos.pdf' },
		{ title: 'Keeping your cat safe at home', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/home-and-environment/keeping-your-cat-safe' },
	],
	'chat-appartement-vermifuge-antiparasitaire-interieur': [
		{ title: 'Guide de vermifugation individuelle des chiens et des chats', organization: 'ESCCAP France', url: 'https://www.esccap.fr/nos-recommandations-contre-les-parasites/771-guides-de-vermifugation-individuelle-des-chiens-et-des-chats.html' },
		{ title: 'Recommandations contre les helminthes des chiens et des chats', organization: 'ESCCAP France', url: 'https://www.esccap.fr/images/guides/guide1/guide1-recommandations-helminthes-chiens-chats-v25.pdf' },
	],
	'chat-cache-nourriture-ne-finit-pas-gamelle': [
		{ title: 'Anorexia', organization: 'Cornell Feline Health Center', url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/anorexia' },
		{ title: 'Feeding Your Cat', organization: 'Cornell Feline Health Center', url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feeding-your-cat' },
	],
	'chat-leche-excessivement-stress-ou-peau': [
		{ title: 'Grooming and overgrooming', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/grooming' },
		{ title: 'Signs of pain in cats', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/health/signs-of-pain' },
	],
	'chat-ne-boit-pas-assez-eau': [
		{ title: 'Hydration', organization: 'Cornell Feline Health Center', url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/hydration' },
		{ title: 'Encouraging your cat to drink', organization: 'International Cat Care', url: 'https://icatcare.org/resources/cat-carer-guide-encouraging-your-cat-to-drink.pdf' },
	],
	'chat-perd-poils-automne-mue-saisonniere': [
		{ title: 'Grooming your cat', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/grooming' },
		{ title: 'Common cat illnesses', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/health/common-cat-illnesses' },
	],
	'chat-prend-poids-appartement': [
		{ title: 'Obesity', organization: 'Cornell Feline Health Center', url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/obesity' },
		{ title: 'Global Nutrition Guidelines', organization: 'WSAVA', url: 'https://wsava.org/Global-Guidelines/Global-Nutrition-Guidelines/' },
	],
	'chat-senior-appartement-adapter-environnement': [
		{ title: 'Senior Care Guidelines', organization: 'Feline Veterinary Medical Association', url: 'https://catvets.com/resource/senior-care-guidelines/' },
		{ title: 'Caring for elderly cats', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/elderly-cats' },
	],
	'chat-sterilisation-appartement-ce-qui-change': [
		{ title: 'Neutering your cat', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/neutering-and-vaccinations/neutering-your-cat' },
		{ title: 'Caring for your cat after an operation', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/health/caring-for-your-cat-after-an-operation' },
	],
	'chat-urine-hors-litiere-causes-solutions': [
		{ title: 'Feline practice guidelines, dont l’élimination hors litière', organization: 'Feline Veterinary Medical Association', url: 'https://catvets.com/clinical-resources/practice-guidelines/' },
		{ title: 'Common cat illnesses', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/health/common-cat-illnesses' },
	],
	'chat-vomit-apres-manger-causes-solutions': [
		{ title: 'Vomiting', organization: 'Cornell Feline Health Center', url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/vomiting' },
		{ title: 'Vomiting in cats', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/health/vomiting-in-cats' },
	],
	'signes-chat-appartement-malheureux-checklist': [
		{ title: 'Signs of pain in cats', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/health/signs-of-pain' },
		{ title: 'Behaviour guide: understanding changes in your cat', organization: 'Cats Protection', url: 'https://www.cats.org.uk/media/3ewentik/beh_25_542-behaviour-guide-2025_w83400_lr.pdf' },
	],
	'chat-appartement-fetes-fin-annee-dangers-sapin': [
		{ title: 'Cats at Christmas', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/home-and-environment/seasonal-advice/cats-at-christmas' },
		{ title: 'Lilies and cats: a dangerous combination', organization: 'U.S. Food and Drug Administration', url: 'https://www.fda.gov/animal-veterinary/animal-health-literacy/lovely-lilies-and-curious-cats-dangerous-combination' },
	],
	'nettoyer-desodoriser-appartement-avec-chat': [
		{ title: 'Keeping your cat safe at home', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/home-and-environment/keeping-your-cat-safe' },
		{ title: 'Poisoning in cats', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/home-and-environment/poisoning' },
	],
	'plantes-interieur-non-toxiques-chat': [
		{ title: 'Toxic and non-toxic plants database', organization: 'ASPCA', url: 'https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants' },
		{ title: 'Keeping your cat safe at home', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/home-and-environment/keeping-your-cat-safe' },
	],
	'plantes-toxiques-chat-appartement': [
		{ title: 'Toxic and non-toxic plants database', organization: 'ASPCA', url: 'https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants' },
		{ title: 'Lilies and cats: a dangerous combination', organization: 'U.S. Food and Drug Administration', url: 'https://www.fda.gov/animal-veterinary/animal-health-literacy/lovely-lilies-and-curious-cats-dangerous-combination' },
	],
	'securiser-fenetres-balcon-chat-appartement': [
		{ title: 'Keeping your cat safe at home', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/home-and-environment/keeping-your-cat-safe' },
		{ title: 'Keeping cats safe outside, including tilt windows', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/home-and-environment/keeping-cats-safe-outside' },
	],
	'meilleur-distributeur-croquettes-anti-glouton': [
		{ title: 'Feeding Your Cat', organization: 'Cornell Feline Health Center', url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feeding-your-cat' },
		{ title: 'Digestive problems in cats', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/health/digestive-problems' },
	],
	'meilleure-fontaine-a-eau-chat': [
		{ title: 'Hydration', organization: 'Cornell Feline Health Center', url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/hydration' },
		{ title: 'Encouraging your cat to drink', organization: 'International Cat Care', url: 'https://icatcare.org/resources/cat-carer-guide-encouraging-your-cat-to-drink.pdf' },
	],
	'ou-placer-litiere-chat-appartement': [
		{ title: 'Your Cat’s Environmental Needs', organization: 'Feline Veterinary Medical Association', url: 'https://catvets.com/wp-content/uploads/2026/02/FelineVMA-Environmental-Needs-2026-PrintFormat.pdf' },
		{ title: 'Feline practice guidelines, dont l’élimination hors litière', organization: 'Feline Veterinary Medical Association', url: 'https://catvets.com/clinical-resources/practice-guidelines/' },
	],
	'accueillir-chaton-appartement-premiers-jours': [
		{ title: 'Your Cat’s Environmental Needs', organization: 'Feline Veterinary Medical Association', url: 'https://catvets.com/wp-content/uploads/2026/02/FelineVMA-Environmental-Needs-2026-PrintFormat.pdf' },
		{ title: 'Keeping your cat safe at home', organization: 'Cats Protection', url: 'https://www.cats.org.uk/help-and-advice/caring-for-your-cat/home-and-environment/keeping-your-cat-safe' },
	],
};
