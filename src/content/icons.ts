import { ChalkboardTeacher, Coffee, Compass, Cube, CursorClick, Flask, Globe, Heart, Lightbulb, Lightning, MagnifyingGlass, MapPin, PaintBrush, Palette, PenNib, Rocket, Sparkle, Stack, Star, Target, type Icon } from '@phosphor-icons/react';

/** Pictos fixes proposés dans le studio (méga menus, autocollants) : même liste que `PICTOS` dans `sanity/lib/options.ts`. */
export const PICTO_ICONS: Record<string, Icon> = {
  compass: Compass,
  stack: Stack,
  'cursor-click': CursorClick,
  'magnifying-glass': MagnifyingGlass,
  'pen-nib': PenNib,
  'chalkboard-teacher': ChalkboardTeacher,
  flask: Flask,
  sparkle: Sparkle,
  palette: Palette,
  'map-pin': MapPin,
  heart: Heart,
  lightning: Lightning,
  star: Star,
  coffee: Coffee,
  rocket: Rocket,
  target: Target,
  lightbulb: Lightbulb,
  'paint-brush': PaintBrush,
  cube: Cube,
  globe: Globe,
};

export function picto(name: string | null | undefined): Icon | undefined {
  return name ? PICTO_ICONS[name] : undefined;
}
