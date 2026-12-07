const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

    constructor(...args) {
        super(...args, {
            aliases: ['servermute'],
            description: 'Locks the whole Server (Disable Send Messages for everyone)',
            category: `[${emotes.tools}] • Moderation:`,
            usage: '<-On> / <-Off>',
            guildOnly: true,
            userPerms: ['ADMINISTRATOR'],
            botPerms: ['SEND_MESSAGES', 'MANAGE_CHANNELS']
        })
    }

    async run(message, args) {
        const ic = message.guild.me;

        if (args[0] === '-on') {
            const channels = message.guild.channels.cache.filter(ch => ch.type !== 'category');
            channels.forEach(channel => {
                channel.permissionOverwrites.edit(ic, {
                    SEND_MESSAGES: true
                })
                channel.permissionOverwrites.edit(message.guild.roles.everyone, {
                    SEND_MESSAGES: false
                })
            })
            const checkembed = new MessageEmbed()
            .setTitle('Server Locked!')
		    .setColor('GREEN')
		    .setDescription(`**Target:** Server\n**State:** Locked\n**Issued By:** ${message.author.username}`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            return message.channel.send({ embeds: [checkembed] })

        } else if (args[0] === '-off') {
            const channels = message.guild.channels.cache.filter(ch => ch.type !== 'category');
            channels.forEach(channel => {
                channel.permissionOverwrites.edit(message.guild.roles.everyone, {
                    SEND_MESSAGES: null
                })
                channel.permissionOverwrites.get(ic.id).delete()
            })
            const checkembed = new MessageEmbed()
            .setTitle('Server Unlocked!')
		    .setColor('GREEN')
		    .setDescription(`**Target:** Server\n**State:** Unlocked\n**Issued By:** ${message.author.username}`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            return message.channel.send({ embeds: [checkembed] })

        } else if (args[0] !== ['-on', '-off']) {
            const Usageembed = new MessageEmbed()
                .setTitle('Usage')
                .setColor('RANDOM')
                .setDescription('Please use \`command\` [\'-on\' | \'-off\'].')
                .setTimestamp()
                .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
                message.channel.send({ embeds: [Usageembed] })
        }
    }
}