const Command = require("../../Structures/Command");
const { MessageEmbed } = require("discord.js");
const moment = require("moment");
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
    constructor(...args) {
        super(...args, {
            aliases: ['year'],
            description: 'Shows how many days are remaining for New Year!',
            category: `[${emotes.info}] • Information:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, args) {
        const now = new Date();
        const next = new Date(now);
        next.setFullYear(now.getFullYear() + 1);
        next.setHours(0, 0, 0, 0);
        next.setMonth(0, 1);
        const duration = next - now;
        const seconds = Math.floor((duration / 1000) % 60);
        const minutes = Math.floor((duration / 1000 / 60) % 60);
        const hours = Math.floor((duration / (1000 * 60 * 60)) % 24);
        const days = Math.floor(duration / (1000 * 60 * 60 * 24));
        const Gen = [
            `**Upcoming Year:** ${next.getFullYear()}`,
            `**Time Left:** **${days}** Days, **${hours}** Hrs and **${minutes}** Mins.`,
            `**Requested By:** <@${message.author.id}>`
        ].join('\n');

        const embed = new MessageEmbed()
            .setColor("RANDOM")
            .setThumbnail("https://media.giphy.com/media/cjJYjeH8Bq2yOKVk8N/source.gif")
            .addField('New Year!', `${Gen}`)
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            message.channel.send({ embeds: [embed] });

    }
};