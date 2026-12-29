import React from 'react';
import {
  Crown,
  Feather,
  Flame,
  Gem,
  Hourglass,
  Shield,
  Sprout,
  Target,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { getMascot } from '../data/gamification';

export type CrestSize = 'xs' | 'sm' | 'md' | 'lg';

interface MascotCrestProps {
  mascotId?: string;
  size?: CrestSize;
  alt?: string;
}

const MASCOT_ICON_MAP: Record<string, { Icon: LucideIcon; tone: string }> = {
  gold: { Icon: Crown, tone: 'tone-gold' },
  sapphire: { Icon: Feather, tone: 'tone-slate' },
  ruby: { Icon: Flame, tone: 'tone-terracotta' },
  crystal: { Icon: Gem, tone: 'tone-emerald' },
};

const ICON_PX: Record<CrestSize, number> = {
  xs: 12,
  sm: 17,
  md: 20,
  lg: 24,
};

export const MascotCrest: React.FC<MascotCrestProps> = ({
  mascotId,
  size = 'md',
  alt,
}) => {
  const mascot = getMascot(mascotId);

  if (mascot.usesImage) {
    return (
      <span className={`crest-badge crest-${size} crest-image`}>
        <img
          src="/assets/dragon_mascot.jpg"
          alt={alt ?? mascot.name}
        />
      </span>
    );
  }

  const entry = MASCOT_ICON_MAP[mascot.id] || MASCOT_ICON_MAP.gold;
  const { Icon, tone } = entry;

  return (
    <span
      className={`crest-badge crest-${size} ${tone}`}
      role={alt ? 'img' : undefined}
      aria-label={alt ?? mascot.name}
      aria-hidden={!alt}
    >
      <Icon size={ICON_PX[size]} strokeWidth={1.85} />
    </span>
  );
};

interface AchievementCrestProps {
  achievementId: string;
  unlocked: boolean;
}

const ACHIEVEMENT_ICON_MAP: Record<string, LucideIcon> = {
  first_hit: Target,
  combo_5: Flame,
  combo_10: Zap,
  first_master: Sprout,
  perfect_100: Gem,
  branch_master: Crown,
  review_guardian: Shield,
  timer_scholar: Hourglass,
  alliance_maker: Users,
};

export const AchievementCrest: React.FC<AchievementCrestProps> = ({
  achievementId,
  unlocked,
}) => {
  const Icon = ACHIEVEMENT_ICON_MAP[achievementId] || Shield;

  return (
    <span
      className={`achievement-seal ${unlocked ? 'unlocked' : 'locked'}`}
      aria-hidden="true"
    >
      <Icon size={18} strokeWidth={1.85} />
    </span>
  );
};
