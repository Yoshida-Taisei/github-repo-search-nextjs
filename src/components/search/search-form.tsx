import { messages } from "@/messages";
import {
  DEFAULT_SEARCH_SORT,
  type SearchSortValue,
} from "@/lib/utils/search-params";

type SearchFormProps = {
  defaultQuery: string;
  currentSort?: SearchSortValue;
};

export function SearchForm({
  defaultQuery,
  currentSort = DEFAULT_SEARCH_SORT,
}: SearchFormProps) {
  return (
    <form
      action="/"
      method="get"
      className="rounded-xl border border-[#d0d7de] bg-white p-5 shadow-sm"
    >
      <label
        htmlFor="q"
        className="mb-2 block text-sm font-semibold text-[#24292f]"
      >
        {messages.searchPage.formLabel}
      </label>
      <p className="mb-4 text-sm text-[#57606a]">
        {messages.searchPage.formDescription}
      </p>
      {currentSort !== DEFAULT_SEARCH_SORT ? (
        <input type="hidden" name="sort" value={currentSort} />
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={defaultQuery}
          placeholder={messages.searchPage.placeholder}
          className="h-11 flex-1 rounded-md border border-[#d0d7de] bg-white px-3 text-sm text-[#24292f] outline-none transition focus:border-[#0969da] focus:ring-3 focus:ring-[#0969da]/15"
        />
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center rounded-md border border-[#1f883d] bg-[#1f883d] px-5 text-sm font-semibold text-white transition hover:bg-[#1a7f37]"
        >
          {messages.searchPage.submitButton}
        </button>
      </div>
    </form>
  );
}
