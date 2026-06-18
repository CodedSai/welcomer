require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

// Initialize the bot with necessary gateway intents
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers // Crucial for tracking when members join
    ]
});

client.once('ready', () => {
    console.log(`🤖 Logged in as ${client.user.tag}! Ready to send welcome messages.`);
});

client.on('guildMemberAdd', async (member) => {
    const channelId = process.env.WELCOME_CHANNEL_ID;
    const channel = member.guild.channels.cache.get(channelId);

    // Safety check in case the channel ID is misconfigured in Railway variables
    if (!channel) {
        console.error(`[Error] Could not find channel with ID: ${channelId}`);
        return;
    }

    // Grab the live member count from the guild
    const memberCount = member.guild.memberCount;

    // Build the embed matching your structural JSON parameters
    const welcomeEmbed = new EmbedBuilder()
        .setDescription(`➤ Welcome to the server ☭\n\n◟ Check Here <#1516623296165183618> | <#1516819715178237953>\nゝ-# now we have ${memberCount} members!`)
        .setColor(14012624) // Applies your 14012624 decimal color code
        .setFooter({ text: `we are currently ${memberCount} members!` });

    try {
        // Send the fully formatted welcome payload
        await channel.send({
            content: `Welcome ${member} ♰`, // Pings the newly joined user dynamically
            embeds: [welcomeEmbed]
        });
    } catch (error) {
        console.error('Failed to send welcome message:', error);
    }
});

// Login using the token you set up in your Railway variables
client.login(process.env.DISCORD_TOKEN);
