const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { checkUserAllowsPings } = require('../modules/db.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('nuke')
    .setDescription('nuke someone because your funny')
    .addUserOption(option =>
      option.setName('target')
        .setDescription('the user to nuke')
        .setRequired(true))
    .addBooleanOption(option =>
      option.setName('ephemeral')
        .setDescription('make the response visible only to you')
        .setRequired(false)),
  async execute(interaction) {
    const ephemeral = interaction.options.getBoolean('ephemeral') || false;
    const target = interaction.options.getUser('target');
    const allowsPings = await checkUserAllowsPings(target.id);
    const targetDisplay = allowsPings ? `${target}` : target.username;
    await interaction.reply({ content: `${targetDisplay} prepare to get nuked`, ephemeral });
    setTimeout(async function(){
        await interaction.followUp({ content: '3', ephemeral });
    }, 2000);
    setTimeout(async function(){
        await interaction.followUp({ content: '2', ephemeral });
    }, 2000);
    setTimeout(async function(){
        await interaction.followUp({ content: '1', ephemeral });
    }, 2000);
    setTimeout(async function(){
        await interaction.followUp({ content: '# yeah your done for 💥💥💥💥💥💥💥💥', ephemeral });
    }, 2000);
  },
};
