const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const moment = require('moment');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['ri'],
			description: 'Displays information about a provided role.',
			category: `[${emotes.info}] • Information:`,
            userPerms: ['MANAGE_ROLES'],
            botPerms: ['SEND_MESSAGES']
		});
	}

	async run(message, args) {
        const role = message.guild.roles.cache.find(e => e.name.toLowerCase().trim() == args.slice(0).join(" ").toLowerCase().trim()) || message.guild.roles.cache.find(e => e.id == args[0]);

        const errembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Please specify valid Role from \`${message.guild.name}\``)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        
        if (!role) return message.channel.send({ embeds: [errembed] });

        const checkOrCross = (bool) => bool ? `${emotes.check}` : `${emotes.cross}`;

        let rolemembers;
        if(role.members.size > 20) rolemembers = role.members.map(e => `<@${e.id}>`).slice(0,20).join(", ") + ` and ${role.members.size - 20} More...`
        if(role.members.size < 20) rolemembers = role.members.map(e => `<@${e.id}>`).join(", ")


        const Gen = [
            `**Name:** ${role.name}`,
            `**ID:** ${role.id}`,
            `**Position:** ${(message.guild.roles.cache.size - role.position)}`,
            `**Colour:** ${role.hexColor}`
        ].join('\n');
        const Stats = [
            `**Hoisted:** ${checkOrCross(role.hoist)}`,
            `**Managed:** ${checkOrCross(role.managed)}`,
            `**Mentionable:** ${checkOrCross(role.mentionable)}`
        ].join('\n');
        const Membs = [
            `**Members Size:** ${role.members.size}`,
            `**Members:** ${rolemembers || 'Error, Not Found!'}`
        ].join('\n');

        const embed = new MessageEmbed()
        .setColor(role.color || 'RANDOM')
        .addField(`${emotes.crown} General`, `${Gen}`)
        .addField(`${emotes.tick} Statistics`, `${Stats}`)
        .addField(`👥 Members`, `${Membs}`)        
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embed] });
    }

};