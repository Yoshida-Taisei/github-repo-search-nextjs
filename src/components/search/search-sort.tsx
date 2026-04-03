"use client";

import { ChevronDownIcon } from "@primer/octicons-react";
import { useRouter } from "next/navigation";

import { messages } from "@/messages";
import {
  SEARCH_SORT_OPTIONS,
  buildSearchPageHref,
  type SearchSortValue,
} from "@/lib/utils/search-params";

type SearchSortProps = {
  query: string;
  sort: SearchSortValue;
};

export function SearchSort({ query, sort }: SearchSortProps) {
  const router = useRouter();

  return (
    <label className="flex items-center gap-2 text-sm font-medium text-[#57606a]">
      <span>{messages.searchPage.sortLabel}:</span>
      <span className="relative">
        <select
          aria-label={messages.searchPage.sortLabel}
          value={sort}
          onChange={(event) => {
            router.push(
              buildSearchPageHref({
                q: query,
                page: 1,
                sort: event.target.value as SearchSortValue,
              }),
            );
          }}
          className="h-9 min-w-52 appearance-none rounded-md border border-[#d0d7de] bg-white pl-3 pr-9 text-sm font-semibold text-[#24292f] shadow-sm outline-none transition hover:bg-[#f6f8fa] focus:border-[#0969da] focus:ring-3 focus:ring-[#0969da]/15"
        >
          {SEARCH_SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {messages.searchPage.sortOptions[option.value]}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-[#57606a]">
          <ChevronDownIcon size={14} />
        </span>
      </span>
    </label>
  );
}
