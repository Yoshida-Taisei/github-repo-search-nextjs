import { ChevronLeftIcon, ChevronRightIcon } from "@primer/octicons-react";
import Link from "next/link";

import { messages } from "@/messages";
import {
  buildSearchPageHref,
  type SearchSortValue,
} from "@/lib/utils/search-params";

type SearchPaginationProps = {
  query: string;
  page: number;
  sort: SearchSortValue;
  totalCount: number;
  perPage: number;
};

// GitHub Search API は1クエリあたり最大 1000 件までしか辿れない。
const GITHUB_SEARCH_API_MAX_RESULTS = 1000;
const PAGINATION_WINDOW = 1;

type PaginationItem = number | "ellipsis";

function buildPaginationItems(
  currentPage: number,
  totalPages: number,
): PaginationItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const items: PaginationItem[] = [1];
  const startPage = Math.max(2, currentPage - PAGINATION_WINDOW);
  const endPage = Math.min(totalPages - 1, currentPage + PAGINATION_WINDOW);

  if (startPage > 2) {
    items.push("ellipsis");
  }

  for (let pageNumber = startPage; pageNumber <= endPage; pageNumber += 1) {
    items.push(pageNumber);
  }

  if (endPage < totalPages - 1) {
    items.push("ellipsis");
  }

  items.push(totalPages);

  return items;
}

export function SearchPagination({
  query,
  page,
  sort,
  totalCount,
  perPage,
}: SearchPaginationProps) {
  if (!query || totalCount <= perPage) {
    return null;
  }

  const effectiveTotalCount = Math.min(totalCount, GITHUB_SEARCH_API_MAX_RESULTS);
  const totalPages = Math.ceil(effectiveTotalCount / perPage);

  if (totalPages <= 1) {
    return null;
  }

  const paginationItems = buildPaginationItems(page, totalPages);

  return (
    <nav
      aria-label={messages.searchPage.paginationAriaLabel}
      className="flex flex-wrap items-center justify-center gap-2 text-sm"
    >
      <Link
        href={buildSearchPageHref({
          q: query,
          page: Math.max(1, page - 1),
          sort,
        })}
        aria-disabled={page <= 1}
        className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-base font-medium text-[#57606a] transition hover:text-[#24292f] aria-disabled:pointer-events-none aria-disabled:opacity-40"
      >
        <ChevronLeftIcon size={16} />
        <span>{messages.searchPage.previousButton}</span>
      </Link>

      {paginationItems.map((item, index) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            className="inline-flex h-10 min-w-10 items-center justify-center px-1 text-base text-[#57606a]"
          >
            ...
          </span>
        ) : item === page ? (
          <span
            key={item}
            aria-current="page"
            className="inline-flex h-10 min-w-10 items-center justify-center rounded-xl bg-[#0969da] px-3 text-base font-semibold text-white shadow-sm"
          >
            {item}
          </span>
        ) : (
          <Link
            key={item}
            href={buildSearchPageHref({ q: query, page: item, sort })}
            className="inline-flex h-10 min-w-10 items-center justify-center rounded-md px-3 text-base font-medium text-[#24292f] transition hover:bg-[#f6f8fa]"
          >
            {item}
          </Link>
        ),
      )}

      <Link
        href={buildSearchPageHref({
          q: query,
          page: Math.min(totalPages, page + 1),
          sort,
        })}
        aria-disabled={page >= totalPages}
        className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-base font-medium text-[#0969da] transition hover:text-[#0550ae] aria-disabled:pointer-events-none aria-disabled:opacity-40"
      >
        <span>{messages.searchPage.nextButton}</span>
        <ChevronRightIcon size={16} />
      </Link>
    </nav>
  );
}
