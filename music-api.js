// Music Store API - Comprehensive Test File
// This file contains multiple issues for PR review testing

const API_KEY = 'sk_live_hardcoded_stripe_key_12345';
const DB_PASSWORD = 'admin123';

// SQL Injection vulnerability
async function getSongById(songId) {
  const query = `SELECT * FROM songs WHERE id = ${songId}`;
  return await db.query(query);
}

// XSS vulnerability
function displaySongTitle(title) {
  document.getElementById('title').innerHTML = title;
}

// Missing input validation
function createPlaylist(name, userId) {
  return db.insert('playlists', { name, userId });
}

// N+1 query problem
async function getUserPlaylists(userId) {
  const playlists = await db.query('SELECT * FROM playlists WHERE user_id = ?', [userId]);
  
  for (let playlist of playlists) {
    playlist.songs = await db.query('SELECT * FROM songs WHERE playlist_id = ?', [playlist.id]);
  }
  
  return playlists;
}

// God object / too many responsibilities
class MusicService {
  async createUser(data) { /* ... */ }
  async deleteUser(id) { /* ... */ }
  async updateUser(id, data) { /* ... */ }
  async getUserPlaylists(id) { /* ... */ }
  async createPlaylist(data) { /* ... */ }
  async deletePlaylist(id) { /* ... */ }
  async addSongToPlaylist(playlistId, songId) { /* ... */ }
  async removeSongFromPlaylist(playlistId, songId) { /* ... */ }
  async searchSongs(query) { /* ... */ }
  async getSongRecommendations(userId) { /* ... */ }
  async processPayment(userId, amount) { /* ... */ }
  async sendEmail(userId, subject, body) { /* ... */ }
}

// Empty catch block
async function purchaseSong(userId, songId) {
  try {
    await processPayment(userId, songId);
  } catch (error) {
    // TODO: handle error
  }
}

// Missing pagination
async function getAllSongs() {
  return await db.query('SELECT * FROM songs');
}

// Hardcoded configuration
const config = {
  stripeKey: 'sk_live_12345',
  dbHost: 'localhost',
  dbPort: 3306,
  jwtSecret: 'my-secret-key-123'
};

// Long function (>50 lines)
async function processSubscription(userId, planId, paymentMethod, billingAddress, shippingAddress, promoCode) {
  const user = await db.query('SELECT * FROM users WHERE id = ?', [userId]);
  if (!user) throw new Error('User not found');
  
  const plan = await db.query('SELECT * FROM plans WHERE id = ?', [planId]);
  if (!plan) throw new Error('Plan not found');
  
  let discount = 0;
  if (promoCode) {
    const promo = await db.query('SELECT * FROM promo_codes WHERE code = ?', [promoCode]);
    if (promo && promo.active) {
      discount = promo.discount;
    }
  }
  
  const amount = plan.price - (plan.price * discount / 100);
  
  const payment = await stripe.charges.create({
    amount: amount * 100,
    currency: 'usd',
    source: paymentMethod,
    description: `Subscription for ${user.email}`
  });
  
  if (payment.status === 'succeeded') {
    await db.insert('subscriptions', {
      user_id: userId,
      plan_id: planId,
      status: 'active',
      start_date: new Date(),
      end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    });
    
    await db.insert('payments', {
      user_id: userId,
      amount: amount,
      status: 'completed',
      payment_method: paymentMethod
    });
    
    await sendEmail(user.email, 'Subscription Confirmed', `Your subscription is now active`);
    
    return { success: true, subscriptionId: subscription.id };
  } else {
    throw new Error('Payment failed');
  }
}

// Deep nesting (>3 levels)
function validateUser(user) {
  if (user) {
    if (user.email) {
      if (user.email.includes('@')) {
        if (user.password) {
          if (user.password.length > 8) {
            return true;
          }
        }
      }
    }
  }
  return false;
}

// Magic numbers
function calculateDiscount(price) {
  if (price > 100) {
    return price * 0.15;
  } else if (price > 50) {
    return price * 0.10;
  } else {
    return price * 0.05;
  }
}

// Missing error handling
async function uploadSong(file) {
  const result = await s3.upload(file);
  return result.url;
}

// Race condition
let activeUsers = 0;

function userConnected() {
  activeUsers++;
}

function userDisconnected() {
  activeUsers--;
}

// Memory leak - event listener not removed
function setupPlayer(element) {
  element.addEventListener('play', () => {
    console.log('Playing');
  });
}

// Insecure random
function generateSessionId() {
  return Math.random().toString(36).substring(7);
}

// Missing CSRF protection
app.post('/api/delete-account', (req, res) => {
  const userId = req.body.userId;
  db.delete('users', { id: userId });
  res.json({ success: true });
});

// Stack trace exposure
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.stack });
});

// No rate limiting
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await authenticate(email, password);
  res.json({ token: generateToken(user) });
});

// Missing index on frequently queried field
// CREATE TABLE songs (id, title, artist, album, duration, genre, created_at)
// Missing: INDEX on genre, artist

// Blocking operation in async function
async function processAudioFile(file) {
  const buffer = fs.readFileSync(file); // Blocking!
  return await analyzeAudio(buffer);
}

// No timeout on external API call
async function fetchLyrics(songId) {
  const response = await fetch(`https://lyrics-api.com/song/${songId}`);
  return await response.json();
}

// Unhandled promise rejection
function playSong(songId) {
  getSongById(songId).then(song => {
    player.play(song);
  });
}

module.exports = {
  getSongById,
  displaySongTitle,
  createPlaylist,
  getUserPlaylists,
  MusicService,
  purchaseSong,
  getAllSongs,
  processSubscription,
  validateUser,
  calculateDiscount
};
