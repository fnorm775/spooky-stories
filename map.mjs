// node map.mjs LON LAT [SCALE] -> episode/map.json {d: sea path (draw with fillRule="evenodd" over a land-coloured background), pt:[x,y]}
import fs from 'fs';import {geoMercator,geoPath} from 'd3-geo';import {feature} from 'topojson-client';
const [lon,lat,sc]=[+process.argv[2],+process.argv[3],+(process.argv[4]||5200)];
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-10m.json'));const p=geoMercator().center([lon,lat]).scale(sc).translate([540,700]).clipExtent([[-900,-700],[1900,2400]]);
fs.writeFileSync('episode/map.json',JSON.stringify({d:geoPath(p).digits(1)(feature(w,w.objects.land)),pt:p([lon,lat])}));console.log('ok: look at it, and swap land and sea colours if they are the wrong way round');
