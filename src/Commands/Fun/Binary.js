const Command = require('../../Structures/Command');
const fetch = require('node-fetch');
const Discord = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Encode or decode binary strings.',
            category: `[${emotes.fun}] • Fun:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, args) {
        const usembed = new Discord.MessageEmbed()
        .setTitle('Incorrect Usage!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` Please Provide the Function.\n**Functions:** - Encode\n- Decode')
		.addField('Missing Arguments', '\`\`\`<function> <text/binary>\`\`\`', false)
		.addField('Usage', '\`\`\`<function> <text/binary>\`\`\`', false)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

    try {
        if(!args[0]) return message.channel.send({ embeds: [usembed] });
        if (!args[1]) return message.channel.send({ embeds: [usembed] });
    
        if (args[0] === 'decode') {
            const {
                text,
            } = await (await fetch(`https://some-random-api.ml/binary?decode=${encodeURI(args[1])}`)).json();
            const embed = new Discord.MessageEmbed()
            .setTitle('Decoded Successfully!')
            .setDescription(`**Output:**\n\`\`\`${text}\`\`\``)
            .setColor('RANDOM')
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
            .setTimestamp();
        return message.channel.send({ embed: [embed] });
        }
        else if(args[0] === 'encode') {
            const { binary } = await (
                await fetch(
                    `https://some-random-api.ml/binary?text=${encodeURI(args.slice(1).join(' '))}`,
                )
            ).json();
            const embed = new Discord.MessageEmbed()
            .setTitle('Encoded Successfully!')
            .setDescription(`**Output:**\n\`\`\`${binary}\`\`\``)
            .setColor('RANDOM')
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
            .setTimestamp;
        return message.channel.send({ embeds: [embed] });
        }
    } catch (e) {
        const errorembed = new Discord.MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` An Unknown Error Occured.')
		.addField('Error', `\`\`\`${e.message}\`\`\``, false)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send({ embeds: [errorembed] })
        }
    }

}