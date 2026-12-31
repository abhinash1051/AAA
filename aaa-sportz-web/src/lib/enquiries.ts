import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";

/**
 * Enquiry store: one JSON file on the server (data/enquiries.json by default).
 * Works on any host with a persistent disk (VPS, Hostinger/cPanel Node app,
 * Railway, Render with a disk, Docker volume). On serverless hosts such as
 * Vercel or Netlify the disk is temporary: swap this file for a database there.
 */

export const STATUSES = ["new", "contacted", "in-discussion", "won", "lost"] as const;
export type EnquiryStatus = (typeof STATUSES)[number];

export type EnquiryInput = {
  name: string;
  email: string;
  org?: string;
  phone?: string;
  service?: string;
  budget?: string;
  city?: string;
  date?: string;
  message: string;
};

export type Enquiry = EnquiryInput & {
  id: string;
  receivedAt: string;
  status: EnquiryStatus;
  notes?: string;
  updatedAt?: string;
  page?: string;
};

const FILE = process.env.ENQUIRIES_FILE || path.join(process.cwd(), "data", "enquiries.json");

// serialise every read-modify-write so two submissions never overwrite each other
let queue: Promise<unknown> = Promise.resolve();
function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => {});
  return run;
}

async function load(): Promise<{ list: Enquiry[]; dirty: boolean }> {
  const raw = await readFile(FILE, "utf8").catch((e: NodeJS.ErrnoException) => {
    if (e.code === "ENOENT") return "[]";
    throw e;
  });
  const parsed = JSON.parse(raw || "[]") as Partial<Enquiry>[];
  let dirty = false;
  // records saved by the old form had no id or status: give them one
  const list = parsed.map((e) => {
    if (e.id && e.status) return e as Enquiry;
    dirty = true;
    return { ...e, id: e.id ?? randomUUID(), status: e.status ?? "new", receivedAt: e.receivedAt ?? new Date().toISOString() } as Enquiry;
  });
  return { list, dirty };
}

async function save(list: Enquiry[]) {
  await mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await writeFile(tmp, JSON.stringify(list, null, 2));
  await rename(tmp, FILE); // atomic swap: a crash never leaves a half-written file
}

const newestFirst = (a: Enquiry, b: Enquiry) => b.receivedAt.localeCompare(a.receivedAt);

export function listEnquiries(): Promise<Enquiry[]> {
  return locked(async () => {
    const { list, dirty } = await load();
    if (dirty) await save(list);
    return [...list].sort(newestFirst);
  });
}

export function addEnquiry(input: EnquiryInput, extra: Pick<Enquiry, "page"> = {}): Promise<Enquiry> {
  return locked(async () => {
    const { list } = await load();
    const record: Enquiry = { id: randomUUID(), receivedAt: new Date().toISOString(), status: "new", ...input, ...extra };
    list.push(record);
    await save(list);
    return record;
  });
}

export function updateEnquiry(id: string, patch: { status?: EnquiryStatus; notes?: string }): Promise<Enquiry | null> {
  return locked(async () => {
    const { list } = await load();
    const item = list.find((e) => e.id === id);
    if (!item) return null;
    if (patch.status) item.status = patch.status;
    if (typeof patch.notes === "string") item.notes = patch.notes.slice(0, 5000);
    item.updatedAt = new Date().toISOString();
    await save(list);
    return item;
  });
}

export function deleteEnquiry(id: string): Promise<boolean> {
  return locked(async () => {
    const { list } = await load();
    const next = list.filter((e) => e.id !== id);
    if (next.length === list.length) return false;
    await save(next);
    return true;
  });
}
