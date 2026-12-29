import { logger } from '../utils/logger.js';

export const botConfig = {
  // =========================
  // BOT PRESENCE (what users see under the bot name)
  // =========================
  // `status` options:
  // - "online"    = green dot
  // - "idle"      = yellow moon
  // - "dnd"       = red do-not-disturb
  // - "invisible" = appears offline
  presence: {
    // Current online state shown on Discord.
    status: "online",

    // Activity lines shown under the bot name.
    // `type` number mapping from Discord:
    // 0 = Playing
    // 1 = Streaming
    // 2 = Listening
    // 3 = Watching
    // 4 = Custom
    // 5 = Competing
    activities: [
      {
        name: "Custom Status", // required by Discord API, not shown in the client
        state: "Hosting",     // this is what people actually see
        type: 4,               // Custom
      },
    ],
  },

  // =========================
  // COMMAND BEHAVIOR
  // =========================
  commands: {
    // Bot owner user IDs (comma-separated in OWNER_IDS env var).
    // Owners can access owner/admin-level bot commands.
    owners: process.env.OWNER_IDS?.split(",").map((id) => id.trim()).filter(Boolean) || [],

    // Default wait time between command uses (in seconds).
    defaultCooldown: 3,

    // If true, old commands are removed before re-registering.
    deleteCommands: false,

    // Optional server ID retained for tutorial compatibility; not used for command registration.
    testGuildId: process.env.TEST_GUILD_ID,

    // When true (or MAINTENANCE_MODE=true), only bot owners can run commands.
    maintenanceMode: process.env.MAINTENANCE_MODE === "true",

    // Command prefix for text-based commands (e.g., "!" for "!ping").
    // Supports both slash commands and prefix commands.
    prefix: process.env.PREFIX || "!",
  },

  // =========================
  // APPLICATIONS SYSTEM
  // =========================
  applications: {
    // Default questions shown when someone fills out an application.
    defaultQuestions: [
      { question: "What is your name?", required: true },
      { question: "How old are you?", required: true },
      { question: "Why do you want to join?", required: true },
    ],

    // Embed colors by application status.
    statusColors: {
      pending: "#FFA500",
      approved: "#00FF00",
      denied: "#FF0000",
    },

    // How long users must wait before submitting another application (hours).
    applicationCooldown: 24,

    // Auto-delete denied applications after this many days.
    deleteDeniedAfter: 7,

    // Auto-delete approved applications after this many days.
    deleteApprovedAfter: 30,

    // Role IDs allowed to manage applications.
    managerRoles: [], // Will be populated from environment or database
  },

  // =========================
  // EMBED COLORS & BRANDING
  // =========================
  // IMPORTANT: This is the SINGLE SOURCE OF TRUTH for all bot colors
  embeds: {
    colors: {
      // Main brand colors.
      primary: "#336699",
      secondary: "#2F3136",

      // Standard status colors for success/error/warning/info messages.
      success: "#57F287",
      error: "#ED4245",
      warning: "#FEE75C",
      info: "#3498DB",

      // Neutral utility colors.
      light: "#FFFFFF",
      dark: "#202225",
      gray: "#99AAB5",

      // Discord-style palette shortcuts.
      blurple: "#5865F2",
      green: "#57F287",
      yellow: "#FEE75C",
      fuchsia: "#EB459E",
      red: "#ED4245",
      black: "#000000",

      // Feature-specific colors.
      giveaway: {
        active: "#57F287",
        ended: "#ED4245",
      },
      ticket: {
        open: "#57F287",
        claimed: "#FAA61A",
        closed: "#ED4245",
        pending: "#99AAB5",
      },
      economy: "#F1C40F",
      birthday: "#E91E63",
      moderation: "#9B59B6",

      // Ticket priority color mapping.
      priority: {
        none: "#95A5A6",
        low: "#3498db",
        medium: "#2ecc71",
        high: "#f1c40f",
        urgent: "#e74c3c",
      },
    },
    footer: {
      // Default footer text used in bot embeds.
      text: "Titan Bot",
      // Footer icon URL (null = no icon).
      icon: null,
    },
    // Default thumbnail URL for embeds (null = no thumbnail).
    thumbnail: null,
    author: {
      // Optional default embed author block.
      name: null,
      icon: null,
      url: null,
    },
  },

  // =========================
  // ECONOMY SETTINGS
  // =========================
  economy: {
    currency: {
      // Currency display name.
      name: "coins",
      // Plural display name.
      namePlural: "coins",
      // Currency symbol shown in balances.
      symbol: "$",
    },

    // Starting balance for new users.
    startingBalance: 0,

    // Maximum bank amount before upgrades (if upgrades are used).
    baseBankCapacity: 100000,

    // Daily reward amount.
    dailyAmount: 100,

    // Work command random payout range.
    workMin: 10,
    workMax: 100,

    // Beg command random payout range.
    begMin: 5,
    begMax: 50,

    // Command cooldowns (milliseconds).
    cooldowns: {
      daily: 24 * 60 * 60 * 1000,
      work: 60 * 60 * 1000,
      crime: 2 * 60 * 60 * 1000,
      rob: 4 * 60 * 60 * 1000,
    },

    // Chance to succeed when robbing (0.4 = 40%).
    robSuccessRate: 0.4,

    // Jail time after failed rob (milliseconds).
    // 3600000 = 1 hour.
    robFailJailTime: 3600000,
  },

  // =========================
  // SHOP SETTINGS
  // =========================
  // Add shop defaults here when needed.
  shop: {

  },

  // =========================
  // TICKET SYSTEM
  // =========================
  tickets: {
    // Category ID where new tickets are created (null = no forced category).
    defaultCategory: null,

    // Role IDs allowed to manage/support tickets.
    supportRoles: [],

    // Priority options users/staff can assign.
    priorities: {
      none: {
        emoji: "⚪",
        color: "#95A5A6",
        label: "None",
      },
      low: {
        emoji: "🟢",
        color: "#2ECC71",
        label: "Low",
      },
      medium: {
        emoji: "🟡",
        color: "#F1C40F",
        label: "Medium",
      },
      high: {
        emoji: "🔴",
        color: "#E74C3C",
        label: "High",
      },
      urgent: {
        emoji: "🚨",
        color: "#E91E63",
        label: "Urgent",
      },
    },

    // Default priority for new tickets.
    defaultPriority: "none",

    // Category ID where closed tickets are archived.
    archiveCategory: null,

    // Channel ID where ticket logs are sent.
    logChannel: null,
  },

  // =========================
  // GIVEAWAY SETTINGS
  // =========================
  giveaways: {
    // Default giveaway duration in milliseconds.
    // 86400000 = 24 hours.
    defaultDuration: 86400000,

    // Allowed winner count range.
    minimumWinners: 1,
    maximumWinners: 10,

    // Allowed giveaway duration range in milliseconds.
    // 300000 = 5 minutes.
    minimumDuration: 300000,
    // 2592000000 = 30 days.
    maximumDuration: 2592000000,

    // Role IDs allowed to host giveaways.
    allowedRoles: [],

    // Role IDs that bypass giveaway restrictions.
    bypassRoles: [],
  },

  // =========================
  // BIRTHDAY SETTINGS
  // =========================
  birthday: {
    // Role ID given to users on their birthday.
    defaultRole: null,

    // Channel ID where birthday announcements are posted.
    announcementChannel: null,

    // Timezone used to calculate birthday dates.
    timezone: "UTC",
  },

  // =========================
  // VERIFICATION SETTINGS
  // =========================
  verification: {
    // Message shown when posting the verification panel.
    defaultMessage: "Click the button below to verify yourself and gain access to the server!",

    // Text on the verification button.
    defaultButtonText: "Verify",

    // Automatic verification behavior.
    autoVerify: {
      // How automatic verification decides who is auto-approved:
      // - "none"        = everyone is auto-verified immediately
      // - "account_age" = account must be older than set days
      // - "server_size" = auto-verify everyone only in smaller servers
      defaultCriteria: "none",

      // Days used when `defaultCriteria` is `account_age`.
      defaultAccountAgeDays: 7,

      // Member count threshold used when `defaultCriteria` is `server_size`.
      // Example: 1000 means auto-verify if server has fewer than 1000 members.
      serverSizeThreshold: 1000,

      // Allowed safety limits for account-age requirements.
      // 1 = minimum day, 365 = maximum days.
      minAccountAge: 1,
      maxAccountAge: 365,

      // If true, user receives a DM after verification.
      sendDMNotification: true,

      // Human-readable descriptions for each criteria mode.
      criteria: {
        account_age: "Account must be older than specified days",
        server_size: "All users if server has less than 1000 members",
        none: "All users immediately"
      }
    },

    // Minimum time between verification attempts (milliseconds).
    // 5000 = 5 seconds.
    verificationCooldown: 5000,

    // Maximum failed attempts allowed inside the time window below.
    maxVerificationAttempts: 3,

    // Time window for counting attempts (milliseconds).
    // 60000 = 1 minute.
    attemptWindow: 60000,

    // In-memory safety limits (helps avoid unbounded memory growth).
    maxCooldownEntries: 10000,
    maxAttemptEntries: 10000,
    // Cleanup frequency for cooldown/attempt maps (milliseconds).
    // 300000 = 5 minutes.
    cooldownCleanupInterval: 300000,
    // Maximum metadata payload size for audit entries (bytes).
    maxAuditMetadataBytes: 4096,
    // Maximum number of audit entries kept in memory.
    maxInMemoryAuditEntries: 1000,
    // If true, log every verification action.
    logAllVerifications: true,
    // If true, preserve verification audit history.
    keepAuditTrail: true,
  },

  // =========================
  // WELCOME / GOODBYE MESSAGES
  // =========================
  welcome: {
    // Welcome template posted when a user joins.
    // Placeholders: {user}, {server}, {memberCount}
    defaultWelcomeMessage:
      "Welcome {user} to {server}! We now have {memberCount} members!",
    // Goodbye template posted when a user leaves.
    // Placeholders: {user}, {memberCount}
    defaultGoodbyeMessage:
      "{user} has left the server. We now have {memberCount} members.",
    // Channel ID for welcome messages.
    defaultWelcomeChannel: null,
    // Channel ID for goodbye messages.
    defaultGoodbyeChannel: null,
  },

  // =========================
  // COUNTER CHANNELS
  // =========================
  counters: {
    defaults: {
      // Default naming/description templates for counter entries.
      name: "{name} Counter",
      description: "Server {name} counter",
      // Channel type used for counters (typically "voice").
      type: "voice",
      // Channel name format. `{count}` is replaced automatically.
      channelName: "{name}-{count}",
    },
    permissions: {
      // Default denied permissions for the counter channel.
      deny: ["VIEW_CHANNEL"],
      // Default allowed permissions for the counter channel.
      allow: ["VIEW_CHANNEL", "CONNECT", "SPEAK"],
    },
    messages: {
      // Default response messages for counter actions.
      created: "✅ Created counter **{name}**",
      deleted: "🗑️ Deleted counter **{name}**",
      updated: "🔄 Updated counter **{name}**",
    },
    types: {
      // Built-in counter types and how each count is calculated.
      members: {
        name: "👥 Members",
        description: "Total members in the server",
        getCount: (guild) => guild.memberCount.toString(),
      },
      bots: {
        name: "🤖 Bots",
        description: "Total bot accounts in the server",
        getCount: (guild) =>
          guild.members.cache.filter((m) => m.user.bot).size.toString(),
      },
      members_only: {
        name: "👤 Humans",
        description: "Total human members (non-bots)",
        getCount: (guild) =>
          guild.members.cache.filter((m) => !m.user.bot).size.toString(),
      },
    },
  },

  // =========================
  // GENERIC BOT MESSAGES
  // =========================
  messages: {
    noPermission: "You do not have permission to use this command.",
    cooldownActive: "Please wait {time} before using this command again.",
    errorOccurred: "An error occurred while executing this command.",
    missingPermissions:
      "I am missing required permissions to perform this action.",
    commandDisabled: "This command has been disabled.",
    maintenanceMode: "The bot is currently in maintenance mode.",
  },

  // =========================
  // FEATURE TOGGLES
  // =========================
  // Set any feature to `false` to disable it globally.
  features: {
    // Core systems.
    economy: true,
    leveling: true,
    moderation: true,
    logging: true,
    welcome: true,

    // Community engagement systems.
    tickets: true,
    giveaways: true,
    birthday: true,
    counter: true,

    // Security and self-service systems.
    verification: true,
    reactionRoles: true,
    joinToCreate: true,

    // Utility/quality-of-life modules.
    voice: true,
    search: true,
    tools: true,
    utility: true,
    community: true,
    fun: true,
    music: true,
  },
};

