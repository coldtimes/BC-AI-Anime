# Setup Guide for Average Users

This guide will help you get the BC-AI-Anime API up and running in just a few minutes!

## 🎯 Quick Start (Windows)

### Step 1: Install Node.js (if not already installed)

1. Go to [nodejs.org](https://nodejs.org/)
2. Download the **LTS version** (recommended for most users)
3. Run the installer and follow the prompts
4. Restart your computer after installation

### Step 2: Run the Application

1. Navigate to the `BC-AI-Anime` folder
2. **Double-click `start.bat`**
3. Wait for dependencies to install (first time only)
4. The chat interface will start automatically!

That's it! You're ready to chat with the AI.

## 💬 Using the Chat Interface

Once the application starts, you'll see a chat interface:

```
👤 You: Hello!
```

Just type your message and press Enter. The AI will respond in real-time.

To exit, type `exit` or `quit`.

## 🔧 Advanced: Manual Installation

If you prefer to install manually or are on Mac/Linux:

```bash
# Install dependencies
npm install

# Run the chat interface
npm run test

# Or run a quick API test
npm run quick-test
```

## ⚙️ Configuration

The API is pre-configured to use Venice.ai. If you want to change the provider or settings:

1. Open `configService.ts` in a text editor
2. Modify the configuration:

```typescript
this.currentConfig = {
    provider: 'venice',           // Change provider
    apiKey: 'YOUR-API-KEY',      // Your API key
    model: 'zai-org-glm-4.7',    // Change model
    baseURL: 'https://...'       // API endpoint
};
```

### Available Providers

- **venice** - Venice.ai (default)
- **openai** - OpenAI (GPT-4, GPT-3.5)
- **ollama** - Local Ollama instance
- **compatible** - Any OpenAI-compatible API

## 🐛 Troubleshooting

### "Node.js is not installed"
- Download Node.js from [nodejs.org](https://nodejs.org/)
- Make sure to restart your terminal after installation

### "Failed to install dependencies"
- Check your internet connection
- Try running `npm install` manually in the project folder

### "API Error" or "Connection Error"
- Verify your API key is correct
- Check your internet connection
- Make sure the API service is not down
- Try running `npm run quick-test` to diagnose the issue

### The .bat file won't run
- Right-click the file and select "Run as administrator"
- Make sure you're on Windows (use `npm run test` on Mac/Linux)

## 📝 File Structure

```
BC-AI-Anime/
├── start.bat              # 🚀 Double-click to start (Windows)
├── test.ts               # Interactive chat interface
├── quick-test.ts         # Quick API validation test
├── configService.ts      # Configuration management
├── veniceService.ts      # AI API client
├── types.ts              # Type definitions
├── constants.ts          # Default settings
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
└── README.md            # Documentation
```

## 🆘 Getting Help

If you encounter any issues:

1. Run `npm run quick-test` to check if the API is working
2. Check the error messages for clues
3. Verify your Node.js version: `node --version` (should be v18+)
4. Make sure all files are in the same folder

## 🎉 You're All Set!

Enjoy chatting with your AI! The interface supports:
- Real-time streaming responses
- Full conversation history
- Multiple AI providers
- Easy configuration

Happy chatting! 🤖
