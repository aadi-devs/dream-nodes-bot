require("dotenv").config();

const TARGET_GUILD_ID = "1468974005238104066";
const OUR_BOT_ID = "1573271779915337811";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

const sleep = (ms) => new Promise(res => setTimeout(res, ms));

async function run() {
  console.log("--> Fetching guild members...");
  // Use pagination if there are more than 1000 members
  let allMembers = [];
  let after = "0";

  while (true) {
    const res = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/members?limit=1000&after=${after}`, { headers });
    if (!res.ok) {
      throw new Error(`Failed to fetch members: ${res.statusText}`);
    }
    const chunk = await res.json();
    if (!chunk || chunk.length === 0) break;
    allMembers.push(...chunk);
    if (chunk.length < 1000) break;
    after = chunk[chunk.length - 1].user.id;
  }

  console.log(`Total guild members fetched: ${allMembers.length}`);

  // Find all third-party bots
  const botsToKick = allMembers.filter(m => m.user && m.user.bot && m.user.id !== OUR_BOT_ID);
  console.log(`Found ${botsToKick.length} third-party bots to kick.`);

  let kickedCount = 0;
  for (const bot of botsToKick) {
    // STRICT SAFETY CHECK
    if (!bot.user.bot) {
      console.error(`FATAL SAFETY TRIGGER: ${bot.user.username} is NOT a bot! Aborting!`);
      process.exit(1);
    }
    if (bot.user.id === OUR_BOT_ID) {
      console.warn(`SAFETY: Skipping our own bot (${bot.user.username}).`);
      continue;
    }

    console.log(`[${kickedCount + 1}/${botsToKick.length}] Kicking third-party bot: ${bot.user.username}#${bot.user.discriminator || '0'} (ID: ${bot.user.id})...`);
    
    try {
      const delRes = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/members/${bot.user.id}`, {
        method: "DELETE",
        headers: {
          ...headers,
          "X-Audit-Log-Reason": "Server migration cleanup: Removing third-party bots"
        }
      });

      if (delRes.status === 204) {
        console.log(`   ✓ Successfully kicked ${bot.user.username}`);
        kickedCount++;
      } else if (delRes.status === 429) {
        const text = await delRes.text();
        const data = JSON.parse(text);
        const retryAfter = (data.retry_after || 2) * 1000 + 500;
        console.warn(`[429] Rate limited. Waiting ${retryAfter}ms...`);
        await sleep(retryAfter);
        // Retry once
        await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/members/${bot.user.id}`, {
          method: "DELETE",
          headers
        });
        kickedCount++;
      } else {
        const text = await delRes.text();
        console.error(`   ✗ Failed to kick ${bot.user.username} (${delRes.status}): ${text}`);
      }
    } catch (err) {
      console.error(`   ✗ Error kicking ${bot.user.username}:`, err.message);
    }

    await sleep(500);
  }

  console.log(`\nKick complete! Kicked ${kickedCount} third-party bots.`);
  console.log(`Zero human members were touched.`);
}

run().catch(console.error);
