const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Bans the provided user even if the user is not present in the Server.',
            category: `[${emotes.tools}] • Moderation:`,
            userPerms: 'BAN_MEMBERS',
            botPerms: ['SEND_MESSAGES', 'BAN_MEMBERS']
        });
	}

    async run(message, args) {
        const embed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Please specify a valid USER ID.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
		const target = args[0];
        if (isNaN(target)) return message.channel.send({ embeds: [embed] });

        let reason = args.slice(1).join(" ");

                message.guild.members.ban(target, ({ 
                    reason: reason.length < 1 ? 'No Reason provided!': reason
            })).catch(error => {
                const errorembed = new MessageEmbed()
            .setTitle('Error!')
            .setColor('#FFCC00')
            .setDescription('\`🛑\` An Unknown Error Occured.')
            .addField('Common Reason(s)', '\`\`\`• The provided USER ID is invalid.\n• I don\'t have correct Permissions.', false)
            .addField('Error', `\`\`\`${error.message}\`\`\``, false)
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            message.channel.send({ embeds: [errorembed] })
            })
                const embed2 = new MessageEmbed()
                .setTitle(`User has been banned from the server!\nReason: \`${reason}\``)
                .setColor('#00C9A7')
                .setTimestamp()
                .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
                await message.channel.send({ embeds: [embed2] });                
    }
} 