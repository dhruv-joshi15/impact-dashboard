export interface ImpactMetric {
    repo: string;
    number: number;
    user: string;
    title: string;
    additions: number;
    deletions: number;
    comments: number;
    review_comments: number;
    merged: boolean | null;
    impactScore: number;
  }