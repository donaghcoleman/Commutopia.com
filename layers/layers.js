var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_UserEntry_1 = new ol.format.GeoJSON();
var features_UserEntry_1 = format_UserEntry_1.readFeatures(json_UserEntry_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UserEntry_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UserEntry_1.addFeatures(features_UserEntry_1);
var lyr_UserEntry_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UserEntry_1, 
                style: style_UserEntry_1,
                popuplayertitle: 'User Entry',
                interactive: true,
                title: '<img src="styles/legend/UserEntry_1.png" /> User Entry'
            });
var format_NewsTab_2 = new ol.format.GeoJSON();
var features_NewsTab_2 = format_NewsTab_2.readFeatures(json_NewsTab_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NewsTab_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NewsTab_2.addFeatures(features_NewsTab_2);
var lyr_NewsTab_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NewsTab_2, 
                style: style_NewsTab_2,
                popuplayertitle: 'News Tab',
                interactive: true,
                title: '<img src="styles/legend/NewsTab_2.png" /> News Tab'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_UserEntry_1.setVisible(true);lyr_NewsTab_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_UserEntry_1,lyr_NewsTab_2];
lyr_UserEntry_1.set('fieldAliases', {'id': 'id', 'name': 'name', 'entry': 'entry', 'user': 'user', 'date': 'date', 'myphoto': 'myphoto', });
lyr_NewsTab_2.set('fieldAliases', {'id': 'id', 'name': 'name', 'content': 'content', 'link': 'link', 'my photo': 'my photo', 'tab': 'tab', 'tabs': 'tabs', });
lyr_UserEntry_1.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'entry': 'TextEdit', 'user': 'TextEdit', 'date': 'DateTime', 'myphoto': 'ExternalResource', });
lyr_NewsTab_2.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'content': 'TextEdit', 'link': 'TextEdit', 'my photo': 'ExternalResource', 'tab': '', 'tabs': '', });
lyr_UserEntry_1.set('fieldLabels', {'id': 'hidden field', 'name': 'no label', 'entry': 'no label', 'user': 'no label', 'date': 'no label', 'myphoto': 'no label', });
lyr_NewsTab_2.set('fieldLabels', {'id': 'hidden field', 'name': 'no label', 'content': 'no label', 'link': 'no label', 'my photo': 'no label', 'tab': 'no label', 'tabs': 'no label', });
lyr_NewsTab_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});