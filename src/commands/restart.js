const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('restart')
		.setDescription('restarts the bot (DEV COMMAND! GUILD SPECIFIC, ONLY WORKS IF YOU STARTED THE BOT WITH PM2.')
		.addBooleanOption(option =>
			option.setName('ephemeral')
				.setDescription('make the response visible only to you')
				.setRequired(false)),
	async execute(interaction) {
		const ephemeral = interaction.options.getBoolean('ephemeral') || false;
		if (interaction.user.id == process.env.OWNER_USER_ID) {
			await interaction.reply({ content: 'brb', ephemeral });
			process.exit();
		} else {
			await interaction.reply({ content: 'no', ephemeral });
		}
	},
};