import { store as interfaceStore } from "@wordpress/interface";
import { useSelect, useDispatch } from "@wordpress/data";
import { useCommandLoader } from "@wordpress/commands";
import { __ } from "@wordpress/i18n";
import { useMemo } from "@wordpress/element";

const getSidebarCommands = () => function useSidebarCommands({ search }) {
  const { enableComplementaryArea, disableComplementaryArea } =
    useDispatch(interfaceStore);

  const isDocumentSidebarOpen = useSelect((select) => {
    const activeSidebar =
      select(interfaceStore).getActiveComplementaryArea("core");
    return activeSidebar === "edit-post/document";
  }, []);

  const commands = useMemo(() => {
    const baseCommands = [];

    if (!isDocumentSidebarOpen) {
      baseCommands.push({
        name: "sidebar-log/open-document-sidebar-alt",
        label: __("Open Document Sidebar (custom alt)", "sidebar-log"),
        callback: () => enableComplementaryArea("core", "edit-post/document"),
      });
    } else {
      baseCommands.push({
        name: "sidebar-log/close-document-sidebar-alt",
        label: __("Close Document Sidebar (custom alt)", "sidebar-log"),
        callback: () => disableComplementaryArea("core"),
      });
    }

    return baseCommands;
  }, [isDocumentSidebarOpen, enableComplementaryArea, disableComplementaryArea]);

  return { commands, isLoading: false };
};

const OpenCloseDocumentSidebarAlt = () => {
  useCommandLoader({
    name: "sidebar-log/commands-alt",
    hook: getSidebarCommands(),
  });

  return null;
};

export default OpenCloseDocumentSidebarAlt;
