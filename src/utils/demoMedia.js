// Stable ids survive AsyncStorage and resolve to bundled images on any device.
const sampleImages = {
  'demo:mountains': require('../../assets/demo/mountains.jpg'),
  'demo:coast': require('../../assets/demo/coast.jpg'),
  'demo:study': require('../../assets/demo/study.jpg'),
};
export function mediaSource(uri) {
  return sampleImages[uri] || { uri };
}
