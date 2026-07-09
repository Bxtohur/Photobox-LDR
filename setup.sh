#!/bin/bash

echo "🎭 Photobox - Quick Start Script"
echo "=================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 18+"
    exit 1
fi

echo "✓ Node.js $(node --version)"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install npm"
    exit 1
fi

echo "✓ npm $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ npm install failed"
    exit 1
fi

echo "✓ Dependencies installed"
echo ""

# Build
echo "🔨 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✓ Build successful"
echo ""

# Summary
echo "=================================="
echo "✅ Photobox is ready!"
echo "=================================="
echo ""
echo "Available commands:"
echo "  npm run dev     - Start development server"
echo "  npm run build   - Build for production"
echo "  npm start       - Start production server"
echo "  npm run lint    - Run linter"
echo ""
echo "Next steps:"
echo "  1. npm run dev"
echo "  2. Open http://localhost:3000"
echo "  3. Login with password: photobox2024"
echo ""
echo "Documentation:"
echo "  - README.md        → Overview & features"
echo "  - TESTING.md       → Testing guide"
echo "  - ARCHITECTURE.md  → Technical design"
echo "  - DEPLOYMENT.md    → Deploy to Vercel"
echo ""
