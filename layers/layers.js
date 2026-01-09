var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 0.414000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_KpArealformlOmrde_1 = new ol.format.GeoJSON();
var features_KpArealformlOmrde_1 = format_KpArealformlOmrde_1.readFeatures(json_KpArealformlOmrde_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KpArealformlOmrde_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KpArealformlOmrde_1.addFeatures(features_KpArealformlOmrde_1);
var lyr_KpArealformlOmrde_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KpArealformlOmrde_1, 
                style: style_KpArealformlOmrde_1,
                popuplayertitle: 'KpArealformålOmråde',
                interactive: false,
    title: 'KpArealformålOmråde<br />\
    <img src="styles/legend/KpArealformlOmrde_1_0.png" /> 1110<br />\
    <img src="styles/legend/KpArealformlOmrde_1_1.png" /> 1120<br />\
    <img src="styles/legend/KpArealformlOmrde_1_2.png" /> 1130<br />\
    <img src="styles/legend/KpArealformlOmrde_1_3.png" /> 1150<br />\
    <img src="styles/legend/KpArealformlOmrde_1_4.png" /> 1160<br />\
    <img src="styles/legend/KpArealformlOmrde_1_5.png" /> 1170<br />\
    <img src="styles/legend/KpArealformlOmrde_1_6.png" /> 1200<br />\
    <img src="styles/legend/KpArealformlOmrde_1_7.png" /> 1300<br />\
    <img src="styles/legend/KpArealformlOmrde_1_8.png" /> 1400<br />\
    <img src="styles/legend/KpArealformlOmrde_1_9.png" /> 1500<br />\
    <img src="styles/legend/KpArealformlOmrde_1_10.png" /> 1600<br />\
    <img src="styles/legend/KpArealformlOmrde_1_11.png" /> 1700<br />\
    <img src="styles/legend/KpArealformlOmrde_1_12.png" /> 1800<br />\
    <img src="styles/legend/KpArealformlOmrde_1_13.png" /> 2001<br />\
    <img src="styles/legend/KpArealformlOmrde_1_14.png" /> 2010<br />\
    <img src="styles/legend/KpArealformlOmrde_1_15.png" /> 2030<br />\
    <img src="styles/legend/KpArealformlOmrde_1_16.png" /> 2040<br />\
    <img src="styles/legend/KpArealformlOmrde_1_17.png" /> 2080<br />\
    <img src="styles/legend/KpArealformlOmrde_1_18.png" /> 3001<br />\
    <img src="styles/legend/KpArealformlOmrde_1_19.png" /> 3020<br />\
    <img src="styles/legend/KpArealformlOmrde_1_20.png" /> 3030<br />\
    <img src="styles/legend/KpArealformlOmrde_1_21.png" /> 3040<br />\
    <img src="styles/legend/KpArealformlOmrde_1_22.png" /> 3050<br />\
    <img src="styles/legend/KpArealformlOmrde_1_23.png" /> 5001<br />\
    <img src="styles/legend/KpArealformlOmrde_1_24.png" /> 5100<br />\
    <img src="styles/legend/KpArealformlOmrde_1_25.png" /> 6001<br />\
    <img src="styles/legend/KpArealformlOmrde_1_26.png" /> 6100<br />\
    <img src="styles/legend/KpArealformlOmrde_1_27.png" /> 6200<br />\
    <img src="styles/legend/KpArealformlOmrde_1_28.png" /> 6230<br />\
    <img src="styles/legend/KpArealformlOmrde_1_29.png" /> 6300<br />\
    <img src="styles/legend/KpArealformlOmrde_1_30.png" /> 6400<br />\
    <img src="styles/legend/KpArealformlOmrde_1_31.png" /> 6600<br />\
    <img src="styles/legend/KpArealformlOmrde_1_32.png" /> 6700<br />\
    <img src="styles/legend/KpArealformlOmrde_1_33.png" /> <br />' });
