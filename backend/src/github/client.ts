import { Octokit } from "@octokit/rest";
import { GITHUB_TOKEN } from "../config";

// creating github client
export const github = new Octokit({
  auth: GITHUB_TOKEN,
  userAgent: "impact-dashboard",
});

// fetching prs
export async function getRepoPRs(repo: string, since: string) {
  const [owner, repoName] = repo.split("/");

  const res = await github.pulls.list({
    owner,
    repo: repoName,
    state: "all",
    per_page: 100,
  });

  return res.data.filter(pr => new Date(pr.created_at) >= new Date(since));
}

// fetching commits
export async function getRepoCommits(repo: string, since: string) {
  const [owner, repoName] = repo.split("/");

  const res = await github.repos.listCommits({
    owner,
    repo: repoName,
    since,
    per_page: 100,
  });

  return res.data;
}
