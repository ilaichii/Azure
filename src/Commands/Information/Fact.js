const Command = require('../../Structures/Command.js');
const Discord = require('discord.js');
const emotes = require('../../config/emotes.json');
const fetch = require('node-fetch');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Shows random fact.',
			category: `[${emotes.info}] • Information:`,
            botPerms: ['SEND_MESSAGES']
		});
	}

	// eslint-disable-next-line no-unused-vars
	async run(message) {
		const data = await fetch(
            "https://nekos.life/api/v2/fact"
        ).then((res) => res.json())

		const embed = new Discord.MessageEmbed()
		.setColor('BLUE')
        .setTitle('🔎 Random Facts')
		.setDescription(`**${data.fact}**`)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        await message.channel.send({ embeds: [embed] });
	}

};