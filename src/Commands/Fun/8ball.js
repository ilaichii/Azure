const Command = require('../../Structures/Command');
const emotes = require('../../config/emotes.json');
const Discord = require('discord.js');

const answers = [
	'Maybe.',
	'Certainly not.',
	'I hope so.',
	'Not in your wildest dreams.',
	'There is a good chance.',
	'Quite likely.',
	'I think so.',
	'I hope not.',
	'I hope so.',
	'Never!',
	'Fuhgeddaboudit.',
	'Ahaha! Really?!?',
	'Pfft.',
	'Sorry, bucko.',
	'Hell, yes.',
	'Hell to the no.',
	'The future is bleak.',
	'The future is uncertain.',
	'I would rather not say.',
	'Who cares?',
	'Possibly.',
	'Never, ever, ever.',
    'There is a small chance.',
    'Hell Yea',
    'Totally!',
    'Ofcourse',
    'There can only be One Winner!',
	'Yes!',
	"It is certain.",
    "It is decidedly so.",
    "Without a doubt.",
    "Yes - definitely.",
    "You may rely on it.",
    "As I see it, yes.",
    "Most likely.",
    "Outlook good.",
    "Yes.",
    "Signs point to yes.",
    "Reply hazy, try again.",
    "Ask again later.",
    "Better not tell you now.",
    "Cannot predict now.",
    "Concentrate and ask again.",
    "Don't count on it.",
    "My reply is no.",
    "My sources say no.",
    "Outlook not so good.",
    "Very doubtful.",
    "Maybe",
    "That is sure as hell.",
    "Fire.",
    "Indeed.",
    "Try to be usefull.",
    "Watch the birds.",
    "Gold.",
    "Answer is uncertain.",
    "You are the master of your life",
    "Maybe no.",
    "We can not be never sure.",
    "As you wish.",
    "Eat less, move more.",
    "Better ask yourself.",
    "Just do it.",
    "Sorry, but this is really stupid question.",
    "Try to be usefull.",
    "Water.",
    "We can not be never sure.",
    "You already know the Answer.",
    "Very bad idea.",
    "Never.",
    "Maybe yes.",
    "Mabye no."
];

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: '8ball',
			category: `[${emotes.fun}] • Fun:`,
			usage: '\`[command]<question>\`',
            botPerms: ['SEND_MESSAGES']
        });
    }

	async run(msg, question) {
        const embed = new Discord.MessageEmbed()
        .setTitle('\`🎱\`ask.8ball is now running!')
		.setColor('RANDOM')
        .addField('Question:', `\`${question.join(' ')}\``, false)
        .addField('Reply:', `\`${answers[Math.floor(Math.random() * answers.length)]}\``, false)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
		
        const memembed = new Discord.MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` That doesn\'t seem to be a question, please try again! [<command><question><?>]')
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        
        return msg.channel.send(question.join(' ').endsWith('?') ?
			({ embeds: [embed] }) : ({ embeds: [memembed] }));
	}

};