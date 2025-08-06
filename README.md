# Tic Tac Toe Mobile App

A beautiful, responsive tic-tac-toe game built with React, TypeScript, and Tailwind CSS. Perfect for mobile devices with a modern, glassmorphism design.

## Features

- 🎮 **Complete Game Logic**: Full tic-tac-toe gameplay with win detection
- 📱 **Mobile-First Design**: Optimized for touch devices with responsive layout
- 🎨 **Beautiful UI**: Modern glassmorphism design with gradients and animations
- 📊 **Score Tracking**: Keep track of wins for both players
- 🔄 **Game Controls**: New game and reset score functionality
- ✨ **Visual Feedback**: Hover effects, animations, and winning highlight
- 🎯 **Accessibility**: Clear visual indicators and intuitive controls

## Game Features

- **Turn-based gameplay** with X and O players
- **Win detection** for rows, columns, and diagonals
- **Draw detection** when no winner is possible
- **Score tracking** that persists during the session
- **Visual highlighting** of winning combinations
- **Responsive design** that works on all screen sizes

## Technologies Used

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Icons** for game symbols
- **Vite** for fast development and building

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

Build the app for production:
```bash
npm run build
```

### Preview Production Build

Preview the production build:
```bash
npm run preview
```

## How to Play

1. **Start**: The game begins with Player X
2. **Take Turns**: Players take turns placing their symbol (X or O) on the board
3. **Win**: Get three of your symbols in a row (horizontally, vertically, or diagonally)
4. **New Game**: Click "New Game" to start a fresh round
5. **Reset Score**: Click "Reset Score" to clear the scoreboard

## Mobile Optimization

- **Touch-friendly**: Large buttons and clear touch targets
- **Responsive layout**: Adapts to different screen sizes
- **Smooth animations**: Enhanced user experience on mobile devices
- **Optimized performance**: Fast loading and smooth gameplay

## Project Structure

```
src/
├── App.tsx              # Main app component with routing
├── pages/
│   └── Home.tsx        # Tic-tac-toe game component
├── main.tsx            # App entry point
└── index.css           # Global styles with Tailwind
```

## Customization

The game is easily customizable:

- **Colors**: Modify the gradient classes in the JSX
- **Animations**: Adjust the transition and transform classes
- **Layout**: Change the grid and spacing classes
- **Icons**: Replace React Icons with custom SVGs

## License

This project is open source and available under the MIT License.
