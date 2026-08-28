import { createServerFn } from "@tanstack/react-start";

export type PublicMember = {
  id: string;
  full_name: string;
  role: string;
  vision: string;
  photo_url: string | null;
  linkedin: string | null;
  created_at: string;
};

type SubmitInput = {
  full_name: string;
  email: string;
  role: string;
  vision: string;
  linkedin: string | null;
  passcode: string;
  photo_base64: string; // "data:image/jpeg;base64,...."
};

const ALLOWED_ROLES = new Set([
  "President / Team Lead",
  "Vice President",
  "Operations",
  "Marketing",
  "Design & Branding",
  "Social Media",
  "Event Management",
  "Sponsorship & Outreach",
  "Technical & Website",
  "Documentation",
]);

function decodeBase64(dataUrl: string): { bytes: Uint8Array; mime: string } {
  const match = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(dataUrl);
  if (!match) throw new Error("Invalid photo format.");
  const mime = match[1];
  const b64 = match[2];
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return { bytes, mime };
}

export const listMembers = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("members")
    .select("id, full_name, role, vision, photo_url, linkedin, created_at, approved")
    .eq("approved", true)
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);

  const rows = (data ?? []) as Array<{
    id: string;
    full_name: string;
    role: string;
    vision: string;
    photo_url: string | null;
    linkedin: string | null;
    created_at: string;
  }>;

  const out: PublicMember[] = [];
  for (const row of rows) {
    let signed: string | null = null;
    if (row.photo_url) {
      const { data: s } = await supabaseAdmin.storage
        .from("member-photos")
        .createSignedUrl(row.photo_url, 60 * 60 * 24 * 7);
      signed = s?.signedUrl ?? null;
    }
    out.push({
      id: row.id,
      full_name: row.full_name,
      role: row.role,
      vision: row.vision,
      photo_url: signed,
      linkedin: row.linkedin,
      created_at: row.created_at,
    });
  }
  return out;
});

export const submitMember = createServerFn({ method: "POST" })
  .inputValidator((input: SubmitInput) => {
    if (!input || typeof input !== "object") throw new Error("Invalid input.");
    const full_name = String(input.full_name || "").trim();
    const email = String(input.email || "").trim().toLowerCase();
    const role = String(input.role || "").trim();
    const vision = String(input.vision || "").trim();
    const linkedin = input.linkedin ? String(input.linkedin).trim() : null;
    const passcode = String(input.passcode || "");
    const photo_base64 = String(input.photo_base64 || "");

    if (!full_name || full_name.length > 80) throw new Error("Name is required.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120)
      throw new Error("Invalid email.");
    if (!ALLOWED_ROLES.has(role)) throw new Error("Invalid role.");
    if (!vision || vision.length > 160) throw new Error("Vision is required (≤160 chars).");
    if (linkedin && !/^https?:\/\//i.test(linkedin)) throw new Error("Invalid LinkedIn URL.");
    if (!passcode) throw new Error("Passcode required.");
    if (!photo_base64) throw new Error("Photo required.");
    return { full_name, email, role, vision, linkedin, passcode, photo_base64 };
  })
  .handler(async ({ data }) => {
    const expected = process.env.TEAM_PASSCODE;
    if (!expected) throw new Error("Server not configured.");
    if (data.passcode !== expected) throw new Error("Incorrect team passcode.");

    const { bytes, mime } = decodeBase64(data.photo_base64);
    if (bytes.byteLength > 3 * 1024 * 1024)
      throw new Error("Photo too large (max 3MB after compression).");

    const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const upload = await supabaseAdmin.storage
      .from("member-photos")
      .upload(path, bytes, { contentType: mime, upsert: false });
    if (upload.error) throw new Error(upload.error.message);

    const insert = await supabaseAdmin
      .from("members")
      .insert({
        full_name: data.full_name,
        email: data.email,
        role: data.role,
        vision: data.vision,
        photo_url: path,
        linkedin: data.linkedin,
        approved: true,
      })
      .select("id")
      .single();

    if (insert.error) {
      // cleanup uploaded photo on failure
      await supabaseAdmin.storage.from("member-photos").remove([path]);
      const code = (insert.error as { code?: string }).code;
      if (code === "23505") throw new Error("That email is already on the wall.");
      throw new Error(insert.error.message);
    }

    return { id: (insert.data as { id: string }).id };
  });
