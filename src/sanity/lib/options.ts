// Listes fermées reprises des composants du design system : un choix fait dans le studio est toujours une
// valeur que le composant sait afficher. À tenir à jour avec les types cités en commentaire.
import { ANIMATED_ICON_NAMES, FEATURE_ILLUSTRATION_NAMES, TEXTURED_SCENE_NAMES, TOOL_NAMES, VANITY_ICON_NAMES } from '@fhaaabile/fm-design-system/data';

/** Langues du site. Le français est la langue de référence : il est obligatoire, l'anglais est conseillé. */
export const LANGUAGES = [
  { id: 'fr', title: 'Français' },
  { id: 'en', title: 'English' },
] as const;
export type Language = (typeof LANGUAGES)[number]['id'];
export const BASE_LANGUAGE: Language = 'fr';

/** `CardTone` (Card, SkillTicker, Statement). */
export const TONES = [
  { title: 'Citron', value: 'lime' },
  { title: 'Rose', value: 'pink' },
  { title: 'Bleu', value: 'blue' },
  { title: 'Papier', value: 'paper' },
  { title: 'Encre', value: 'ink' },
];

/** `ProjectCategory.swatch` (ProjectCard, ProjectHero, ProjectIndex). */
export const SWATCHES = [
  { title: 'Accent', value: 'accent' },
  { title: 'Secondaire', value: 'secondary' },
  { title: 'Tertiaire', value: 'tertiary' },
];

/** `AvailabilityStatus`. */
export const AVAILABILITY = [
  { title: 'Disponible', value: 'available' },
  { title: 'Disponibilité réduite', value: 'limited' },
  { title: 'Indisponible', value: 'unavailable' },
];

/** `SocialNetwork` (SocialLink). */
export const NETWORKS = [
  { title: 'LinkedIn', value: 'linkedin' },
  { title: 'Instagram', value: 'instagram' },
  { title: 'Dribbble', value: 'dribbble' },
  { title: 'Behance', value: 'behance' },
  { title: 'GitHub', value: 'github' },
];

/** Icônes animées disponibles (Icon `animate`, AnimatedIcon) : noms Phosphor en kebab-case. */
export const ICONS = ANIMATED_ICON_NAMES.filter((name) => !name.endsWith('-fill')).map((name) => ({ title: name, value: name }));

/** Proportions de médias proposées (ProjectMedia `ratio`, ProjectCard `coverRatio`). */
export const RATIOS = [
  { title: '16:9', value: '16 / 9' },
  { title: '16:10', value: '16 / 10' },
  { title: '4:3', value: '4 / 3' },
  { title: '1:1', value: '1 / 1' },
  { title: '3:4', value: '3 / 4' },
  { title: '9:16', value: '9 / 16' },
];

/** Illustrations animées des cartes de fonctionnalité (FeatureIllustration). */
export const FEATURE_ILLUSTRATIONS = FEATURE_ILLUSTRATION_NAMES.map((name) => ({ title: name, value: name }));

/** Scènes texturées (TexturedIllustration) : démarche de l'accueil. */
export const SCENES = TEXTURED_SCENE_NAMES.map((name) => ({ title: name, value: name }));

/** Logos d'outils (ToolGrid). */
export const TOOLS = TOOL_NAMES.map((name) => ({ title: name, value: name }));

/** `StickerShape` (Sticker) ; « image » se déduit d'une image fournie. */
export const STICKER_SHAPES = [
  { title: 'Pastille', value: 'pill' },
  { title: 'Rond', value: 'circle' },
  { title: 'Étoile', value: 'burst' },
  { title: 'Étiquette', value: 'rect' },
];

/** `StickerTone` (Sticker). */
export const STICKER_TONES = [
  { title: 'Accent (citron)', value: 'accent' },
  { title: 'Secondaire', value: 'secondary' },
  { title: 'Tertiaire', value: 'tertiary' },
  { title: 'Papier', value: 'paper' },
  { title: 'Encre', value: 'ink' },
];

/** Forme d'une image dans la phrase-manifeste (StatementMedia). */
export const STATEMENT_SHAPES = [
  { title: 'Arrondie', value: 'rounded' },
  { title: 'Ronde', value: 'circle' },
];

/** Pictos fixes (méga menus, autocollants) : la liste de `content/icons.ts` du site. */
export const PICTOS = ['compass', 'stack', 'cursor-click', 'magnifying-glass', 'pen-nib', 'chalkboard-teacher', 'flask', 'sparkle', 'palette', 'map-pin', 'heart', 'lightning', 'star', 'coffee', 'rocket', 'target', 'lightbulb', 'paint-brush', 'cube', 'globe'].map((name) => ({ title: name, value: name }));

/** Familles de filtres de la page Projets (ProjectIndex `groups`), dans l'ordre d'affichage. */
export const CATEGORY_FAMILIES = [
  { title: 'Discipline', value: 'discipline' },
  { title: 'Type', value: 'type' },
  { title: 'Secteur', value: 'sector' },
];

/** Types d'expérience du Lab (filtres de la page Lab, LabTemplate). */
export const LAB_CATEGORIES = [
  { title: 'Produit', value: 'product' },
  { title: 'Visuel', value: 'visual' },
  { title: 'Outils', value: 'tool' },
];

/** `VanityIcon` (AboutTemplate) : pictogramme d'attente d'une vanité, tant que son illustration n'est pas posée. */
const VANITY_TITLES: Record<(typeof VANITY_ICON_NAMES)[number], string> = { hourglass: 'Sablier', rose: 'Rose', candle: 'Bougie', skull: 'Crâne', watch: 'Montre', moth: 'Phalène' };
export const VANITIES = VANITY_ICON_NAMES.map((value) => ({ title: VANITY_TITLES[value], value }));

/** Héros de la page À propos (D-106) : deux directions. */
export const ABOUT_HEROES = [
  { title: 'Illustré : le nom qui défile derrière le personnage', value: 'stage' },
  { title: 'Typographique : une grande phrase qui s’allume', value: 'type' },
];

/** Thèmes des questions fréquentes (filtres de la page Contact, ContactTemplate), dans l'ordre d'affichage. */
export const FAQ_TOPICS = [
  { title: 'Démarrer', value: 'start' },
  { title: 'Travailler ensemble', value: 'work' },
  { title: 'Après', value: 'after' },
];
