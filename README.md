# Task Tracker

A production-quality mobile task management application built with React Native and Expo.

## Overview

Task Tracker is an application designed to help users manage their daily tasks efficiently. It features a clean, modern UI with support for persistent storage, task filtering, and dynamic light/dark theming.

### Key Features

- **Task Management**: Create, view, and toggle completion of tasks.
- **Filtering**: View All, Active, or Completed tasks easily.
- **Persistence**: Tasks are saved locally using AsyncStorage.
- **Theming**: Full support for Light and Dark modes.
- **Design System**: Built with a scalable token-based design system.

## Setup Instructions

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Expo Go app on your mobile device (for testing)

### Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npx expo start
   ```

3. Scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Architecture Explanation

The project follows a modular and scalable architecture:

- **`src/theme/`**: The heart of the application's look and feel. It uses a token-based system (`colors`, `spacing`, `typography`, etc.) and a `ThemeProvider` to provide theme values to components via the `useTheme` hook.
- **`src/hooks/useTasks.ts`**: Encapsulates all business logic related to tasks, including state management, filtering, and calling the storage service.
- **`src/services/storageService.ts`**: Handles safe and persistent storage operations with error handling and JSON serialization.
- **`src/components/`**: Atomic and molecular UI components (e.g., `TaskItem`, `TaskInput`) that are purely presentational and theme-aware.
- **`app/index`**: High-level page components that assemble hooks and UI components.

## Design Decisions

- **StyleSheet API**: Used over external libraries to minimize bundle size and ensure maximum performance and compatibility with React Native's core.
- **Token-Based Styling**: No hardcoded values are used in components. Every spacing, color, and font size comes from the theme tokens, allowing for easy updates and runtime theme switching.
- **Performance**: `FlatList` is used for the task list to ensure smooth scrolling even with a large number of tasks. `React.memo` is applied to `TaskItem` to prevent unnecessary re-renders.
- **Persistence**: `AsyncStorage` was chosen for its simplicity and reliability for local-only data needs.

## TypeScript Standards

- **Strict Mode**: The project is built with strict TypeScript configurations.
- **Interfaces**: All core data structures (like `Task`) and component props are strictly typed.
- **Hooks**: Custom hooks like `useTasks` and `useTheme` are fully typed, providing excellent developer experience and safety.

## What you would improve if you had more time

- **Unit and integrated testing**: If i had additional time I will integrate unit and integration testing for a robust code quality.
