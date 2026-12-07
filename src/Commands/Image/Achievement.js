const { MessageEmbed } = require('discord.js');
const Command = require('../../Structures/Command');
const emotes = require('../../config/emotes.json');

const ic = [
	'1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
    '13',
    '14',
    '15',
    '16',
    '17',
    '18',
    '19',
    '20',
    '21',
    '22',
    '23',
    '24',
    '25',
    '26',
    '27',
    '28',
    '29'
];

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Generate an Achievement Image.',
            category: `[${emotes.image}] • Image:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, args) {
        const texterrembed = new MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` Please provide a text\`[15 Characters]\`.')
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        const text = args.slice().join(' ');
		if (!text) {
			return message.channel.send({ embeds: [texterrembed] });
		}

        const maxerrembed = new MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` Maxlimit of Text is 15 Characters!')
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        if (parseInt(text) > 15) {
            return message.channel.send({ embeds: [maxerrembed] })
        };

        const errembed = new MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` Make sure text consists of 1 Word \`[15 Characters]\`.')
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        
        const icon = `${ic[Math.floor(Math.random() * ic.length)]}`;

		const prcembed = new MessageEmbed()
        .setTitle(`Please Wait. . .`)
        .setColor('#6897AF')
		let Msg = await message.channel.send({ embeds: [prcembed] });

        const embed = new MessageEmbed()
        .setTitle("New Achievement Unlocked!")
        .setColor("ffb703")
        .setImage(
        `https://minecraftskinstealer.com/achievement/${icon}/Achievement%20Unlocked!/${text}`
        )
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embed] }).catch(err => message.channel.send({ embeds: [errembed]} ))

        await Msg.delete();

		}

}