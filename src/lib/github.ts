import { siteConfig } from "@/lib/site-config";

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  pushed_at: string;
}

export interface GitHubProfile {
  login: string;
  name: string;
  followers: number;
  public_repos: number;
  avatar_url: string;
  html_url: string;
}

export interface GitHubSnapshot {
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  contributionByWeek: number[];
  starsTotal: number;
  languages: Record<string, number>;
}

const fallback: GitHubSnapshot = {
  profile: {
    login: siteConfig.githubUsername,
    name: "Nurulloh Makhmudaliyev",
    followers: 280,
    public_repos: 39,
    avatar_url: "https://avatars.githubusercontent.com/u/9919?v=4",
    html_url: "https://github.com/nurullohmakhmudaliyev",
  },
  repos: [],
  contributionByWeek: [24, 31, 27, 35, 29, 44, 38, 41, 48, 39, 45, 51],
  starsTotal: 523,
  languages: { TypeScript: 42, Go: 23, SQL: 12, Python: 9 },
};

export async function getGitHubSnapshot(): Promise<GitHubSnapshot> {
  const username = process.env.GITHUB_USERNAME || siteConfig.githubUsername;
  const headers: HeadersInit = process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {};

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers, next: { revalidate: 3600 } }),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=8`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);
    if (!profileRes.ok || !reposRes.ok) return fallback;

    const profile = (await profileRes.json()) as GitHubProfile;
    const repos = (await reposRes.json()) as GitHubRepo[];
    const starsTotal = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    const languages: Record<string, number> = {};
    repos.forEach((repo) => {
      if (!repo.language) return;
      languages[repo.language] = (languages[repo.language] ?? 0) + 1;
    });

    return {
      profile,
      repos,
      starsTotal,
      contributionByWeek: fallback.contributionByWeek,
      languages,
    };
  } catch {
    return fallback;
  }
}
