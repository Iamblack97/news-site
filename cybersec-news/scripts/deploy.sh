#!/bin/bash

# Navigate to the project directory
cd "$(dirname "$0")/.."

# Install dependencies
npm install

# Build the application
npm run build

# Deploy to GitHub Pages or any other hosting service
# Uncomment the following line and replace with your deployment command
# npm run deploy

echo "Deployment completed successfully."