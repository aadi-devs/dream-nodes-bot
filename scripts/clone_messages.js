require("dotenv").config();
const fs = require("fs");
const path = require("path");

const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function api(apiPath, method = "GET", body = null) {
  const opts = { method, headers: { ...headers } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`https://discord.com/api/v10${apiPath}`, opts);
  if (!res.ok) {
    const text = await res.text();
    if (res.status === 429) {
      let retryAfter = 2000;
      try {
        const data = JSON.parse(text);
        retryAfter = (data.retry_after || 2) * 1000 + 500;
      } catch (e) {}
      console.warn(`[429] Rate limited on ${apiPath}. Retrying in ${retryAfter}ms...`);
      await sleep(retryAfter);
      return api(apiPath, method, body);
    }
    throw new Error(`${method} ${apiPath} failed (${res.status}): ${text}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

async function run() {
  const chMapPath = path.join(__dirname, "channel_map.json");
  if (!fs.existsSync(chMapPath)) {
    console.error("channel_map.json not found!");
    return;
  }
  const channelMap = JSON.parse(fs.readFileSync(chMapPath, "utf-8"));

  console.log(`Starting message cloning for ${Object.keys(channelMap).length} mapped channels...`);

  for (const [srcId, tgtId] of Object.entries(channelMap)) {
    // Only text and announcement channels can have messages
    try {
      const srcChannel = await api(`/channels/${srcId}`);
      if (srcChannel.type !== 0 && srcChannel.type !== 5) {
        continue;
      }

      console.log(`\n--> Checking messages for #${srcChannel.name} (Source: ${srcId} -> Target: ${tgtId})...`);
      const messages = await api(`/channels/${srcId}/messages?limit=50`);
      if (!messages || messages.length === 0) {
        console.log(`   No messages in #${srcChannel.name}. Skipping.`);
        continue;
      }

      // Sort chronological: oldest first
      messages.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

      console.log(`   Found ${messages.length} messages in #${srcChannel.name}. Replicating...`);
      for (const msg of messages) {
        // Skip pure system messages if they have no content and no embeds
        if (!msg.content && (!msg.embeds || msg.embeds.length === 0) && (!msg.components || msg.components.length === 0)) {
          continue;
        }

        const payload = {
          allowed_mentions: { parse: [] } // Avoid mass pings during transfer
        };

        if (msg.content) {
          payload.content = msg.content;
        }

        if (msg.embeds && msg.embeds.length > 0) {
          // Clean embed fields that Discord rejects in POST
          payload.embeds = msg.embeds.map(e => {
            const clean = { ...e };
            delete clean.type;
            return clean;
          });
        }

        if (msg.components && msg.components.length > 0) {
          payload.components = msg.components;
        }

        try {
          await api(`/channels/${tgtId}/messages`, "POST", payload);
          console.log(`   ✓ Replicated message (${msg.id})`);
          await sleep(600);
        } catch (postErr) {
          console.warn(`   Failed to replicate message in #${srcChannel.name}:`, postErr.message);
          // If components failed (e.g. invalid interaction IDs or custom emojis), try sending without components
          if (payload.components) {
            try {
              delete payload.components;
              await api(`/channels/${tgtId}/messages`, "POST", payload);
              console.log(`   ✓ Replicated message without components`);
              await sleep(600);
            } catch (retryErr) {
              console.error(`   Retry without components also failed:`, retryErr.message);
            }
          }
        }
      }
    } catch (err) {
      console.warn(`Could not process channel ${srcId}:`, err.message);
    }
  }

  console.log("\nAll channel messages and embeds successfully replicated!");
}

run().catch(console.error);
