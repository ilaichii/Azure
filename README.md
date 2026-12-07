# Azure Bot

![Discord.js](https://img.shields.io/badge/discord.js-v13-5865F2?style=for-the-badge&logo=discord&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-16%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Scale](https://img.shields.io/badge/Scale-33%20Servers%20%7C%2078%2C000%2B%20Users-0D9488?style=for-the-badge)
![Commands](https://img.shields.io/badge/Commands-90-FFCC00?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

A multi-purpose Discord bot built with Node.js and `discord.js` v13, featuring **90 commands** across **8 categories** covering moderation, utilities, information, image manipulation, anime, fun, animal, and developer tools.

## Scale and Highlights

- **Production Scale:** Supported **33 Discord servers** and **78,000+ users**.
- **90 Modular Commands:** Organized cleanly across 8 categories with alias support, argument checks, and per-user cooldowns.
- **Zero-Crash Error Handling:** Graceful embed-based feedback for invalid inputs, missing targets, failed external requests, and permission issues.
- **Invite Azure:**

  [![Invite Azure Bot](https://img.shields.io/badge/Invite%20Bot-Add%20to%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.com/oauth2/authorize?client_id=809381341770678303&scope=bot&permissions=2081422591)

## Key Features

### Permission and Access Control
Every command execution passes through centralized checks in `messageCreate` before running:
- **Default Permissions:** Global baseline permissions (`defaultPerms` in `config.json`) are merged with each command's specific requirements.
- **User Permission Checks (`userPerms`):** Verifies that the invoking member holds all required permissions in the channel. Missing permissions trigger a clear error embed listing what is needed.
- **Bot Permission Checks (`botPerms`):** Verifies the bot's own channel permissions prior to execution, with a DM fallback if `SEND_MESSAGES` is disabled in the channel.
- **Developer/Owner Restriction (`ownerOnly`):** Sensitive developer commands (`eval`, `execute`, `leave`, `listserver`, `stats`) are restricted strictly to user IDs in `owners` inside `config.json`.
- **Target and Role Hierarchy Checks:** Moderation commands validate targets, block self-targeting or targeting the bot, and verify role hierarchy (`bannable`, `kickable`, role position) before executing actions.

### Error Management and Validation
- **Startup Config Validation:** `AzureClient` validates `token`, `prefix`, and `defaultPerms` at startup and throws descriptive errors if configuration is missing or invalid.
- **Argument Validation:** Commands requiring input enforce argument checks and reply with formatted usage embeds when arguments are omitted.
- **Cooldown Management:** Per-command, per-user cooldown tracking prevents spam and displays the exact remaining wait time in seconds.
- **Consistent Error Feedback:** Invalid inputs, missing targets, API failures, and permission denials are surfaced as structured embeds (`#FFCC00`) rather than unhandled exceptions.

## Setup and Installation

### Prerequisites
- **Node.js** (v16.6.0 or higher recommended for `discord.js` v13)
- **Discord Bot Token** from the [Discord Developer Portal](https://discord.com/developers/applications)
- **Amethyste API Key** (required for Amethyste-powered `Image` commands)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ilaichii/Azure
   cd Azure-Bot
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `config.json` in the project root using `config.example.json` as a template:
   ```json
   {
       "prefix": "YOUR BOT PREFIX",
       "token": "YOUR DISCORD BOT TOKEN",
       "owners": ["YOUR ACCOUNT ID"],
       "defaultPerms": ["SEND_MESSAGES", "VIEW_CHANNEL"],
       "AME_API": "YOUR AME API KEY"
   }
   ```

4. Ensure `src/config/emotes.json` is present if your setup uses custom emote mappings (`config.json`, `.env`, and `src/config/*` are excluded via `.gitignore`).

5. Start the bot:
   ```bash
   node src/index.js
   ```

## Commands

Click any category below to expand its commands. All commands inherit the global `defaultPerms` configured in `config.json`. Commands without a listed user permission are accessible to everyone.

<details>
<summary><strong>🐾 Animal (7 Commands)</strong></summary>

- **`bunny`** : Shows random bunny image. *(Bot: `SEND_MESSAGES`)*
- **`cat`** : Shows random cat image. *(Bot: `SEND_MESSAGES`)*
- **`dog`** : Shows random dog image. *(Bot: `SEND_MESSAGES`)*
- **`fox`** : Shows random fox image. *(Bot: `SEND_MESSAGES`)*
- **`koala`** : Shows random koala image. *(Bot: `SEND_MESSAGES`)*
- **`panda`** : Shows random panda image. *(Bot: `SEND_MESSAGES`)*
- **`shibe`** : Shows random shiba-inu image. *(Bot: `SEND_MESSAGES`)*

</details>

<details>
<summary><strong>🌸 Anime (7 Commands)</strong></summary>

- **`aniquote`** : Displays random Anime Quotes. *(Bot: `SEND_MESSAGES`)*
- **`anislap`** : Slap someone. *(Bot: `SEND_MESSAGES`)*
- **`cuddle`** : Cuddle Someone! *(Bot: `SEND_MESSAGES`)*
- **`hug`** : Hug someone. *(Bot: `SEND_MESSAGES`)*
- **`pat`** : Pat someone. *(Bot: `SEND_MESSAGES`)*
- **`slap`** : Slap someone. *(Bot: `SEND_MESSAGES`)*
- **`wink`** : Generates Wink Image. *(Bot: `SEND_MESSAGES`)*

</details>

<details>
<summary><strong>🛠️ Developer (5 Commands)</strong></summary>

- **`eval`** *(Aliases: `ev`)* : Evaluates JavaScript code. *(User: Bot Owner Only | Bot: `SEND_MESSAGES`)*
- **`execute`** *(Aliases: `exec`)* : Executes command in console. *(User: Bot Owner Only | Bot: `SEND_MESSAGES`)*
- **`leave`** : Leaves the provided server. *(User: Bot Owner Only | Bot: `SEND_MESSAGES`)*
- **`listserver`** : Lists all the servers the bot is in. *(User: Bot Owner Only | Bot: `SEND_MESSAGES`)*
- **`stats`** : Shows Advanced Stats of the Bot. *(User: Bot Owner Only | Bot: `SEND_MESSAGES`)*

</details>

<details>
<summary><strong>🎮 Fun (16 Commands)</strong></summary>

- **`8ball`** : Magic 8ball response to a question. *(Bot: `SEND_MESSAGES`)*
- **`binary`** : Encode or decode binary strings. *(Bot: `SEND_MESSAGES`)*
- **`choose`** : Let bot choose something for you. *(Bot: `SEND_MESSAGES`)*
- **`coinflip`** *(Aliases: `cf`)* : Flips a coin. *(Bot: `SEND_MESSAGES`)*
- **`color`** : Shows Random Color. *(Bot: `SEND_MESSAGES`)*
- **`dank`** : Shows random dankmeme. *(Bot: `SEND_MESSAGES`)*
- **`emojify`** : Emojify the text. *(Bot: `SEND_MESSAGES`)*
- **`enlarge`** : Enlarge an emoji. *(Bot: `SEND_MESSAGES`)*
- **`gamer`** : Shows the Gaming Rate of the provided user. *(Bot: `SEND_MESSAGES`)*
- **`hello`** *(Aliases: `hi`)* : Greets the user. *(Bot: `SEND_MESSAGES`)*
- **`iq`** : Shows the IQ Rate of the provided user. *(Bot: `SEND_MESSAGES`)*
- **`luck`** : Shows the Luck Rate of the provided user. *(Bot: `SEND_MESSAGES`)*
- **`meme`** : Shows random meme. *(Bot: `SEND_MESSAGES`)*
- **`pp`** : Shows the peepee Size of the provided user. *(Bot: `SEND_MESSAGES`)*
- **`rps`** : Play Rock Paper Scissors. *(Bot: `SEND_MESSAGES`)*
- **`walls`** : Shows random wallpaper. *(Bot: `SEND_MESSAGES`)*

</details>

<details>
<summary><strong>🖼️ Image (14 Commands)</strong></summary>

- **`achievement`** : Generate an Achievement Image. *(Bot: `SEND_MESSAGES`)*
- **`batslap`** : Slap someone or even yourself. *(Bot: `SEND_MESSAGES`)*
- **`challenge`** : Be a challenger. *(Bot: `SEND_MESSAGES`)*
- **`clyde`** : Say something as Clyde. *(Bot: `SEND_MESSAGES`)*
- **`eject`** : Eject Someone. *(Bot: `SEND_MESSAGES`)*
- **`firsttime`** : Generates a First Time Image. *(Bot: `SEND_MESSAGES`)*
- **`magik`** : Add Magik effect to the user. *(Bot: `SEND_MESSAGES`)*
- **`missionpassed`** : Generates Mission Passed Respect+ Image. *(Bot: `SEND_MESSAGES`)*
- **`payrep`** : Generates a "Press F to pay Respects" Image. *(Bot: `SEND_MESSAGES`)*
- **`slap`** : Slap someone or even yourself. *(Bot: `SEND_MESSAGES`)*
- **`threat`** : Pretend to be a threat. *(Bot: `SEND_MESSAGES`)*
- **`trigger`** : Generate Triggered Image. *(Bot: `SEND_MESSAGES`)*
- **`vs`** : Generates V/S Image. *(Bot: `SEND_MESSAGES`)*
- **`wasted`** : Generates Wasted Image. *(Bot: `SEND_MESSAGES`)*

</details>

<details>
<summary><strong>ℹ️ Information (12 Commands)</strong></summary>

- **`anime`** : Shows the info of the provided anime. *(Bot: `SEND_MESSAGES`)*
- **`botinfo`** *(Aliases: `info`, `bot`)* : Displays bot information. *(Bot: `SEND_MESSAGES`)*
- **`covid`** : Displays Covid status of the provided location. *(Bot: `SEND_MESSAGES`)*
- **`emojiinfo`** *(Aliases: `ei`)* : Displays information about the specific emoji. *(Bot: `SEND_MESSAGES`)*
- **`fact`** : Shows random fact. *(Bot: `SEND_MESSAGES`)*
- **`membercount`** *(Aliases: `mc`)* : Displays Member count of the server. *(Bot: `SEND_MESSAGES`)*
- **`newyear`** *(Aliases: `year`)* : Shows how many days are remaining for New Year. *(Bot: `SEND_MESSAGES`)*
- **`roleinfo`** *(Aliases: `ri`)* : Displays information about a provided role. *(User: `MANAGE_ROLES` | Bot: `SEND_MESSAGES`)*
- **`serverinfo`** *(Aliases: `server`, `guild`, `si`)* : Displays information about the Server. *(Bot: `SEND_MESSAGES`)*
- **`userinfo`** *(Aliases: `user`, `ui`, `whois`)* : Displays information about a provided user or the message author. *(Bot: `SEND_MESSAGES`)*
- **`weather`** : Shows Weather Information of the Specified Location. *(Bot: `SEND_MESSAGES`)*
- **`wikipedia`** *(Aliases: `wiki`)* : Shows Wikipedia page for the provided query. *(Bot: `SEND_MESSAGES`)*

</details>

<details>
<summary><strong>🛡️ Moderation (15 Commands)</strong></summary>

- **`addrole`** : Gives the provided User a specific Role. *(User: `MANAGE_ROLES` | Bot: `SEND_MESSAGES`, `MANAGE_ROLES`)*
- **`ban`** : Bans the provided user. *(User: `BAN_MEMBERS` | Bot: `SEND_MESSAGES`, `BAN_MEMBERS`)*
- **`clearmessage`** *(Aliases: `purge`, `clear`)* : Clears messages in the provided channel (up to 99). *(User: `MANAGE_MESSAGES` | Bot: `SEND_MESSAGES`, `MANAGE_MESSAGES`)*
- **`deafen`** : Deafens the provided user. *(User: `DEAFEN_MEMBERS` | Bot: `SEND_MESSAGES`, `DEAFEN_MEMBERS`)*
- **`hackban`** : Bans the provided user even if not present in the Server. *(User: `BAN_MEMBERS` | Bot: `SEND_MESSAGES`, `BAN_MEMBERS`)*
- **`kick`** : Kicks the provided user. *(User: `KICK_MEMBERS` | Bot: `SEND_MESSAGES`, `KICK_MEMBERS`)*
- **`lock`** *(Aliases: `lockdown`)* : Locks or unlocks the messaged channel (`-On` / `-Off`). *(User: `MANAGE_CHANNELS` | Bot: `SEND_MESSAGES`, `MANAGE_CHANNELS`)*
- **`lockserver`** *(Aliases: `servermute`)* : Locks or unlocks the whole Server (`-On` / `-Off`). *(User: `ADMINISTRATOR` | Bot: `SEND_MESSAGES`, `MANAGE_CHANNELS`)*
- **`nuke`** : Deletes and recreates the specified channel. *(User: `ADMINISTRATOR` | Bot: `SEND_MESSAGES`, `MANAGE_CHANNELS`)*
- **`removerole`** : Takes the Role from the provided User. *(User: `MANAGE_ROLES` | Bot: `SEND_MESSAGES`, `MANAGE_ROLES`)*
- **`slowmode`** *(Aliases: `slow`)* : Adds slowmode in the channel provided. *(User: `MANAGE_CHANNELS` | Bot: `SEND_MESSAGES`, `MANAGE_CHANNELS`)*
- **`softban`** : Softbans the provided user (clears the user's messages). *(User: `BAN_MEMBERS` | Bot: `SEND_MESSAGES`, `BAN_MEMBERS`)*
- **`unban`** : Unbans the provided user. *(User: `BAN_MEMBERS` | Bot: `SEND_MESSAGES`, `BAN_MEMBERS`)*
- **`undeafen`** : Undeafens the provided user. *(User: `DEAFEN_MEMBERS` | Bot: `SEND_MESSAGES`, `DEAFEN_MEMBERS`)*
- **`voicemove`** *(Aliases: `move`)* : Moves the provided user to a different voice channel. *(User: `MOVE_MEMBERS` | Bot: `SEND_MESSAGES`, `MOVE_MEMBERS`)*

</details>

<details>
<summary><strong>📣 Utilities (14 Commands)</strong></summary>

- **`about`** : About Azure. *(Bot: `SEND_MESSAGES`)*
- **`addemoji`** *(Aliases: `em`)* : Creates custom emoji (Nitro Required). *(User: `MANAGE_EMOJIS_AND_STICKERS` | Bot: `SEND_MESSAGES`, `MANAGE_EMOJIS_AND_STICKERS`)*
- **`announce`** : Announces in provided channel. *(User: `MANAGE_GUILD` | Bot: `SEND_MESSAGES`)*
- **`avatar`** *(Aliases: `av`, `pfp`)* : Displays the avatar. *(Bot: `SEND_MESSAGES`)*
- **`createembed`** *(Aliases: `crem`)* : Creates and sends embed in the provided channel. *(User: `MANAGE_GUILD` | Bot: `SEND_MESSAGES`)*
- **`help`** : Displays all the commands in the bot. *(Bot: `SEND_MESSAGES`)*
- **`invite`** : Shows invite link for the bot. *(Bot: `SEND_MESSAGES`)*
- **`nickname`** *(Aliases: `nick`)* : Changes User Nickname. *(User: `MANAGE_NICKNAMES` | Bot: `SEND_MESSAGES`)*
- **`ping`** *(Aliases: `ms`)* : Shows the latency of the bot. *(Bot: `SEND_MESSAGES`)*
- **`remind`** : Set a reminder (also works as a timer). *(Bot: `SEND_MESSAGES`)*
- **`report`** : Report a bug of the bot. *(Bot: `SEND_MESSAGES`)*
- **`resetnickname`** *(Aliases: `rnick`)* : Resets User Nickname. *(User: `MANAGE_NICKNAMES` | Bot: `SEND_MESSAGES`)*
- **`snipe`** : Displays the latest deleted message. *(User: `MANAGE_MESSAGES` | Bot: `SEND_MESSAGES`)*
- **`suggest`** : Suggest new feature for the bot. *(Bot: `SEND_MESSAGES`)*

</details>

## License

This project is licensed under the MIT License.
