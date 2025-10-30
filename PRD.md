# ClearWave - Water Quality Monitoring System

A comprehensive multi-page web application for monitoring water quality across Indian regions using IoT sensor data and providing predictive analytics for health impacts and borewell location optimization.

**Experience Qualities**:
1. **Professional** - Clean, data-driven interface that instills confidence in the technical accuracy and reliability of water quality assessments
2. **Informative** - Clear visualization of complex water quality data that makes scientific information accessible to both technical and non-technical users
3. **Calming** - Water-themed aesthetics with smooth transitions that create a sense of trust and environmental consciousness

**Complexity Level**: Light Application (multiple features with basic state)
A multi-page dashboard application with data visualization, form inputs, and prediction features. Manages user navigation state and form data without requiring user accounts, focusing on presenting information and providing predictive tools based on sample datasets.

## Essential Features

### Feature 1: Multi-Page Navigation System
- **Functionality**: Persistent header with navigation menu allowing seamless movement between four main pages (Home, Dashboard, Health Predictor, Borewell Predictor)
- **Purpose**: Organize complex functionality into logical sections while maintaining easy access to all features
- **Trigger**: User clicks navigation menu items in header
- **Progression**: User on any page → clicks nav item → smooth transition → destination page loads → header remains consistent
- **Success criteria**: Navigation is always visible, current page is highlighted, transitions are smooth, mobile menu works on small screens

### Feature 2: Interactive Water Quality Dashboard
- **Functionality**: Displays real-time water quality metrics for 5-6 Indian regions with interactive charts (bar, line, pie), region selector, and color-coded quality indicators
- **Purpose**: Provide at-a-glance understanding of water quality across regions and enable detailed parameter analysis
- **Trigger**: User navigates to Dashboard page or selects different region from dropdown
- **Progression**: Dashboard loads → displays all regions overview → user selects region → charts update → detailed metrics table shows → user can compare trends
- **Success criteria**: Charts render correctly, region selector updates all visualizations, color coding (green/yellow/red) is clear, data table is readable

### Feature 3: Health Impact Prediction
- **Functionality**: Form accepting water quality parameters (pH, TDS, turbidity, temperature, DO) that predicts potential health risks and recommends solutions
- **Purpose**: Help users understand health implications of water quality and provide actionable treatment recommendations
- **Trigger**: User enters water parameter values and clicks "Predict Impact"
- **Progression**: User on Health page → enters parameters → clicks predict → validation checks → loading animation → results display health risks → solutions shown → WHO standards comparison
- **Success criteria**: Form validation works, predictions are logical based on input ranges, recommendations are relevant, standards are clearly displayed

### Feature 4: Borewell Location Predictor
- **Functionality**: ML-based prediction tool accepting location details (region, soil type, rainfall) to recommend optimal borewell depth, water availability probability, and cost estimation
- **Purpose**: Assist in planning borewell installations with data-driven recommendations
- **Trigger**: User enters location details and clicks "Predict Location"
- **Progression**: User on Borewell page → enters location data → clicks predict → validation → loading animation → displays depth recommendation → shows probability percentage → lists nearby reference borewells → cost estimate
- **Success criteria**: Predictions vary based on inputs, probability percentages are realistic, cost estimates are reasonable, geological data is contextually appropriate

### Feature 5: Home Page Overview
- **Functionality**: Hero section with project introduction, key features showcase, and compelling visual presentation of the system's capabilities
- **Purpose**: Welcome users and clearly communicate the value proposition of the monitoring system
- **Trigger**: User lands on website or clicks home navigation
- **Progression**: Page loads → hero section visible → user scrolls → key features displayed → navigation options clear
- **Success criteria**: Hero is visually appealing, introduction is clear, features are well-organized, CTAs are prominent

## Edge Case Handling
- **Empty Form Submission**: Display inline validation errors with specific guidance on required fields and acceptable value ranges
- **Invalid Parameter Values**: Show warning messages for unrealistic values (e.g., pH > 14 or TDS > 10000) with suggested ranges
- **No Region Selected**: Default to first region in dashboard, ensure dropdown always has a selection
- **Chart Rendering Failures**: Display graceful error message with fallback to data table view
- **Mobile Small Screens**: Collapse navigation to hamburger menu, stack charts vertically, ensure touch targets are adequate
- **Slow Predictions**: Show loading spinner during calculation, disable submit button to prevent double-submission

## Design Direction
The design should evoke trust, clarity, and environmental consciousness - feeling professional yet approachable like a government environmental monitoring portal. The interface should feel clean and scientific with data taking center stage, using water-themed visuals to create emotional connection while maintaining credibility through precise data visualization. Minimal interface serves the content, with generous white space allowing complex data to breathe.

## Color Selection
Complementary color scheme (blue-orange) with blue dominating to represent water and orange accents for warnings/alerts.

- **Primary Color (Deep Ocean Blue)**: `oklch(0.45 0.15 240)` - Main brand color representing clean water, used for headers, primary buttons, and navigation elements. Communicates trust and professionalism.
- **Secondary Colors**: 
  - Light Sky Blue `oklch(0.88 0.08 240)` for cards and subtle backgrounds
  - Teal Accent `oklch(0.65 0.12 200)` for interactive elements and hover states
  - Soft Blue Gray `oklch(0.75 0.02 240)` for muted content
