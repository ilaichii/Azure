const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

    constructor(...args) {
        super(...args, {
            aliases: ['lockdown'],
            description: 'Locks the messaged channel. (Disable Send Messages for everyone)',
            category: `[${emotes.tools}] • Moderation:`,
            usage: '<-On> / <-Off>',
            guildOnly: true,
            userPerms: ['MANAGE_CHANNELS'],
            botPerms: ['SEND_MESSAGES', 'MANAGE_CHANNELS']
        })
    }

    async run(message, args) {
        const ic = message.guild.me;

        if (args[0] === '-on') {
            const channel = message.channel;
            const checkembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Channel: ${channel} is already locked!`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            if (channel.permissionsFor(message.guild.id).has('SEND_MESSAGES') === false) {
                return message.channel.send({ embeds: [checkembed] })
            }

            channel.permissionOverwrites.edit(ic, {
                SEND_MESSAGES: true,
            });
            channel.permissionOverwrites.edit(message.guild.id, {
                SEND_MESSAGES: false,
            });
            
            const Lockembed = new MessageEmbed()
            .setTitle('Locked!')
            .setDescription(`**Target:** Channel: [${channel}]\n**State:** Locked\n**Issued By:** ${message.author.username}`)
            .setColor('#00C9A7')
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            message.channel.send({ embeds: [Lockembed] })

        } else if (args[0] === '-off') {
            const channel = message.channel;

            const checkembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Channel: ${channel} is already unlocked!`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            if (channel.permissionsFor(message.guild.id).has('SEND_MESSAGES') === true) {
                return message.channel.send({ embeds: [checkembed] })
            }

            channel.permissionOverwrites.edit(message.guild.id, {
                SEND_MESSAGES: null,
            })
            channel.permissionOverwrites.get(ic.id).delete();

            const Unlockembed = new MessageEmbed()
            .setTitle('Unlocked!')
            .setDescription(`**Target:** Channel: [${channel}]\n**State:** Unlocked\n**Issued By:** ${message.author.username}`)
            .setColor('#00C9A7')
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            message.channel.send({ embeds: [Unlockembed] })
            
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