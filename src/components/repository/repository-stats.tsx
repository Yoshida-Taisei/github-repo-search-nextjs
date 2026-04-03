import {
  EyeIcon,
  IssueOpenedIcon,
  RepoForkedIcon,
  StarIcon,
} from "@primer/octicons-react";

import { messages } from "@/messages";

type RepositoryStatsProps = {
  stargazersCount: number;
  watchersCount: number;
  forksCount: number;
  openIssuesCount: number;
};

const stats = [
  {
    key: "stars",
    icon: StarIcon,
    label: messages.status.star,
    valueKey: "stargazersCount",
  },
  {
    key: "watchers",
    icon: EyeIcon,
    label: messages.status.watcher,
    valueKey: "watchersCount",
  },
  {
    key: "forks",
    icon: RepoForkedIcon,
    label: messages.status.fork,
    valueKey: "forksCount",
  },
  {
    key: "issues",
    icon: IssueOpenedIcon,
    label: messages.status.issue,
    valueKey: "openIssuesCount",
  },
] as const;

export function RepositoryStats(props: RepositoryStatsProps) {
  return (
    <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.key}
          className="rounded-xl border border-[#d0d7de] bg-[#f6f8fa] px-4 py-5"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-[#57606a]">
            <stat.icon size={16} />
            <span>{stat.label}</span>
          </div>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#24292f]">
            {props[stat.valueKey].toLocaleString()}
          </p>
        </div>
      ))}
    </section>
  );
}
