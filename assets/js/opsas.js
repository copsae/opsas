/**
 * Opsas - Diaporama accessible en une page défilable (One page accessible slideshow)
 *
 * Scripts
 * Version : Opsas 1.1
 */

/** Variables globales */
let i18n;

/** ________________________________________________________
 * Initialisation des fonctions
 */
if (document.readyState !== "loading") {
	getJSONTranslations();

	addPresentationModeBtn();
	activatePresentationMode();
	slideAccessibleName();
	slideAnchor();
	slideNumber();
}

/** ________________________________________________________
 * I18n : gestion de l’internationalisation
 * Récupération des chaînes de caractères via des fichiers de langue en JSON en fonction de la langue du document.
 */
async function getJSONTranslations() {
	/** On récupère les deux premiers caractères de la langue du document (attribut lang sur <html>). */
	const documentLang = document.documentElement.lang.slice(0, 2);

	/** On récupère le fichier de langue JSON associé à cette langue. */
	try {
		i18nrequest = await fetch('assets/languages/' + documentLang + '.json'); // TODO : faire en sorte que ce chemin fonctionne même si les diaporamas sont dans des sous-dossiers (où ça donne : ../../assets/languages/)
		i18n = await i18nrequest.json();
	} catch (error) {
		console.error('Error fetching or parsing JSON:', error);
		i18n = {}; // objet vide en cas d'erreur
	}

	/** On retourne l'objet avec les traductions ou un objet vide s'il y a eu une erreur. */
	return i18n;
}

