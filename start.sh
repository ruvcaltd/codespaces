#!/bin/bash

echo "================================"
echo "Calculator App - Quick Start"
echo "================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}Checking prerequisites...${NC}"
echo ""

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓${NC} Node.js $NODE_VERSION installed"
else
    echo "✗ Node.js not found. Please install Node.js 20+"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo -e "${GREEN}✓${NC} npm $NPM_VERSION installed"
else
    echo "✗ npm not found"
    exit 1
fi

# Check .NET
if command -v dotnet &> /dev/null; then
    DOTNET_VERSION=$(dotnet --version)
    echo -e "${GREEN}✓${NC} .NET $DOTNET_VERSION installed"
else
    echo "✗ .NET SDK not found. Please install .NET 10"
    exit 1
fi

echo ""
echo -e "${BLUE}Setup complete! Choose an option:${NC}"
echo ""
echo "1) Run in Development Mode"
echo "2) Build for Production"
echo "3) Run with Docker"
echo "4) View API Documentation"
echo ""
read -p "Enter choice (1-4): " choice

case $choice in
    1)
        echo ""
        echo -e "${BLUE}Starting in Development Mode...${NC}"
        echo ""
        echo "To run locally in development:"
        echo ""
        echo "Terminal 1 - Start the API:"
        echo "  cd CalculatorApi"
        echo "  dotnet run"
        echo ""
        echo "Terminal 2 - Start the Angular App:"
        echo "  cd CalculatorApp"
        echo "  npm start"
        echo ""
        echo "Then open:"
        echo "  Frontend: http://localhost:4200"
        echo "  API: http://localhost:5286"
        ;;
    2)
        echo ""
        echo -e "${BLUE}Building for Production...${NC}"
        echo ""
        
        echo "Building Angular app..."
        cd CalculatorApp
        npm run build
        
        echo ""
        echo "Building .NET API..."
        cd ../CalculatorApi
        dotnet publish -c Release
        
        echo ""
        echo -e "${GREEN}✓ Production build complete!${NC}"
        echo ""
        echo "Outputs:"
        echo "  Frontend: CalculatorApp/dist/CalculatorApp"
        echo "  Backend: CalculatorApi/bin/Release/net10.0/publish"
        ;;
    3)
        echo ""
        echo -e "${BLUE}Checking Docker...${NC}"
        if command -v docker &> /dev/null; then
            echo "Building and running with Docker Compose..."
            docker-compose up --build
        else
            echo "✗ Docker not found. Please install Docker"
            exit 1
        fi
        ;;
    4)
        echo ""
        echo -e "${BLUE}API Documentation:${NC}"
        echo ""
        echo "After running: dotnet run"
        echo "Visit: http://localhost:5286"
        echo ""
        echo "Endpoints:"
        echo ""
        echo "POST /api/calculator/calculate"
        echo "  Request:"
        echo '    {
        echo '      "first": 10,
        echo '      "second": 5,
        echo '      "operation": "add"'
        echo '    }'
        echo "  Response: { \"result\": 15 }"
        echo ""
        echo "Supported operations: add, subtract, multiply, divide"
        ;;
    *)
        echo "Invalid choice"
        exit 1
        ;;
esac

echo ""
