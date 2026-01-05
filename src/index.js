/**
 * WordPress dependencies
 */
import { registerPlugin } from '@wordpress/plugins';
import OpenCloseDocumentSidebar from './components/OpenCloseDocumentSidebar';
import OpenCloseDocumentSidebarAlt from './components/OpenCloseDocumentSidebarAlt';
import SearchBlockEditorHandbook from './components/SearchBlockEditorHandbook';
import SearchBlockEditorHandbookAlt from './components/SearchBlockEditorHandbookAlt';
const SidebarCommands = () => {
  return (
    <>
    <OpenCloseDocumentSidebar />
    <OpenCloseDocumentSidebarAlt />
    {/* <SearchBlockEditorHandbook /> */}
    <SearchBlockEditorHandbookAlt />
    </>
  );
};
// Register the plugin with sidebar commands
registerPlugin("sidebar-commands", {
  render: SidebarCommands
});