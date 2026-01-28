# BC-AI-Anime API

A simple AI API client that supports multiple AI providers including Venice.ai, OpenAI, Ollama, and other OpenAI-compatible APIs.

## Features

- 🤖 Multi-provider support (Venice.ai, OpenAI, Ollama, and custom providers)
- 💬 Interactive chat interface
- 🌊 Streaming responses for real-time output
- ⚙️ Easy configuration management
- 📦 Simple one-click launcher

## Quick Start for Windows Users

### Prerequisites

- **Node.js** (v18 or higher) - Download from [nodejs.org](https://nodejs.org/)

### Running the Application

1. **Double-click `start.bat`** - That's it!

The launcher will:
- ✓ Check if Node.js is installed
- ✓ Install dependencies automatically (first run only)
- ✓ Start the AI chat interface

## Manual Setup (All Platforms)

### Installation

```bash
npm install
```

### Running the Chat Interface

```bash
npm run test
```

### Building the Project

```bash
npm run build
```

## Configuration

The default configuration is set to use Venice.ai with a pre-configured API key. You can modify the configuration in `configService.ts`:

```typescript
this.currentConfig = {
    provider: 'venice',
    apiKey: 'YOUR-API-KEY-HERE',
    model: 'zai-org-glm-4.7',
    baseURL: 'https://api.venice.ai/api/v1'
};
```

### Supported Providers

1. **Venice.ai** - Default provider
   - Models: `zai-org-glm-4.7`, `llama-3.3-70b`, `llama-3.2-3b`, etc.

2. **OpenAI**
   - Models: `gpt-4o`, `gpt-4o-mini`, `gpt-3.5-turbo`

3. **Ollama (Local)**
   - Models: `llama3`, `mistral`, `gemma`
   - No API key required

4. **Other OpenAI-Compatible APIs**
   - Any API that follows the OpenAI format

## Usage

Once the chat interface starts, you can:

1. Type your message and press Enter
2. The AI will respond in real-time
3. Type `exit` or `quit` to close the application

Example interaction:
```
👤 You: Hello! Can you help me with coding?
🤖 AI: Of course! I'd be happy to help you with coding...
```

## Project Structure

```
├── configService.ts    # Configuration management
├── constants.ts        # Provider definitions and defaults
├── types.ts           # TypeScript type definitions
├── veniceService.ts   # AI API client implementation
├── test.ts           # Interactive chat CLI
├── package.json      # Node.js dependencies
├── tsconfig.json     # TypeScript configuration
├── start.bat         # Windows launcher
└── README.md         # This file
```

## Security Note

⚠️ The API key is currently hardcoded in `configService.ts`. For production use, consider:
- Using environment variables
- Creating a `.env` file (don't commit it!)
- Implementing a secure configuration system

## Troubleshooting

### "Node.js is not installed"
- Download and install Node.js from [nodejs.org](https://nodejs.org/)
- Restart your terminal/command prompt after installation

### "Failed to install dependencies"
- Make sure you have an internet connection
- Try running `npm install` manually in the project directory

### API Errors
- Check that your API key is valid
- Verify the provider's base URL is correct
- Ensure you have internet connectivity

## License

MIT