export function validateConfig(config) {
  const errors = [];

  if (process.env.NODE_ENV !== 'production') {
    logger.debug('Environment variables check:');
    logger.debug('DISCORD_TOKEN exists:', !!process.env.DISCORD_TOKEN);
    logger.debug('TOKEN exists:', !!process.env.TOKEN);
    logger.debug('CLIENT_ID exists:', !!process.env.CLIENT_ID);
    logger.debug('GUILD_ID exists:', !!process.env.GUILD_ID);
    logger.debug('POSTGRES_HOST exists:', !!process.env.POSTGRES_HOST);
    logger.debug('NODE_ENV:', process.env.NODE_ENV);
  }

  if (!process.env.DISCORD_TOKEN && !process.env.TOKEN) {
    errors.push("Bot token is required (DISCORD_TOKEN or TOKEN environment variable)");
  }

  if (!process.env.CLIENT_ID) {
    errors.push("Client ID is required (CLIENT_ID environment variable)");
  }

  if (process.env.NODE_ENV === 'production') {
    // A full connection URL (DATABASE_URL / POSTGRES_URL) satisfies all Postgres
    // requirements, matching how src/config/database/postgres.js resolves the pool config.
    const hasConnectionUrl = Boolean(process.env.POSTGRES_URL || process.env.DATABASE_URL);

    if (!hasConnectionUrl) {
      if (!process.env.POSTGRES_HOST) {
        errors.push("PostgreSQL connection is required in production (set DATABASE_URL/POSTGRES_URL, or POSTGRES_HOST)");
      }
      if (!process.env.POSTGRES_USER) {
        errors.push("PostgreSQL user is required in production (set DATABASE_URL/POSTGRES_URL, or POSTGRES_USER)");
      }
      if (!process.env.POSTGRES_PASSWORD) {
        errors.push("PostgreSQL password is required in production (set DATABASE_URL/POSTGRES_URL, or POSTGRES_PASSWORD)");
      }
    }
  }

  return errors;
}

