const TelegramBot = require('node-telegram-bot-api');
const https = require('https');

// Bot token
const TOKEN = '8458340259:AAF1a86HlSoPvZoLGuBkg6772T7eht_TZkE';

// Create bot
const bot = new TelegramBot(TOKEN, { polling: true });

// Contract addresses
const GHOST_ADDRESS = '0x601CE35D2aD556599F796323c98b25a8d5D17777';
const POOLS = {
  500: '0x38847b47dD95a97B48F480c20B988b050Cdc80Ab',
  5000: '0x4C5F83411AfA37e11DD274C8bFa2B7a052A4D3e4',
  50000: '0x273fFc1ab2873b8A1A7cc73dAF92eCc144C67a2e',
  500000: '0xBc8C4062B8e898C2AeE7f0AF686cE3C189392E22',
  5000000: '0xd063fdF34a389557bB8E6b94343d7F6BBB66776e'
};

// Links
const LINKS = {
  website: 'https://ghost-protocol.xyz',
  app: 'https://ghost-protocol.xyz',
  twitter: 'https://x.com/GhostProtocolHQ',
  telegram: 'https://t.me/GhostProtocolHQ',
  buy: 'https://nad.fun/tokens/0x601CE35D2aD556599F796323c98b25a8d5D17777'
};

// Ghost ASCII art
const GHOST_ART = `
    .-"""-.
   /        \\
  |  O    O  |
  |    __    |
   \\  \\__/  /
    '-.____.-'
     |      |
     |      |
    _|  ||  |_
   (___)(_____)
`;

// Welcome message
const WELCOME_MESSAGE = `
👻 *Welcome to Ghost Protocol Bot!*

Ghost Protocol is a privacy mixer on Monad that breaks the on-chain link between deposits and withdrawals using zero-knowledge proofs.

*Commands:*
/start - Show this message
/help - How Ghost Protocol works
/price - $GHOST token price
/pools - Pool statistics
/stake - Staking info
/faq - Frequently asked questions
/links - Official links

_Your transactions, your business._ 🔒
`;

// Help message
const HELP_MESSAGE = `
🔒 *How Ghost Protocol Works*

*1. Deposit*
Deposit MON into a pool and receive a secret note. This note is the ONLY way to withdraw your funds.

*2. Wait*
Let your deposit mix with others in the pool. The more deposits, the better your privacy.

*3. Withdraw*
Use your note to withdraw to ANY address. Zero-knowledge proofs ensure no one can link your deposit to withdrawal.

⚠️ *Important:* SAVE YOUR NOTE! Without it, your funds cannot be recovered.

*Pool Sizes:*
• 500 MON
• 5,000 MON
• 50,000 MON
• 500,000 MON
• 5,000,000 MON

*Fee:* 1% on deposits

🔗 Try it: ${LINKS.app}
`;

// FAQ message
const FAQ_MESSAGE = `
❓ *Frequently Asked Questions*

*Is Ghost Protocol safe?*
Yes! We use battle-tested zero-knowledge proof technology. Your funds are secured by smart contracts on Monad.

*What if I lose my note?*
Your funds are LOST forever. We cannot recover them. Always save your note in multiple secure places.

*Why do I need privacy?*
• Protect from hackers targeting wealthy wallets
• Keep business transactions confidential
• Financial privacy is a right

*What is $GHOST token?*
The governance token for Ghost Protocol. Stake to earn rewards and vote on proposals.

*How long should I wait before withdrawing?*
Longer = better privacy. Wait for more deposits to mix with yours. At minimum, wait a few hours.

*Is this legal?*
Ghost Protocol is a privacy tool, like cash. We offer optional compliance tools for tax/legal needs.

More questions? Ask in our Telegram: ${LINKS.telegram}
`;

// Staking message
const STAKE_MESSAGE = `
💰 *Ghost Protocol Staking*

Stake $GHOST to earn rewards from protocol fees!

*Lock Tiers:*
• No lock: 1x rewards
• 30 days: 1.5x rewards
• 90 days: 2x rewards
• 180 days: 3x rewards

*Benefits:*
✅ Earn share of protocol fees
✅ Governance voting power
✅ Access to exclusive features

*How to stake:*
1. Go to ${LINKS.app}
2. Click "Voting" 
3. Connect wallet
4. Stake your $GHOST

_Rewards are distributed instantly when fees are collected!_
`;

// Links message
const LINKS_MESSAGE = `
🔗 *Official Ghost Protocol Links*

🌐 Website: ${LINKS.website}
🚀 Launch App: ${LINKS.app}
🐦 Twitter: ${LINKS.twitter}
💬 Telegram: ${LINKS.telegram}
💰 Buy $GHOST: ${LINKS.buy}

📄 Contract: \`${GHOST_ADDRESS}\`

⚠️ Only use official links! Beware of scams.
`;

