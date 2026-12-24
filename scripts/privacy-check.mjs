import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const textExt = new Set([".ts", ".tsx", ".css", ".html", ".svg", ".mjs", ".json", ".js", ".md"]);
const skipDirs = new Set(["node_modules", ".git"]);

// SHA-256 of private booking, ticket, receipt, phone, and personal-email values.
// The plaintext values are intentionally absent from this repository.
const forbiddenHashes = new Set([
  "fe484888cae5c8192e5249af11ef465168d41c678a2312a371848e1b591ba852",
  "b2824bb29e3e0a0b3a0c1dea2d1b119f8b98db2c8aed35262c612f206c27b703",
  "f5688f9b8cd2ee636883e9e16f6378c4fddfdcd1842030d78a73f67bfbb19112",
  "0e98e1e74e96e37357f247300e47a63b6479653546c6d4bbbc7bc23beacd3156",
  "414ea09273b05c654f90be7d1b9dda29eb856b88552b728dae3bed7ad6e772ee",
  "7cf674ab607328cf6484d22c704f32f8b698c0a7a620a3c86f1fdfe0021c2ca6",
  "5d2e269f70e829cbe5bd8b6aee696acf04d4b5f5728657ebaa3ff2d690d48a6e",
  "de46a078f20e28d188ed042820ebe865292fb69910f4b094c312fa651eea25e2",
  "59605605b9f2c3fa29839210fcdd65c651d3ea40a44d5e7e6b38f79ec0301e53",
  "e8880de025b87a9af0d00451a68cc2b3ba69bf57a1104dbf6d90129e763ff06c",
  "f5c8a5440923613888a15dddb9ddc76ca295ee5466d1ef85113fb4b2b544570f",
  "609f555287a6df5b50a52c1959a1d40c906e207d6edb7ea21329360bc7f460f3",
  "44cc1a9afca64d8968e2aaf0d95c6fd3bb06c393a88e37ee85a002f6a129c92f",
  "a60dcd63a7ecd41da21e4321a3161692e9a9d44216fb01817656d99d29d2b490",
]);

const allowedEmails = new Set([
  "speakers@milkeninstitute.org",
  "michaela.virtue@informa.com",
  "speakers@adfw.com",
  "info@allin.com",
  "membership@fii-institute.org",
  "partnership@fii-institute.org",
  "media@fii-institute.org",
  "sponsorsuperreturn@informa.com",
  "julia.smith@adfw.com",
  "edward.cruz@adfw.com",
  "support@adfw.com",
  "chamath@8090.ai",
]);

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

const files = [];
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (skipDirs.has(entry) || entry === "package-lock.json") continue;
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path);
    else if (textExt.has(extname(path))) files.push(path);
  }
}

walk(join(root, "src"));
walk(join(root, "public"));
walk(join(root, "scripts"));
for (const name of ["index.html", "README.md"]) {
  files.push(join(root, name));
}
try {
  if (statSync(join(root, "dist")).isDirectory()) walk(join(root, "dist"));
} catch {
  /* dist appears after vite build */
}

const hits = [];
for (const file of files) {
  const text = readFileSync(file, "utf8");
  const candidates = new Set([
    ...(text.match(/[A-Za-z0-9@._%+-]{6,}/g) ?? []),
    ...(text.match(/[A-Za-z0-9]+(?:-[A-Za-z0-9]+)+/g) ?? []),
  ]);
  for (const candidate of candidates) {
    if (forbiddenHashes.has(sha256(candidate))) {
      hits.push(`${file} contains a forbidden private value`);
    }
  }
  const emails = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) ?? [];
  for (const email of emails) {
    if (!allowedEmails.has(email.toLowerCase())) {
      hits.push(`${file} contains unapproved email ${email}`);
    }
  }
}

if (hits.length) {
  console.error("Privacy check failed:");
  for (const hit of hits) console.error(hit);
  process.exit(1);
}

console.log(`Privacy check passed (${files.length} text files).`);
