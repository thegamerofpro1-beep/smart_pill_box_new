# Smart Pill Box App

## Overview
This is a React Native/Expo mobile application for managing medication schedules and pill reminders. The app has been successfully configured to run in the Replit environment using Expo's web platform.

## Recent Changes
- 2025-09-22: Successfully set up fresh GitHub import in Replit environment
- Installed all npm dependencies and configured development workflow
- Fixed project structure by removing duplicate folders
- Configured Expo web server to run on port 5000 with proper host settings for Replit
- Set up deployment configuration for production builds with serve package
- Added comprehensive .gitignore for Node.js/Expo project

## Project Architecture
- **Frontend**: React Native with Expo framework
- **Navigation**: React Navigation v6 with stack and tab navigators
- **Storage**: AsyncStorage for local data persistence
- **Notifications**: Expo notifications for pill reminders
- **Platform**: Web-compatible via react-native-web

## Key Features
- User onboarding flow
- Dashboard for medication overview
- Schedule management for pills
- Notification system for reminders
- Settings configuration

## Development Setup
- **Framework**: Expo SDK 51
- **Build System**: Metro bundler
- **Package Manager**: npm
- **Development Server**: Runs on port 5000
- **Host Configuration**: Configured for Replit proxy environment

## Deployment
- **Target**: Autoscale deployment for stateless web application
- **Build Command**: `npm run build` (expo export:web)
- **Serve Command**: Static file serving from web-build directory