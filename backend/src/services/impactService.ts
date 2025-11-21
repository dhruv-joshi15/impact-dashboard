import { github } from "../github/client";

export async function computeImpact(repos: string[], since: string) {
  const results: any[] = [];

  for (const repo of repos) {
    const [owner, repoName] = repo.split("/");

    const prs = await github.pulls.list({
      owner,
      repo: repoName,
      state: "all",
      per_page: 50,
    });

    for (const pr of prs.data) {
      if (new Date(pr.created_at) < new Date(since)) continue;

      // fetching full PR details for additions, deletions, etc.
      const details = await github.pulls.get({
        owner,
        repo: repoName,
        pull_number: pr.number,
      });

      const d = details.data;

      results.push({
        repo,
        number: d.number,
        user: d.user?.login,
        title: d.title,
        additions: d.additions,
        deletions: d.deletions,
        comments: d.comments,
        review_comments: d.review_comments,
        merged: d.merged_at,
        impactScore:
          Math.log(d.additions + d.deletions + 1) *
          (1 + d.comments + d.review_comments),
      });
    }
  }

  return results;
}
