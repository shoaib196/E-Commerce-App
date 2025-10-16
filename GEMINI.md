# GEMINI.md

## Project Overview

This is a React Native e-commerce application for iOS and Android. The application is built with TypeScript and uses React Navigation for screen transitions. The app currently has a splash screen, a login screen, and a forgot password flow.

**Key Technologies:**

*   React Native
*   TypeScript
*   React Navigation
*   Jest for testing
*   ESLint for linting
*   Prettier for code formatting

**Architecture:**

The application follows a standard React Native project structure. The main entry point is `App.tsx`, which sets up the navigation container. The navigation logic is centralized in `scr/navigation/index.tsx`, which defines a stack navigator for the different screens of the application. Screens are organized in the `scr/screens` directory.

## Building and Running

### Prerequisites

Make sure you have completed the [React Native development environment setup](https://reactnative.dev/docs/set-up-your-environment) guide.

### Running the application

1.  **Start Metro Bundler:**

    ```sh
    npm start
    ```

2.  **Run on iOS or Android:**

    ```sh
    # iOS
    npm run ios

    # Android
    npm run android
    ```

### Running Tests

To run the test suite, use the following command:

```sh
npm run test
```

### Linting

To check the code for linting errors, run:

```sh
npm run lint
```

## Development Conventions

*   **TypeScript:** The project is written in TypeScript. All new code should be written in TypeScript.
*   **Navigation:** Screen navigation is handled by `react-navigation`. The navigation stack is defined in `scr/navigation/index.tsx`. Navigation-related types are stored in `scr/navigation/types.ts`.
*   **Styling:** Styles are written using `StyleSheet.create` from `react-native`.
*   **Linting & Formatting:** The project uses ESLint and Prettier to enforce a consistent code style. It is recommended to set up your editor to format on save.