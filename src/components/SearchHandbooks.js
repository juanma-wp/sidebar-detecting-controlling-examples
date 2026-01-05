import { useCommandLoader } from "@wordpress/commands";
import { __ } from "@wordpress/i18n";
import { useMemo } from "@wordpress/element";
import { search } from "@wordpress/icons";

const HANDBOOKS = [
  {
    prefix: "!b",
    name: "Block Editor",
    url: "https://developer.wordpress.org/block-editor/",
  },
  {
    prefix: "!t",
    name: "Theme",
    url: "https://developer.wordpress.org/themes/",
  },
  {
    prefix: "!p",
    name: "Plugin",
    url: "https://developer.wordpress.org/plugins/",
  },
  {
    prefix: "!r",
    name: "REST API",
    url: "https://developer.wordpress.org/rest-api/",
  },
];

const getHandbookCommandsSearch = () =>
  function useHandbookCommandsSearch({ search: searchTerm }) {
    const commands = useMemo(() => {
      if (!searchTerm) {
        return [];
      }

      const matchedHandbooks = HANDBOOKS.filter((handbook) =>
        searchTerm.endsWith(` ${handbook.prefix}`)
      );

      if (matchedHandbooks.length === 0) {
        return [];
      }

      return matchedHandbooks.flatMap((handbook) => {
        const query = searchTerm.slice(0, -(handbook.prefix.length + 1)).trim();

        if (!query) {
          return [];
        }

        return [
          {
            name: `sidebar-log/handbook-search-${handbook.prefix}`,
            label: __(`Search ${handbook.name} Handbook: ${query}`, "sidebar-log"),
            icon: search,
            searchLabel: `${query} ${handbook.prefix}`,
            callback: () =>
              window.open(
                `${handbook.url}?s=${encodeURIComponent(query)}`,
                "_blank"
              ),
          },
        ];
      });
    }, [searchTerm]);

    return { commands, isLoading: false };
  };

const SearchHandbooks = () => {
  useCommandLoader({
    name: "sidebar-log/handbooks-search-shortcuts",
    hook: getHandbookCommandsSearch(),
  });

  return null;
};

export default SearchHandbooks;
