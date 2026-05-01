#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const ASSETS = [
  // Logos / favicons
  { url: 'https://claudecode.digirise.ai/digirise-logo.png', dest: 'public/digirise-logo.png' },
  { url: 'https://claudecode.digirise.ai/claude-logo.png', dest: 'public/claude-logo.png' },
  { url: 'https://claudecode.digirise.ai/favicon.ico', dest: 'public/favicon.ico' },
  { url: 'https://claudecode.digirise.ai/favicon-32.png', dest: 'public/favicon-32.png' },
  { url: 'https://claudecode.digirise.ai/icon-192.png', dest: 'public/icon-192.png' },
  { url: 'https://claudecode.digirise.ai/apple-touch-icon.png', dest: 'public/apple-touch-icon.png' },
  { url: 'https://claudecode.digirise.ai/site.webmanifest', dest: 'public/site.webmanifest' },

  // Hero
  { url: 'https://claudecode.digirise.ai/images/v3/hero_automation_v3.webp', dest: 'public/images/v3/hero_automation_v3.webp' },

  // Whitepaper
  { url: 'https://claudecode.digirise.ai/images/v3/whitepaper_cover_v3.webp', dest: 'public/images/v3/whitepaper_cover_v3.webp' },

  // Client logos
  ...['01_gmo','02_denso','03_mecr','04_persol','06_gaie','07_kokuyo','09_sanrex','10_startiaraise','11_assist','12_riskmonster','13_kashiwano','14_willgroup','15_styleedge','20_familycorp','21_iu'].map(name => ({
    url: `https://claudecode.digirise.ai/images/clients/${name}.png`,
    dest: `public/images/clients/${name}.png`
  })),

  // Seminar images
  { url: 'https://claudecode.digirise.ai/images/lecture_crowd_1.png', dest: 'public/images/lecture_crowd_1.png' },
  { url: 'https://claudecode.digirise.ai/images/lecture_crowd_2.png', dest: 'public/images/lecture_crowd_2.png' },
  { url: 'https://claudecode.digirise.ai/images/bigsight_banner.png', dest: 'public/images/bigsight_banner.png' },
  { url: 'https://claudecode.digirise.ai/images/seminar_setup.png', dest: 'public/images/seminar_setup.png' },
  { url: 'https://claudecode.digirise.ai/images/online_seminar.png', dest: 'public/images/online_seminar.png' },

  // Blog thumbs
  { url: 'https://claudecode.digirise.ai/images/v3/blog/16-claude-code-towa.webp', dest: 'public/images/v3/blog/16-claude-code-towa.webp' },
  { url: 'https://claudecode.digirise.ai/images/v3/blog/17-pricing-guide.webp', dest: 'public/images/v3/blog/17-pricing-guide.webp' },
  { url: 'https://claudecode.digirise.ai/images/v3/blog/18-getting-started.webp', dest: 'public/images/v3/blog/18-getting-started.webp' },

  // Note thumbnails (st-note CDN)
  { url: 'https://assets.st-note.com/production/uploads/images/270867080/rectangle_large_type_2_3568b0f3890a9c27fafacfa68160f438.png', dest: 'public/images/note/note_01.png' },
  { url: 'https://assets.st-note.com/production/uploads/images/270668933/rectangle_large_type_2_d306ce043f5f669c3c851f01bb210fa2.png', dest: 'public/images/note/note_02.png' },
  { url: 'https://assets.st-note.com/production/uploads/images/268869062/rectangle_large_type_2_effb8fcb7e1b467c00fcdee387753775.png', dest: 'public/images/note/note_03.png' },
  { url: 'https://assets.st-note.com/production/uploads/images/268648942/rectangle_large_type_2_ff28ddf7d1497ef683f21a7e502107c9.jpeg', dest: 'public/images/note/note_04.jpg' },
  { url: 'https://assets.st-note.com/production/uploads/images/267035076/rectangle_large_type_2_3b4d37f8e264f4afe1a918cdf256603c.png', dest: 'public/images/note/note_05.png' },
  { url: 'https://assets.st-note.com/production/uploads/images/267043311/rectangle_large_type_2_66f8cdd290f80828c1f63bb5575e7ed6.jpeg', dest: 'public/images/note/note_06.jpg' },
  { url: 'https://assets.st-note.com/production/uploads/images/263265941/rectangle_large_type_2_33e9994a942791b4b21a44c01cac7373.jpeg', dest: 'public/images/note/note_07.jpg' },

  // YouTube thumbnails
  ...['wp3wLI3D4EQ','0Mrj51JPQpA','3vo7NAj0K6o','YFVEucJLBNw','QWKuvNUIQL0','yfsv0b4Nf34','MdP81s6RCX4','fVgaw9WDHSk','kg-wHy9uanQ','5qjpsgDTpYk'].map(id => ({
    url: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
    dest: `public/images/youtube/${id}.jpg`
  })),
];

async function downloadOne({ url, dest }) {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.warn(`  ✗ ${dest} (HTTP ${res.status})`);
      return false;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, buf);
    console.log(`  ✓ ${dest} (${(buf.length / 1024).toFixed(1)} KB)`);
    return true;
  } catch (err) {
    console.warn(`  ✗ ${dest} (${err.message})`);
    return false;
  }
}

async function downloadInBatches(items, batchSize = 4) {
  let success = 0, fail = 0;
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const results = await Promise.all(batch.map(downloadOne));
    success += results.filter(Boolean).length;
    fail += results.filter(r => !r).length;
  }
  return { success, fail };
}

console.log(`Downloading ${ASSETS.length} assets…`);
const { success, fail } = await downloadInBatches(ASSETS);
console.log(`\nDone. ${success} ok, ${fail} failed.`);
