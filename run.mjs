import fs from "node:fs";
import crypto from "node:crypto";
import zlib from "node:zlib";
import { spawnSync } from "node:child_process";

const k = crypto.createHash("sha256").update(process.env.KEY || "").digest();
const b = fs.readFileSync(new URL("./" + (process.env.PAYLOAD || "payload.enc"), import.meta.url)); // payload.enc: clan battles, league.enc: the league
const d = crypto.createDecipheriv("aes-256-gcm", k, b.subarray(0, 12));
d.setAuthTag(b.subarray(12, 28));
fs.mkdirSync(".w", { recursive: true });
fs.writeFileSync(".w/m.mjs", zlib.gunzipSync(Buffer.concat([d.update(b.subarray(28)), d.final()])));
const r = spawnSync(process.execPath, [".w/m.mjs", ...process.argv.slice(2)], { stdio: "inherit" });
process.exit(r.status ?? 1);
