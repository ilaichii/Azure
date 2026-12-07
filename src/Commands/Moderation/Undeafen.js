const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Undeafens the provided user.',
            category: `[${emotes.tools}] • Moderation:`,
            userPerms: 'DEAFEN_MEMBERS',
            botPerms: ['SEND_MESSAGES', 'DEAFEN_MEMBERS']
        });
	}

    async run(message, args) {
        let member = message.mentions.members.first() || message.guild.members.cache.get(args[0]);

        const memberembed = new MessageEmbed()
        .setTitle('Error!')
        .setColor('#FFCC00')
        .setDescription(`\`🛑\` Please specify a valid User from the Server.`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        
        if(!member) return message.channel.send({ embeds: [memberembed] })

        let reason = args.slice(1).join(" ");
        if (!reason) reason = "No Reason Provided."

        try {
            member.voice.setDeaf(false, reason);
            const embed = new MessageEmbed()
            .setTitle(`${member.user.tag} is now set to Undeafen.`)
            .setColor('#00C9A7')
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
            message.channel.send({ embeds: [embed] })
        } 
        
        catch(error) {
            const errorembed = new MessageEmbed()
            .setTitle('Error!')
            .setColor('#FFCC00')
            .setDescription('\`🛑\` An Unknown Error Occured.')
            .addField('Common Reason(s)', '\`\`\`• The provided User\'s role is above My role.\n• I don\'t have correct Permissions.', false)
            .addField('Error', `\`\`\`${error.message}\`\`\``, false)
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            message.channel.send({ embeds: [errorembed] })
        }

}
}