- **Accent Color (Warning Orange)**: `oklch(0.70 0.15 40)` - Used for moderate quality warnings and important CTAs, draws attention without alarming
- **Foreground/Background Pairings**:
  - Background (Pure White `oklch(1 0 0)`): Dark text `oklch(0.20 0 0)` - Ratio 16.1:1 ✓
  - Card (Light Sky `oklch(0.88 0.08 240)`): Dark Blue text `oklch(0.25 0.12 240)` - Ratio 11.3:1 ✓
  - Primary (Deep Ocean `oklch(0.45 0.15 240)`): White text `oklch(1 0 0)` - Ratio 8.2:1 ✓
  - Secondary (Soft Gray `oklch(0.75 0.02 240)`): Dark text `oklch(0.20 0 0)` - Ratio 11.8:1 ✓
  - Accent (Warning Orange `oklch(0.70 0.15 40)`): White text `oklch(1 0 0)` - Ratio 5.1:1 ✓
  - Success (Green `oklch(0.60 0.15 150)`): White text `oklch(1 0 0)` - Ratio 5.8:1 ✓
  - Destructive (Alert Red `oklch(0.55 0.22 25)`): White text `oklch(1 0 0)` - Ratio 6.2:1 ✓
  - Muted (Light Gray `oklch(0.95 0.01 240)`): Medium text `oklch(0.50 0.02 240)` - Ratio 7.5:1 ✓

## Font Selection
Inter for its exceptional clarity in data-heavy interfaces and excellent number rendering, paired with system fonts as fallbacks to ensure fast loading and native feel.

- **Typographic Hierarchy**:
  - H1 (Page Titles): Inter Bold / 48px / -0.02em letter spacing / 1.1 line height
  - H2 (Section Headers): Inter SemiBold / 32px / -0.01em letter spacing / 1.2 line height
  - H3 (Card Titles): Inter SemiBold / 24px / normal letter spacing / 1.3 line height
  - Body (General Content): Inter Regular / 16px / normal letter spacing / 1.6 line height
  - Small (Captions/Labels): Inter Medium / 14px / normal letter spacing / 1.5 line height
  - Data Values: Inter SemiBold / 20px / tabular-nums / 1.4 line height

## Animations
Subtle, purposeful animations that guide attention and provide feedback without creating distraction - feeling responsive and professional like a well-designed SaaS dashboard.

- **Purposeful Meaning**: Page transitions fade smoothly to maintain context, chart elements animate in sequentially to show data relationships, prediction results slide up to create anticipation
- **Hierarchy of Movement**: Navigation state changes are instant (hover), data updates use 300ms transitions, page navigation uses 200ms fades, prediction loading uses continuous spinner, chart animations use staggered 400ms reveals

## Component Selection

- **Components**: 
  - Navigation: Custom header with Button components for nav items, Sheet for mobile menu
  - Dashboard: Card for metric containers, Select for region dropdown, custom Recharts integration for visualizations, Table for data display
  - Forms: Form with Label, Input, Select for prediction tools, Button for submission
  - Feedback: Alert for validation errors, custom loading spinner with animation, Badge for quality indicators
  - Hero: Custom layout with Card elements for feature showcase
  - Footer: Custom component with Separator

- **Customizations**: 
  - Custom Badge variants for water quality levels (good-green, moderate-yellow, poor-red)
  - Custom Card styling with water-themed gradients for hero section
  - Enhanced Table with alternating row colors and hover states
  - Custom chart tooltips matching design system
  - Loading spinner with wave animation pattern

- **States**: 
  - Buttons: Default blue, hover darker blue with lift effect, active pressed state, disabled grayed out
  - Inputs: Default with light border, focus with primary ring and slight scale, error with red border and shake, filled with darker border
  - Cards: Default with subtle shadow, hover with increased shadow and slight lift
  - Navigation: Active page with primary background, hover with secondary background, inactive with transparent background

- **Icon Selection**: 
  - Droplet (water quality indicators)
  - ChartBar, TrendingUp (dashboard metrics)
  - BeakerIcon (chemical parameters)
  - MapPin (location/borewell)
  - Warning, CheckCircle (health alerts)
  - Funnel (water treatment)
  - List, X (menu navigation)

- **Spacing**: 
  - Page containers: px-4 md:px-8 lg:px-16
  - Section gaps: space-y-8 (dashboard), space-y-6 (forms)
  - Card padding: p-6
  - Component gaps: gap-4 (default), gap-6 (sections), gap-2 (inline items)
  - Header/Footer: py-4 px-6

- **Mobile**: 
  - Navigation collapses to Sheet drawer with hamburger icon at <768px
  - Charts stack vertically on mobile with full width
  - Data tables become horizontally scrollable with scroll hints
  - Form inputs expand to full width with increased touch targets (min-h-12)
  - Grid layouts transform from 2-3 columns to single column
  - Footer sections stack vertically
  - Mobile-first approach with progressive enhancement for larger screens
