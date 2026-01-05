import { store as interfaceStore } from "@wordpress/interface";

import { useSelect, useDispatch } from "@wordpress/data";
import { useCommandLoader } from "@wordpress/commands";
import { __ } from "@wordpress/i18n";
import { useMemo } from "@wordpress/element";

const getSidebarCommandsAlt2 = () => function useSidebarCommandsAlt2({ search }) {
  const { openGeneralSidebar, closeGeneralSidebar } =
    useDispatch("core/edit-post");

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
        label: __("Open Document Sidebar (custom alt2)", "sidebar-log"),
        callback: () => openGeneralSidebar("edit-post/document"),
      });
    } else {
      baseCommands.push({
        name: "sidebar-log/close-document-sidebar-alt",
        label: __("Close Document Sidebar (custom alt2)", "sidebar-log"),
        callback: () => closeGeneralSidebar("edit-post/document"),
      });
    }

    return baseCommands;
  }, [isDocumentSidebarOpen]);

  return { commands, isLoading: false };
};

const OpenCloseDocumentSidebarAlt2 = () => {
  useCommandLoader({
    name: "sidebar-log/commands-alt2",
    hook: getSidebarCommandsAlt2(),
  });

  return null;
};

export default OpenCloseDocumentSidebarAlt2;
