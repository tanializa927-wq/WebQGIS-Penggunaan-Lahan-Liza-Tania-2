ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32747").setExtent([638218.690708, 9956600.124535, 659716.307801, 9969931.980097]);
var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_tutupanlahan_2 = new ol.format.GeoJSON();
var features_tutupanlahan_2 = format_tutupanlahan_2.readFeatures(json_tutupanlahan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32747'});
var jsonSource_tutupanlahan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupanlahan_2.addFeatures(features_tutupanlahan_2);
var lyr_tutupanlahan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupanlahan_2, 
                style: style_tutupanlahan_2,
                popuplayertitle: 'tutupan lahan',
                interactive: true,
    title: 'tutupan lahan<br />\
    <img src="styles/legend/tutupanlahan_2_0.png" /> <br />\
    <img src="styles/legend/tutupanlahan_2_1.png" /> Empang<br />\
    <img src="styles/legend/tutupanlahan_2_2.png" /> Hutan<br />\
    <img src="styles/legend/tutupanlahan_2_3.png" /> Kebun<br />\
    <img src="styles/legend/tutupanlahan_2_4.png" /> Ladang<br />\
    <img src="styles/legend/tutupanlahan_2_5.png" /> Pasir<br />\
    <img src="styles/legend/tutupanlahan_2_6.png" /> Permukiman<br />\
    <img src="styles/legend/tutupanlahan_2_7.png" /> Sawah<br />\
    <img src="styles/legend/tutupanlahan_2_8.png" /> Sungai<br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_tutupanlahan_2.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_GoogleSatellite_1,lyr_tutupanlahan_2];
lyr_tutupanlahan_2.set('fieldAliases', {'id': 'id', 'Tutupan La': 'Tutupan La', 'Nilai CP': 'Nilai CP', });
lyr_tutupanlahan_2.set('fieldImages', {'id': 'TextEdit', 'Tutupan La': 'TextEdit', 'Nilai CP': 'TextEdit', });
lyr_tutupanlahan_2.set('fieldLabels', {'id': 'hidden field', 'Tutupan La': 'inline label - visible with data', 'Nilai CP': 'inline label - visible with data', });
lyr_tutupanlahan_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});