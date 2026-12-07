const { MessageEmbed } = require('discord.js');
const Command = require('../../Structures/Command');
const { stripIndent } = require('common-tags');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['ms'],
			description: 'Shows the latency of the bot',
			category: '[📣] • Utilities:',
            botPerms: ['SEND_MESSAGES'],
			usage: '\`[command]\`'
		});
	}

	async run(message) {
		const prcembed = new MessageEmbed()
        .setTitle(`Fetching Ping from the API. . .`)
        .setColor('#6897AF')
        
		let msg = await message.channel.send({ embeds: [prcembed] });

		await msg.delete();

		const latency = msg.createdTimestamp - message.createdTimestamp;

		const pingf = [
			`**API Ping:** \`${Math.round(this.client.ws.ping)} ms\``,
			`**Bot Ping:** \`${latency} ms\``
		].join('\n')

		const embed = new MessageEmbed()
			.setColor("RANDOM")
            .addField('Pong :ping_pong:', `${pingf}`)
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            message.channel.send({ embeds: [embed] });
	}
};