var format_Eksternearealinnspeloppstartlinjerkopier_2 = new ol.format.GeoJSON();
var features_Eksternearealinnspeloppstartlinjerkopier_2 = format_Eksternearealinnspeloppstartlinjerkopier_2.readFeatures(json_Eksternearealinnspeloppstartlinjerkopier_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Eksternearealinnspeloppstartlinjerkopier_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Eksternearealinnspeloppstartlinjerkopier_2.addFeatures(features_Eksternearealinnspeloppstartlinjerkopier_2);
var lyr_Eksternearealinnspeloppstartlinjerkopier_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Eksternearealinnspeloppstartlinjerkopier_2, 
                style: style_Eksternearealinnspeloppstartlinjerkopier_2,
                popuplayertitle: 'Eksterne arealinnspel oppstart - linjer kopier',
                interactive: false,
    title: 'Eksterne arealinnspel oppstart - linjer kopier<br />\
    <img src="styles/legend/Eksternearealinnspeloppstartlinjerkopier_2_0.png" /> Til KU<br />' });
var format_InnspelFormannskapettokvidareiDesember2025_3 = new ol.format.GeoJSON();
var features_InnspelFormannskapettokvidareiDesember2025_3 = format_InnspelFormannskapettokvidareiDesember2025_3.readFeatures(json_InnspelFormannskapettokvidareiDesember2025_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InnspelFormannskapettokvidareiDesember2025_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InnspelFormannskapettokvidareiDesember2025_3.addFeatures(features_InnspelFormannskapettokvidareiDesember2025_3);
var lyr_InnspelFormannskapettokvidareiDesember2025_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InnspelFormannskapettokvidareiDesember2025_3, 
                style: style_InnspelFormannskapettokvidareiDesember2025_3,
                popuplayertitle: 'Innspel Formannskapet tok vidare i Desember 2025',
                interactive: true,
    title: 'Innspel Formannskapet tok vidare i Desember 2025<br />\
    <img src="styles/legend/InnspelFormannskapettokvidareiDesember2025_3_0.png" /> Frå LNF til utbygging<br />\
    <img src="styles/legend/InnspelFormannskapettokvidareiDesember2025_3_1.png" /> Frå utbygging til LNF<br />\
    <img src="styles/legend/InnspelFormannskapettokvidareiDesember2025_3_2.png" /> Frå utbygging til LNFa<br />\
    <img src="styles/legend/InnspelFormannskapettokvidareiDesember2025_3_3.png" /> Frå utbygging til LNFb<br />\
    <img src="styles/legend/InnspelFormannskapettokvidareiDesember2025_3_4.png" /> Andre typer innspel<br />' });
var format_InnspelfrStatensvegvesen_4 = new ol.format.GeoJSON();
var features_InnspelfrStatensvegvesen_4 = format_InnspelfrStatensvegvesen_4.readFeatures(json_InnspelfrStatensvegvesen_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InnspelfrStatensvegvesen_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InnspelfrStatensvegvesen_4.addFeatures(features_InnspelfrStatensvegvesen_4);
var lyr_InnspelfrStatensvegvesen_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InnspelfrStatensvegvesen_4, 
                style: style_InnspelfrStatensvegvesen_4,
                popuplayertitle: 'Innspel frå Statens vegvesen',
                interactive: true,
    title: 'Innspel frå Statens vegvesen<br />\
    <img src="styles/legend/InnspelfrStatensvegvesen_4_0.png" /> Anna<br />' });
var format_InnspelfradmPlanoggeodata_5 = new ol.format.GeoJSON();
var features_InnspelfradmPlanoggeodata_5 = format_InnspelfradmPlanoggeodata_5.readFeatures(json_InnspelfradmPlanoggeodata_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InnspelfradmPlanoggeodata_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InnspelfradmPlanoggeodata_5.addFeatures(features_InnspelfradmPlanoggeodata_5);
var lyr_InnspelfradmPlanoggeodata_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InnspelfradmPlanoggeodata_5, 
                style: style_InnspelfradmPlanoggeodata_5,
                popuplayertitle: 'Innspel frå adm. Plan og geodata',
                interactive: true,
    title: 'Innspel frå adm. Plan og geodata<br />\
    <img src="styles/legend/InnspelfradmPlanoggeodata_5_0.png" /> Til formål "LNF"<br />' });
var format_Innspelfrnaboargrunneigarar_6 = new ol.format.GeoJSON();
var features_Innspelfrnaboargrunneigarar_6 = format_Innspelfrnaboargrunneigarar_6.readFeatures(json_Innspelfrnaboargrunneigarar_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Innspelfrnaboargrunneigarar_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Innspelfrnaboargrunneigarar_6.addFeatures(features_Innspelfrnaboargrunneigarar_6);
var lyr_Innspelfrnaboargrunneigarar_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Innspelfrnaboargrunneigarar_6, 
                style: style_Innspelfrnaboargrunneigarar_6,
                popuplayertitle: 'Innspel frå naboar/grunneigarar',
                interactive: true,
    title: 'Innspel frå naboar/grunneigarar<br />\
    <img src="styles/legend/Innspelfrnaboargrunneigarar_6_0.png" /> Til formål "Bustader og sentrumsformål"<br />' });
