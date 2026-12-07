const { MessageEmbed } = require('discord.js');
const Command = require('../../Structures/Command');
const moment = require('moment');
const { mem, cpu, os } = require('node-os-utils');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Shows Advanced Stats of the Bot',
            category: `[${emotes.dev}] • Developer:`,
            botPerms: ['SEND_MESSAGES'],
            ownerOnly: true
        });
    }

	async run(message) {
        message.channel.sendTyping();

		const d = moment.duration(this.client.uptime);
        const days = (d.days() == 1) ? `${d.days()} Day` : `${d.days()} Days`;
        const hours = (d.hours() == 1) ? `${d.hours()} Hour` : `${d.hours()} Hours`;
        const mins = (d.minutes() == 1) ? `${d.minutes()} Minute` : `${d.minutes()} Minutes`;
        const secs = (d.seconds() == 1) ? `${d.seconds()} Second` : `${d.seconds()} Seconds`;
        const clientStats = [
            `**Name:** ${this.client.user.tag}`,
            `**Invite Me:** **[Here!]()**`,
            `**Developer:** `,
            `**Commands:** ${this.client.commands.size}`,
            `**Servers:** ${this.client.guilds.cache.size}`,
            `**Users:** ${this.client.guilds.cache.reduce((a, b) => a + b.memberCount, 0).toLocaleString()}`,
            `**Channels:** ${this.client.channels.cache.size}`,
            `**Ping:** ${Math.round(this.client.ws.ping)} ms`,
            `**Uptime:** **${days} ${hours} ${mins} and ${secs}**.`
        ].join('\n');
        const { totalMemMb, usedMemMb } = await mem.info();
        const serverStats = [
            `**OS:** ${await os.oos()}`,
            `**CPU:** ${cpu.model()}`,
            `**Cores:** ${cpu.count()}`,
            `**CPU Usage:** ${await cpu.usage()} %`,
            `**RAM:** ${usedMemMb}/${totalMemMb} MB`
        ].join('\n');

        const embed = new MessageEmbed()
        .setTitle('Stats!')
        .setDescription(`Howdy, I am __${this.client.user.username}__ a ${emotes.BOT} developed to help you!\n Below you will find some of my General Information.\n Thank You for using ${this.client.user.username}!`)
        .addField(`${emotes.crown} General`, `${clientStats}`)
        .addField(`${emotes.tick} Advanced`, `${serverStats}`)
        .setColor('2a9d8f')
        .setThumbnail(this.client.user.displayAvatarURL())
        .setTimestamp()
		.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embed] })
}

};