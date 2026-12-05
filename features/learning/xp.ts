import {
  db,
  DEFAULT_PROFILE_ID,
  type Profile,
  type XpEvent,
} from '@/lib/storage/db';

export const XP_PER_LEVEL = 100;

export function getLevelForXp(totalXp: number): number {
  return Math.floor(Math.max(0, totalXp) / XP_PER_LEVEL) + 1;
}

export function getXpProgress(totalXp: number): {
  currentLevelXp: number;
  xpToNextLevel: number;
  progressPercent: number;
} {
  const currentLevelXp = Math.max(0, totalXp) % XP_PER_LEVEL;
  return {
    currentLevelXp,
    xpToNextLevel: XP_PER_LEVEL - currentLevelXp,
    progressPercent: (currentLevelXp / XP_PER_LEVEL) * 100,
  };
}

export async function awardXp({
  amount,
  reason,
  sourceId,
  profileId = DEFAULT_PROFILE_ID,
}: {
  amount: number;
  reason: string;
  sourceId?: string;
  profileId?: string;
}): Promise<{ profile: Profile; event: XpEvent | null; awarded: boolean }> {
  if (!Number.isInteger(amount) || amount <= 0) {
    throw new RangeError('XP amount must be a positive integer.');
  }

  return db.transaction('rw', db.profiles, db.xpEvents, async () => {
    const eventId = sourceId
      ? `source:${profileId}:${sourceId}`
      : `award:${Date.now()}:${Math.random().toString(36).slice(2)}`;
    const previousEvent = await db.xpEvents.get(eventId);
    let profile = await db.profiles.get(profileId);

    if (!profile) {
      const now = Date.now();
      profile = {
        id: profileId,
        name: 'Student',
        totalXp: 0,
        level: 1,
        createdAt: now,
        updatedAt: now,
      };
      await db.profiles.add(profile);
    }

    if (previousEvent) {
      return { profile, event: previousEvent, awarded: false };
    }

    const now = Date.now();
    const event: XpEvent = {
      id: eventId,
      profileId,
      amount,
      reason,
      sourceId: sourceId ?? null,
      createdAt: now,
    };
    const updatedProfile: Profile = {
      ...profile,
      totalXp: profile.totalXp + amount,
      level: getLevelForXp(profile.totalXp + amount),
      updatedAt: now,
    };

    await db.xpEvents.add(event);
    await db.profiles.put(updatedProfile);
    return { profile: updatedProfile, event, awarded: true };
  });
}