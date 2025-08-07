# Fleet Management Dashboard - Angular + PrimeNG

A complete rewrite of the fleet management dashboard using Angular 17 and PrimeNG components, preserving all original functionality and visual design.

## Features

- **Collapsible Sidebar Navigation** - Clean menu with Fleet Management, Monitoring, Alarms, Dashboards, etc.
- **Dynamic Widget System** - Add, edit, and remove instrument widgets with modal selection
- **Device Tree Panel** - 5-level hierarchical device tree with search and selection
- **Theme Toggle** - Light/dark mode with persistent storage
- **Responsive Design** - Works on desktop and mobile devices
- **Context Passing** - Selected device context passed to external URLs
- **Modern UI** - Glass-morphism design with smooth animations

## Technology Stack

- **Angular 17** - Latest Angular with standalone components
- **PrimeNG 17** - Complete UI component library
- **TypeScript** - Type-safe development
- **SCSS** - Advanced styling with CSS variables
- **RxJS** - Reactive programming patterns

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── sidebar/              # Navigation sidebar
│   │   ├── header/               # Top header with search & theme toggle
│   │   ├── widget-grid/          # Dynamic widget management
│   │   └── device-panel/         # Device tree panel
│   ├── services/
│   │   ├── theme.service.ts      # Light/dark theme management
│   │   ├── device.service.ts     # Device tree & selection
│   │   └── widget.service.ts     # Widget management
│   ├── models/
│   │   ├── device.model.ts       # Device & tree interfaces
│   │   └── widget.model.ts       # Widget & instrument interfaces
│   └── app.component.*           # Main application layout
└── styles.scss                  # Global styles & theme variables
```

## Key Components

### Sidebar Component
- Collapsible navigation menu
- External link integration (SMU-web, Alarm Configuration)
- Mobile-responsive hamburger menu

### Widget Grid Component
- Placeholder widgets for adding instruments
- Modal instrument selection
- Edit/remove widget functionality
- 8 different instrument types available

### Device Panel Component
- 5-level device hierarchy (Region → Fleet → Group → Vessel → Device)
- Real-time search with debouncing
- Device selection with context passing
- Collapsible right-side panel

### Header Component
- Global search functionality
- Theme toggle with persistence
- Selected device indicator
- User information display

## Installation & Usage

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Development Server**
   ```bash
   npm start
   ```
   Navigate to `http://localhost:4200`

3. **Build for Production**
   ```bash
   npm run build
   ```

## Troubleshooting

### SSL Certificate Issues
If `npm install` fails with SSL certificate errors (`UNABLE_TO_GET_ISSUER_CERT_LOCALLY`):

**Option 1 - Disable SSL (Quick fix):**
```bash
npm config set strict-ssl false
npm install
```

**Option 2 - Use HTTP registry:**
```bash
npm config set registry http://registry.npmjs.org/
npm install
```

**Option 3 - Clear cache:**
```bash
npm cache clean --force
npm install
```

**Option 4 - Use alternative package manager:**
```bash
# Try yarn
npm install -g yarn
yarn install

# Or try pnpm  
npm install -g pnpm
pnpm install
```

**Option 5 - Nuclear option (clear everything):**
```bash
# Stop current process (Ctrl+C)
npm cache clean --force
rmdir /s node_modules 2>nul || rm -rf node_modules  
del package-lock.json 2>nul || rm -f package-lock.json
npm install
```

**Option 6 - Use different Node.js version:**
```bash
# If you have nvm installed
nvm install 18.17.0
nvm use 18.17.0
npm install
```

## Configuration

### Navigation
All navigation items in the sidebar are currently configured as placeholders and can be customized to link to specific routes or external systems as needed.

### Theme Variables
CSS custom properties in `styles.scss` control the appearance:
- Light theme: Blue gradient background, white cards
- Dark theme: Dark gradient background, dark cards
- Automatic theme persistence via localStorage

### Device Hierarchy
Sample device tree includes:
- **North America** → Atlantic/Pacific Fleets
- **Europe** → Mediterranean Fleet
- Multiple vessel groups and individual vessels
- Device-level components (Engine, Navigation, etc.)

## Mobile Support

- Responsive grid layouts
- Mobile-optimized sidebar
- Touch-friendly interactions
- Adaptive component sizing

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development Notes

- Uses Angular 17 standalone components (no NgModules)
- TypeScript strict mode enabled
- SCSS with CSS custom properties for theming
- PrimeNG components with custom styling overrides
- RxJS observables for reactive state management
