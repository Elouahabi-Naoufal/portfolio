/**
 * Moves the last hardcoded profile copy out of the React components and into
 * PocketBase, so the hero / about / contact text is editable end to end.
 *
 * Idempotent: adds only missing fields and fills empty values with the copy
 * that used to live in the code.
 *
 *   PB_URL=https://pb.naoufalelouahabi.com \
 *   PB_SUPERUSER_EMAIL=... PB_SUPERUSER_PASSWORD=... \
 *   node scripts/add-profile-fields.mjs
 */
import PocketBase from "pocketbase";

const url = process.env.PB_URL || "http://127.0.0.1:8090";
const email = process.env.PB_SUPERUSER_EMAIL;
const password = process.env.PB_SUPERUSER_PASSWORD;
if (!email || !password) {
  console.error("Set PB_SUPERUSER_EMAIL and PB_SUPERUSER_PASSWORD.");
  process.exit(1);
}

const pb = new PocketBase(url);

const text = (name) => ({ name, type: "text", required: false });

const FIELDS = [
  text("heroHeadline"),
  text("heroHeadlineAccent"),
  text("heroIntro"),
  text("workPreference"),
  text("currently"),
  text("portraitBadge"),
  text("studyLabel"),
  text("focus"),
  text("aboutQuote"),
  text("contactIntro"),
  text("responseTime"),
];

/** The copy that used to be hardcoded in Hero.tsx / about.tsx / contact.tsx. */
const DEFAULTS = {
  heroHeadline: "I make data",
  heroHeadlineAccent: "trustworthy.",
  heroIntro:
    "Fifth-year Data Science & AI student at EMSI Tanger. I build pipelines, probabilistic matching systems and small products — the unglamorous infrastructure that makes data usable.",
  workPreference: "Tanger · remote or relocation",
  currently: "Currently reading about record linkage and building a homelab that stays up.",
  portraitBadge: "EMSI · 2026",
  studyLabel: "5th year",
  focus: "Data engineering · ML systems · MLOps",
  aboutQuote: "Understand the data first, then build the smallest system that holds up.",
  contactIntro:
    "Open to PFE internships and junior engineering roles in Morocco and France — and to interesting data problems in general.",
  responseTime: "Usually within 24–48 hours",
};

async function main() {
  console.log(`→ ${url}`);
  await pb.collection("_superusers").authWithPassword(email, password);

  const collection = await pb.collections.getOne("profile");
  const existing = new Set(collection.fields.map((field) => field.name));
  const added = [];
  for (const field of FIELDS) {
    if (!existing.has(field.name)) {
      collection.fields.push(field);
      added.push(field.name);
    }
  }
  if (added.length) {
    await pb.collections.update(collection.id, { fields: collection.fields });
    console.log(`  ✓ profile: added ${added.join(", ")}`);
  } else {
    console.log("  · profile already has every copy field");
  }

  const records = await pb.collection("profile").getFullList();
  for (const record of records) {
    const patch = {};
    for (const [key, value] of Object.entries(DEFAULTS)) {
      if (!record[key]) patch[key] = value;
    }
    if (Object.keys(patch).length) {
      await pb.collection("profile").update(record.id, patch);
      console.log(`  ✓ profile ${record.id}: filled ${Object.keys(patch).join(", ")}`);
    }
  }

  console.log("\n✓ Done. Every profile string is now editable in the admin.");
}

main().catch((error) => {
  console.error("Failed:", error?.response?.data || error?.message || error);
  process.exit(1);
});
