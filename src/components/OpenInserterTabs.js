/**
 * WordPress dependencies
 */
import { useDispatch } from '@wordpress/data';
import { useCommand } from '@wordpress/commands';
import { __ } from '@wordpress/i18n';
import { symbol, media } from '@wordpress/icons';

/**
 * Component to open specific inserter tabs
 */
const OpenInserterTabs = () => {
  const { setIsInserterOpened } =
    useDispatch("core/editor");

  // Command to open patterns tab
  useCommand({
    name: "complementary-area-toggle-demo/open-patterns-tab",
    label: __("Open (specific) Patterns Tab in the inserter", "complementary-area-toggle-demo"),
    icon: symbol,
    callback: () => {
      setIsInserterOpened({
        tab: "patterns",
      });
    },
  });

  // Command to open media tab
  useCommand({
    name: "complementary-area-toggle-demo/open-media-tab",
    label: __("Open (specific) Media Tab in the inserter", "complementary-area-toggle-demo"),
    icon: media,
    callback: () => {
      setIsInserterOpened({
        tab: "media",
      });
    },
  });

  return null;
};

export default OpenInserterTabs;