var format_InnspelfrProsjektgruppaGjsundhamn_7 = new ol.format.GeoJSON();
var features_InnspelfrProsjektgruppaGjsundhamn_7 = format_InnspelfrProsjektgruppaGjsundhamn_7.readFeatures(json_InnspelfrProsjektgruppaGjsundhamn_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InnspelfrProsjektgruppaGjsundhamn_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InnspelfrProsjektgruppaGjsundhamn_7.addFeatures(features_InnspelfrProsjektgruppaGjsundhamn_7);
var lyr_InnspelfrProsjektgruppaGjsundhamn_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InnspelfrProsjektgruppaGjsundhamn_7, 
                style: style_InnspelfrProsjektgruppaGjsundhamn_7,
                popuplayertitle: 'Innspel frå Prosjektgruppa Gjøsund hamn',
                interactive: true,
    title: 'Innspel frå Prosjektgruppa Gjøsund hamn<br />\
    <img src="styles/legend/InnspelfrProsjektgruppaGjsundhamn_7_0.png" /> Til formål "Næring"<br />' });
var format_NyeinnspeltilformannskapJanuar2026_8 = new ol.format.GeoJSON();
var features_NyeinnspeltilformannskapJanuar2026_8 = format_NyeinnspeltilformannskapJanuar2026_8.readFeatures(json_NyeinnspeltilformannskapJanuar2026_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NyeinnspeltilformannskapJanuar2026_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NyeinnspeltilformannskapJanuar2026_8.addFeatures(features_NyeinnspeltilformannskapJanuar2026_8);
var lyr_NyeinnspeltilformannskapJanuar2026_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NyeinnspeltilformannskapJanuar2026_8, 
                style: style_NyeinnspeltilformannskapJanuar2026_8,
                popuplayertitle: 'Nye innspel til formannskap Januar 2026',
                interactive: true,
    title: 'Nye innspel til formannskap Januar 2026<br />\
    <img src="styles/legend/NyeinnspeltilformannskapJanuar2026_8_0.png" /> Til formål "Bruk og vern av sjø og vassdrag med tilhøyrande strandsone"<br />\
    <img src="styles/legend/NyeinnspeltilformannskapJanuar2026_8_1.png" /> Til formål "LNFa"<br />' });
var group_InnspelutsatttilJanuar2026 = new ol.layer.Group({
                                layers: [lyr_InnspelfrStatensvegvesen_4,lyr_InnspelfradmPlanoggeodata_5,lyr_Innspelfrnaboargrunneigarar_6,lyr_InnspelfrProsjektgruppaGjsundhamn_7,],
                                fold: 'open',
                                title: 'Innspel utsatt til Januar 2026'});
