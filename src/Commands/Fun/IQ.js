const { MessageEmbed } = require('discord.js')
const Command = require('../../Structures/Command');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Shows the Gaming Rate of the provided user.',
            category: `[${emotes.fun}] • Fun:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, args) {
        let member = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.member
        try {
        const epicgamer = Math.floor(Math.random() * 100);
        const test = Math.floor(Math.random() * 100);
        const Gen = [
            `**Name:** <@${member.id}>`
            `**Tests:** ${test}/\`100\` Test Passed!`,
            `**IQ:** __${epicgamer}%__`
        ].join('\n');    
        
        const embed = new MessageEmbed()
        .setColor('#00E5FF')
        .addField('\`🧠\` iq.exe!', `${Gen}`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embed] });

    } catch (e) {
        const errorembed = new MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` An Unknown Error Occured.')
		.addField('Error', `\`\`\`${e.message}\`\`\``, false)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [errorembed] });
}
    }
}