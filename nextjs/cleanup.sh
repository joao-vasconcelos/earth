#!/bin/sh

echo "Starting cleanup..."

find . -type d \( -name "node_modules" -o -name ".next" -o -name "out" -o -name "dist" -o -name ".turbo" \) -prune -exec rm -rf {} +

echo "Cleanup complete!"