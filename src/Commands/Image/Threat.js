const { MessageAttachment } = require('discord.js');
const Command = require('../../Structures/Command');
const fetch = require('node-fetch');
const Discord = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Pretend to be a threat.',
            category: `[${emotes.image}] • Image:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, [target]) {
        const memembed = new Discord.MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` Please Specify a Valid User from the Server.')
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        const member = message.mentions.members.first() || message.guild.members.cache.get(target) || message.member;
        if (!member) return message.channel.send({ embeds: [memembed] });
		
		const img = member.user.displayAvatarURL()

		const prcembed = new Discord.MessageEmbed()
        .setTitle(`Please Wait. . .`)
        .setColor('#6897AF')
		let Msg = await message.channel.send({ embeds: [prcembed] });

		const url = `https://nekobot.xyz/api/imagegen?type=threats&url=${img}`;

		await Msg.delete();

		let response;
		try {
			response = await fetch(url).then(res => res.json());
		}
		catch (e) {
			return message.channel.send('Error, Please try again later.');
		}
		const attachment = new MessageAttachment(response.message, 'threats.png');
		return message.channel.send({ files: [attachment] });
    }

}