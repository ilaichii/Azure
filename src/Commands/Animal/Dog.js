const Command = require('../../Structures/Command');
const fetch = require('node-fetch');
const Discord = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Shows random dog image.',
            category: `[${emotes.animals}] • Animals:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message) {
    try {
		const prcembed = new Discord.MessageEmbed()
        .setTitle(`Please Wait. . .`)
        .setColor('#6897AF')
		let Msg = await message.channel.send({ embeds: [prcembed] });

		const data = await fetch(
            "https://dog.ceo/api/breeds/image/random"
        ).then((res) => res.json());

		await Msg.delete();

		const embed = new Discord.MessageEmbed()
        .setColor('#F3C5FF')
        .setTitle('Woof Woof!')
        .setImage(`${data.message}`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send({ embeds: [embed] });
    } catch (e) {
        const errorembed = new Discord.MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` An Unknown Error Occured.')
		.addField('Error', `\`\`\`${e.message}\`\`\``, false)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send({ embeds: [errorembed] })
        }
    }

}