const configErrors = validateConfig(botConfig);
if (configErrors.length > 0) {
  logger.error("Bot configuration errors:", configErrors.join("\n"));
  if (process.env.NODE_ENV === "production") {
    process.exit(1);
  }
}

export const BotConfig = botConfig;

const COMMAND_CATEGORY_FEATURE_MAP = {
  birthday: "birthday",
  community: "community",
  economy: "economy",
  fun: "fun",
  giveaway: "giveaways",
  jointocreate: "joinToCreate",
  leveling: "leveling",
  logging: "logging",
  moderation: "moderation",
  music: "music",
  reaction_roles: "reactionRoles",
  search: "search",
  serverstats: "counter",
  ticket: "tickets",
  tools: "tools",
  utility: "utility",
  verification: "verification",
  welcome: "welcome",
};

function normalizeCategoryKey(category) {
  return String(category || "").trim().toLowerCase().replace(/\s+/g, "_");
}

export function getCommandPrefix() {
  return botConfig.commands?.prefix ?? "!";
}

export function getBotOwners() {
  return (botConfig.commands?.owners ?? [])
    .map((id) => String(id).trim())
    .filter(Boolean);
}

export function isBotOwner(userId) {
  if (!userId) {
    return false;
  }

  return getBotOwners().includes(String(userId));
}

