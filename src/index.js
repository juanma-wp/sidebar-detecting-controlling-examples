/**
 * WordPress dependencies
 */
import { registerPlugin } from '@wordpress/plugins';
import OpenCloseDocumentSidebar from './components/OpenCloseDocumentSidebar';
import OpenCloseDocumentSidebarAlt from './components/OpenCloseDocumentSidebarAlt';
import OpenCloseDocumentSidebarAlt2 from './components/OpenCloseDocumentSidebarAlt2';
import SearchBlockEditorHandbook from './components/SearchBlockEditorHandbook';
import SearchBlockEditorHandbookAlt from './components/SearchBlockEditorHandbookAlt';
import SearchHandbooks from './components/SearchHandbooks';
import SmartSidebar from './components/SmartSidebar';
import CustomPluginSidebar from "./components/CustomPluginSidebar";
import OpenSpecificPanel from './components/OpenSpecificPanel';
import ToggleInserter from './components/ToggleInserter';
import OpenInserterTabs from './components/OpenInserterTabs';

const SidebarCommands = () => {
  return (
    <>
    <OpenCloseDocumentSidebar />
    <OpenCloseDocumentSidebarAlt />
    <OpenCloseDocumentSidebarAlt2 />
    {/* <SearchBlockEditorHandbook /> */}
    {/* <SearchBlockEditorHandbookAlt /> */}
    <SearchHandbooks />
    <SmartSidebar />
    <OpenSpecificPanel />
    <ToggleInserter />
    <OpenInserterTabs />
    </>
  );
};
// Register the plugin with sidebar commands
registerPlugin("sidebar-commands", {
  render: SidebarCommands
});

registerPlugin("complementary-area-toggle-demo", {
  render: CustomPluginSidebar,
});
