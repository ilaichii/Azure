const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['mc'],
			description: 'Displays Member count of the server.',
			category: `[${emotes.info}] • Information:`,
            botPerms: ['SEND_MESSAGES']
		});
	}

	async run(message) {
        const members = message.guild.members.cache;

        const Gen = [
            `${emotes.online} **Online:** ${members.filter(member => member.presence?.status === 'online').size}`,
            `${emotes.idle} **Idle:** ${members.filter(member => member.presence?.status === 'idle').size}`,
            `${emotes.dnd} **Do Not Disturb:** ${members.filter(member => member.presence?.status === 'dnd').size}`
        ].join('\n');

        const embed = new MessageEmbed()
        .setColor('#FF6F91')
        .setAuthor(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
        .setThumbnail(message.guild.iconURL({ dynamic: true }))
        .addField(`${message.guild.name}`, `**Members:** ${message.guild.memberCount}`)
        .addField(`Presence`, `${Gen}`)
        .setTimestamp()
        .setFooter(`Requested By ${message.author.username}`, message.author.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embed] })
    }
}