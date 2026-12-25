export const githubHandle = 'shrguhaneogi-pixel'

export type GitHubProfile = { public_repos: number; followers: number }
export type GitHubRepo = { name: string; stargazers_count: number }
export type GitHubSnapshot = { profile: GitHubProfile; repos: GitHubRepo[] }

export const githubFallback: GitHubSnapshot = {
  profile: { public_repos: 31, followers: 0 },
  repos: [
    { name: 'HawkEye-git', stargazers_count: 0 },
    { name: 'edgeProjDsgn', stargazers_count: 0 },
    { name: 'proofOfSkill', stargazers_count: 0 },
    { name: 'TenantPlus', stargazers_count: 0 },
  ],
}

// Illustrative data, independent of the live GitHub counters.
export const contributionFixture = Array.from({ length: 84 }, (_, i) =>
  [0, 0, 1, 2, 0, 3, 1, 0, 2, 0, 1][(i * 7 + Math.floor(i / 7) * 3) % 11],
)
