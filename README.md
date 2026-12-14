# Portfolio — Adrien Colas

Portfolio statique en HTML, CSS et JavaScript, compatible avec GitHub Pages sans compilation.

## Aperçu local

Servir ce dossier avec un serveur HTTP statique (par exemple l’extension Live Server de VS Code), puis ouvrir `index.html`. Les liens directs restent utilisables sans JavaScript.

## Publication

Le contenu du dossier racine doit être publié sur GitHub Pages. Conserver les dossiers `assets/` et `demos/`, ainsi que `styles.css` et `script.js`. Tous les chemins internes sont relatifs et fonctionnent sous `/PortfolioAC/`.

## Projets présentés

- **Morpion & Puissance 4** : démonstration adaptée de [TdMorpion](https://github.com/ColasAdrienPro/TdMorpion), hébergée dans `demos/morpion/`. La version du portfolio corrige la chute des jetons au Puissance 4, la gestion des tours, des victoires et des matchs nuls. Les cases sont des boutons utilisables au clavier ; une partie peut être relancée sans recharger la page.
- **RecipeI7** : application React de recherche de recettes, de planning des repas et de liste de courses. [Démo en ligne](https://colasadrienpro.github.io/RecipeI7/) et [code](https://github.com/ColasAdrienPro/RecipeI7). Elle s’ouvre dans un nouvel onglet pour disposer de toute la largeur de l’écran et de la sauvegarde dans le navigateur.
- **Ri7 Learn** : [démo existante](https://colasadrienpro.github.io/Projetri71/) et [code](https://github.com/ColasAdrienPro/Projetri71).

Les aperçus de Morpion et de Ri7 Learn sont chargés à la demande dans une fenêtre modale. Leur fermeture retire la source de l’iframe. La touche Échap fonctionne aussi depuis les démonstrations de même origine, comme sur le site publié. RecipeI7 s’ouvre directement dans un nouvel onglet. Chaque projet reste accessible par un lien direct sans JavaScript.

## Contact et contenus

Le formulaire de contact utilise Formspree pour transmettre les messages depuis la page, sans ouvrir de messagerie. Aucun serveur à héberger ni clé privée dans le code n’est nécessaire.

### Configuration Formspree

Le formulaire est relié à l’URL publique `https://formspree.io/f/xpprwwqr`, fournie par le propriétaire. Le bouton d’envoi est actif et le message d’indisponibilité est masqué, y compris sans JavaScript.

Pour changer de formulaire, remplacer l’attribut `action` du formulaire `#contact-form` dans `index.html` par la nouvelle URL copiée depuis la section **Integration** du compte [Formspree](https://formspree.io/). Vérifier dans ce compte que l’adresse de réception est bien confirmée.

Si l’URL est absente ou n’a pas le format Formspree attendu, le JavaScript désactive l’envoi et affiche le contact alternatif. L’adresse de contact reste visible et peut être copiée.

Avec JavaScript, le formulaire envoie une requête POST contenant les champs et l’objet du message. Le champ `email` permet à Formspree de définir l’adresse de réponse. Le bouton et les champs sont désactivés pendant l’envoi pour éviter les doubles soumissions. Les champs sont effacés seulement après une réponse positive du service ; ils restent renseignés en cas d’erreur réseau, de validation, de limitation ou de délai dépassé. La confirmation indique que le message a été transmis au service, sans garantir sa livraison en boîte de réception.

Sans JavaScript et une fois l’URL configurée, l’action HTML native transmet le formulaire à Formspree, qui gère la page de confirmation. Le champ anti-spam `_gotcha` est masqué aux visiteurs et aux technologies d’assistance.

Les contrôles automatisés de l’intégration utilisent des réponses Formspree simulées : ils n’envoient aucun email réel. Une confirmation n’est affichée que si Formspree renvoie une réponse JSON positive (`ok: true`) ; une réponse inattendue conserve le contenu du formulaire.

Les compétences renvoient à des exemples de code, y compris les projets serveur qui ne sont pas présentés comme des démonstrations.

Les captures des projets sont enregistrées en WebP. L’image `assets/social-preview.png` sert aux aperçus de partage.
