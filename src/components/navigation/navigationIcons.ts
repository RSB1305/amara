import {
  BookOpen, Newspaper, CircleQuestionMark, Compass, ConciergeBell, Gift, House, MapPin, Star, UsersRound,
  type AstroComponent
} from '@lucide/astro';
import type { LinkToken } from '../../lib/linkResolver';

export const aboutIcons: Partial<Record<LinkToken, AstroComponent>> = {
  about: UsersRound,
  amara_magazine: Newspaper,
  amara_experience: BookOpen,
  reviews_hub: Star,
  direct_booking_benefits: Gift,
  amenities: ConciergeBell,
  faq_general: CircleQuestionMark
};

export const contextIcons: Partial<Record<string, AstroComponent>> = {
  ...aboutIcons,
  romantic_hideaways: House,
  location: MapPin,
  experience: Compass
};
