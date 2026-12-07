const { MessageEmbed } = require('discord.js')
const Command = require('../../Structures/Command');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Shows the peepee Size of the provided user.',
            category: `[${emotes.fun}] • Fun:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, [target]) {
		const member = message.mentions.members.last() || message.guild.members.cache.get(target) || message.member;
        const random = Math.floor(Math.random() * 13) + 1;
		const randomEqualSigns = '='.repeat(random);
		const pepesize = `8${randomEqualSigns}D`;
        const Gen = [
            `**Name:** <@${member.id}>`,
            `**PP:** ${pepesize}`
        ].join('\n');

		const embed = new MessageEmbed()
        .setColor('#00E5FF')
        .addField('PeePee.size', `${Gen}`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embed] });
		};
}