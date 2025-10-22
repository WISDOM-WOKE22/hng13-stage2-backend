# String Analyzer Service

A RESTful API service built with NestJS that analyzes strings and stores their computed properties. This service provides comprehensive string analysis including palindrome detection, character frequency mapping, and advanced filtering capabilities.

## 🚀 Features

- **String Analysis**: Computes length, palindrome status, unique characters, word count, SHA-256 hash, and character frequency mapping
- **Advanced Filtering**: Support for standard filters and natural language queries
- **In-Memory Storage**: Fast string storage and retrieval
- **Comprehensive API**: 5 endpoints covering all CRUD operations
- **Input Validation**: Robust request validation and error handling

## 📋 API Endpoints

### 1. Create/Analyze String
```http
POST /strings
Content-Type: application/json

{
  "value": "string to analyze"
}
```

### 2. Get Specific String
```http
GET /strings/{string_value}
```

### 3. Get All Strings with Filtering
```http
GET /strings?is_palindrome=true&min_length=5&max_length=20&word_count=2&contains_character=a
```

### 4. Natural Language Filtering
```http
GET /strings/filter-by-natural-language?query=all%20single%20word%20palindromic%20strings
```

### 5. Delete String
```http
DELETE /strings/{string_value}
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
```bash
git clone <your-github-repo-url>
cd project-name
```

2. **Install dependencies**
```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install
```

3. **Start the development server**
```bash
# Using pnpm
pnpm run start:dev

# Or using npm
npm run start:dev
```

The server will start on `http://localhost:3000`

## 📦 Dependencies

### Production Dependencies
- `@nestjs/common` - NestJS core functionality
- `@nestjs/core` - NestJS application core
- `@nestjs/platform-express` - Express adapter for NestJS
- `class-transformer` - Object transformation utilities
- `class-validator` - Validation decorators
- `reflect-metadata` - Metadata reflection API
- `rxjs` - Reactive programming library

### Development Dependencies
- `@nestjs/cli` - NestJS command line interface
- `@nestjs/testing` - Testing utilities
- `@types/express` - TypeScript definitions for Express
- `@types/jest` - TypeScript definitions for Jest
- `@types/node` - TypeScript definitions for Node.js
- `eslint` - Code linting
- `jest` - Testing framework
- `prettier` - Code formatting
- `typescript` - TypeScript compiler

## 🔧 Environment Variables

No environment variables are required for basic operation. The application uses:
- **Default Port**: 3000
- **Storage**: In-memory (no database required)

To use a custom port, set the `PORT` environment variable:
```bash
PORT=8080 pnpm run start:dev
```

## 🧪 Testing the API

### 1. Create a String
```bash
curl -X POST http://localhost:3000/strings \
  -H "Content-Type: application/json" \
  -d '{"value": "hello world"}'
```

**Expected Response:**
```json
{
  "id": "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9",
  "value": "hello world",
  "properties": {
    "length": 11,
    "is_palindrome": false,
    "unique_characters": 8,
    "word_count": 2,
    "sha256_hash": "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9",
    "character_frequency_map": {
      "h": 1, "e": 1, "l": 3, "o": 2, " ": 1, "w": 1, "r": 1, "d": 1
    }
  },
  "created_at": "2025-10-22T21:43:56.053Z"
}
```

### 2. Get All Strings
```bash
curl -X GET http://localhost:3000/strings
```

### 3. Filter by Palindrome
```bash
curl -X GET "http://localhost:3000/strings?is_palindrome=true"
```

### 4. Natural Language Query
```bash
curl -X GET "http://localhost:3000/strings/filter-by-natural-language?query=palindromic%20strings"
```

### 5. Delete String
```bash
curl -X DELETE "http://localhost:3000/strings/hello%20world"
```

## 📊 Response Format

### String Properties
Each analyzed string includes:
- `length`: Number of characters
- `is_palindrome`: Boolean (case-insensitive)
- `unique_characters`: Count of distinct characters
- `word_count`: Number of words separated by whitespace
- `sha256_hash`: SHA-256 hash for unique identification
- `character_frequency_map`: Object mapping characters to occurrence counts

### Error Responses
- `400 Bad Request`: Invalid request body or missing "value" field
- `404 Not Found`: String does not exist in the system
- `409 Conflict`: String already exists in the system
- `422 Unprocessable Entity`: Invalid data type or conflicting filters

## 🔍 Natural Language Queries

The service supports natural language filtering with queries like:
- "palindromic strings" → `is_palindrome: true`
- "strings longer than 5" → `min_length: 6`
- "single word strings" → `word_count: 1`
- "strings containing the letter a" → `contains_character: "a"`

## 🚀 Available Scripts

```bash
# Development
pnpm run start:dev          # Start with hot reload
pnpm run start             # Start production build
pnpm run start:debug      # Start with debugging

# Building
pnpm run build            # Build the application
pnpm run start:prod       # Start production server

# Testing
pnpm run test             # Run unit tests
pnpm run test:watch       # Run tests in watch mode
pnpm run test:cov         # Run tests with coverage
pnpm run test:e2e         # Run end-to-end tests

# Code Quality
pnpm run lint             # Run ESLint
pnpm run format           # Format code with Prettier
```

## 🏗️ Project Structure

```
src/
├── controllers/
│   └── strings.controller.ts      # API endpoints
├── dto/
│   ├── create-string.dto.ts       # Request DTOs
│   ├── string-properties.dto.ts   # Properties interface
│   ├── string-response.dto.ts     # Response DTOs
│   └── filter-*.dto.ts            # Filter DTOs
├── services/
│   ├── string-analysis.service.ts # String analysis logic
│   ├── string-storage.service.ts  # In-memory storage
│   └── natural-language-parser.service.ts # Query parsing
├── app.module.ts                   # Main application module
└── main.ts                        # Application entry point
```

## 🧪 Testing

Run the test suite:
```bash
# Unit tests
pnpm run test

# End-to-end tests
pnpm run test:e2e

# Test coverage
pnpm run test:cov
```

## 📝 License

This project is licensed under the UNLICENSED license.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📞 Support

For questions or issues, please open an issue in the GitHub repository.