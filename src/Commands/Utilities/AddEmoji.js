const Command = require('../../Structures/Command');
const { MessageEmbed, Util } = require('discord.js');
const moment = require('moment');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['em'],
			description: 'Creates custom emoji. [Nitro Required]',
            category: '[📣] • Utilities:',
            userPerms: 'MANAGE_EMOJIS_AND_STICKERS',
            botPerms: ['SEND_MESSAGES', 'MANAGE_EMOJIS_AND_STICKERS']
        });
	}

    async run(message, args) {
        const emoji = args.slice(0).join(" , ");
        const errembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` No Emoji Specified!`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (!emoji) return message.channel.send({ embeds: [errembed] });

        const prcembed = new MessageEmbed()
        .setTitle(`Checking Emoji Details. . .`)
        .setColor('#6897AF')
        
        let Msg = await message.channel.send({ embeds: [prcembed] });

        await Msg.delete();

        for (const rawEmoji of args) {
            const parsedEmoji = Util.parseEmoji(rawEmoji);

            if (parsedEmoji.id) {
                const extension = parsedEmoji.animated ? ".gif" : ".png";
                const url = `https://cdn.discordapp.com/emojis/${parsedEmoji.id +
            extension}`;
        try {
            await message.guild.emojis.create(url, parsedEmoji.name)
            .then((emoji) => {
                const EmE = [
                    `**Name:** \`${`${emoji.name}`}\``,
                    `**Preview:** ${emoji}`,
                    `**Link:** [${emoji.name}](${url})`,
                    `**Created By:** <@${message.author.id}>`,
                    `**Time Created:** ${moment(message.createdTimestamp).format('lll')}`
                ].join('\n')

                const Added = new MessageEmbed()
                .setColor('#21E79C')
                .setTitle('SUCCESS!')
                .addField('Custom Emoji Added', `${EmE}`)
                .setTimestamp()
                .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
                message.channel.send({ embeds: [Added] })
                })
        } catch (e) {
            const errorembed = new MessageEmbed()
                .setTitle('Error!')
                .setColor('#FFCC00')
                .setDescription('\`🛑\` An Unknown Error Occured.')
                .addField('Common Reason(s)', '\`\`\`• The Server has reached maximum emojis limit.\n• I don\'t have correct Permissions.\n• The Emoji is Invalid / Too Big.\`\`\`', false)
                .addField('Error', `\`\`\`${e.message}\`\`\``, false)
                .setTimestamp()
                .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
                message.channel.send({ embeds: [errorembed] })
        }
            }
        }
    }
}