export function isMaintenanceMode() {
  return botConfig.commands?.maintenanceMode === true;
}

export function getBotMessage(key, replacements = {}) {
  let message = botConfig.messages?.[key] || key;

  for (const [placeholder, value] of Object.entries(replacements)) {
    message = message.replace(new RegExp(`\\{${placeholder}\\}`, "g"), String(value));
  }

  return message;
}

export function isFeatureEnabled(featureKey) {
  if (!featureKey) {
    return true;
  }

  return botConfig.features?.[featureKey] !== false;
}

export function isCommandCategoryEnabled(category) {
  const normalized = normalizeCategoryKey(category);

  if (!normalized || normalized === "core") {
    return true;
  }

  const featureKey = COMMAND_CATEGORY_FEATURE_MAP[normalized];
  if (!featureKey) {
    return true;
  }

  return isFeatureEnabled(featureKey);
}

export function getApplicationStatusColor(status) {
  const colors = botConfig.applications?.statusColors || {};
  const hex = colors[status];
  return hex ? getColor(hex) : getColor(status === "approved" ? "success" : status === "denied" ? "error" : "warning");
}

export function getDefaultApplicationQuestions() {
  return (botConfig.applications?.defaultQuestions || []).map((entry) =>
    typeof entry === "string" ? entry : entry.question,
  ).filter(Boolean);
}

