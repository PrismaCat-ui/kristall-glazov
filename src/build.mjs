import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOMS } from './data.mjs';
import { homePage } from './pages/home.mjs';
import { hotelPage } from './pages/hotel.mjs';
import { aquaPage } from './pages/aqua.mjs';
import { pricesPage } from './pages/prices.mjs';
import { offersPage } from './pages/offers.mjs';
import { bookingPage } from './pages/booking.mjs';
import { contactsPage } from './pages/contacts.mjs';
import { rulesPage, privacyPage } from './pages/legal.mjs';
import { roomPage } from './pages/room.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const pages = {
  'index.html': homePage(),
  'hotel.html': hotelPage(),
  'aqua.html': aquaPage(),
  'prices.html': pricesPage(),
  'offers.html': offersPage(),
  'booking.html': bookingPage(),
  'contacts.html': contactsPage(),
  'rules.html': rulesPage(),
  'privacy.html': privacyPage(),
};

for (const [file, html] of Object.entries(pages)) {
  fs.writeFileSync(path.join(root, file), html, 'utf8');
  console.log(`built ${file} (${(html.length / 1024).toFixed(1)} KB)`);
}

fs.mkdirSync(path.join(root, 'rooms'), { recursive: true });
for (const room of ROOMS) {
  const html = roomPage(room);
  const file = path.join('rooms', `${room.slug}.html`);
  fs.writeFileSync(path.join(root, file), html, 'utf8');
  console.log(`built ${file}`);
}
