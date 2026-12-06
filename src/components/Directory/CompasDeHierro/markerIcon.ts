import {Icon, IconOptions} from "leaflet";

/**
 * Icon for the training locations on the map.
 * Without an iconAnchor Leaflet centres the image on the location, so the tip of the pin
 * ended up 30px south of the real place. The anchor is the tip of the pin (bottom centre
 * of the image) and popups open above the pin instead of covering it.
 */
export const markerIcon = new Icon<IconOptions>({
  iconUrl: '/marker-icon.png',
  iconRetinaUrl: '/marker-icon-2x.png',
  iconSize: [45, 60],
  iconAnchor: [22, 56],
  popupAnchor: [0, -50],
});
