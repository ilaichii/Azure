const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Takes the Role from the provided User.',
            category: `[${emotes.tools}] • Moderation:`,
            userPerms: 'MANAGE_ROLES',
            botPerms: ['SEND_MESSAGES', 'MANAGE_ROLES']
        });
	}

    async run(message, args) {
        let member = message.mentions.members.first() || message.guild.members.cache.get(args[0]);

        const memberrembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Please specify a valid User from the Server.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        
        if(!member) return message.channel.send({ embeds: [memberrembed] })

        const role = message.guild.roles.cache.find(e => e.id == args[1]);

        const rolerrembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Please specify valid Role ID from \`${message.guild.name}\``)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        
        if (!role) return message.channel.send({ embeds: [rolerrembed] });

        try {
        if(!member.roles.cache.has(role.id)) {
            const embed = new MessageEmbed()
            .setTitle(`${member.user.tag} doesn\'t have this Role.`)
            .setColor('#00C9A7')
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
            return message.channel.send({ embeds: [embed] })
        } else {
            const eembed = new MessageEmbed()
            .setTitle(`${role.name} is now removed from ${member.user.tag}`)
            .setColor('#00C9A7')
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
            await member.roles.remove(role.id).catch(e => {})
            message.channel.send({ embeds: [eembed] })
        }
        } catch(error) {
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