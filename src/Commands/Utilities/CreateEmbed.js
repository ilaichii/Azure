const Command = require('../../Structures/Command');
const Discord = require('discord.js');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
            aliases: ["crem"],
			description: 'Creates and sends embed in the provided channel.',
            category: '[📣] • Utilities:',
            userPerms: 'MANAGE_GUILD',
            botPerms: ['SEND_MESSAGES'],
        });
	}

    async run(message, args) {
        message.channel.send(
        new Discord.MessageEmbed()
        .setTitle(`Embed Setup | 1/5`)
        .setDescription('Please Specify the Channel where you want to Send this Embed\nType \`cancel\` if you want to cancel the Setup.')
        .setColor("#004C74")
        );
        await startMessageCollectors(message, args);
        function startMessageCollectors(message, args) {
        let channelFilter = m => m.author.id === message.author.id;
        let channelCollector = new Discord.MessageCollector(message.channel, channelFilter, { max: 999 });
    
        channelCollector.on('collect', async msg => {
            let channel = await msg.mentions.channels.first();
            if (msg.content.toLowerCase() === 'cancel') {
                msg.channel.send('> Setup has been cancelled Successfully!')
            channelCollector.stop();
            return;
            }
            if (!channel) {
            await msg.channel.send('> Invalid Channel.\n> Cancelled the Setup!');
            await channelCollector.stop();
            return;
        } else {
            msg.channel.send(
                new Discord.MessageEmbed()
                .setTitle(`Embed Setup | 2/5`)
                .setDescription(`Great!\n**Channel:** ${channel.toString()}\nPlease Specify the Title[256 Characters]\nType \`cancel\` if you want to cancel the Setup.`)
                .setColor("#0071F7")
            )
            channelCollector.stop();
        }
            let titleFilter = m => m.author.id === message.author.id;
            let titleCollector = new Discord.MessageCollector(message.channel, titleFilter, { max: 999 });
            titleCollector.on("collect", async msg => {
            let title = msg.content;
            if (msg.content.toLowerCase() === 'cancel') {
                msg.channel.send('> Setup has been cancelled Successfully!')
                channelCollector.stop();
                return;
            }
            if(!title) {
                await msg.channel.send(`> No Title Specified.\n> Cancelled the Setup!`)
                await titleCollector.stop()
            } else {
                msg.channel.send(
                    new Discord.MessageEmbed()
                    .setTitle(`Embed Setup | 3/5`)
                    .setColor("#0093FC")
                    .setDescription(`Great!\n**Channel:** ${channel.toString()}\n**Title:** ${title}\nPlease Specify the Color of the Embed[HEX CODE]\nType \`cancel\` if you want to cancel the Setup.`)
                )
                titleCollector.stop()
            }
            let durationFilter = m => m.author.id === message.author.id;
            let durationCollector = new Discord.MessageCollector(message.channel, durationFilter, { max: 999 });
        durationCollector.on('collect', async msg => {
            let duration = msg.content;
            if (msg.content.toLowerCase() === 'cancel') {
            msg.channel.send('> Setup has been cancelled Successfully!')
            durationCollector.stop();
            return;
            } else {
            msg.channel.send(
                new Discord.MessageEmbed()
                .setColor("#00B1E5")
                .setTitle(`Embed Setup | 4/5`)
                .setDescription(`Great!\n**Channel:** ${channel.toString()}\n**Title:** ${title}\n**Color:** ${duration}\nPlease Specify the Description of the Embed[2048 Characters]\nType \`cancel\` if you want to cancel the Setup.`)
                );
            durationCollector.stop();
            }
            let winnersFilter = m => m.author.id === message.author.id;
            let winnersCollector = new Discord.MessageCollector(message.channel, winnersFilter, { max: 999 });
            winnersCollector.on('collect', async msg => {
            let trueWinners = msg.content;

            if (msg.content.toLowerCase() === 'cancel') {
            msg.channel.send('> Setup has been cancelled Successfully!')
            winnersCollector.stop();
            return;
            } else {
            msg.channel.send(
                new Discord.MessageEmbed()
                .setColor("#00CDB9")
                .setTitle(`Embed Setup | 5/5`)
                .setDescription(`Great!\n**Channel:** ${channel.toString()}\n**Title:** ${title}\n**Color:** ${duration}\nDo you want Timestamp to be added?[\`Yes\` or \`No\`]\nType \`cancel\` if you want to cancel the Setup.`)
                )
            winnersCollector.stop();
            }
            //let prize = (this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 })); 
            let timeFilter = m => m.author.id === message.author.id;
            let timeCollector = new Discord.MessageCollector(message.channel, timeFilter, { max: 999 });
            timeCollector.on("collect", async msg => {
                if (msg.content.toLowerCase() === 'cancel') {
                    msg.channel.send('Setup has been cancelled Successfully!')
                    prizeCollector.stop();
                    return;
                }
                if (msg.content.toLowerCase() === "yes") {
                    await msg.channel.send(
                        new Discord.MessageEmbed()
                        .setColor("#3BFC3D")
                        .setTitle(`Great!`)
                        .setDescription(`**Channel:** ${channel.toString()}\n**Title:** ${title}\n**Color:** ${duration}\n**Timestamp:** Yes\n__Embed has been Sent.__`)
                    )
                    timeCollector.stop()
                    const embed2 = new Discord.MessageEmbed()
                    .setTitle(title)
                    .setColor(duration)
                    .setDescription(trueWinners)
                    .setTimestamp()
                    message.guild.channels.cache.get(channel.id).send(embed2)
                } else if(msg.content.toLowerCase() === "no"){
                    msg.channel.send(
                    new Discord.MessageEmbed()
                    .setColor("#3BFC3D")
                    .setTitle("Great!")
                    .setDescription(`**Channel:** ${channel.toString()}\n**Title:** ${title}\n**Color:** ${duration}\n**Timestamp:** No\n__Embed has been Sent.__`)
                        );
                    const embed = new Discord.MessageEmbed()
                    .setTitle(title)
                    .setColor(duration)
                    .setDescription(trueWinners)
                    message.guild.channels.cache.get(channel.id).send(embed)
                    timeCollector.stop();
                }
    })
})
    })
})
        })
    }
    }

}