export function getColor(path, fallback = "#99AAB5") {
  
  if (typeof path === "number") return path;
  if (typeof path === "string" && path.startsWith("#")) {
    
    return parseInt(path.replace("#", ""), 16);
  }
  const result = path
    .split(".")
    .reduce(
      (obj, key) => (obj && obj[key] !== undefined ? obj[key] : fallback),
      botConfig.embeds.colors,
    );
  
  if (typeof result === "string" && result.startsWith("#")) {
    return parseInt(result.replace("#", ""), 16);
  }
  return result;
}

export function getRandomColor() {
  const colors = Object.values(botConfig.embeds.colors).flatMap((color) =>
    typeof color === "string" ? color : Object.values(color),
  );
  return colors[Math.floor(Math.random() * colors.length)];
}

export default botConfig;
const fs = require('fs');
const crypto = require('crypto');
const {
  Client, GatewayIntentBits, Events, SlashCommandBuilder, EmbedBuilder, AttachmentBuilder,
  ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags,
} = require('discord.js');

// ---------- CONFIG (change these) ----------
const GUILD_ID = '';
const COORDINATION_CHANNEL_ID = '';
const EVENT_CHANNEL_ID = '';
const EVENT_HOST_ROLE_ID = '';
const LEAD_HOST_ROLE_ID = '';
const STATS_ROLE_IDS = ['', '']; // Head Custodian, Wooster
const CODE_PRICE = 100;
const WEEKLY_HOST_LIMIT = 5;
const MONTHLY_REQUIRED = 4;
const COHOSTS_NEEDED = 10;
// -------------------------------------------

const DATA_PATH = process.env.DATA_PATH || 'data.json';
const db = fs.existsSync(DATA_PATH)
  ? JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'))
  : { nextId: 1, parties: {}, events: [], coins: {} };
db.events.forEach(e => { if (e.state === 'sending') e.state = 'pending'; });
const save = () => fs.writeFileSync(DATA_PATH, JSON.stringify(db));

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers] });

const hasRole = (m, ...ids) => ids.some(id => m.roles.cache.has(id));
const isHost = m => hasRole(m, EVENT_HOST_ROLE_ID, LEAD_HOST_ROLE_ID);
const partyOf = uid => Object.values(db.parties).find(p => p.members[uid] === true);

function weekStart() {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.getTime();
}
function monthStart() {
  const d = new Date();
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
}
const countEvents = (uid, since = 0, role) => db.events.filter(e =>
  e.state === 'counted' && e.sentAt >= since && e.hosts[uid] && (!role || e.hosts[uid] === role)).length;

function newParty(leader) {
  const id = String(db.nextId++);
  db.parties[id] = { id, leader, code: null, members: { [leader]: true } };
  save();
  return db.parties[id];
}
// The party this member leads (creates a solo one if they have none)
function leaderParty(member) {
  if (!isHost(member)) return null;
  const p = partyOf(member.id) || newParty(member.id);
  return p.leader === member.id ? p : null;
}

