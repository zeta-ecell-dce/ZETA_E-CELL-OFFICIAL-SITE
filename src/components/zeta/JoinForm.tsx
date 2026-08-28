import { useRef, useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Upload, Loader2 } from "lucide-react";
import { compressImage } from "@/lib/compressImage";
import { TEAM_ROLES } from "@/lib/members";
import { submitMember } from "@/lib/members.functions";
import { SectionHeading } from "./SectionHeading";

const MAX_VISION = 160;

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read photo."));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(blob);
  });
}

export function JoinForm() {
  const queryClient = useQueryClient();
  const submit = useServerFn(submitMember);
  const formRef = useRef<HTMLFormElement>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [vision, setVision] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error("Photo must be JPG, PNG, or WebP.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      toast.error("Photo is too large (max 8MB before compression).");
      return;
    }
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const fd = new FormData(e.currentTarget);
    const full_name = String(fd.get("full_name") || "").trim();
    const email = String(fd.get("email") || "").trim().toLowerCase();
    const role = String(fd.get("role") || "").trim();
    const visionText = String(fd.get("vision") || "").trim();
    const linkedin = String(fd.get("linkedin") || "").trim() || null;
    const passcode = String(fd.get("passcode") || "").trim();

    if (!full_name || !email || !role || !visionText) {
      toast.error("Please fill in every required field.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("That email doesn't look right.");
      return;
    }
    if (visionText.length > MAX_VISION) {
      toast.error(`Vision must be ${MAX_VISION} characters or fewer.`);
      return;
    }
    if (!passcode) {
      toast.error("Team passcode is required.");
      return;
    }
    if (!photoFile) {
      toast.error("Add a photo so the wall stays sharp.");
      return;
    }

    setSubmitting(true);
    try {
      const blob = await compressImage(photoFile, 640, 0.85);
      if (blob.size > 3 * 1024 * 1024) {
        throw new Error("Photo still too large after compression. Try another image.");
      }
      const photo_base64 = await blobToBase64(blob);

      const result = await submit({
        data: {
          full_name,
          email,
          role,
          vision: visionText,
          linkedin,
          passcode,
          photo_base64,
        },
      });

      toast.success("Welcome to Team Zeta 🚀");
      formRef.current?.reset();
      setPhotoFile(null);
      setPhotoPreview(null);
      setVision("");

      await queryClient.invalidateQueries({ queryKey: ["members"] });
      setTimeout(() => {
        const el = document.getElementById(`member-${result.id}`);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 350);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="join" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Join Team Zeta" title="Add Yourself to the Wall.">
          <p className="mx-auto max-w-xl">
            Fill this out once. You'll appear on the live team wall for everyone —
            instantly.
          </p>
        </SectionHeading>

        <form
          ref={formRef}
          onSubmit={onSubmit}
          className="glass-panel mt-12 space-y-5 rounded-lg p-6 sm:p-8"
          noValidate
        >
          <Field label="Full Name" htmlFor="full_name">
            <input
              id="full_name"
              name="full_name"
              required
              maxLength={80}
              className={inputCls}
              placeholder="e.g. Balavigneshwar"
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Email" htmlFor="email">
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={120}
                className={inputCls}
                placeholder="you@dce.edu"
              />
            </Field>
            <Field label="Role / Function" htmlFor="role">
              <select id="role" name="role" required className={inputCls} defaultValue="">
                <option value="" disabled>
                  Select your role
                </option>
                {TEAM_ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field
            label={`Your Vision (${vision.length}/${MAX_VISION})`}
            htmlFor="vision"
          >
            <textarea
              id="vision"
              name="vision"
              required
              rows={3}
              maxLength={MAX_VISION}
              value={vision}
              onChange={(e) => setVision(e.target.value)}
              className={`${inputCls} resize-none`}
              placeholder="In one line, what do you want to build or change?"
            />
          </Field>

          <Field label="Photo" htmlFor="photo">
            <label
              htmlFor="photo"
              className="hairline flex cursor-pointer items-center gap-4 rounded-md bg-black/30 p-3 transition-colors hover:border-zeta-blue/50"
            >
              <div className="hairline flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-zeta-navy/60">
                {photoPreview ? (
                  <img src={photoPreview} alt="preview" className="h-full w-full object-cover" />
                ) : (
                  <Upload size={18} className="text-smoke" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-grotesk text-sm text-silver">
                  {photoFile ? photoFile.name : "Upload a headshot"}
                </p>
                <p className="mt-0.5 text-xs text-smoke">
                  JPG / PNG / WebP · square-ish, dark or plain background works best.
                </p>
              </div>
              <input
                id="photo"
                name="photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={onPhoto}
                className="sr-only"
              />
            </label>
          </Field>

          <Field label="LinkedIn URL (optional)" htmlFor="linkedin">
            <input
              id="linkedin"
              name="linkedin"
              type="url"
              className={inputCls}
              placeholder="https://linkedin.com/in/…"
            />
          </Field>

          <Field label="Team Passcode" htmlFor="passcode">
            <input
              id="passcode"
              name="passcode"
              type="password"
              required
              className={inputCls}
              placeholder="Ask the team lead"
            />
          </Field>

          <button
            type="submit"
            disabled={submitting}
            className="font-display flex w-full items-center justify-center gap-2 rounded-md bg-zeta-blue px-6 py-3.5 text-xs tracking-[0.25em] text-white transition-all hover:shadow-[0_0_30px_rgba(32,98,255,0.6)] disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="animate-spin" /> DEPLOYING…
              </>
            ) : (
              "ADD ME TO THE WALL"
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-md border border-hairline bg-black/40 px-3.5 py-2.5 font-grotesk text-sm text-silver placeholder:text-smoke/60 outline-none transition-colors focus:border-zeta-blue focus:ring-2 focus:ring-zeta-blue/30";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="font-display mb-2 block text-[10px] uppercase tracking-[0.25em] text-smoke"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
