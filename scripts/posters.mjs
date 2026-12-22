#!/usr/bin/env node
/** Converts Blender’s PNG renders in a folder (default public/3d/) to WebP and drops the PNGs. */
import sharp from "sharp";
import { readdirSync, unlinkSync } from "node:fs";

const dir = process.argv[2] ?? "public/3d/";
await Promise.all(
  readdirSync(dir)
    .filter((f) => f.endsWith(".png"))
    .map(async (f) => {
      await sharp(dir + f).webp({ quality: 90, alphaQuality: 90 }).toFile(dir + f.replace(".png", ".webp"));
      unlinkSync(dir + f);
    }),
);