async function publish(e) {
  e.state = 'sending';
  try {
    const channel = await client.channels.fetch(EVENT_CHANNEL_ID);
    const party = db.parties[e.partyId];
    const ids = [...new Set([e.leader, ...Object.entries(party?.members || {})
      .filter(([, accepted]) => accepted).map(([id]) => id)])];
    const embed = new EmbedBuilder().setTitle(e.title).setDescription(e.description)
      .addFields(
        { name: 'Difficulty', value: e.difficulty },
        { name: 'Event Hosts', value: ids.map(id => `<@${id}>`).join('\n') });
    if (e.code) embed.addFields({ name: 'Room Code', value: `\`${e.code}\`` });
    const files = [];
    if (e.image) {
      files.push(new AttachmentBuilder(Buffer.from(e.image, 'base64'), { name: e.imageName }));
      embed.setImage(`attachment://${e.imageName}`);
    }
    const msg = await channel.send({ embeds: [embed], files });
    Object.assign(e, { state: 'sent', sentAt: Date.now(), messageId: msg.id, image: null });
    e.hosts = Object.fromEntries(ids.map(id => [id, id === e.leader ? 'host' : 'cohost']));
  } catch (err) {
    e.state = 'pending';
    e.sendAt = Date.now() + 60000;
    throw err;
  } finally {
    save();
  }
}

let busy = false;
async function tick() {
  if (busy) return;
  busy = true;
  for (const e of db.events) {
    try {
      if (e.state === 'pending' && e.sendAt <= Date.now()) await publish(e);
      // Counts only if the message is still up after 30 minutes
      if (e.state === 'sent' && Date.now() - e.sentAt >= 30 * 60000) {
        const channel = await client.channels.fetch(EVENT_CHANNEL_ID);
        await channel.messages.fetch({ message: e.messageId, force: true });
        e.state = 'counted';
        save();
      }
    } catch (err) {
      if (err.code === 10008) { e.state = 'void'; save(); } // message was deleted
      else console.error(err);
    }
  }
  busy = false;
}

const cmd = (name, description) => new SlashCommandBuilder().setName(name).setDescription(description);
const commands = [
  cmd('teamcreate', 'Create an event team')
    .addUserOption(o => o.setName('user1').setDescription('Teammate').setRequired(true))
    .addUserOption(o => o.setName('user2').setDescription('Teammate'))
    .addUserOption(o => o.setName('user3').setDescription('Teammate')),
  cmd('teamview', 'See who is in the party')
    .addUserOption(o => o.setName('leader').setDescription('Whose party')),
  cmd('eventsetup', 'Buy a 7-letter room code'),
  cmd('codeoptions', 'Replace the generated code')
    .addStringOption(o => o.setName('code').setDescription('Your code').setRequired(true).setMaxLength(50)),
  cmd('sendevent', 'Send or schedule an event')
    .addStringOption(o => o.setName('title').setDescription('Event title').setRequired(true).setMaxLength(256))
    .addStringOption(o => o.setName('difficulty').setDescription('Who it is for').setRequired(true).setMaxLength(1024))
    .addStringOption(o => o.setName('description').setDescription('Details').setRequired(true).setMaxLength(4000))
    .addIntegerOption(o => o.setName('delay_minutes').setDescription('Leave empty to send now').setMinValue(0).setMaxValue(10080))
    .addAttachmentOption(o => o.setName('image').setDescription('Cover image')),
  cmd('leaveevent', 'Leave your party (leaders disband it)'),
  cmd('stats', 'Your event stats'),
  cmd('eventstats', 'Program activity overview'),
  cmd('addcoins', 'Give coins (lead hosts only)')
    .addUserOption(o => o.setName('user').setDescription('Who').setRequired(true))
    .addIntegerOption(o => o.setName('amount').setDescription('How many').setRequired(true)),
];

