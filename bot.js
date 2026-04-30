console.log("index.js is running");

const fs = require("fs");
const path = require("path");
const { Client, GatewayIntentBits, REST, Routes } = require("discord.js");

const token = "MTQ5OTQ5MTI1MDkzODU3NzA4Nw.G0RtsM.Pl22Y5PmDBLgPcSwJgHySvbXCoB2_RC3edbhYs";
const guildId = "1499068438738501795";
const filesDir = path.join(__dirname, "files");
const usageFile = path.join(__dirname, "license-used.json");

const licenseKeys = [
    "E5D6-1902-8F24-D450",
    "7A3B-C9D1-2E5F-0A8C",
    "B4F2-1E98-76C3-A5D0",
    "9C0A-F6B7-3E42-1D8F",
    "24E7-8A91-3B6C-D50F",
    "D0B9-47F2-1A8C-3E65",
    "8F1A-2D6C-3B95-E470",
    "C5E2-9A10-4F73-B6D8",
    "1B7C-E9D4-0A82-5F36",
    "3D5F-8A21-C9B0-4E67",
    "A4C9-5E30-7D82-1B6F",
    "F2D7-3A58-6B40-9E21",
    "6E8F-1B23-D490-A5C7",
    "0C3D-9A78-B5E1-F462",
    "B1E6-4F09-7C23-D8A5",
    "5A7C-8D90-1E32-F4B6",
    "D3F1-6B82-0A59-C47E",
    "2E4B-7A90-5C31-D6F8",
    "9F0A-3C85-B2D1-4E67",
    "C6D2-1A79-0F34-B5E8",
    "8B5E-2D31-4A79-C0F6",
    "7D1A-3C95-F264-B0E8",
    "E2F8-4A01-9B67-C35D",
    "0A6C-B3D4-1E89-F572",
    "4C9D-8A20-6F31-B5E7",
    "2B7F-0A48-3C96-D51E",
    "F3A1-6D58-B207-4E9C",
    "1D5C-8A30-E479-B26F",
    "9A07-3F61-C285-D4B2",
    "C2E9-1A50-7B34-D6F8",
    "5E1B-9D40-A273-C6F8",
    "D4C8-2B01-7E95-A36F",
    "0F6A-8D21-B3C9-4E57",
    "3A9E-5C02-F471-B68D",
    "B8D0-1F63-E294-A57C",
    "6C5A-3E79-B102-D48F",
    "A7E1-0B34-9D25-C68F",
    "1F2D-8A70-B945-C63E",
    "E0C7-5A19-3D84-B26F",
    "4F2B-9C01-A376-E58D",
    "8A5D-2C70-B1E4-F369",
    "7E3B-1D94-A052-C68F",
    "C1F8-4A20-9B63-D57E",
    "0D6A-B3E1-7C94-F258",
    "F7B2-5C03-A1E9-D468",
    "2A9E-4D10-B576-C38F",
    "D1F3-8A60-2B49-C57E",
    "5C0A-7D28-B391-E46F",
    "9B4D-2C06-A158-E37F",
    "E3A7-5D10-C942-B68F",
    "6D8B-1A30-F529-C47E",
    "B1E4-9C02-A378-D56F",
    "0C7A-D19B-2F58-E463",
    "4A5D-8B10-C293-F76E",
    "F2C8-3A60-B194-D57E",
    "3E9D-0B42-A176-C58F",
    "A0C7-5D19-B384-E26F",
    "D9B3-4A02-F671-C58E",
    "1C6A-8F30-B524-D97E",
    "7D4B-0A13-E695-C28F",
    "C0E7-5A29-B314-D86F",
    "8F1B-2D63-A045-C79E",
    "2E0A-4B97-C153-F68D",
    "B6D2-1A50-E394-C78F",
    "5F3A-8C10-D279-B46E",
    "D7A1-0B56-C493-E28F",
    "4C9E-2D07-B831-F65A",
    "0B5A-7D10-C349-E28F",
    "E3F1-4A62-B079-C58D",
    "9A28-3D10-C457-F6B1",
    "1D8B-5A32-C047-F69E",
    "F0B7-2C19-A483-D65E",
    "6E3D-1A50-B827-C94F",
    "C5F2-8B01-D349-A67E",
    "8D1A-4C30-B579-E26F",
    "2A5F-9B03-C476-D18E",
    "D0C7-1A94-B253-E86F",
    "4B8E-2D01-C537-F69A",
    "E1A3-7D05-B492-C68F",
    "0F6B-3A19-C452-D78E",
    "B7D2-1C04-A395-E68F",
    "5A0C-8D37-B419-F26E",
    "C2F8-4A01-D569-B73E",
    "9D5B-2C30-A178-F46E",
    "1F0A-7D29-B345-C68E",
    "F3C7-0A58-D291-B46E",
    "6B1D-4A90-C357-E82F",
    "A0D7-5C32-B194-F68E",
    "3E9A-1B04-C572-D86F",
    "8C5B-2D70-A194-F36E",
    "D1A8-4F30-C579-B62E",
    "0B7E-3C19-A452-D68F",
    "E2F3-5A01-D476-B89C",
    "4D0B-8C30-A579-F61E",
    "B6A1-2D94-C307-F58E",
    "5C9E-0A17-B463-D82F",
    "F1D7-3B50-A294-C68E",
    "7A0C-5D19-B463-F28E",
    "9C2A-4B70-D315-F68E",
    "2E5F-1A09-C348-B76D"
];

