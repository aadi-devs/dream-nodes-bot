require('dotenv').config();

const TOKEN = process.env.DISCORD_TOKEN;
const channelId = '1576498672445689918';

async function fixWelcomeMessages() {
  const getRes = await fetch(`https://discord.com/api/v10/channels/${channelId}/messages?limit=20`, {
    headers: { Authorization: `Bot ${TOKEN}` }
  });
  const msgs = await getRes.json();
  console.log(`Found ${msgs.length} messages in welcome channel.`);

  for (const msg of msgs) {
    if (msg.components && msg.components[1]?.components?.[0]?.components?.[0]?.content) {
      let content = msg.components[1].components[0].components[0].content;
      console.log(`\nInspecting message ${msg.id}...`);

      const needsFix =
        content.includes('1574120435828662512') ||
        content.includes('1573281463858630726') ||
        content.includes('1573337308529434756') ||
        content.includes('1573281486822445128');

      if (!needsFix) {
        console.log(`Message ${msg.id} already has updated channel links.`);
        continue;
      }

      const updatedContent = content
        .replace(/1574120435828662512/g, '1576498820970188830') // #✦・ɢᴇɴᴇʀᴀʟ-ᴄʜᴀᴛ
        .replace(/1573281463858630726/g, '1576498688010878998') // #𖹭ᐟ・ᴛᴇʀᴍꜱ-ᴀɴᴅ-ʀᴇꜰᴜɴᴅ-ᴘᴏʟɪᴄʏ
        .replace(/1573337308529434756/g, '1576498694969106465') // #𖹭ᐟ・ᴜᴘᴅᴀᴛᴇꜱ
        .replace(/1573281486822445128/g, '1576498710412533870'); // #♘・ʙᴜᴅɢᴇᴛ-ᴘʟᴀɴꜱ

      msg.components[1].components[0].components[0].content = updatedContent;

      const patchRes = await fetch(`https://discord.com/api/v10/channels/${channelId}/messages/${msg.id}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bot ${TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          flags: 32768,
          components: msg.components
        })
      });

      console.log(`Patched message ${msg.id}: status ${patchRes.status}`);
      if (!patchRes.ok) {
        const err = await patchRes.text();
        console.error('Patch error:', err);
      } else {
        console.log('Successfully updated channel links for message', msg.id);
      }
    }
  }
}

fixWelcomeMessages().catch(console.error);