const handlers = {
  async teamcreate(i, me) {
    if (!hasRole(me, LEAD_HOST_ROLE_ID) && countEvents(me.id, 0, 'cohost') < COHOSTS_NEEDED)
      return `You need ${COHOSTS_NEEDED} co-hosted events or the lead host role.`;
    let party = partyOf(me.id);
    if (party && party.leader !== me.id) return 'Use /leaveevent to leave your current party first.';
    const users = ['user1', 'user2', 'user3'].map(n => i.options.getUser(n))
      .filter(u => u && !u.bot && u.id !== me.id);
    if (!users.length) return 'Invite at least one other person.';
    const channel = await client.channels.fetch(COORDINATION_CHANNEL_ID);
    party ||= newParty(me.id);
    for (const u of users) {
      if (u.id in party.members) continue;
      party.members[u.id] = false;
      save();
      const button = (a, label, style) => new ButtonBuilder()
        .setCustomId(`invite:${a}:${party.id}:${u.id}`).setLabel(label).setStyle(style);
      await channel.send({
        content: `<@${u.id}>, <@${me.id}> invited you to their event team.`,
        components: [new ActionRowBuilder().addComponents(
          button('yes', 'Accept', ButtonStyle.Success), button('no', 'Decline', ButtonStyle.Danger))],
      });
    }
    return 'Invites sent.';
  },

  teamview(i, me) {
    const party = partyOf((i.options.getUser('leader') || me).id);
    if (!party) return 'No party found.';
    if (party.leader !== me.id && !isHost(me)) return 'Only the party leader and event hosts can view this.';
    return Object.entries(party.members).map(([id, ok]) =>
      `<@${id}>: ${id === party.leader ? '👑 Leader' : ok ? '✅ Accepted' : '⏳ Not accepted'}`).join('\n');
  },

  eventsetup(i, me) {
    const party = leaderParty(me);
    if (!party) return 'Only an event host leading their own party can do this.';
    if (party.code) return `You already have a code: \`${party.code}\``;
    if ((db.coins[me.id] || 0) < CODE_PRICE) return `You need ${CODE_PRICE} coins to buy a code.`;
    db.coins[me.id] -= CODE_PRICE;
    party.code = Array.from({ length: 7 }, () => String.fromCharCode(65 + crypto.randomInt(26))).join('');
    save();
    return `Your room code is \`${party.code}\`. It will be added to your next event.`;
  },

  codeoptions(i, me) {
    const party = leaderParty(me);
    if (!party) return 'Only an event host leading their own party can do this.';
    if (!party.code) return 'Run /eventsetup first.';
    party.code = i.options.getString('code').replace(/`/g, '');
    save();
    return `Code replaced with \`${party.code}\`.`;
  },

  async sendevent(i, me) {
    const party = leaderParty(me);
    if (!party) return 'Only an event host leading their own party can send events.';
    const used = db.events.filter(e => e.leader === me.id && e.state !== 'void' && e.sendAt >= weekStart()).length;
    if (used >= WEEKLY_HOST_LIMIT) return 'You have reached your weekly hosting limit.';
    const image = i.options.getAttachment('image');
    if (image && !image.contentType?.startsWith('image/')) return 'That file is not an image.';
    const data = image ? Buffer.from(await (await fetch(image.url)).arrayBuffer()).toString('base64') : null;
    const delay = i.options.getInteger('delay_minutes') || 0;
    const e = {
      partyId: party.id, leader: me.id, code: party.code,
      title: i.options.getString('title'),
      difficulty: i.options.getString('difficulty'),
      description: i.options.getString('description'),
      image: data, imageName: image ? `cover.${image.name.split('.').pop().toLowerCase()}` : null,
      sendAt: Date.now() + delay * 60000, state: 'pending', hosts: {},
    };
    db.events.push(e);
    party.code = null;
    save();
    if (delay) return `Event scheduled to send in ${delay} minute(s).`;
    try {
      await publish(e);
      return 'Event sent.';
    } catch (err) {
      console.error(err);
      return 'Sending failed. I will retry in a minute, so check my channel permissions.';
    }
  },

  leaveevent(i, me) {
    const party = partyOf(me.id);
    if (!party) return 'You are not in a party.';
    if (party.leader === me.id) {
      db.events.filter(e => e.partyId === party.id && e.state === 'pending')
        .forEach(e => { e.state = 'void'; e.image = null; });
      delete db.parties[party.id];
      save();
      return 'Party disbanded. Unsent events were cancelled.';
    }
    delete party.members[me.id];
    save();
    return 'You left the party.';
  },

  stats(i, me) {
    const block = since => `Total: ${countEvents(me.id, since)}\n`
      + `As host: ${countEvents(me.id, since, 'host')}\n`
      + `As co-host: ${countEvents(me.id, since, 'cohost')}`;
    return `**This week**\n${block(weekStart())}\n\n**All time**\n${block(0)}\n\n`
      + `Weekly hosting limit: ${WEEKLY_HOST_LIMIT}\nCoins: ${db.coins[me.id] || 0}`;
  },

  async eventstats(i, me) {
    if (!hasRole(me, ...STATS_ROLE_IDS)) return 'Only the Head Custodian and Wooster can use this.';
    const members = await i.guild.members.fetch();
    const rows = [...members.values()].filter(m => !m.user.bot && isHost(m))
      .map(m => ({ name: m.displayName, month: countEvents(m.id, monthStart()), all: countEvents(m.id) }))
      .sort((a, b) => b.month - a.month);
    const total = since => db.events.filter(e => e.state === 'counted' && e.sentAt >= since).length;
    const text = [
      `Events this month: ${total(monthStart())}`,
      `Events all time: ${total(0)}`,
      `Hosts participating this month: ${rows.filter(r => r.month).length}/${rows.length}`, '',
      ...rows.map(r => `${r.month >= MONTHLY_REQUIRED ? '✅' : '❌'} ${r.name}: `
        + `${r.month}/${MONTHLY_REQUIRED} this month, ${r.all} all time`),
    ].join('\n');
    if (text.length <= 1900) return text;
    return { files: [new AttachmentBuilder(Buffer.from(text), { name: 'eventstats.txt' })] };
  },

  addcoins(i, me) {
    if (!hasRole(me, LEAD_HOST_ROLE_ID)) return 'Lead event hosts only.';
    const user = i.options.getUser('user');
    const amount = i.options.getInteger('amount');
    db.coins[user.id] = (db.coins[user.id] || 0) + amount;
    save();
    return `Added ${amount} coins to <@${user.id}>.`;
  },
};

async function onButton(i) {
  const [, answer, partyId, userId] = i.customId.split(':');
  const fail = content => i.reply({ content, flags: MessageFlags.Ephemeral });
  if (i.user.id !== userId) return fail('This invite is not for you.');
  const party = db.parties[partyId];
  if (party?.members[userId] !== false) return fail('This invite is no longer active.');
  if (answer === 'yes') {
    if (partyOf(userId)) return fail('Use /leaveevent to leave your current party first.');
    party.members[userId] = true;
  } else {
    delete party.members[userId];
  }
  save();
  await i.update({ content: `<@${userId}> ${answer === 'yes' ? 'joined the event team ✅' : 'declined ❌'}`, components: [] });
}

client.on(Events.InteractionCreate, async i => {
  try {
    if (i.isButton() && i.customId.startsWith('invite:')) return await onButton(i);
    if (!i.isChatInputCommand() || !handlers[i.commandName]) return;
    await i.deferReply({ flags: MessageFlags.Ephemeral });
    const out = await handlers[i.commandName](i, i.member);
    await i.editReply(typeof out === 'string' ? { content: out, allowedMentions: { parse: [] } } : out);
  } catch (err) {
    console.error(err);
    if (i.deferred) await i.editReply('Something went wrong.').catch(() => {});
  }
});

client.once(Events.ClientReady, async () => {
  const guild = await client.guilds.fetch(GUILD_ID);
  await guild.commands.set(commands.map(c => c.toJSON()));
  setInterval(tick, 30000);
  console.log('Bot is ready');
});

client.login(process.env.MTU4NzU0MjY5MTAxNTU2NTMxNA.Gszhrc.aXBGzvMXE6JKHXZNz_GoD8-4brO-673IuTDPiM);
