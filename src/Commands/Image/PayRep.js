const Command = require('../../Structures/Command');
const Discord = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Generates a "Press F to pay Respects" Image.',
            category: `[${emotes.image}] • Image:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message) {
		const prcembed = new Discord.MessageEmbed()
        .setTitle(`Please Wait. . .`)
        .setColor('#6897AF')
		let Msg = await message.channel.send({ embeds: [prcembed] });

		const data = 'https://i.imgur.com/TEmlMLr.png'

		await Msg.delete();

		message.delete();

        const embed = new Discord.MessageEmbed()
        .setColor('#F3C5FF')
        .setTitle('\"F\" in the Chat!')
        .setDescription(`Requested By: ${message.author.tag}`)
        .setImage(`${data}`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send({ embeds: [embed] });
    }

}