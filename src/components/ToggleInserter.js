/**
 * WordPress dependencies
 */
import { useDispatch, useSelect } from '@wordpress/data';
import { useCommand } from '@wordpress/commands';
import { __ } from '@wordpress/i18n';
import { plus } from '@wordpress/icons';

/**
 * Component to toggle the block inserter
 */
const ToggleInserter = () => {
	const { setIsInserterOpened } = useDispatch( 'core/edit-post' );

	const isInserterOpen = useSelect( ( select ) => {
		return select( 'core/edit-post' ).isInserterOpened();
	}, [] );

	useCommand( {
		name: 'complementary-area-toggle-demo/toggle-inserter',
		label: __(
			isInserterOpen ? 'Close Block Inserter' : 'Open Block Inserter',
			'complementary-area-toggle-demo'
		),
		icon: plus,
		callback: () => {
			setIsInserterOpened( ! isInserterOpen );
		},
	} );

	return null;
};

export default ToggleInserter;
