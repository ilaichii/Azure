const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Leaves the provided server.',
            category: `[${emotes.dev}] • Developer:`,
            botPerms: ['SEND_MESSAGES'],
            ownerOnly: true
        });
    }
    
    async run(message, args) {
        let guild = this.client.guilds.cache.get(args[0])
        if(!args[0]) return message.channel.send('> Error!, Please provide \`Server ID\`')
        if(!guild) return message.channel.send('> Error! Either I am not in this \`Server\` or you have provided \`Invalid Server ID\`')

        const embed = new MessageEmbed()
        .setTitle('Success')
        .setColor('RANDOM')
        .setDescription(`Left \`${guild.name}\``)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        guild.leave().then(message.channel.send({ embeds: [embed] })).catch((err) => {
        let embedError = new MessageEmbed()
        .setColor('RANDOM')
        .setTitle('Error')
        .setDescription(`**Error:** ${err.message}`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embedError] })
            });
        }
    };