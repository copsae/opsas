/**
 * Opsas - Diaporama accessible en une page défilable (One Page Scrollable Accessible Slideshow)
 *
 * Scripts
 * Version : Opsas 1.2
 */

/** ________________________________________________________
 * Initialisation des fonctions
 */
if(document.readyState !== "loading") {
	getJSONTranslations().then(i18n => {
		// console.log(i18n);
		addPresentationModeBtn();
		activatePresentationMode();
		slideAccessibleName();
		slideAnchor();
		slideNumber();
	});
}

/** ________________________________________________________
 * I18n : gestion de l’internationalisation
 * Récupération des chaînes de caractères via des fichiers de langue en JSON en fonction de la langue du document.
 *
 * Note : ça ne fonctionne que sur un serveur : https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/CORS/Errors/CORSRequestNotHttp
 * On peut utiliser le mode local de Firefox : https://source.firefox.dev/docs/devtools-user/local_mode/index.html
 */
async function getJSONTranslations() {
	/** On récupère les deux premiers caractères de la langue du document (attribut lang sur <html>). */
	const documentLang = document.documentElement.lang.slice(0, 2);

	/** On récupère le fichier de langue JSON associé à cette langue. */
	try {
		i18nRequest = await fetch('/assets/languages/' + documentLang + '.json'); // On le récupère à la racine du serveur.
		i18n = await i18nRequest.json();
	} catch(error) {
		console.error('Error fetching or parsing JSON:', error);
		i18n = {}; // Objet vide en cas d'erreur.
	}

	/** On retourne l'objet avec les traductions ou un objet vide s'il y a eu une erreur. */
	return i18n;
}

/** ________________________________________________________
 * Mode présentation
 */

/**
 * Ajouter le bouton "Mode présentation"
 */
function addPresentationModeBtn() {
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

	/* Ajout du texte dans le bouton (selon si le JSON est chargé et si la traduction existe) */
	let buttonText;

	if(i18n && i18n['presentation-mode-btn']) {
		buttonText = i18n['presentation-mode-btn'];
	} else {
		buttonText = 'Mode présentation';
	}

	const buttonTextNode = document.createTextNode(buttonText);

	/* Ajout du conteneur et son bouton dans le DOM (premier enfant de body) */
	buttonContainer.appendChild(button).appendChild(buttonTextSpan).appendChild(buttonTextNode);
	document.body.prepend(buttonContainer);
}

/**
 * Activer le mode présentation
 */
function activatePresentationMode() {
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
function slideAccessibleName() {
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
function slideAnchor() {
	const slides = document.querySelectorAll('.slide-content');

	for(var i = 0; i < slides.length; i++) {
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
		const anchorLinkVisuallyHiddenSpan = document.createElement('span');
		anchorLinkVisuallyHiddenSpan.classList.add('visually-hidden');

		/* Ajout du texte dans le lien (selon si le JSON est chargé et si la traduction existe)  */
		let anchorLinkVisuallyHiddenText;

		if(i18n && i18n['slide-anchor-link-visually-hidden-text']) {
			anchorLinkVisuallyHiddenText = i18n['slide-anchor-link-visually-hidden-text'];
		} else {
			anchorLinkVisuallyHiddenText = 'Ancre vers la diapositive :';
		}

		const anchorLinkVisuallyHiddenTextNode = document.createTextNode(anchorLinkVisuallyHiddenText + ' ' +  slideHeadingContent);

		/* Construction de l'élément entier */
		anchorLinkParagraph.appendChild(anchorLink).appendChild(anchorLinkIcon);
		anchorLink.appendChild(anchorLinkVisuallyHiddenSpan).appendChild(anchorLinkVisuallyHiddenTextNode);

		/* Ajout du lien dans l'en-tête */
		slideHeader.appendChild(anchorLinkParagraph);
	}
}

/** ________________________________________________________
 * Numéro de diapo
 */
function slideNumber() {
	const slides = document.querySelectorAll('.slide-content');
	const slidesCount = slides.length;

	for(var i = 0; i < slides.length; i++) {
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

		/* Ajout du texte dans le span (selon si le JSON est chargé et si la traduction existe) */
		let slideNumberVisuallyHiddenText;

		if(i18n && i18n['slide-number-visually-hidden-text']) {
			slideNumberVisuallyHiddenText = i18n['slide-number-visually-hidden-text'];
		} else {
			slideNumberVisuallyHiddenText = 'Diapositive';
		}

		const slideNumberVisuallyHiddenTextNode = document.createTextNode(slideNumberVisuallyHiddenText + ' ');

		/* Contenu du paragraphe (avec i+1 pour commencer à 1) */
		const slideNumberParagraphContent = document.createTextNode((i+1) + '/' + slidesCount);

		/* Construction de l'élément */
		slideFooter.appendChild(slideNumberParagraph).appendChild(slideNumberVisuallyHiddenSpan).appendChild(slideNumberVisuallyHiddenTextNode);

		slideNumberParagraph.appendChild(slideNumberParagraphContent);

		slide.appendChild(slideFooter);
	}
}
