const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder({ integration_types: [0,1] })
		.setName('ping')
		.setDescription('replies with Pong!')
		.addBooleanOption(option =>
			option.setName('ephemeral')
				.setDescription('make the result visible only to you')
				.setRequired(false)),
	async execute(interaction) {
		const ephemeral = interaction.options.getBoolean('ephemeral') || false;
		const startTime = Date.now();
		
		const pingembed = new EmbedBuilder()
			.setColor(0xb03000)
			.setTitle(`Pong!`)
			.addFields(
				{name: `${interaction.client.ws.ping} ms`, value: "     "}
			)
		const pingembedsecret = new EmbedBuilder()
			.setColor(0xb03000)
			.setTitle(`Pong!`)
			.addFields(
				{name: "${interaction.client.ws.ping} (you got an easter egg! i love interaction.client.ws.ping ms) ms", value: "     "}
			)
		const randomNumber = Math.floor(Math.random() * 1000) + 1;
		if (randomNumber == 1) {
			await interaction.reply({embeds: [pingembedsecret], ephemeral});
		} else {
			await interaction.reply({embeds: [pingembed], ephemeral});
		}
	},
};