import { useCommandLoader } from "@wordpress/commands";
import { __ } from "@wordpress/i18n";
import { useMemo } from "@wordpress/element";
import { search } from "@wordpress/icons";

const getHandbookCommands = () => function useHandbookCommands({ search: searchTerm }) {
  const commands = useMemo(() => {
    if (!searchTerm) {
      return [];
    }

    return [{
      name: "sidebar-log/handbook-search",
      label: __(`Search Block Editor Handbook: ${searchTerm}`, "sidebar-log"),
      icon: search,
      callback: () => window.open(`https://developer.wordpress.org/block-editor/?s=${encodeURIComponent(searchTerm)}`, "_blank"),
    }];
  }, [searchTerm]);

  return { commands, isLoading: false };
};

const SearchBlockEditorHandbook = () => {
  useCommandLoader({
    name: "sidebar-log/handbook-search",
    hook: getHandbookCommands(),
  });

  return null;
};

export default SearchBlockEditorHandbook;
