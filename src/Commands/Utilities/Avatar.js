const Discord = require('discord.js');
const Command = require('../../Structures/Command');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            aliases: ['av', 'pfp'],
            description: 'Displays the avatar.',
            category: '[📣] • Utilities:',
            botPerms: ['SEND_MESSAGES'],
        });
    }

    async run(message, [target]) {
        const member = message.mentions.members.last() || message.guild.members.cache.get(target) || message.member;
        let avatar = (member.user.displayAvatarURL({ dynamic: true, size: 512 }))

        const embed = new Discord.MessageEmbed()
        .setAuthor(`${member.user.username}`, member.user.displayAvatarURL({ dynamic: true }))
        .setDescription(`Formats Available!\n• [PNG](${member.user.displayAvatarURL({ format: 'png', dynamic: true, size: 512 })})\n• [JPEG](${member.user.displayAvatarURL({ format: 'jpg', dynamic: true, size: 512 })})\n• [WEBP](${member.user.displayAvatarURL({ format: 'webp', dynamic: true, size: 512 })})\n`)
        .setImage(avatar)
        .setColor("RANDOM")
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        message.channel.send({ embeds: [embed] });
    }
}