/** TODO : à supprimer ensuite */
getJSONTranslations().then(translations => {
	console.log('Translations loaded:', translations);
	// Les traductions ici. Vérifier qu'on n'a pas un objet vide et puis utiliser le contenu.
}).catch(error => {
	console.error('Error loading translations:', error);
});

	/** ________________________________________________________
	 * Mode présentation
	 */

	/**
	 * Ajouter le bouton "Mode présentation"
	 */
	async function addPresentationModeBtn() {
		/* Création du conteneur du bouton */
		const buttonContainer = document.createElement('p');
		buttonContainer.classList.add('presentation-mode-btn-container');

		/* Création du bouton */
		const button = document.createElement('button');
		button.setAttribute('type', 'button');
		button.setAttribute('aria-pressed', 'false');
		button.classList.add('btn-default', 'btn-presentation-mode');

		const buttonTextSpan = document.createElement('span');
		buttonTextSpan.classList.add('btn-presentation-mode-text');

		// const buttonText = document.createTextNode(i18n['presentation-mode-btn']);
		const buttonText = document.createTextNode('Mode présentation');

		/* Ajout du conteneur et son bouton dans le DOM (premier enfant de body) */
		buttonContainer.appendChild(button).appendChild(buttonTextSpan).appendChild(buttonText);
		document.body.prepend(buttonContainer);
	}

	/**
	 * Activer le mode présentation
	 */
	async function activatePresentationMode() {
		const button = document.querySelector('.btn-presentation-mode');

		button.addEventListener('click', function() {
			/* Bascule de la classe activant le mode présentation */
			document.body.classList.toggle('presentation-mode');

			/* Bascule de la valeur aria-pressed du bouton */
			this.setAttribute('aria-pressed', this.getAttribute('aria-pressed') == 'true' ? 'false' : 'true');
		});
	}

	/** ________________________________________________________
	 * Ajout d'un nom accessible aux sections HTML
	 */
	async function slideAccessibleName() {
		const slides = document.querySelectorAll('.slide-content');

		for (var i = 0; i < slides.length; i++) {
			const slide = slides[i];
			const slideSection = slide.parentNode;
			const slideHeading = slide.querySelector('.slide-heading');
			const slideHeadingID = 'slide-heading-' + (i+1);

			/** -----------------------------------------
			 * Ajouter un identifiant à chaque titre de diapo
			 */
			slideHeading.setAttribute('id', slideHeadingID);

			/**
			 * Rattacher cet identifiant à sa section.
			 */
			slideSection.setAttribute('aria-labelledby', slideHeadingID);
		}
	}

	/** ________________________________________________________
	 * Gestion des identifiants et liens vers les ancres de diapo
	 */
	async function slideAnchor() {
		const slides = document.querySelectorAll('.slide-content');

		for (var i = 0; i < slides.length; i++) {
			const slide = slides[i];
			const slideID = 'slide-' + (i+1);
			const slideHeader = slide.querySelector('.slide-header');
			const slideHeading = slide.querySelector('.slide-heading');
			const slideHeadingContent = slideHeading.textContent;

			/** -----------------------------------------
			 * Ajouter un identifiant à chaque diapo
			 */
			slide.setAttribute('id', slideID);

			/** -----------------------------------------
			 * Ajouter un lien vers l'ancre de la diapo dans chaque en-tête de diapo
			 */
			/**
			 * Construction du lien
			 */
			/* Paragraphe parent */
			const anchorLinkParagraph = document.createElement('p');
			anchorLinkParagraph.classList.add('slide-anchor-link-paragraph');

			/* Lien */
			const anchorLink = document.createElement('a');
			anchorLink.setAttribute('href', '#' + slideID);
			anchorLink.classList.add('slide-anchor-link');

			/* Icône */
			const anchorLinkIcon = document.createElement('span');
			anchorLinkIcon.setAttribute('aria-hidden', 'true');
			anchorLinkIcon.classList.add('slide-anchor-link-icon');

			/* Span de texte masqué */
			const anchorLinkVisuallyHiddenText = document.createElement('span');
			anchorLinkVisuallyHiddenText.classList.add('visually-hidden');

			/* Texte du lien */
			// const anchorLinkContent = document.createTextNode(i18n['slide-anchor-link'] + ' ' +  slideHeadingContent);
			const anchorLinkContent = document.createTextNode('Ancre vers la diapositive :' + ' ' + slideHeadingContent);

			/* Construction de l'élément entier */
			anchorLinkParagraph.appendChild(anchorLink).appendChild(anchorLinkIcon);
			anchorLink.appendChild(anchorLinkVisuallyHiddenText).appendChild(anchorLinkContent);

			/* Ajout du lien dans l'en-tête */
			slideHeader.appendChild(anchorLinkParagraph);
		}
	}

	/** ________________________________________________________
	 * Numéro de diapo
	 */
	async function slideNumber() {
		const slides = document.querySelectorAll('.slide-content');
		const slidesCount = slides.length;

		for (var i = 0; i < slides.length; i++) {
			const slide = slides[i];

			/* Création du pied de diapo */
			const slideFooter = document.createElement('footer');
			slideFooter.classList.add('slide-footer');

			/* Paragraphe parent */
			const slideNumberParagraph = document.createElement('p');
			slideNumberParagraph.classList.add('slide-number');

			/* Texte masqué avant les numéros */
			const slideNumberVisuallyHiddenSpan = document.createElement('span');
			slideNumberVisuallyHiddenSpan.classList.add('visually-hidden');


			// const slideNumberVisuallyHiddenText = document.createTextNode(i18n['slide-number-visually-hidden-text'] + ' ');
			const slideNumberVisuallyHiddenText = document.createTextNode('Diapositive' + ' ');

			/* Contenu du paragraphe (avec i+1 pour commencer à 1) */
			const slideNumberParagraphContent = document.createTextNode((i+1) + '/' + slidesCount);

			/* Construction de l'élément */
			slideFooter.appendChild(slideNumberParagraph).appendChild(slideNumberVisuallyHiddenSpan).appendChild(slideNumberVisuallyHiddenText);

			slideNumberParagraph.appendChild(slideNumberParagraphContent);

			slide.appendChild(slideFooter);
		}
	}
