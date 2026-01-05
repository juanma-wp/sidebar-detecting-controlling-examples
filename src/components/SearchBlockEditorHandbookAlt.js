import { useCommandLoader } from "@wordpress/commands";
import { __ } from "@wordpress/i18n";
import { useMemo } from "@wordpress/element";
import { search } from "@wordpress/icons";

const getHandbookCommandsAlt = () => function useHandbookCommandsAlt({ search: searchTerm }) {
  console.log("searchTerm", searchTerm);
  console.log("startsWith check:", searchTerm?.startsWith("!b "));
  const commands = useMemo(() => {
    if (!searchTerm || !searchTerm.startsWith("!b ")) {
      console.log("Condition failed - searchTerm:", searchTerm);
      return [];
    }

    const query = searchTerm.slice(3).trim();
    console.log("query", query);

    if (!query) {
      console.log("No query after !b");
      return [];
    }

    console.log("returning command");
    return [
      {
        name: "sidebar-log/handbook-search-alt",
        label: __(`Search Block Editor Handbook: ${query}`, "sidebar-log"),
        icon: search,
        searchLabel: `!b ${query}`,
        callback: () =>
          window.open(
            `https://developer.wordpress.org/block-editor/?s=${encodeURIComponent(
              query
            )}`,
            "_blank"
          ),
      },
    ];
  }, [searchTerm]);

  console.log("commands array length:", commands.length);
  return { commands, isLoading: false };
};

const SearchBlockEditorHandbookAlt = () => {
  useCommandLoader({
    name: "sidebar-log/handbook-search-alt",
    hook: getHandbookCommandsAlt(),
  });

  return null;
};

export default SearchBlockEditorHandbookAlt;
