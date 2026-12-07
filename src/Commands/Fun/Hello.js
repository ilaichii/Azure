const Command = require('../../Structures/Command.js');
const Discord = require('discord.js');
const emotes = require('../../config/emotes.json');
const fetch = require('node-fetch');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['hi'],
			description: 'Greets the user',
			category: `[${emotes.fun}] • Fun:`,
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
		.setDescription(`Greetings **__${message.author.username}__**.\n**Here's Some Random Fact:**\n${data.fact}`)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        await message.channel.send({ embeds: [embed] });
	}

};