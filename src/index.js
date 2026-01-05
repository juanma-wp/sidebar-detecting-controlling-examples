/**
 * WordPress dependencies
 */
import { registerPlugin } from '@wordpress/plugins';
import OpenCloseDocumentSidebar from './components/OpenCloseDocumentSidebar';
import OpenCloseDocumentSidebarAlt from './components/OpenCloseDocumentSidebarAlt';
import SearchBlockEditorHandbook from './components/SearchBlockEditorHandbook';
import SearchBlockEditorHandbookAlt from './components/SearchBlockEditorHandbookAlt';
import SearchHandbooks from './components/SearchHandbooks';

const SidebarCommands = () => {
  return (
    <>
    <OpenCloseDocumentSidebar />
    <OpenCloseDocumentSidebarAlt />
    {/* <SearchBlockEditorHandbook /> */}
    {/* <SearchBlockEditorHandbookAlt /> */}
    <SearchHandbooks />
    </>
  );
};
// Register the plugin with sidebar commands
registerPlugin("sidebar-commands", {
  render: SidebarCommands
});