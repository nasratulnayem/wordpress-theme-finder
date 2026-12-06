import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

const AspectRatio = AspectRatioPrimitive.Root;

export { AspectRatio };

function buildAspectratioCacheKey(prefix, id) {
  const cleanPart = String(id ?? "default").trim().replace(/\s+/g, "_");
  return `${prefix || "aspectratio"}:${cleanPart}`;
}