var group_ResultatetterFormannskapsmte15122025 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Resultat etter Formannskapsmøte 15.12.2025'});
var group_Innspelfr1gangshyring = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Innspel før 1 gangs høyring'});
var group_Underarbeid = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Under arbeid'});
var group_Innspelfrhyring = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Innspel før høyring'});
var group_Bruktilayoutkanslettes = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Brukt i layout, kan slettes'});
var group_Verneomrderogutvalgtenaturtyper = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Verneområder og utvalgte naturtyper'});
var group_NaturmangfoldlovenkapVogVI = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Naturmangfoldloven kap. V og VI'});
var group_12Skredfare = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-2 Skredfare'});
var group_13Stormflo = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-3 Stormflo'});
var group_Middelhyvann = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Middelhøyvann'});
var group_Stormfloutenklimapslag = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Stormflo uten klimapåslag'});
var group_Stormflomedklimapslag = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Stormflo med klimapåslag'});
var group_14Viktigenaturverdiar = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-4 Viktige naturverdiar'});
var group_15DrikkevasskjeldeAlnes = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '1-5 Drikkevasskjelde (Alnes)'});
var group_16LNFmedhgjordverdijordvernstrategi = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-6 LNF med høg jordverdi (jordvernstrategi)'});
var group_17Karbonrikeareal = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-7 Karbonrike areal'});
var group_18UtvalgteomsynssonerKPA18 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-8 Utvalgte omsynssoner KPA18'});
var group_18BandleggingssoneKPA43 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-8 Bandleggingssone (KPA 4.3)'});
var group_18GjennomfringssoneKPA44 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '1-8 Gjennomføringssone (KPA 4.4)'});
var group_Hgspentlinjer = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Høgspentlinjer'});
var group_21Tilkomstinfrastruktur = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '2-1 Tilkomst/infrastruktur'});
var group_22Kulturverdier = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '2-2 Kulturverdier'});
var group_WMS = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'WMS'});
var group_23Styogforureining = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '2-3 Støy og forureining'});
var group_Punkt = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Punkt'});
var group_Linje = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Linje'});
var group_Planforfriluftslivetsferdselsrer = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Plan for friluftslivets ferdselsårer'});
var group_25Friluftsinteresser = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '2-5 Friluftsinteresser'});
var group_26NrhettiltenesterinklskuleskyssogPAKT = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '2-6 Nærhet til tenester (inkl. skuleskyss og PAKT)'});
var group_Snskredaktsemd = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Snøskred aktsemd'});
var group_Kvikkleireaktsemd = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Kvikkleire aktsemd'});
var group_Steinsprangaktsemd = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Steinsprang aktsemd'});
var group_Jordogflomskredaktsemd = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Jord og flomskred aktsemd'});
var group_Flomaktsemd = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Flom aktsemd'});
var group_Stormflo = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Stormflo'});
var group_Kvikkleire = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Kvikkleire'});
var group_ROS = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ROS'});
var group_Hotspotraudlistaartar = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Hotspot - raudlista artar'});
var group_KU = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'KU'});
var group_Barnasinteresser = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Barnas interesser'});
var group_Kulturverdier = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Kulturverdier'});
var group_Verneomrder = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Verneområder'});
var group_Naturtyper = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Naturtyper'});
var group_Arter = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Arter'});
var group_Akvakulturlokaliteter = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Akvakulturlokaliteter'});
var group_Gyteomrder = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Gyteområder'});
var group_Trafikkmengde = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Trafikkmengde'});
var group_Hovedledogbiled = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Hovedled og biled'});
var group_Friluftsinteresser = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Friluftsinteresser'});
var group_Landbruksinteresserjordvern = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Landbruksinteresser / jordvern'});
var group_Bygninger = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Bygninger'});
var group_KPA2018 = new ol.layer.Group({
                                layers: [lyr_KpArealformlOmrde_1,],
                                fold: 'close',
                                title: 'KPA 2018'});
var group_VidarefringavreguleringsplanKPA45 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Vidareføring av reguleringsplan (KPA 4.5)'});
var group_GjennomfringssoneKPA44 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Gjennomføringssone (KPA 4.4)'});
var group_BandleggingssoneKPA43 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Bandleggingssone (KPA 4.3)'});
var group_SonemedsrlegeomsynKPA42 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Sone med særlege omsyn (KPA 4.2)'});
var group_FaresikringsogstysoneKPA41 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Fare-, sikrings- og støysone (KPA 4.1)'});
var group_100metersbeltet = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '100-metersbeltet'});
var group_Reguleringsplan = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Reguleringsplan'});
var group_Planvaskunderarbeidiannetprosjekt = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Planvask (under arbeid i annet prosjekt)'});
var group_Innhald = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Innhald'});
var group_Bakgrunnskart = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Bakgrunnskart'});
var group_Openstreetmap = new ol.layer.Group({
                                layers: [lyr_OSMStandard_0,],
                                fold: 'close',
                                title: 'Open street map'});

