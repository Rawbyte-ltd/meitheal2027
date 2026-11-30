import { copybook, OG_SIZE } from "@/lib/og";

export const alt = "Meitheal 2027: children collect their elders' stories, as in 1937";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return copybook({ kicker: "Meitheal 2027 · ninety years after 1937", year: "2027", title: "Ask them before the stories go.", line: "An independent project, inspired by the 1937 Schools' Collection. Free for every family and school." });
}
