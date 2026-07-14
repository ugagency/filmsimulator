export type Tint = {
  id: string;
  name: string;
  desc: string;
  vlt: number;
  swatchClass: string;
  prompt: string;
};

export const TINTS: Tint[] = [
  {
    id: "g5",
    name: "Fumê G5",
    desc: "Clássico e escuro",
    vlt: 5,
    swatchClass: "from-neutral-800 to-black",
    prompt:
      "Edit this photo: apply a dark smoke-colored window tint film (VLT 5%, neutral gray-black, not blue-tinted) to all the glass panes shown, keeping the window frame, walls, and surrounding structure unchanged. The tinted glass should look nearly opaque and dark gray-black, with a subtle uniform mirror-like sheen as seen from outside during daytime. Preserve realistic lighting consistent with the original photo. Do not alter anything outside the glass area.",
  },
  {
    id: "espelhado",
    name: "Espelhado",
    desc: "Privacidade e reflexo prateado",
    vlt: 6,
    swatchClass: "from-slate-300 via-slate-500 to-slate-300",
    prompt:
      "Edit this photo: apply a silver mirrored reflective privacy window film to all the glass panes shown, keeping the window frame and surrounding structure unchanged. The glass should look like a highly reflective one-way mirror as seen from outside during daytime — reflecting the sky and surrounding environment with a metallic silver sheen, while blocking visibility into the interior. Preserve the original lighting and perspective. Do not alter anything outside the glass area.",
  },
  {
    id: "branco",
    name: "Branco Jateado",
    desc: "Fosco, entra luz natural",
    vlt: 70,
    swatchClass: "from-white to-neutral-200",
    prompt:
      "Edit this photo: apply a frosted sandblasted white translucent window film to all the glass panes shown, keeping the window frame and surrounding structure unchanged. The glass should become matte, milky-white and translucent — diffusing light so shapes and colors behind it appear soft and blurred, without becoming fully opaque. The image should remain bright overall, since this film lets most natural light through. Do not alter anything outside the glass area.",
  },
];
