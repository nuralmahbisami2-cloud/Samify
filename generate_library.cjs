// ============================================================
//   generate_library.cjs (Safe Empty-Lyrics Fallback Version)
//   Run: node generate_library.cjs
// ============================================================
require('dotenv').config();

const axios = require("axios");
const fs = require("fs");
const path = require("path");

// আপনার ফুল ড্রপবক্স এক্সেস টোকেন
const DROPBOX_ACCESS_TOKEN = process.env.VITE_DROPBOX_ACCESS_TOKEN;
const DROPBOX_FOLDER_PATH = "/Playlist";
const OUTPUT_FILE = path.join(__dirname, "src", "data", "musicLibrary.ts");
// ✅ নতুন সচল লিংক:
const DEFAULT_ARTWORK = "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500&q=80";

const dbxHeaders = {
  Authorization: `Bearer ${DROPBOX_ACCESS_TOKEN}`,
  "Content-Type": "application/json",
};

async function listFolderAll(folderPath) {
  let entries = [];
  let cursor = null;
  let hasMore = true;

  while (hasMore) {
    let res;
    if (!cursor) {
      res = await axios.post("https://api.dropboxapi.com/2/files/list_folder", { path: folderPath || "", recursive: true }, { headers: dbxHeaders });
    } else {
      res = await axios.post("https://api.dropboxapi.com/2/files/list_folder/continue", { cursor }, { headers: dbxHeaders });
    }
    entries = entries.concat(res.data.entries);
    cursor = res.data.cursor;
    hasMore = res.data.has_more;
  }
  return entries;
}

async function getDirectLink(dropboxPath) {
  try {
    const listRes = await axios.post("https://api.dropboxapi.com/2/sharing/list_shared_links", { path: dropboxPath, direct_only: true }, { headers: dbxHeaders });
    if (listRes.data && listRes.data.links && listRes.data.links.length > 0) {
      return listRes.data.links[0].url.replace("?dl=0", "?raw=1").replace("www.dropbox.com", "dl.dropboxusercontent.com");
    }
    const createRes = await axios.post("https://api.dropboxapi.com/2/sharing/create_shared_link_with_settings", { path: dropboxPath, settings: { requested_visibility: "public" } }, { headers: dbxHeaders });
    return createRes.data.url.replace("?dl=0", "?raw=1").replace("www.dropbox.com", "dl.dropboxusercontent.com");
  } catch (err) {
    if (err.response && err.response.data && err.response.data.error && err.response.data.error.shared_link_already_exists) {
      const metadataUrl = err.response.data.error.shared_link_already_exists.metadata.url;
      if (metadataUrl) return metadataUrl.replace("?dl=0", "?raw=1").replace("www.dropbox.com", "dl.dropboxusercontent.com");
    }
    return null;
  }
}

function cleanTitle(filename) {
  return filename.replace(/\.[^.]+$/, "").replace(/_spotdown\.org$/i, "").replace(/[-_]+$/, "").trim();
}

async function main() {
  console.log("📂 Fetching Dropbox folder listing...");
  const allEntries = await listFolderAll(DROPBOX_FOLDER_PATH);
  const mp3Files = allEntries.filter((e) => e[".tag"] === "file" && e.name.toLowerCase().endsWith(".mp3"));

  console.log(`🎵 Found ${mp3Files.length} MP3 files. Syncing database with safe schema...`);

  const songs = [];
  for (let i = 0; i < mp3Files.length; i++) {
    const file = mp3Files[i];
    const title = cleanTitle(file.name);

    process.stdout.write(`  [${i + 1}/${mp3Files.length}] ${title} ... `);
    const audioUrl = await getDirectLink(file.path_lower);

    songs.push({
      id: i + 1,
      title,
      artist: "Unknown Artist",
      album: "Unknown Album",
      artwork: DEFAULT_ARTWORK,
      audioSrc: audioUrl || "",
      lyrics: "" // <-- এটি আপনার ফ্রন্টএন্ড ক্র্যাশ হওয়া বন্ধ করবে
    });

    console.log(audioUrl ? "✅" : "⚠ (no link)");

    if ((i + 1) % 15 === 0) {
      await new Promise((r) => setTimeout(r, 300));
    }
  }

  const tsContent = `// ============================================================
//   musicLibrary.ts  –  Auto-generated (Safe Model)
// ============================================================

export interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  artwork: string;
  audioSrc: string;
  lyrics: string; // টাইপ সেফটি বজায় রাখার জন্য
}

export const myMusicLibrary: Song[] = ${JSON.stringify(songs, null, 2)};

export default myMusicLibrary;
`;

  const outDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, tsContent, "utf8");

  console.log(`\n✅ Success! musicLibrary.ts updated safely with ${songs.length} songs!`);
}

main().catch((err) => {
  console.error("\n❌ Fatal error:", err.message);
  process.exit(1);
});