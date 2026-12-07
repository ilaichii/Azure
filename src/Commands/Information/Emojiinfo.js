const Command = require("../../Structures/Command");
const { MessageEmbed } = require("discord.js");
const moment = require('moment');
const { EMSGSIZE } = require('constants');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

    constructor(...args) {
    super(...args, {
    aliases: ["ei"],
    description: 'Displays information about the specific emoji.',
    category: `[${emotes.info}] • Information:`,
    usage: '<emoji>',
    botPerms: ['SEND_MESSAGES'],
    guildOnly: true,
    args: true
    });
}

    async run(message, [emote]) {
        const regex = emote.replace(/^<a?:\w+:(\d+)>$/, '$1');

        const emoji = message.guild.emojis.cache.find((emj) => emj.name === emote || emj.id === regex);
        
        const errembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Please specify valid Emoji from \`${message.guild.name}\``)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        
        if (!emoji) return message.channel.send({ embeds: [errembed] });

        const prcembed = new MessageEmbed()
        .setTitle(`Fetching Emoji Information. . .`)
        .setColor('BLUE')

        let Msg = await message.channel.send({ embeds: [prcembed] })//.then(r => r.delete({ timeout: 600 }))

        const authorFetch = await emoji.fetchAuthor();
        const checkOrCross = (bool) => bool ? `${emotes.check}` : `${emotes.cross}`;

        await Msg.delete();

        const Gen = [
            `**Name:** ${emoji.name}`,
            `**ID:** ${emoji.id}`,
            `**Link:** [${emoji.name.toLowerCase()}](${emoji.url})`,
            `**Author:** <@${authorFetch.id}>`,
            `**Author ID:** ||${authorFetch.id}||`,
            `**Time Created:** ${moment(emoji.createdTimestamp).format('L')} (${moment(emoji.createdTimestamp).fromNow()})`
        ].join('\n');
        const Stats = [
            `**Animated:** ${checkOrCross(emoji.animated)}`,
            `**Deletable:** ${checkOrCross(emoji.deletable)}`
        ].join('/n');

        const embed = new MessageEmbed()
            .setTitle(`Emoji Information`)
            .setColor('#FF5686')
		    .setThumbnail(emoji.url)
		    .addField(`${emotes.crown} General`, `${Gen}`
            )
		    .addField(`${emotes.tick} Statistics`, `${Stats}`
		)
		    .setTimestamp()
		    .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
	        message.channel.send({ embeds: [embed] });
    }

};