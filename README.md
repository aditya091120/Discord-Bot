# Discord Bot

## Setup

Use Node.js and install dependencies with `npm install`. Set these environment
variables in your shell:

- `DISCORD_TOKEN`: a bot token from the Discord Developer Portal
- `DISCORD_CLIENT_ID`: the application's client ID (needed only to register slash commands)

In PowerShell, for example:

```powershell
$env:DISCORD_TOKEN = "your-new-bot-token"
$env:DISCORD_CLIENT_ID = "your-application-id"
```

Start the bot with `npm start`. Register its slash commands with
`npm run register-commands`.

Never commit bot tokens or share them in chat. If a token has been exposed,
reset it in the Discord Developer Portal before using the bot.
