const Discord = require('discord.js');
const Command = require('../../Structures/Command');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'About Azure.',
            category: '[📣] • Utilities:',
            botPerms: ['SEND_MESSAGES'],
        });
    }

    async run(message) {
        const InviteLink = '';
        const VoteLink = '';
        const TopggLink = '';
        const users = this.client.guilds.cache.reduce((a, b) => a + b.memberCount, 0).toLocaleString();

        const Gen = [
            `• My default Prefix is \`${this.client.prefix}\``,
            `• You can also Mention me incase you forgot my Prefix.`,
            `• Use \`${this.client.prefix}help\` to have a look over my Commands.`,
            `• Use \`${this.client.prefix}help <command>\` to have a look over specific command help.`,
            `• I provide \`${this.client.commands.size}\` Commands used by more than **${users} Users**.`,
            `• Developed by "".`
        ].join('\n');
        const Fet = [
        `I can be used for various functions such as __Moderating__ your Server with various Moderation Commands and __Anti-Raid System__ providing high security during raids.`,
        `I also provide wide range in __Utilities__ such as Steal Emojis, Announce, Reminder + more.`,
        `I can also be used to search __Anime__, show Anime Quotes and provide Anime Image Generation like AniSlap, Hug, etc`,
        `I also provide __Animal Images__ available with various choices.`,
        `I also have wide range in __Image Generations__ and various __Fun__ commands!`
        ].join(' ')
        const Link = [
            `**[Invite Me](${InviteLink})** | **[Vote](${VoteLink})** | **[Top.gg](${TopggLink})**`
        ];
        
        const embed = new Discord.MessageEmbed()
        .setAuthor(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
        .setColor('2a9d8f')
        .addField('Greetings!', 'Hello, I am **Azure** a Multi-Functional Bot.', false)
        .addField('General', `${Gen}`)
        .addField('Features', `${Fet}`
        )
        .addField('Links', `${Link}`)
        .setImage('https://i.imgur.com/O0YxzMI.jpg')
        .setColor('AQUA')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        message.channel.send({ embeds: [embed] });
    }
}
