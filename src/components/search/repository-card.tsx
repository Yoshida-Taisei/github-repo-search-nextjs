import { StarIcon } from "@primer/octicons-react";
import Image from "next/image";
import Link from "next/link";

import type { RepositorySearchItem } from "@/lib/github/schema";
import { messages } from "@/messages";
import {
  DEFAULT_SEARCH_SORT,
  type SearchSortValue,
} from "@/lib/utils/search-params";
import { getLanguageColor } from "@/lib/utils/language-colors";

type RepositoryCardProps = {
  repository: RepositorySearchItem;
  query: string;
  page: number;
  sort: SearchSortValue;
};

export function RepositoryCard({
  repository,
  query,
  page,
  sort,
}: RepositoryCardProps) {
  const language = repository.language ?? messages.common.unknownLanguage;
  const languageColor = getLanguageColor(repository.language);
  const detailHref = `/repositories/${repository.owner.login}/${repository.name}?${new URLSearchParams({
    q: query,
    ...(page > 1 ? { page: page.toString() } : {}),
    ...(sort !== DEFAULT_SEARCH_SORT ? { sort } : {}),
  }).toString()}`;

  return (
    <li>
      <Link
        href={query ? detailHref : `/repositories/${repository.owner.login}/${repository.name}`}
        className="block rounded-xl border border-[#d0d7de] bg-white p-5 shadow-sm transition hover:border-[#0969da] hover:shadow-md"
      >
        <div className="flex items-start gap-4">
          <Image
            src={repository.owner.avatarUrl}
            alt={`${repository.owner.login} avatar`}
            width={48}
            height={48}
            className="rounded-full border border-[#d0d7de]"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="truncate text-lg font-semibold text-[#0969da]">
                  {repository.name}
                </p>
                <p className="truncate text-sm text-[#57606a]">
                  {repository.fullName}
                </p>
              </div>
              <p className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#57606a]">
                <StarIcon size={14} />
                <span>
                  {messages.searchPage.starCount(repository.stargazersCount)}
                </span>
              </p>
            </div>
            <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#24292f]">
              {repository.description ?? messages.common.noDescription}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#57606a]">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f6f8fa] px-2.5 py-1">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: languageColor }}
                />
                <span>{language}</span>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </li>
  );
}
