const { MessageEmbed } = require('discord.js');
const Command = require('../../Structures/Command');
const ms = require('ms');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Set a reminder(Also Works as an Timer!).',
			category: '[📣] • Utilities:',
            botPerms: ['SEND_MESSAGES'],
            usage: '<time> <remind>'
		});
	}

	async run(message, args) {
        const member = message.author;
        let reason = args.slice(1).join(" ") || "No Reason Specified";
        let time = args[0];

        const qembed = new MessageEmbed()
		.setTitle('Incorrect Usage!')
		.setColor('#FFC75F')
		.setDescription('\`🛑\` Please Provide the Duration of your Reminder.\n**Duration Basic Info[Digit can be changed]**\n1d = 1 Day\n1h = 1 Hour\n1m = 1 Minute\n1s = 1 Seconds\n')
		.addField('Missing Arguments', '\`\`\`<Duration[1d, 1h, 1m, 1s]> [Reason] \`\`\`', false)
		.addField('Usage', '\`\`\`<Duration[1d, 1h, 1m, 1s]> [Reason] \`\`\`', false)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        
        if (!time) return message.channel.send({ embeds: [qembed] });
        if ((time) < 1) {
            return message.channel.send(qembed)
        };

        const embed = new MessageEmbed()
        .setDescription(`**Reminder Successfully Set**!`)
        .addField('**User:**', message.author.username)
        .addField('**Duration:**', time)
        .addField('**Reason:**', reason)
        .setColor('#505bc8')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.reply({ content: '**Your Reminder has Started, Make sure to keep your DMs On.**', embeds: [embed], allowedMentions: { repliedUser: false } })

        setTimeout(async () => {
            const reminderembed = new MessageEmbed()
            .setAuthor('Reminder Alert!', message.author.displayAvatarURL())
            .setDescription('**REMINDER!**')
            .setColor('GREEN')
            .addField('**Reason:**', reason)
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            member.send({ embeds: [reminderembed] }).catch((err) =>
            message.reply({  embeds: [reminderembed], allowedMentions: { repliedUser: true } }) //.then(message.channel.send(`<@${member.id}> **Here's Your Reminder!**`))
            )
    }, ms(time));
		}
};