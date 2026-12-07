const { MessageEmbed } = require('discord.js');
const Command = require('../../Structures/Command');
const emotes = require('../../config/emotes.json');
const moment = require('moment');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['info', 'bot'],
			description: 'Displays bot information.',
			category: `[${emotes.info}] • Information:`,
			usage: '\`[command]\`',
            botPerms: ['SEND_MESSAGES']
		});
	}

	async run(message) {
		const InviteLink = '';
		const d = moment.duration(this.client.uptime);
        const days = (d.days() == 1) ? `${d.days()} Day` : `${d.days()} Days`;
        const hours = (d.hours() == 1) ? `${d.hours()} Hour` : `${d.hours()} Hours`;
        const mins = (d.minutes() == 1) ? `${d.minutes()} Minute` : `${d.minutes()} Minutes`;
        const secs = (d.seconds() == 1) ? `${d.seconds()} Second` : `${d.seconds()} Seconds`;
		const Gen = [
			`**Name:** ${this.client.user.tag}`,
			`**Invite Me:** **[Here](${InviteLink})**`,
			`**Server Prefix:** \`${this.client.prefix}\``,
			`**Servers:** ${this.client.guilds.cache.size.toLocaleString()}`,
			`**Users:** ${this.client.guilds.cache.reduce((a, b) => a + b.memberCount, 0).toLocaleString()}`,
			`**Uptime:** **${days} ${hours} ${mins} and ${secs}**.`
		].join('\n');
		
		const embed = new MessageEmbed()
            .setThumbnail(this.client.user.displayAvatarURL())
            .setAuthor(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
            .setColor('2a9d8f')
            .setDescription(`Howdy, I am __${this.client.user.username}__ a ${emotes.BOT} developed to help you!\n Below you will find some of my General Information.\n Thank You for using ${this.client.user.username}!`)
			.addField(`${emotes.crown} General`, `${Gen}`
			)
            .setTimestamp()
            .setFooter(`Requested by ${message.author.username}`, message.author.displayAvatarURL({ dynamic: true }))

		message.channel.send({ embeds: [embed] });
	}

};