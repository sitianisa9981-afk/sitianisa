var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BangunanRumah_1 = new ol.format.GeoJSON();
var features_BangunanRumah_1 = format_BangunanRumah_1.readFeatures(json_BangunanRumah_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanRumah_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanRumah_1.addFeatures(features_BangunanRumah_1);
var lyr_BangunanRumah_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanRumah_1, 
                style: style_BangunanRumah_1,
                popuplayertitle: 'Bangunan Rumah',
                interactive: true,
    title: 'Bangunan Rumah<br />\
    <img src="styles/legend/BangunanRumah_1_0.png" /> Domestik<br />\
    <img src="styles/legend/BangunanRumah_1_1.png" /> NonDomestik<br />\
    <img src="styles/legend/BangunanRumah_1_2.png" /> <br />' });
var format_JaringanPipa_2 = new ol.format.GeoJSON();
var features_JaringanPipa_2 = format_JaringanPipa_2.readFeatures(json_JaringanPipa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanPipa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanPipa_2.addFeatures(features_JaringanPipa_2);
var lyr_JaringanPipa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanPipa_2, 
                style: style_JaringanPipa_2,
                popuplayertitle: 'Jaringan Pipa',
                interactive: true,
    title: 'Jaringan Pipa<br />\
    <img src="styles/legend/JaringanPipa_2_0.png" /> 50<br />\
    <img src="styles/legend/JaringanPipa_2_1.png" /> 75<br />\
    <img src="styles/legend/JaringanPipa_2_2.png" /> 100<br />\
    <img src="styles/legend/JaringanPipa_2_3.png" /> <br />' });
var format_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3 = new ol.format.GeoJSON();
var features_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3 = format_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.readFeatures(json_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.addFeatures(features_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3);
var lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3, 
                style: style_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3,
                popuplayertitle: 'TUGAS SURVEI KONDISI WATER METER PELANGGAN PDAM DI PERUMAHAN DUKU 2026-06-17',
                interactive: true,
                title: '<img src="styles/legend/TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.png" /> TUGAS SURVEI KONDISI WATER METER PELANGGAN PDAM DI PERUMAHAN DUKU 2026-06-17'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_BangunanRumah_1.setVisible(true);lyr_JaringanPipa_2.setVisible(true);lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_BangunanRumah_1,lyr_JaringanPipa_2,lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3];
lyr_BangunanRumah_1.set('fieldAliases', {'id': 'id', 'Namapel': 'Namapel', 'Gol': 'Gol', 'Status': 'Status', });
lyr_JaringanPipa_2.set('fieldAliases', {'id': 'id', 'Diameter': 'Diameter', 'Jenis': 'Jenis', 'TglPasang': 'TglPasang', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.set('fieldAliases', {'Deployment': 'Deployment', 'Enumerator': 'Enumerator', 'Status': 'Status', 'Response Code': 'Response Code', 'Drafted On': 'Drafted On', 'Submitted On': 'Submitted On', 'Draft Name': 'Draft Name', 'Last Modified On': 'Last Modified On', 'Last Modified By': 'Last Modified By', 'Approval Level': 'Approval Level', 'Rejection message': 'Rejection message', 'Number of Rejections': 'Number of Rejections', 'Number of Edits': 'Number of Edits', 'IP Address': 'IP Address', 'Nama Surveyor': 'Nama Surveyor', 'Kelas': 'Kelas', 'Kelompok': 'Kelompok', 'Nama Pelanggan': 'Nama Pelanggan', 'ID Pelanggan': 'ID Pelanggan', 'Alamat': 'Alamat', 'Merek Water Meter': 'Merek Water Meter', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify', 'Kondisi Water Meter': 'Kondisi Water Meter', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify', 'Angka Stan Water Meter': 'Angka Stan Water Meter', 'Foto Water Meter Jarak Dekat': 'Foto Water Meter Jarak Dekat', 'Foto Water Meter Jarak jauh': 'Foto Water Meter Jarak jauh', 'Foto Rumah Pelanggan': 'Foto Rumah Pelanggan', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'Titik Koordinat Water Meter / Rumah Pelanggan (method)', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)', 'Catatan': 'Catatan', });
lyr_BangunanRumah_1.set('fieldImages', {'id': 'TextEdit', 'Namapel': 'TextEdit', 'Gol': 'ValueMap', 'Status': 'ValueMap', });
lyr_JaringanPipa_2.set('fieldImages', {'id': 'TextEdit', 'Diameter': 'TextEdit', 'Jenis': 'ValueMap', 'TglPasang': 'DateTime', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.set('fieldImages', {'Deployment': '', 'Enumerator': '', 'Status': '', 'Response Code': '', 'Drafted On': '', 'Submitted On': '', 'Draft Name': '', 'Last Modified On': '', 'Last Modified By': '', 'Approval Level': '', 'Rejection message': '', 'Number of Rejections': '', 'Number of Edits': '', 'IP Address': '', 'Nama Surveyor': '', 'Kelas': '', 'Kelompok': '', 'Nama Pelanggan': '', 'ID Pelanggan': '', 'Alamat': '', 'Merek Water Meter': '', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': '', 'Kondisi Water Meter': '', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': '', 'Angka Stan Water Meter': '', 'Foto Water Meter Jarak Dekat': '', 'Foto Water Meter Jarak jauh': '', 'Foto Rumah Pelanggan': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': '', 'Catatan': '', });
lyr_BangunanRumah_1.set('fieldLabels', {'id': 'no label', 'Namapel': 'no label', 'Gol': 'no label', 'Status': 'no label', });
lyr_JaringanPipa_2.set('fieldLabels', {'id': 'no label', 'Diameter': 'no label', 'Jenis': 'no label', 'TglPasang': 'no label', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.set('fieldLabels', {'Deployment': 'no label', 'Enumerator': 'no label', 'Status': 'no label', 'Response Code': 'no label', 'Drafted On': 'no label', 'Submitted On': 'no label', 'Draft Name': 'no label', 'Last Modified On': 'no label', 'Last Modified By': 'no label', 'Approval Level': 'no label', 'Rejection message': 'no label', 'Number of Rejections': 'no label', 'Number of Edits': 'no label', 'IP Address': 'no label', 'Nama Surveyor': 'no label', 'Kelas': 'no label', 'Kelompok': 'no label', 'Nama Pelanggan': 'no label', 'ID Pelanggan': 'no label', 'Alamat': 'no label', 'Merek Water Meter': 'no label', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'no label', 'Kondisi Water Meter': 'no label', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'no label', 'Angka Stan Water Meter': 'no label', 'Foto Water Meter Jarak Dekat': 'no label', 'Foto Water Meter Jarak jauh': 'no label', 'Foto Rumah Pelanggan': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'no label', 'Catatan': 'no label', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});