lyr_OSMStandard_0.setVisible(true);lyr_KpArealformlOmrde_1.setVisible(false);lyr_Eksternearealinnspeloppstartlinjerkopier_2.setVisible(false);lyr_InnspelFormannskapettokvidareiDesember2025_3.setVisible(false);lyr_InnspelfrStatensvegvesen_4.setVisible(true);lyr_InnspelfradmPlanoggeodata_5.setVisible(true);lyr_Innspelfrnaboargrunneigarar_6.setVisible(true);lyr_InnspelfrProsjektgruppaGjsundhamn_7.setVisible(true);lyr_NyeinnspeltilformannskapJanuar2026_8.setVisible(true);
var layersList = [group_Openstreetmap,group_KPA2018,lyr_Eksternearealinnspeloppstartlinjerkopier_2,lyr_InnspelFormannskapettokvidareiDesember2025_3,group_InnspelutsatttilJanuar2026,lyr_NyeinnspeltilformannskapJanuar2026_8];
lyr_KpArealformlOmrde_1.set('fieldAliases', {'AREALST': 'AREALST', 'BESKRIVELS': 'BESKRIVELS', 'EIERFORM': 'EIERFORM', 'FØRSTEDIGI': 'FØRSTEDIGI', 'KPAREALFOR': 'KPAREALFOR', 'NASJONALAR': 'NASJONALAR', 'NASJONAL00': 'NASJONAL00', 'OMRNAVN': 'OMRNAVN', 'fme_basena': 'fme_basena', 'fme_datase': 'fme_datase', 'AREAL': 'AREAL', });
lyr_Eksternearealinnspeloppstartlinjerkopier_2.set('fieldAliases', {'id': 'id', 'Gbnr': 'Gbnr', 'Område': 'Område', 'Type innsp': 'Type innsp', 'Ønsker': 'Ønsker', 'Journalnr': 'Journalnr', 'Vurdering': 'Vurdering', 'Konklusjon': 'Konklusjon', });
lyr_InnspelFormannskapettokvidareiDesember2025_3.set('fieldAliases', {'Område': 'Område', 'Type innsp': 'Type innsp', 'Ønske': 'Ønske', 'Journalnr': 'Journalnr', 'Endring': 'Endring', 'Konklusjon': 'Konklusjon', 'Bakgrunn': 'Bakgrunn', 'Kategori': 'Kategori', 'Bebygd': 'Bebygd', 'Regulert': 'Regulert', 'Øy': 'Øy', 'Eks formå': 'Eks formå', 'Ny formål': 'Ny formål', 'Vurdering/': 'Vurdering/', 'ObjektID': 'ObjektID', 'gnr.bnr.': 'gnr.bnr.', 'Resultat f': 'Resultat f', 'info forma': 'info forma', 'areal': 'areal', });
lyr_InnspelfrStatensvegvesen_4.set('fieldAliases', {'Område': 'Område', 'Type innsp': 'Type innsp', 'Ønske': 'Ønske', 'Journalnr': 'Journalnr', 'Endring': 'Endring', 'Konklusjon': 'Konklusjon', 'Bakgrunn': 'Bakgrunn', 'Kategori': 'Kategori', 'Bebygd': 'Bebygd', 'Regulert': 'Regulert', 'Øy': 'Øy', 'Eks formå': 'Eks formå', 'Ny formål': 'Ny formål', 'Vurdering/': 'Vurdering/', 'ObjektID': 'ObjektID', 'gnr.bnr.': 'gnr.bnr.', 'Resultat f': 'Resultat f', 'info forma': 'info forma', });
lyr_InnspelfradmPlanoggeodata_5.set('fieldAliases', {'Område': 'Område', 'Type innsp': 'Type innsp', 'Ønske': 'Ønske', 'Journalnr': 'Journalnr', 'Endring': 'Endring', 'Konklusjon': 'Konklusjon', 'Bakgrunn': 'Bakgrunn', 'Kategori': 'Kategori', 'Bebygd': 'Bebygd', 'Regulert': 'Regulert', 'Øy': 'Øy', 'Eks formå': 'Eks formå', 'Ny formål': 'Ny formål', 'Vurdering/': 'Vurdering/', 'ObjektID': 'ObjektID', 'gnr.bnr.': 'gnr.bnr.', 'Resultat f': 'Resultat f', 'info forma': 'info forma', });
lyr_Innspelfrnaboargrunneigarar_6.set('fieldAliases', {'Område': 'Område', 'Type innsp': 'Type innsp', 'Ønske': 'Ønske', 'Journalnr': 'Journalnr', 'Endring': 'Endring', 'Konklusjon': 'Konklusjon', 'Bakgrunn': 'Bakgrunn', 'Kategori': 'Kategori', 'Bebygd': 'Bebygd', 'Regulert': 'Regulert', 'Øy': 'Øy', 'Eks formå': 'Eks formå', 'Ny formål': 'Ny formål', 'Vurdering/': 'Vurdering/', 'ObjektID': 'ObjektID', 'gnr.bnr.': 'gnr.bnr.', 'Resultat f': 'Resultat f', 'info forma': 'info forma', });
lyr_InnspelfrProsjektgruppaGjsundhamn_7.set('fieldAliases', {'Område': 'Område', 'Type innsp': 'Type innsp', 'Ønske': 'Ønske', 'Journalnr': 'Journalnr', 'Endring': 'Endring', 'Konklusjon': 'Konklusjon', 'Bakgrunn': 'Bakgrunn', 'Kategori': 'Kategori', 'Bebygd': 'Bebygd', 'Regulert': 'Regulert', 'Øy': 'Øy', 'Eks formå': 'Eks formå', 'Ny formål': 'Ny formål', 'Vurdering/': 'Vurdering/', 'ObjektID': 'ObjektID', 'gnr.bnr.': 'gnr.bnr.', 'Resultat f': 'Resultat f', 'info forma': 'info forma', });
lyr_NyeinnspeltilformannskapJanuar2026_8.set('fieldAliases', {'id': 'id', 'ObjektID': 'ObjektID', 'Øy': 'Øy', 'Bebygd': 'Bebygd', 'Regulert': 'Regulert', 'gnr.bnr.': 'gnr.bnr.', 'Eks formå': 'Eks formå', 'Ny formål': 'Ny formål', 'Bakgrunn': 'Bakgrunn', 'Konklusjon': 'Konklusjon', 'Kommentar': 'Kommentar', 'Arealstr.': 'Arealstr.', });
lyr_KpArealformlOmrde_1.set('fieldImages', {'AREALST': 'TextEdit', 'BESKRIVELS': 'TextEdit', 'EIERFORM': 'TextEdit', 'FØRSTEDIGI': 'TextEdit', 'KPAREALFOR': 'TextEdit', 'NASJONALAR': 'TextEdit', 'NASJONAL00': 'TextEdit', 'OMRNAVN': 'TextEdit', 'fme_basena': 'TextEdit', 'fme_datase': 'TextEdit', 'AREAL': 'TextEdit', });
lyr_Eksternearealinnspeloppstartlinjerkopier_2.set('fieldImages', {'id': 'TextEdit', 'Gbnr': 'TextEdit', 'Område': 'TextEdit', 'Type innsp': 'TextEdit', 'Ønsker': 'TextEdit', 'Journalnr': 'TextEdit', 'Vurdering': 'TextEdit', 'Konklusjon': 'TextEdit', });
lyr_InnspelFormannskapettokvidareiDesember2025_3.set('fieldImages', {'Område': 'TextEdit', 'Type innsp': 'TextEdit', 'Ønske': 'TextEdit', 'Journalnr': 'TextEdit', 'Endring': 'TextEdit', 'Konklusjon': 'TextEdit', 'Bakgrunn': 'TextEdit', 'Kategori': 'TextEdit', 'Bebygd': 'TextEdit', 'Regulert': 'TextEdit', 'Øy': 'TextEdit', 'Eks formå': 'TextEdit', 'Ny formål': 'TextEdit', 'Vurdering/': 'TextEdit', 'ObjektID': 'TextEdit', 'gnr.bnr.': 'TextEdit', 'Resultat f': 'TextEdit', 'info forma': 'TextEdit', 'areal': 'TextEdit', });
lyr_InnspelfrStatensvegvesen_4.set('fieldImages', {'Område': 'TextEdit', 'Type innsp': 'TextEdit', 'Ønske': 'TextEdit', 'Journalnr': 'TextEdit', 'Endring': 'TextEdit', 'Konklusjon': 'TextEdit', 'Bakgrunn': 'TextEdit', 'Kategori': 'TextEdit', 'Bebygd': 'TextEdit', 'Regulert': 'TextEdit', 'Øy': 'TextEdit', 'Eks formå': 'TextEdit', 'Ny formål': 'TextEdit', 'Vurdering/': 'TextEdit', 'ObjektID': 'TextEdit', 'gnr.bnr.': 'TextEdit', 'Resultat f': 'TextEdit', 'info forma': 'TextEdit', });
lyr_InnspelfradmPlanoggeodata_5.set('fieldImages', {'Område': 'TextEdit', 'Type innsp': 'TextEdit', 'Ønske': 'TextEdit', 'Journalnr': 'TextEdit', 'Endring': 'TextEdit', 'Konklusjon': 'TextEdit', 'Bakgrunn': 'TextEdit', 'Kategori': 'TextEdit', 'Bebygd': 'TextEdit', 'Regulert': 'TextEdit', 'Øy': 'TextEdit', 'Eks formå': 'TextEdit', 'Ny formål': 'TextEdit', 'Vurdering/': 'TextEdit', 'ObjektID': 'TextEdit', 'gnr.bnr.': 'TextEdit', 'Resultat f': 'TextEdit', 'info forma': 'TextEdit', });
lyr_Innspelfrnaboargrunneigarar_6.set('fieldImages', {'Område': 'TextEdit', 'Type innsp': 'TextEdit', 'Ønske': 'TextEdit', 'Journalnr': 'TextEdit', 'Endring': 'TextEdit', 'Konklusjon': 'TextEdit', 'Bakgrunn': 'TextEdit', 'Kategori': 'TextEdit', 'Bebygd': 'TextEdit', 'Regulert': 'TextEdit', 'Øy': 'TextEdit', 'Eks formå': 'TextEdit', 'Ny formål': 'TextEdit', 'Vurdering/': 'TextEdit', 'ObjektID': 'TextEdit', 'gnr.bnr.': 'TextEdit', 'Resultat f': 'TextEdit', 'info forma': 'TextEdit', });
lyr_InnspelfrProsjektgruppaGjsundhamn_7.set('fieldImages', {'Område': 'TextEdit', 'Type innsp': 'TextEdit', 'Ønske': 'TextEdit', 'Journalnr': 'TextEdit', 'Endring': 'TextEdit', 'Konklusjon': 'TextEdit', 'Bakgrunn': 'TextEdit', 'Kategori': 'TextEdit', 'Bebygd': 'TextEdit', 'Regulert': 'TextEdit', 'Øy': 'TextEdit', 'Eks formå': 'TextEdit', 'Ny formål': 'TextEdit', 'Vurdering/': 'TextEdit', 'ObjektID': 'TextEdit', 'gnr.bnr.': 'TextEdit', 'Resultat f': 'TextEdit', 'info forma': 'TextEdit', });
lyr_NyeinnspeltilformannskapJanuar2026_8.set('fieldImages', {'id': 'TextEdit', 'ObjektID': 'TextEdit', 'Øy': 'TextEdit', 'Bebygd': 'TextEdit', 'Regulert': 'TextEdit', 'gnr.bnr.': 'TextEdit', 'Eks formå': 'TextEdit', 'Ny formål': 'TextEdit', 'Bakgrunn': 'TextEdit', 'Konklusjon': 'TextEdit', 'Kommentar': 'TextEdit', 'Arealstr.': 'TextEdit', });
lyr_KpArealformlOmrde_1.set('fieldLabels', {'AREALST': 'no label', 'BESKRIVELS': 'no label', 'EIERFORM': 'no label', 'FØRSTEDIGI': 'no label', 'KPAREALFOR': 'no label', 'NASJONALAR': 'no label', 'NASJONAL00': 'no label', 'OMRNAVN': 'no label', 'fme_basena': 'no label', 'fme_datase': 'no label', 'AREAL': 'no label', });
lyr_Eksternearealinnspeloppstartlinjerkopier_2.set('fieldLabels', {'id': 'header label - visible with data', 'Gbnr': 'header label - visible with data', 'Område': 'header label - visible with data', 'Type innsp': 'header label - visible with data', 'Ønsker': 'header label - visible with data', 'Journalnr': 'header label - visible with data', 'Vurdering': 'header label - visible with data', 'Konklusjon': 'header label - visible with data', });
lyr_InnspelFormannskapettokvidareiDesember2025_3.set('fieldLabels', {'Område': 'header label - visible with data', 'Type innsp': 'header label - visible with data', 'Ønske': 'header label - visible with data', 'Journalnr': 'header label - visible with data', 'Endring': 'header label - visible with data', 'Konklusjon': 'header label - visible with data', 'Bakgrunn': 'header label - visible with data', 'Kategori': 'header label - visible with data', 'Bebygd': 'header label - visible with data', 'Regulert': 'header label - visible with data', 'Øy': 'header label - visible with data', 'Eks formå': 'header label - visible with data', 'Ny formål': 'header label - visible with data', 'Vurdering/': 'header label - visible with data', 'ObjektID': 'header label - visible with data', 'gnr.bnr.': 'header label - visible with data', 'Resultat f': 'header label - visible with data', 'info forma': 'header label - visible with data', 'areal': 'header label - visible with data', });
lyr_InnspelfrStatensvegvesen_4.set('fieldLabels', {'Område': 'header label - visible with data', 'Type innsp': 'header label - visible with data', 'Ønske': 'header label - visible with data', 'Journalnr': 'header label - visible with data', 'Endring': 'header label - visible with data', 'Konklusjon': 'header label - visible with data', 'Bakgrunn': 'header label - visible with data', 'Kategori': 'header label - visible with data', 'Bebygd': 'header label - visible with data', 'Regulert': 'header label - visible with data', 'Øy': 'header label - visible with data', 'Eks formå': 'header label - visible with data', 'Ny formål': 'header label - visible with data', 'Vurdering/': 'header label - visible with data', 'ObjektID': 'header label - visible with data', 'gnr.bnr.': 'header label - visible with data', 'Resultat f': 'header label - visible with data', 'info forma': 'header label - visible with data', });
lyr_InnspelfradmPlanoggeodata_5.set('fieldLabels', {'Område': 'header label - visible with data', 'Type innsp': 'header label - visible with data', 'Ønske': 'header label - visible with data', 'Journalnr': 'header label - visible with data', 'Endring': 'header label - visible with data', 'Konklusjon': 'header label - visible with data', 'Bakgrunn': 'header label - visible with data', 'Kategori': 'header label - visible with data', 'Bebygd': 'header label - visible with data', 'Regulert': 'header label - visible with data', 'Øy': 'header label - visible with data', 'Eks formå': 'header label - visible with data', 'Ny formål': 'header label - visible with data', 'Vurdering/': 'header label - visible with data', 'ObjektID': 'header label - visible with data', 'gnr.bnr.': 'header label - visible with data', 'Resultat f': 'header label - visible with data', 'info forma': 'header label - visible with data', });
lyr_Innspelfrnaboargrunneigarar_6.set('fieldLabels', {'Område': 'header label - visible with data', 'Type innsp': 'header label - visible with data', 'Ønske': 'header label - visible with data', 'Journalnr': 'header label - visible with data', 'Endring': 'header label - visible with data', 'Konklusjon': 'header label - visible with data', 'Bakgrunn': 'header label - visible with data', 'Kategori': 'header label - visible with data', 'Bebygd': 'header label - visible with data', 'Regulert': 'header label - visible with data', 'Øy': 'header label - visible with data', 'Eks formå': 'header label - visible with data', 'Ny formål': 'header label - visible with data', 'Vurdering/': 'header label - visible with data', 'ObjektID': 'header label - visible with data', 'gnr.bnr.': 'header label - visible with data', 'Resultat f': 'header label - visible with data', 'info forma': 'header label - visible with data', });
lyr_InnspelfrProsjektgruppaGjsundhamn_7.set('fieldLabels', {'Område': 'header label - visible with data', 'Type innsp': 'header label - visible with data', 'Ønske': 'header label - visible with data', 'Journalnr': 'header label - visible with data', 'Endring': 'header label - visible with data', 'Konklusjon': 'header label - visible with data', 'Bakgrunn': 'header label - visible with data', 'Kategori': 'header label - visible with data', 'Bebygd': 'header label - visible with data', 'Regulert': 'header label - visible with data', 'Øy': 'header label - visible with data', 'Eks formå': 'header label - visible with data', 'Ny formål': 'header label - visible with data', 'Vurdering/': 'header label - visible with data', 'ObjektID': 'header label - visible with data', 'gnr.bnr.': 'header label - visible with data', 'Resultat f': 'header label - visible with data', 'info forma': 'header label - visible with data', });
lyr_NyeinnspeltilformannskapJanuar2026_8.set('fieldLabels', {'id': 'header label - visible with data', 'ObjektID': 'header label - visible with data', 'Øy': 'header label - visible with data', 'Bebygd': 'header label - visible with data', 'Regulert': 'header label - visible with data', 'gnr.bnr.': 'header label - visible with data', 'Eks formå': 'header label - visible with data', 'Ny formål': 'header label - visible with data', 'Bakgrunn': 'header label - visible with data', 'Konklusjon': 'header label - visible with data', 'Kommentar': 'header label - visible with data', 'Arealstr.': 'header label - visible with data', });
lyr_NyeinnspeltilformannskapJanuar2026_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});