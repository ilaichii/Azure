const Command = require('../../Structures/Command');
const Discord = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Eject Someone.',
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
        
        let Color = "black|blue|brown|cyan|darkgreen|lime|orange|pink|purple|red|white|yellow".split("|"), Imposter = [true, false];
        Color = Color[Math.floor(Math.random() * Color.length)], Imposter = Imposter[Math.floor(Math.random() * Imposter.length)];

        const Embed = new Discord.MessageEmbed()
        .setColor('RED')
        .setDescription(`**${member.user.username} Was Successfully Ejected!**\n**${member.user.username} Was ${Imposter ? "The Imposter!" : "Not An Imposter!"}**`)
        .setImage(encodeURI(`https://vacefron.nl/api/ejected?name=${member.user.username}&impostor=${Imposter}&crewmate=${Color}`))
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        await Msg.delete();

        return message.channel.send({ embeds: [Embed] });

    }

}