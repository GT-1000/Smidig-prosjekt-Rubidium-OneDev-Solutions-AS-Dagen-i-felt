export interface ProfileSettings {
  displayName: string;
  showCompletedJobs: boolean;
}

const PROFILE_KEY = "rubidium-profile-settings";

export const DEFAULT_PROFILE: ProfileSettings = {
  displayName: "Feltarbeider",
  showCompletedJobs: true,
};

export function loadProfile(): ProfileSettings {
  try {
    const stored = localStorage.getItem(PROFILE_KEY);

    if (!stored) return { ...DEFAULT_PROFILE };

    const profile = JSON.parse(stored);

    return {
      displayName:
        typeof profile.displayName === "string"
          ? profile.displayName
          : DEFAULT_PROFILE.displayName,
      showCompletedJobs:
        typeof profile.showCompletedJobs === "boolean"
          ? profile.showCompletedJobs
          : DEFAULT_PROFILE.showCompletedJobs,
    };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

export function saveProfile(profile: ProfileSettings): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function resetProfile(): void {
  localStorage.removeItem(PROFILE_KEY);
}
