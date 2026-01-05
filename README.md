# Complementary Area Toggle Demo

A WordPress plugin demonstrating how to use `ComplementaryAreaToggle` from the `@wordpress/interface` package.

## What This Demo Shows

- ✅ How to create a custom complementary area toggle button using `@wordpress/interface` store
- ✅ Custom sidebar registration using `PluginSidebar`
- ✅ Real-time sidebar state tracking with `getActiveComplementaryArea()`
- ✅ Toggle functionality with `enableComplementaryArea()` and `disableComplementaryArea()`
- ✅ Interactive demo with visual feedback showing when the sidebar is active/inactive

## Important Note

`ComplementaryAreaToggle` is not directly exported from `@wordpress/interface` in current WordPress versions. This demo shows how to build the equivalent functionality using the interface store's methods directly.

## Installation

1. Copy this folder to your WordPress `wp-content/plugins/` directory
2. Run `npm install` to install dependencies
3. Run `npm run build` to build the JavaScript
4. Activate the plugin in WordPress admin

## Usage

After activation:
1. Go to the post editor (or page editor)
2. Open the **Document Settings** panel in the right sidebar (gear icon button at top right)
3. Look for the "Complementary Area Toggle Demo" panel
4. Click the "Toggle Demo Sidebar" button to open/close the custom sidebar
5. Notice the sidebar shows its active/inactive state in real-time
6. The custom sidebar includes documentation about how the toggle works

## How It Works

### Custom Toggle Button Implementation

Since `ComplementaryAreaToggle` is not directly exported from `@wordpress/interface`, this demo creates a custom toggle button using the interface store's methods:

**Required Parameters:**
- `scope` - The editor scope (e.g., `'core/edit-post'`, `'core/edit-site'`)
- `identifier` - Unique ID for the complementary area (format: `'plugin-name/area-name'`)
- `icon` - Icon to display on the button
- `label` - Accessible label for screen readers

**Store Methods Used:**
- `enableComplementaryArea(scope, identifier)` - Opens the specified sidebar
- `disableComplementaryArea(scope)` - Closes the current sidebar
- `getActiveComplementaryArea(scope)` - Returns the active sidebar identifier

### Implementation Details

This demo showcases:

1. **Custom Toggle Button**: The `CustomToggleButton` component demonstrates how to build toggle functionality from scratch
2. **Interface Store Integration**: Uses `useDispatch` and `useSelect` to interact with `@wordpress/interface` store
3. **State Tracking**: Real-time tracking of sidebar state with `getActiveComplementaryArea()`
4. **Document Settings Panel**: Renders the toggle button in `PluginDocumentSettingPanel` for easy access
5. **Proper Scope & Identifier**: Uses `'core/edit-post'` scope with identifier `'complementary-area-toggle-demo/demo-sidebar'`

### Code Example

```javascript
import { useSelect, useDispatch } from '@wordpress/data';
import { store as interfaceStore } from '@wordpress/interface';
import { Button } from '@wordpress/components';

const CustomToggleButton = ({ scope, identifier, icon, label }) => {
    const { enableComplementaryArea, disableComplementaryArea } = useDispatch(interfaceStore);

    const isActive = useSelect((select) => {
        const activeArea = select(interfaceStore).getActiveComplementaryArea(scope);
        return activeArea === identifier;
    }, [scope, identifier]);

    const handleToggle = () => {
        if (isActive) {
            disableComplementaryArea(scope);
        } else {
            enableComplementaryArea(scope, identifier);
        }
    };

    return (
        <Button
            icon={icon}
            onClick={handleToggle}
            isPressed={isActive}
            aria-label={label}
        >
            {label}
        </Button>
    );
};
```

## Development

```bash
# Watch for changes during development
npm run start

# Build for production
npm run build
```

## Files

- `complementary-area-toggle-demo.php` - Main plugin file
- `src/index.js` - React component with sidebar and toggle
- `package.json` - Build configuration
