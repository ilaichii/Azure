const Command = require('../../Structures/Command');
const Discord = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Generates a First Time Image.',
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
        
        const prcembed = new Discord.MessageEmbed()
        .setTitle(`Please Wait. . .`)
        .setColor('#6897AF')
        let Msg = await message.channel.send({ embeds: [prcembed] });
        
        const Embed = new Discord.MessageEmbed()
        .setColor('RANDOM')
        .setImage(encodeURI(`https://vacefron.nl/api/firsttime?user=${member.user.displayAvatarURL({ format: "png" })}`))
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        await Msg.delete();

        return message.channel.send({ embeds: [Embed] });

    }

}