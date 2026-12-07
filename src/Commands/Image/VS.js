const Command = require('../../Structures/Command');
const Discord = require('discord.js');
const config = require('../../../config.json');
const AmeClient = require('amethyste-api');
const AmeAPI = new AmeClient(config.AME_API);
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Generates V/S Image',
            category: `[${emotes.image}] • Image:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, [target]) {
        const memembed = new Discord.MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` You did not specified whom you want to V/S.')
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        
        const member = message.mentions.members.last() || message.guild.members.cache.get(target);
        if (!member) return message.channel.send({ embeds: [memembed] });
        
        const userembed = new Discord.MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` Please Specify a Valid User from the Server.')
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        let user = message.member || message.mentions.members.first();
        if (!user) return message.channel.send({ embeds: [userembed] });
        
        const prcembed = new Discord.MessageEmbed()
        .setTitle(`Please Wait. . .`)
        .setColor('#6897AF')
        let Msg = await message.channel.send({ embeds: [prcembed] });
        
        await Msg.delete();

        let buffer = await AmeAPI.generate("vs", { type: 3, avatar: user.user.displayAvatarURL({ format: "png", size: 2048 }), url: member.user.displayAvatarURL({ format: "png", size: 2048 }) });
        let attachment = new Discord.MessageAttachment(buffer, "vs.png");
        message.channel.send({ files: [attachment] });

    }

}