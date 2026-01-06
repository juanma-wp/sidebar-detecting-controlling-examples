import { PluginSidebar, PluginSidebarMoreMenuItem } from '@wordpress/editor';
import { PanelBody } from '@wordpress/components';
import { useSelect, useDispatch } from '@wordpress/data';
import { useCommand } from '@wordpress/commands';
import { __ } from '@wordpress/i18n';
import {image} from '@wordpress/icons';

const CustomPluginSidebar = () => {
  const isOpen = useSelect((select) => {
    return (
      select('core/interface').getActiveComplementaryArea('core') ===
      'complementary-area-toggle-demo/custom-sidebar'
    );
  }, []);

  const { enableComplementaryArea, disableComplementaryArea } =
    useDispatch('core/interface');

  useCommand({
    name: 'my-plugin-sidebar/toggle',
    label: __(
      isOpen ? 'Close Custom Sidebar' : 'Open Custom Sidebar',
      'sidebar-log'
    ),
      icon: image,
    callback: () => {
      if (isOpen) {
        disableComplementaryArea('core');
      } else {
        enableComplementaryArea('core', 'complementary-area-toggle-demo/custom-sidebar');
      }
    },
  });

  return (
    <>
      <PluginSidebarMoreMenuItem target="custom-sidebar">
        My Custom Sidebar
      </PluginSidebarMoreMenuItem>
      <PluginSidebar
        name="custom-sidebar"
        icon={image}
        title="My Custom Sidebar"
      >
        <PanelBody>
          <p>Custom sidebar content</p>
        </PanelBody>
      </PluginSidebar>
    </>
  );
};
export default CustomPluginSidebar;
