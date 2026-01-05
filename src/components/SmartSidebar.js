import { useSelect, useDispatch } from "@wordpress/data";
import { useCommand } from "@wordpress/commands";
import { __ } from "@wordpress/i18n";
import { sidebar } from "@wordpress/icons";

const SmartSidebar = () => {
  const { activeSidebar, hasBlockSelection } = useSelect((select) => {
    const { getActiveComplementaryArea } = select("core/interface");
    const { getBlockSelectionStart } = select("core/block-editor");

    return {
      activeSidebar: getActiveComplementaryArea("core"),
      hasBlockSelection: !!getBlockSelectionStart(),
    };
  }, []);

  const { enableComplementaryArea, disableComplementaryArea } =
    useDispatch("core/interface");

  const isAnySidebarOpen = ["edit-post/document", "edit-post/block"].includes(
    activeSidebar
  );

  useCommand({
    name: "sidebar-log/smart-sidebar-toggle",
    label: __(
      isAnySidebarOpen ? "Close (smart) Sidebar" : "Open (smart) Sidebar",
      "sidebar-log"
    ),
    icon: sidebar,
    callback: () => {
      if (isAnySidebarOpen) {
        disableComplementaryArea("core");
      } else {
        const sidebarToOpen = hasBlockSelection
          ? "edit-post/block"
          : "edit-post/document";
        enableComplementaryArea("core", sidebarToOpen);
      }
    },
  });

  return null;
};

export default SmartSidebar;
