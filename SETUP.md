# Calculator App

A modern, fullscreen calculator application built with ASP.NET Core Web API (.NET 10) and Angular 20, featuring a clean UI powered by Bootstrap and state management using NgRx Signal Store.

## 🎯 Features

- **Fullscreen Calculator UI** - Large, responsive buttons for easy use
- **Modern Tech Stack**:
  - Backend: ASP.NET Core Web API (.NET 10) with Scalar UI for API documentation
  - Frontend: Angular 20 with standalone components
  - State Management: NgRx Signal Store for reactive state handling
  - Styling: Bootstrap 5 for consistent UI design
- **API Documentation** - Scalar UI available at `/scalar` endpoint
- **CORS Enabled** - Frontend can communicate with backend API
- **Responsive Design** - Works on desktop and mobile devices

## 📋 Project Structure

```
codespaces/
├── CalculatorApi/          # ASP.NET Core Web API
│   ├── Program.cs          # API endpoints and configuration
│   ├── CalculatorApi.csproj
│   ├── Dockerfile
│   └── ...
├── CalculatorApp/          # Angular 20 Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── calculator.component.ts      # Main calculator component
│   │   │   ├── calculator.component.html    # Calculator template
│   │   │   ├── calculator.component.css     # Calculator styles
│   │   │   ├── services/
│   │   │   │   └── calculator.service.ts    # API communication
│   │   │   ├── store/
│   │   │   │   └── calculator.store.ts      # NgRx Signal Store
│   │   │   └── app.ts                       # Root component
│   │   └── ...
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── ...
├── docker-compose.yml      # Docker Compose configuration
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- .NET 10 SDK
- Docker and Docker Compose (for containerized deployment)

### Local Development

#### 1. Start the API

```bash
cd CalculatorApi
dotnet restore
dotnet run
```

The API will be available at `https://localhost:7093`
API documentation (Scalar UI) available at `https://localhost:7093/scalar`

#### 2. Start the Angular App

In a new terminal:

```bash
cd CalculatorApp
npm install
npm start
```

The app will be available at `http://localhost:4200`

### Docker Deployment

Build and run the entire application using Docker Compose:

```bash
docker-compose up --build
```

- API: `https://localhost:7093`
- Frontend App: `http://localhost:80`
- Scalar UI: `https://localhost:7093/scalar`

## 🧮 Calculator Operations

The calculator supports:
- **Addition** (+)
- **Subtraction** (−)
- **Multiplication** (×)
- **Division** (÷)
- **Decimal Numbers** (.)
- **Clear** (C) - Reset calculator
- **Backspace** (←) - Remove last digit

## 🔧 API Endpoints

### Calculate Endpoint

**POST** `/api/calculator/calculate`

Request body:
```json
{
  "first": 10,
  "second": 5,
  "operation": "+"
}
```

Supported operations: `"add"`, `"subtract"`, `"multiply"`, `"divide"`

Response:
```json
{
  "result": 15
}
```

Error response:
```json
{
  "error": "Division by zero"
}
```

## 🎨 State Management with NgRx Signal Store

The calculator uses NgRx Signal Store for state management with the following features:

- **Display State** - Current display value
- **Calculator State** - First value, operation, waiting status
- **Methods** - inputDigit, inputDecimal, performOperation, equals, clear, backspace
- **Computed Signals** - displayValue and resultValue for reactive updates

## 🛠️ Development

### Build Production Bundles

**Frontend:**
```bash
cd CalculatorApp
npm run build
```

Output: `CalculatorApp/dist/CalculatorApp`

**Backend:**
```bash
cd CalculatorApi
dotnet build -c Release
dotnet publish -c Release
```

Output: `CalculatorApi/bin/Release/net10.0/publish`

## 📱 Responsive Design

The calculator is fully responsive with breakpoints for:
- Desktop (1024px+) - Large buttons and display
- Tablet (480px - 1023px) - Medium buttons
- Mobile (< 480px) - Optimized for small screens

## 🔒 CORS Configuration

The API is configured to accept requests from any origin. For production, update the CORS policy in `CalculatorApi/Program.cs`:

```csharp
options.AddPolicy("AllowAngularApp", policy =>
{
    policy.WithOrigins("https://yourdomain.com")
          .AllowAnyMethod()
          .AllowAnyHeader();
});
```

## 📚 API Testing

Use the Scalar UI to test the API:

1. Navigate to `https://localhost:7093/scalar`
2. Select the POST `/api/calculator/calculate` endpoint
3. Enter request parameters
4. Click "Send" to test

## 🐛 Troubleshooting

### CORS Issues
Ensure the API CORS policy is configured correctly and that the frontend is making requests to the correct API URL.

### SSL Certificate Warnings
For local development with HTTPS, install the .NET development certificate:
```bash
dotnet dev-certs https --trust
```

### Build Failures
Clear build artifacts and rebuild:
```bash
# Frontend
cd CalculatorApp
rm -rf dist node_modules
npm install
npm run build

# Backend
cd CalculatorApi
dotnet clean
dotnet build
```

## 📝 License

See LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please ensure code follows the project's style guidelines and includes appropriate tests.
