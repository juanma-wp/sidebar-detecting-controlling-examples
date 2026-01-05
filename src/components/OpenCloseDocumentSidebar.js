import { store as interfaceStore } from "@wordpress/interface";
import { useSelect, useDispatch } from "@wordpress/data";
import { useCommand } from "@wordpress/commands";
import { __ } from "@wordpress/i18n";
import { cog } from "@wordpress/icons";

const OpenCloseDocumentSidebar = () => {
  const { enableComplementaryArea, disableComplementaryArea } =
    useDispatch(interfaceStore);

  const isDocumentSidebarOpen = useSelect((select) => {
    const activeSidebar =
      select(interfaceStore).getActiveComplementaryArea("core");
    return activeSidebar === "edit-post/document";
  }, []);

  // Register open command when sidebar is closed
  useCommand({
    name: "sidebar-log/open-document-sidebar",
    label: __("Open Document Sidebar (custom)", "sidebar-log"),
    icon: cog,
    callback: () => {
      enableComplementaryArea("core", "edit-post/document");
    },
    disabled: isDocumentSidebarOpen, // Disabled when sidebar is open
  });

  // Register close command when sidebar is open
  useCommand({
    name: "sidebar-log/close-document-sidebar",
    label: __("Close Document Sidebar (custom)", "sidebar-log"),
    icon: cog,
    callback: () => disableComplementaryArea("core"),
    disabled: !isDocumentSidebarOpen, // Disabled when sidebar is closed
  });

  return null;
};

export default OpenCloseDocumentSidebar;
