import { REST, Routes } from 'discord.js';

const commands = [
  {
    name: 'create',
    description: 'Creates a new short URL',
  },
];

const token = process.env.DISCORD_TOKEN;
const applicationId = process.env.DISCORD_CLIENT_ID;

if (!token || !applicationId) {
  throw new Error('DISCORD_TOKEN and DISCORD_CLIENT_ID must be set before registering commands.');
}

const rest = new REST({ version: '10' }).setToken(token);

try {
  console.log('Started refreshing application (/) commands.');

  await rest.put(Routes.applicationCommands(applicationId), { body: commands });

  console.log('Successfully reloaded application (/) commands.');
} catch (error) {
  console.error(error);
}