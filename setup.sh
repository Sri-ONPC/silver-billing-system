#!/bin/bash

# Archana Jewel Palace - GitHub Setup Script
# This script prepares the React + Node.js POS system for GitHub deployment

echo "🚀 Starting GitHub setup for Archana Jewel Palace POS System"
echo "============================================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Step 1: Clean up sensitive files and remove from git tracking
echo ""
print_info "Step 1: Cleaning up sensitive files..."
if [ -f "backend/.env" ]; then
    print_warning "Removing .env from git tracking (keeping local copy)..."
    git rm --cached backend/.env 2>/dev/null || true
fi

# Step 2: Remove unnecessary files and folders
echo ""
print_info "Step 2: Removing unnecessary files and folders..."
print_status "Removing node_modules..."
rm -rf node_modules/
rm -rf backend/node_modules/

print_status "Removing build folders..."
rm -rf build/

print_status "Removing temporary files..."
rm -f clear_data.sql
rm -f COMPLETION_REPORT.md
rm -f SYSTEM_STATUS.md

# Step 3: Ensure .env files are properly ignored
echo ""
print_info "Step 3: Ensuring .env files are ignored..."
if ! grep -q "^\.env$" .gitignore; then
    echo ".env" >> .gitignore
    print_status "Added .env to .gitignore"
fi

if ! grep -q "^backend/\.env$" .gitignore; then
    echo "backend/.env" >> .gitignore
    print_status "Added backend/.env to .gitignore"
fi

# Step 4: Initialize git if not already done
echo ""
print_info "Step 4: Initializing git repository..."
if [ ! -d ".git" ]; then
    git init
    print_status "Git repository initialized"
else
    print_status "Git repository already exists"
fi

# Step 5: Add all files to git
echo ""
print_info "Step 5: Adding files to git..."
git add .

# Step 6: Create initial commit
echo ""
print_info "Step 6: Creating initial commit..."
git commit -m "Initial commit: Archana Jewel Palace POS System

- React frontend with TypeScript
- Node.js/Express backend
- MySQL database integration
- Real-time silver rate pricing
- Admin dashboard with sales reports
- POS billing interface for jewelry shop

Features:
- Product management
- Invoice generation
- Sales analytics (daily/weekly/monthly)
- Customer management
- Real-time pricing calculations"

print_status "Initial commit created"

# Step 7: Instructions for GitHub setup
echo ""
print_info "Step 7: GitHub Repository Setup"
echo ""
echo "To connect to GitHub, run these commands:"
echo ""
echo "1. Create a new repository on GitHub.com"
echo "2. Copy the repository URL"
echo "3. Run these commands:"
echo ""
echo "   git remote add origin YOUR_REPOSITORY_URL"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "Example:"
echo "   git remote add origin https://github.com/yourusername/archana-jewel-palace-pos.git"
echo "   git branch -M main"
echo "   git push -u origin main"

# Step 8: Final status
echo ""
print_status "GitHub setup completed successfully!"
echo ""
print_info "Summary:"
echo "✅ Sensitive files removed from tracking"
echo "✅ .gitignore updated with proper exclusions"
echo "✅ Unnecessary files cleaned up"
echo "✅ Git repository initialized"
echo "✅ Initial commit created"
echo "✅ Ready for GitHub push"
echo ""
print_warning "Next steps:"
echo "1. Create a GitHub repository"
echo "2. Run the git remote commands shown above"
echo "3. Push your code to GitHub"
echo ""
print_info "Your project is now ready for safe GitHub deployment! 🎉"