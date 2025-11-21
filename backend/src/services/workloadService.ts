import { getRepoPRs, getRepoCommits } from "../github/client";

// computing workload distribution
export async function computeWorkload(repos: string[], since: string) {
  const map: any = {};

  for (const repo of repos) {
    const commits = await getRepoCommits(repo, since);
    const prs = await getRepoPRs(repo, since);

    // adding commit counts
    commits.forEach(c => {
      const user = c.author?.login || "unknown";
      map[user] = map[user] || { commits: 0, reviews: 0, prs: 0 };
      map[user].commits += 1;
    });

    // adding pr counts
    prs.forEach(pr => {
      const user = pr.user?.login || "unknown";
      map[user] = map[user] || { commits: 0, reviews: 0, prs: 0 };
      map[user].prs += 1;
    });
  }

  return map;
}
