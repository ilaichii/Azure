const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Deletes and Recreates the specified channel',
            category: `[${emotes.tools}] • Moderation:`,
            userPerms: 'ADMINISTRATOR',
            botPerms: ['SEND_MESSAGES', 'MANAGE_CHANNELS'],
            cooldown: 60
        });
    }
    
    async run(message) {
        const deletablembed = new MessageEmbed()
            .setTitle('Error!')
            .setColor('RANDOM')
            .setDescription('\`🛑\` This Channel cannot be \`NUKED\`!')
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if(!message.channel.deletable) {
            return message.channel.send({ embeds: [deletablembed] })
        }

        await message.channel.clone().then((channelNuked)=>{
            channelNuked.setParent(message.channel.parent.id).then(()=>{
                channelNuked.setPosition(message.channel.position).then(()=>{
                    message.channel.delete().catch(err => message.channel.send(`${err.message.replace(`Error!`,'')}.`).then(channelNuked.delete()))
                        const embed = new MessageEmbed()
                        .setTitle(`\`NUKE\` successfully \`DETONATED\`\n> Under the lead of \`${message.author.username}\``)
                        .setColor('#FF9671')
                        .setImage('https://media.giphy.com/media/oe33xf3B50fsc/giphy.gif')
                        .setTimestamp()
                        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
                        channelNuked.send({ embeds: [embed] })
                })
            })
        })
    }
}