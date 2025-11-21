import { getRepoPRs, getRepoCommits } from "../github/client";

// computing repo timelines
export async function computeVisibility(repos: string[], since: string) {
  let timeline: any[] = [];

  for (const repo of repos) {
    const commits = await getRepoCommits(repo, since);
    const prs = await getRepoPRs(repo, since);

    timeline.push({
      repo,
      commits,
      prs,
    });
  }

  return timeline;
}
