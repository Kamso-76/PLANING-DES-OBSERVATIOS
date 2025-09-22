var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PLANING_1 = new ol.format.GeoJSON();
var features_PLANING_1 = format_PLANING_1.readFeatures(json_PLANING_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PLANING_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PLANING_1.addFeatures(features_PLANING_1);
cluster_PLANING_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_PLANING_1
});
var lyr_PLANING_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_PLANING_1, 
                style: style_PLANING_1,
                popuplayertitle: 'PLANING',
                interactive: true,
                title: '<img src="styles/legend/PLANING_1.png" /> PLANING'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_PLANING_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_PLANING_1];
lyr_PLANING_1.set('fieldAliases', {'NUMERO DE BORNES OU REPERES': 'NUMERO DE BORNES OU REPERES', 'LOCALITE': 'LOCALITE', 'X(m) WS84': 'X(m) WS84', 'Y(m) WS84': 'Y(m) WS84', 'EMPLACEMENT': 'EMPLACEMENT', 'ETAT': 'ETAT', });
lyr_PLANING_1.set('fieldImages', {'NUMERO DE BORNES OU REPERES': 'TextEdit', 'LOCALITE': 'TextEdit', 'X(m) WS84': 'TextEdit', 'Y(m) WS84': 'TextEdit', 'EMPLACEMENT': 'TextEdit', 'ETAT': 'TextEdit', });
lyr_PLANING_1.set('fieldLabels', {'NUMERO DE BORNES OU REPERES': 'inline label - always visible', 'LOCALITE': 'no label', 'X(m) WS84': 'no label', 'Y(m) WS84': 'no label', 'EMPLACEMENT': 'no label', 'ETAT': 'no label', });
lyr_PLANING_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});