import type { Messages } from './types'

const nb = '\u202f'

const fr: Messages = {
  themeLabel: 'Basculer entre thème clair et sombre',
  navPrivacy: 'Confidentialité',
  navHome: 'Accueil',
  langLabel: 'Langue',
  github: 'GitHub',
  ctaChrome: 'Ajouter à Chrome',
  ctaFirefox: 'Ajouter à Firefox',
  meta: {
    homeTitle: 'SeekLess – Verrouillez l’avance rapide sur YouTube',
    homeDesc: `Verrouillez la barre de progression et les touches de navigation de YouTube pour ne plus perdre le fil. Lecture, pause et volume restent actifs. Gratuit et open source.`,
    privacyTitle: 'Politique de confidentialité – SeekLess',
    privacyDesc: `SeekLess ne collecte rien. Il retient seulement si le verrou est activé, dans votre propre navigateur.`,
    welcomeTitle: 'Bienvenue sur SeekLess',
    welcomeDesc:
      'SeekLess est installé. Trouvez le bouton cadenas dans le lecteur YouTube, à côté des sous-titres et des paramètres.',
  },
  heroTitle: 'Ne perdez plus le fil des longues vidéos.',
  heroSub: `SeekLess verrouille la barre de progression et les touches de navigation de YouTube en un clic. Flèches, chiffres et clics égarés sur la barre ne font plus rien. Lecture, pause et volume restent actifs.`,
  heroMeta: 'Gratuit · Open source (MIT) · Ne collecte rien',
  demoLabel: `Démo${nb}: avec SeekLess verrouillé, la flèche droite, une touche chiffre et un clic sur la barre de progression laissent la vidéo où elle était, et un message indique «${nb}Navigation verrouillée${nb}».`,
  demoHint: 'Navigation verrouillée',
  painsTitle: `Ça vous parle${nb}?`,
  pains: [
    {
      title: `Une touche chiffre saute à 40${nb}%`,
      body: `Le lecteur a encore le focus, vous tapez un chiffre destiné à autre chose, et une heure de podcast s’envole.`,
    },
    {
      title: 'Un clic égaré sur la barre',
      body: 'Vous visez le volume ou les sous-titres et vous accrochez la barre de progression au passage.',
    },
    {
      title: 'Petites mains, pattes curieuses',
      body: 'Un enfant ou un chat traverse le clavier. La rangée des chiffres est juste là.',
    },
  ],
  scopeTitle: 'Ce qui est bloqué, ce qui ne l’est pas',
  blockedTitle: 'Bloqué quand c’est verrouillé',
  blocked: [
    { keys: ['←', '→', 'J', 'L'], text: 'Reculer et avancer' },
    { keys: ['0–9', 'Début', 'Fin'], text: 'Sauter à un pourcentage, au début ou à la fin' },
    { keys: [',', '.'], text: 'Image par image' },
    { keys: ['Maj+N', 'Maj+P'], text: 'Vidéo suivante et précédente' },
    { text: 'Clics et glissés sur la barre de progression' },
    {
      text: 'Liens d’horodatage, chapitres et touches multimédias, annulés dès qu’ils agissent',
    },
  ],
  allowedTitle: 'Toujours actif',
  allowed: [
    { keys: ['Espace', 'K'], text: 'Lecture et pause' },
    { keys: ['M', '↑', '↓'], text: 'Muet et volume' },
    { keys: ['F', 'C'], text: 'Plein écran et sous-titres' },
    { keys: ['<', '>'], text: 'Vitesse de lecture' },
    { text: 'La saisie dans la recherche et les commentaires' },
    { text: 'Tout, dès que vous déverrouillez' },
  ],
  howTitle: 'Comment ça marche',
  steps: [
    {
      title: 'Ajoutez-le à votre navigateur',
      body: 'Un bouton cadenas apparaît dans le lecteur YouTube, à côté des sous-titres et des paramètres.',
    },
    {
      title: 'Verrouillez',
      body: 'Cliquez sur le bouton ou appuyez sur {shortcut}. La barre de progression passe à l’ambre.',
    },
    {
      title: 'Regardez',
      body: `Le verrou reste actif d’une vidéo et d’un onglet à l’autre jusqu’à ce que vous le désactiviez. Envie de sauter un passage${nb}? Déverrouillez d’abord.`,
    },
  ],
  privTitle: 'Rien ne quitte votre navigateur',
  privBody: `SeekLess demande une seule permission, storage, pour se souvenir si le verrou est activé. Il ne fonctionne que sur youtube.com. Pas de serveur, pas de statistiques, pas de compte.`,
  privLink: 'Lire la politique de confidentialité',
  videoTitle: 'SeekLess en action',
  videoLabel: 'Regarder la vidéo de SeekLess sur YouTube',
  ossTitle: 'Gratuit et open source',
  ossBody: `Sous licence MIT. Lisez le code, ouvrez un ticket ou proposez un correctif. YouTube modifie son lecteur de temps en temps${nb}; vos signalements aident à garder le verrou fonctionnel.`,
  ossCode: 'Voir sur GitHub',
  ossSponsor: 'Soutenir',
  sister: {
    kicker: 'Du même auteur',
    title: 'Awqat',
    body: 'La prochaine prière, d’un coup d’œil. Awqat affiche un compte à rebours jusqu’à la prochaine prière dans la barre d’outils de votre navigateur.',
    cta: 'En savoir plus',
  },
  footMade: 'Créé par',
  footCopy: '© 2026 SeekLess · Non affilié à YouTube ni à Google',
  welcome: {
    title: 'SeekLess est prêt.',
    sub: 'Ouvrez n’importe quelle vidéo YouTube. Votre bouton cadenas se trouve dans le lecteur, à côté des sous-titres et des paramètres.',
    demoLabel: `Démo${nb}: le bouton cadenas se trouve dans les commandes du lecteur, à côté des sous-titres et des paramètres. Un clic le verrouille${nb}: le bouton et la barre de progression passent à l’ambre, et la flèche droite ne déplace plus la vidéo.`,
    buttonTag: 'Votre bouton cadenas',
    cta: 'Ouvrir YouTube',
  },
}

export default fr
