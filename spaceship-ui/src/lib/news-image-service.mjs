import sharpService from 'astro/assets/services/sharp';
import { Resvg } from '@resvg/resvg-js';

/** @type {typeof sharpService} */
const service = {
  ...sharpService,
  async transform(input, options, config, logger) {
    // NEWS imports reviewed local vectors. Rasterize at the requested width
    // so physical SVG units (e.g. pt) do not clamp Sharp's output below it.
    const localVector = /^\/(?:_astro\/|(?:@fs\/.*?)?site\/assets\/assets\/posts\/).*\.svg(?:\?|$)/i.test(options.src);
    if (localVector && options.format === 'webp' && options.width > 0 && options.width <= 640) {
      const raster = new Resvg(input, { fitTo: { mode: 'width', value: options.width } }).render();
      return sharpService.transform(raster.asPng(), options, config, logger);
    }
    return sharpService.transform(input, options, config, logger);
  },
};
export default service;
