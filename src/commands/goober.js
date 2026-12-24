const { SlashCommandBuilder, EmbedBuilder, AttachmentBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('goober')
		.setDescription('send a picture of goober the cat!')
		.addBooleanOption(option =>
			option.setName('ephemeral')
				.setDescription('make the picture visible only to you')
				.setRequired(false)),
	async execute(interaction) {
		const ephemeral = interaction.options.getBoolean('ephemeral') || false;
		await interaction.deferReply({ ephemeral });

		try {
			const res = await fetch('https://api.garythe.cat/goober', {
				method: 'GET',
				headers: { 'Content-Type': 'application/json' }
			});

			const gary = await res.json();

			const imageRes = await fetch(gary.url);
			if (!imageRes.ok) throw new Error(`goober image fetch failed: ${imageRes.status}`);

			const buffer = typeof imageRes.arrayBuffer === 'function'
				? Buffer.from(await imageRes.arrayBuffer())
				: await imageRes.buffer();
			const contentType = (imageRes.headers.get('content-type') || 'image/jpeg').split(';')[0].trim();
			const extensions = { 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png', 'image/gif': 'gif', 'image/webp': 'webp' };
			const filename = `goober-${gary.number}.${extensions[contentType] || 'jpg'}`;
			const attachment = new AttachmentBuilder(buffer, { name: filename });

			const embed = new EmbedBuilder()
				.setTitle(`goober #${gary.number}`)
				.setImage(`attachment://${filename}`)
				.setColor(0xb03000)
				.setFooter({ text: 'powered by garythe.cat API' });

			await interaction.editReply({ embeds: [embed], files: [attachment] });
		} catch (err) {
			console.error(err);
			await interaction.editReply('failed to fetch a goober...');
		}
	},
};
