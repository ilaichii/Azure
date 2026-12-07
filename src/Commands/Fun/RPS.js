const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');
const rps = ['scissors','rock', 'paper'];
const res = ['Scissors :v:','Rock :fist:', 'Paper :raised_hand:'];

module.exports = class extends Command {

	constructor(...args) {
        super(...args, {
            description: 'Play Rock Paper Scissors.',
            category: `[${emotes.fun}] • Fun:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

	async run(message, args) {
        const usembed = new MessageEmbed()
        .setTitle('Incorrect Usage!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` Please Provide the Move.\n**Moves:**\n- Rock\n- Paper\n- Scissors')
		.addField('Missing Arguments', '\`\`\`<move>\`\`\`', false)
		.addField('Usage', '\`\`\`<move>\`\`\`', false)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

		let userChoice;
        if (args.length) userChoice = args[0].toLowerCase();
        if (!rps.includes(userChoice)) return message.channel.send({ embeds: [usembed] });
        userChoice = rps.indexOf(userChoice);
        const botChoice = Math.floor(Math.random()*3);
        let result;
        if (userChoice === botChoice) result = 'GG! It was a Draw!';
        else if (botChoice > userChoice || botChoice === 0 && userChoice === 2) result = `As if you could beat me, Hash Wins.`;
        else result = `Tough Game, ${message.member.displayName} Wins.`;
        const embed = new MessageEmbed()
        .setTitle(`${message.member.displayName} V/S Hash`)
        .addField('Your Pick:', res[userChoice], true)
        .addField('Hash\'s Pick', res[botChoice], true)
        .addField('Result', result, false)
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
        .setTimestamp()
        .setColor('RANDOM');
    message.channel.send({ embeds: [embed] });

	}

};