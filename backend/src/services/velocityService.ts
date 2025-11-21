import { getRepoPRs } from "../github/client";

// computing cycle time and merge velocity
export async function computeVelocity(repos: string[], since: string) {
  let list: any[] = [];

  for (const repo of repos) {
    const prs = await getRepoPRs(repo, since);

    prs.forEach(pr => {
      const created = new Date(pr.created_at).getTime();
      const merged = pr.merged_at ? new Date(pr.merged_at).getTime() : null;

      list.push({
        repo,
        number: pr.number,
        user: pr.user?.login,
        created_at: pr.created_at,
        merged_at: pr.merged_at,
        cycleTime: merged ? (merged - created) / (1000 * 60 * 60) : null,
      });
    });
  }

  return list;
}
