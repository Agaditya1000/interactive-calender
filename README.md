# Premium Interactive Wall Calendar

A polished, responsive React calendar component inspired by physical wall calendars. This project features a 3D page-flip aesthetic, dynamic monthly themes, and a dual-purpose notes system.

## ✨ Key Features

- **Wall Calendar Aesthetic**: Features a spiral binder detail and high-quality hero imagery for each month.
- **Dynamic Themes**: The interface automatically transitions colors and Unsplash background imagery based on the current month (e.g., Winter blues, Autumn oranges).
- **Day Range Selector**: Click and drag (or click twice) to select a start and end date. Features a live hover preview while selecting.
- **Dual Notes System**:
  - **Monthly Notes**: Jot down general plans for the month.
  - **Range Specific Notes**: When a date range is selected, the notes area automatically switches to store notes specifically for that period.
- **3D Transitions**: Smooth 3D rotation animations when navigating between months, mimicking a physical page flip.
- **Holiday Awareness**: Subtle holiday markers on key dates with hover tooltips.
- **Fully Responsive**: Flawless transition from a wide side-by-side desktop layout to a stacked, touch-friendly mobile layout.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd interactive-calendar
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 🛠 Tech Stack

- **React**: Component architecture.
- **Date-fns**: Date manipulation and formatting.
- **Framer Motion**: Complex animations and 3D transitions.
- **Lucide React**: Clean, consistent iconography.
- **Vanilla CSS**: Custom styling with CSS variables for dynamic theming.

## 📝 Design Decisions

- **Color Theory**: Chose a curated HSL palette mapped to months to ensure readability and maintain a premium feel.
- **State Management**: Used localized `localStorage` to ensure persistence without needing a backend.
- **Accessibility**: Implemented semantic HTML, ARIA labels for buttons, and focus states for keyboard navigation.
