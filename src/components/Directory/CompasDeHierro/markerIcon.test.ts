import {markerIcon} from "./markerIcon";

test('the tip of the marker pin sits on the location, not the middle of the image', () => {
  const img = markerIcon.createIcon() as HTMLImageElement;

  // Leaflet shifts the icon by -iconAnchor so that the anchor pixel lands on the marker's LatLng.
  // The pin tip is the bottom-centre of the image, so the icon must be drawn above and centred on the point.
  expect(img.style.width).toBe('45px');
  expect(img.style.height).toBe('60px');
  expect(img.style.marginLeft).toBe('-22px');
  expect(img.style.marginTop).toBe('-56px');
});

test('popups open above the pin instead of over it', () => {
  const [x, y] = markerIcon.options.popupAnchor as [number, number];
  expect(x).toBe(0);
  expect(y).toBeLessThanOrEqual(-50);
});
