// add your region of interest first. In this case I just upload Netrokona .shp file as asset in my GEE. Upload .shp files in 
// GEE make sure your .shp file must in WGS1984 coordinate system.

Map.addLayer(roi, {}, "Netrokona")
Map.centerObject(roi, 9)

var lulc= ee.ImageCollection("GOOGLE/DYNAMICWORLD/V1")
            .filterDate('2025-01-01','2025-12-31');
print(lulc.size());

var image = ee.Image(lulc.mosaic()).clip(roi);
print(image)


var cliped_lulc= image.select("label")

var VisParam = {
  min: 0,
  max: 8,
  palette: ['419bdf', '397d49', '88b053', '7a87c6', 'e49635', 'dfc35a', 'c4281b',
    'a59b8f', 'b39fe1']
};

var names = [ 'water', 'trees', 'grass', 'flooded_vegetation', 'crops',
    'shrub_and_scrub', 'built', 'bare', 'snow_and_ice'];

Map.addLayer(cliped_lulc, VisParam, "LULC_2025")

Export.image.toDrive({
  image: cliped_lulc,
  description: "LULC_2025",
  crs: 'EPSG: 4326', // add your suitable coordinate system
  scale: 10,
  region: roi,
  maxPixels: 1e13
});