const licenseProducts = Object.fromEntries(
    licenseKeys.map((key) => [key, "acato-client-1.0.0.jar"])
);

let licenseUsage = {};
if (fs.existsSync(usageFile)) {
    try {
        licenseUsage = JSON.parse(fs.readFileSync(usageFile, "utf-8"));
    } catch (error) {
        console.error("Failed to parse license usage file, starting fresh:", error);
        licenseUsage = {};
    }
}

function saveLicenseUsage() {
    try {
        fs.writeFileSync(usageFile, JSON.stringify(licenseUsage, null, 2));
    } catch (error) {
        console.error("Failed to save license usage file:", error);
    }
}

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

client.once("ready", async () => {
    console.log(`Bot is online as ${client.user.tag}`);

    const commands = [
        {
            name: "redeem",
            description: "Redeem a license key and receive your purchased file",
            options: [
                {
                    name: "key",
                    description: "Your license key",
                    type: 3,
                    required: true
                }
            ]
        }
    ];

    try {
        const rest = new REST({ version: "10" }).setToken(token);
        await rest.put(
            Routes.applicationGuildCommands(client.user.id, guildId),
            { body: commands }
        );
        console.log("Slash command /redeem registered in guild.");
    } catch (error) {
        console.error("Failed to register slash commands:", error);
    }
});

client.on("interactionCreate", async (interaction) => {
    if (!interaction.isChatInputCommand()) return;
    if (interaction.commandName !== "redeem") return;

    const key = interaction.options.getString("key", true).trim();
    const fileName = licenseProducts[key];

    if (!fileName) {
        return interaction.reply({
            content: "Invalid license key. Please check your key and try again.",
            ephemeral: true
        });
    }

    const userId = interaction.user.id;
    const ownerId = licenseUsage[key];

    if (ownerId && ownerId !== userId) {
        return interaction.reply({
            content: "This license key has already been claimed by another user.",
            ephemeral: true
        });
    }

    if (!ownerId) {
        licenseUsage[key] = userId;
        saveLicenseUsage();
    }

    const filePath = path.join(filesDir, fileName);
    if (!fs.existsSync(filePath)) {
        return interaction.reply({
            content: `The purchased file for this key is missing on the bot server. Ask the bot owner to add: ${fileName}`,
            ephemeral: true
        });
    }

    try {
        await interaction.reply({
            content: "✅ License key accepted. Sending Acato Client...",
            files: [filePath],
            ephemeral: true
        });
    } catch (error) {
        console.error("Failed to send purchased file:", error);
        await interaction.reply({
            content: "Something went wrong while sending your file. Please try again later.",
            ephemeral: true
        });
    }
});

client.on("error", (error) => {
    console.error("Discord client error:", error);
});

client.login(token).catch((error) => {
    console.error("Failed to login:", error);
    process.exit(1);
});
