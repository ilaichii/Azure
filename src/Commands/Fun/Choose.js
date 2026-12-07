const Command = require('../../Structures/Command.js');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Let bot choose something for you.',
			category: `[${emotes.fun}] • Fun:`,
            botPerms: ['SEND_MESSAGES']
        });
    }
    
    async run(message, args) {
        let choices
        let final

        const memembed = new MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` Please provide the options I should choose from, separated by commas.')
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        if (!args[0]) {
            return message.channel.send({ embeds: [memembed] })
        }
        if (args.length < 2) {
            const eembed = new MessageEmbed()
            .setColor("GREEN")
            .setDescription(`Choice: ${args[0]}`)//**${choice}**!
            .setFooter(
            `Choosed for ${message.author.tag}`,
            message.author.displayAvatarURL({ dynamic: true })
            )
            .setTimestamp();
            return message.channel.send({ embeds: [eembed] })
        }
        let argsJ = args.join(' ')
        if (argsJ.includes(',')) {
            choices = argsJ.split(',')
            final = choices[Math.floor(Math.random() * choices.length)]
        } else if (argsJ.includes('|')) {
            choices = argsJ.split('|')
            final = choices[Math.floor(Math.random() * choices.length)]
        } else {
            choices = argsJ.split(' ')
            final = choices[Math.floor(Math.random() * choices.length)]
        }    

    const embed = new MessageEmbed()
        .setColor("GREEN")
        .setDescription(`Choice: **${final.replace(/`/g, '')}**`)
        .setFooter(
        `Choosed for ${message.author.tag}`,
        message.author.displayAvatarURL({ dynamic: true })
        )
        .setTimestamp();
    message.channel.send({ embeds:  [embed] });
    }
};