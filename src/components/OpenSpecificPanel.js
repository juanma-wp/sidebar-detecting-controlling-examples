/**
 * WordPress dependencies
 */
import { useDispatch, useSelect } from '@wordpress/data';
import { useCommand } from '@wordpress/commands';
import { __ } from '@wordpress/i18n';
import { category } from '@wordpress/icons';

/**
 * Component to open a specific panel inside a sidebar
 */
const OpenSpecificPanel = () => {
	const { openGeneralSidebar, toggleEditorPanelOpened } = useDispatch( 'core/edit-post' );

	const isCategoriesPanelOpen = useSelect( ( select ) => {
		return select( 'core/edit-post' ).isEditorPanelOpened( 'taxonomy-panel-category' );
	}, [] );

	// Dynamic command that changes based on panel state
	useCommand( {
		name: 'complementary-area-toggle-demo/toggle-categories-panel',
		label: __(
			isCategoriesPanelOpen ? 'Close (specific) Categories Panel' : 'Open (specific) Categories Panel',
			'complementary-area-toggle-demo'
		),
		icon: category,
		callback: () => {
			if ( ! isCategoriesPanelOpen ) {
				// First ensure the document sidebar is open
				openGeneralSidebar( 'edit-post/document' );
			}

			// Then toggle the specific panel
			toggleEditorPanelOpened( 'taxonomy-panel-category' );
		},
	} );

	return null;
};

export default OpenSpecificPanel;
