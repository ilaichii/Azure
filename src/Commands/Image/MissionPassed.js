const Command = require('../../Structures/Command');
const Discord = require('discord.js');
const config = require('../../../config.json');
const AmeClient = require('amethyste-api');
const AmeAPI = new AmeClient(config.AME_API);
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Generates Mission Passed Respect+ Image',
            category: `[${emotes.image}] • Image:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, [target]) {
        const member = message.mentions.members.first() || message.guild.members.cache.get(target) || message.member;
        
        const prcembed = new Discord.MessageEmbed()
        .setTitle(`Please Wait. . .`)
        .setColor('#6897AF')
        let Msg = await message.channel.send({ embeds: [prcembed] });
        
        await Msg.delete();

        let buffer = await AmeAPI.generate("missionpassed", { url: member.user.displayAvatarURL({ format: "png", size: 2048 }) });
        let attachment = new Discord.MessageAttachment(buffer, "gtasa.png");
        message.channel.send({ files: [attachment] });

    }

}