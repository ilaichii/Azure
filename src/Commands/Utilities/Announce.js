const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Announces in provided channel.',
            category: '[📣] • Utilities:',
            userPerms: 'MANAGE_GUILD',
            botPerms: ['SEND_MESSAGES'],
            usage: '<#Channel> <Announcement>'
        });
	}

    async run(message, args) {
                if(!args[0]) {
                    const ChanEmbed = new MessageEmbed()
                    .setTitle('Usage')
                    .setColor('RANDOM')
                    .setDescription('Please specify the \`CHANNEL\` for the Announcement to be sent.')
                    .setTimestamp()
                    .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
                    message.channel.send({ embeds: [ChanEmbed] })
                } else {
                    if(!args[1]) {
                    const AnnounceEmbed = new MessageEmbed()
                    .setTitle('Usage')
                    .setColor('RANDOM')
                    .setDescription('Please specify the \`ANNOUNCEMENT\` to be sent.\n\`[Character Limit=2000]\`')
                    .setTimestamp()
                    .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
                    message.channel.send({ embeds: [AnnounceEmbed] })
                        } else {
                            const channel = message.mentions.channels.first();
                            const content = args.slice(1).join(" ");
                        const errembed = new MessageEmbed()
                        .setTitle('Error!')
		                .setColor('#FFCC00')
		                .setDescription(`\`🛑\` Unknown Channel, please specify a valid Channel from \`${message.guild.name}\``)
		                .setTimestamp()
                        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
                            if(!channel) return message.channel.send({ embeds: [errembed] })
                            //if(!args.length) return message.channel.send('> Usage: \`command\` <[Ping/Mention Everyone \'-on\' | \'-off\'] [#channel] [Announcement]>');

                            let Offembed = new MessageEmbed()
                            .setColor('RANDOM')
                            .setAuthor('Announcement!', this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
                            .setDescription(`${content}`)
                            .setTimestamp()
                            .setFooter(`Sent by ${message.author.username}`, message.author.displayAvatarURL({ dynamic: true, size: 512 }))
                            channel.send({ embeds: [Offembed] })

                            const confembed = new MessageEmbed()
                            .setTitle('Announcement Successfully Sent!')
                            .setDescription('Members Have not been Notified if you wish them to be Notified about this Post please Ping them Manually!')
                            .setColor('#00C9A7')
                            .setTimestamp()
                            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
                            message.channel.send({ embeds: [confembed] });
                        }
                    }
            }}