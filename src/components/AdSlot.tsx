interface AdSlotProps {
  id: string;
  type: "banner" | "rectangle" | "in-article" | "sidebar";
  className?: string;
}

/*
 * Emplacement publicitaire. Tant qu'AdSense n'est pas activé, il ne rend
 * rien : un cadre vide « Espace publicitaire » montrait aux lecteurs un
 * chantier inachevé. Le jour de l'activation, insérer ici le code AdSense
 * (ins.adsbygoogle avec data-ad-slot={id}).
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function AdSlot(_props: AdSlotProps) {
  return null;
}
