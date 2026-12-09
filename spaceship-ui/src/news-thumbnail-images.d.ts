declare module 'virtual:news-thumbnail-images' {
  const images: Partial<Record<string, () => Promise<{ default: import('astro').ImageMetadata }>>>;
  export default images;
}
