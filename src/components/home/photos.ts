/** Illustrative stock photos of businesses at work (docs/media.md), looked up by file name. */
const files = import.meta.glob<{ default: ImageMetadata }>('../../assets/photos/*.jpg', { eager: true });
export const photo = (name: string): ImageMetadata => {
  const hit = files[`../../assets/photos/${name}.jpg`];
  if (!hit) throw new Error(`No photo named ${name} in src/assets/photos/`);
  return hit.default;
};