// /start command
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, WELCOME_MESSAGE, { parse_mode: 'Markdown' });
});

// /help command
bot.onText(/\/help/, (msg) => {
  bot.sendMessage(msg.chat.id, HELP_MESSAGE, { parse_mode: 'Markdown' });
});

// /faq command
bot.onText(/\/faq/, (msg) => {
  bot.sendMessage(msg.chat.id, FAQ_MESSAGE, { parse_mode: 'Markdown' });
});

// /stake command
bot.onText(/\/stake/, (msg) => {
  bot.sendMessage(msg.chat.id, STAKE_MESSAGE, { parse_mode: 'Markdown' });
});

// /links command
bot.onText(/\/links/, (msg) => {
  bot.sendMessage(msg.chat.id, LINKS_MESSAGE, { parse_mode: 'Markdown' });
});

// /price command
bot.onText(/\/price/, async (msg) => {
  bot.sendMessage(msg.chat.id, '🔍 Fetching $GHOST price...');
  
  try {
    // Try to get price from nad.fun or DEX
    // For now, show placeholder with contract
    const priceMessage = `
👻 *$GHOST Token*

📄 Contract:
\`${GHOST_ADDRESS}\`

📊 View on nad.fun:
${LINKS.buy}

_Price data coming soon!_
`;
    bot.sendMessage(msg.chat.id, priceMessage, { parse_mode: 'Markdown' });
  } catch (error) {
    bot.sendMessage(msg.chat.id, '❌ Could not fetch price. Try again later.');
  }
});

// /pools command
bot.onText(/\/pools/, async (msg) => {
  const poolsMessage = `
🏊 *Ghost Protocol Pools*

*Available Pools:*
• 500 MON Pool
• 5,000 MON Pool
• 50,000 MON Pool
• 500,000 MON Pool
• 5,000,000 MON Pool

*Fee:* 1% on deposits

Larger pools = better privacy
More deposits = stronger anonymity

🚀 Use the app: ${LINKS.app}
`;
  bot.sendMessage(msg.chat.id, poolsMessage, { parse_mode: 'Markdown' });
});

// /ghost command - fun easter egg
bot.onText(/\/ghost/, (msg) => {
  bot.sendMessage(msg.chat.id, '```' + GHOST_ART + '```', { parse_mode: 'Markdown' });
});

// Handle regular messages (simple AI-like responses)
bot.on('message', (msg) => {
  // Skip if it's a command
  if (msg.text && msg.text.startsWith('/')) return;
  
  const text = msg.text?.toLowerCase() || '';
  
  // Simple keyword responses
  if (text.includes('price') || text.includes('cost')) {
    bot.sendMessage(msg.chat.id, `Check $GHOST price here: ${LINKS.buy}`);
  } else if (text.includes('how') && (text.includes('work') || text.includes('use'))) {
    bot.sendMessage(msg.chat.id, HELP_MESSAGE, { parse_mode: 'Markdown' });
  } else if (text.includes('stake') || text.includes('staking')) {
    bot.sendMessage(msg.chat.id, STAKE_MESSAGE, { parse_mode: 'Markdown' });
  } else if (text.includes('safe') || text.includes('secure') || text.includes('rug')) {
    bot.sendMessage(msg.chat.id, '🔒 Ghost Protocol uses audited smart contracts and zero-knowledge proofs. Your funds are secured on-chain. Always save your note - we cannot recover lost notes!');
  } else if (text.includes('buy') || text.includes('token')) {
    bot.sendMessage(msg.chat.id, `💰 Buy $GHOST here: ${LINKS.buy}`);
  } else if (text.includes('fee')) {
    bot.sendMessage(msg.chat.id, '💸 Ghost Protocol charges a 1% fee on deposits. This fee supports protocol development and staker rewards.');
  } else if (text.includes('withdraw')) {
    bot.sendMessage(msg.chat.id, '📤 To withdraw, go to the app, paste your note, enter any recipient address, and click Withdraw. The ZK proof generation takes 30-60 seconds.');
  } else if (text.includes('deposit')) {
    bot.sendMessage(msg.chat.id, '📥 To deposit, connect your wallet, select a pool size, click Deposit, and SAVE YOUR NOTE! Without the note, funds cannot be recovered.');
  } else if (text.includes('note') || text.includes('lost')) {
    bot.sendMessage(msg.chat.id, '⚠️ Your note is the ONLY way to withdraw. If you lose it, your funds are gone forever. We cannot recover them. Save it in multiple secure places!');
  } else if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
    bot.sendMessage(msg.chat.id, '👻 Hey! I\'m the Ghost Protocol Bot. Type /help to learn how privacy mixing works, or /links for official links!');
  } else if (text.includes('thank')) {
    bot.sendMessage(msg.chat.id, '👻 You\'re welcome! Stay spooky! 🔒');
  }
});

console.log('👻 Ghost Protocol Bot is running...');
