const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['purge', 'clear'],
			description: 'Clears messages in the provided channel.',
            category: `[${emotes.tools}] • Moderation:`,
            userPerms: 'MANAGE_MESSAGES',
            botPerms: ['SEND_MESSAGES', 'MANAGE_MESSAGES'],
            usage: '\`[command]<Amount of messages to clear>\`, LIMIT=\`99 Messages\`'
        });
	}

    async run(message, args) {
        message.channel.send;
        let deleteAmount;

    const numberrembed = new MessageEmbed()
        .setTitle('Error!')
        .setColor('#FFCC00')
        .setDescription(`\`🛑\` Please type the amount of messages to delete in digits only.`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
    if (isNaN(args[0]) || parseInt(args[0]) <= 0) { 
        return message.channel.send({ embeds: [numberrembed] }) 
    }

    const limitembed = new MessageEmbed()
        .setTitle('Error!')
        .setColor('#FFCC00')
        .setDescription(`\`🛑\` You can only delete 99 messages at a time.`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
    if (parseInt(args[0]) > 99) {
        return message.channel.send({ embeds: [limitembed] })
    } else {
        deleteAmount = parseInt(args[0]);
    }

    message.channel.bulkDelete(deleteAmount + 1, true);

    message.channel.send;
        const embed = new MessageEmbed()
        .setTitle(`**Successfully Cleared \`${args[0]}/99\` Messages**`)
        .setColor('#00C9A7')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        message.channel.send({ embeds: [embed] }).then(r => r.delete({ timeout: 1500 }))
}
}