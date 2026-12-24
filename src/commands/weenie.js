const { SlashCommandBuilder } = require('discord.js');
const { AttachmentBuilder } = require('discord.js');

const file = new AttachmentBuilder('images/weenie.gif');
module.exports = {
	cooldown: 5,
	data: new SlashCommandBuilder({ integration_types: [0,1] })
		.setName('weenie')
		.setDescription('send a weenie in chat')
		.addBooleanOption(option =>
			option.setName('ephemeral')
				.setDescription('make the response visible only to you')
				.setRequired(false)),
	async execute(interaction) {
		const ephemeral = interaction.options.getBoolean('ephemeral') || false;
		await interaction.reply({ files: [file], ephemeral });
	},
};