(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"},
		{src:"library/images/storage_atlas_11.png", id:"storage_atlas_11"},
		{src:"library/images/storage_atlas_12.png", id:"storage_atlas_12"},
		{src:"library/images/storage_atlas_13.png", id:"storage_atlas_13"},
		{src:"library/images/storage_atlas_14.png", id:"storage_atlas_14"},
		{src:"library/images/storage_atlas_15.png", id:"storage_atlas_15"},
		{src:"library/images/storage_atlas_16.png", id:"storage_atlas_16"},
		{src:"library/images/storage_atlas_17.png", id:"storage_atlas_17"},
		{src:"library/images/storage_atlas_18.png", id:"storage_atlas_18"},
		{src:"library/images/storage_atlas_19.png", id:"storage_atlas_19"},
		{src:"library/images/storage_atlas_20.png", id:"storage_atlas_20"},
		{src:"library/images/storage_atlas_21.png", id:"storage_atlas_21"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_2", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_3", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_4", frames: [[0,0,1200,600],[0,602,1200,600]]},
		{name:"storage_atlas_5", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_6", frames: [[450,0,448,1293],[0,0,448,1294]]},
		{name:"storage_atlas_7", frames: [[450,575,787,556],[0,0,448,1293],[450,0,787,573]]},
		{name:"storage_atlas_8", frames: [[0,0,434,999]]},
		{name:"storage_atlas_9", frames: [[0,370,377,867],[746,370,365,853],[379,370,365,871],[0,0,968,368]]},
		{name:"storage_atlas_10", frames: [[0,855,766,353],[367,0,362,853],[731,0,361,853],[0,0,365,853]]},
		{name:"storage_atlas_11", frames: [[0,0,1200,200],[481,473,320,556],[0,1031,931,169],[0,202,874,269],[0,473,479,441],[876,202,420,510]]},
		{name:"storage_atlas_12", frames: [[0,171,500,300],[248,473,246,600],[750,171,350,350],[798,523,350,350],[798,875,350,350],[502,171,246,600],[496,773,300,430],[0,0,931,169],[0,473,246,600]]},
		{name:"storage_atlas_13", frames: [[352,352,350,350],[352,704,350,350],[704,352,350,350],[704,704,350,350],[0,0,350,350],[0,352,350,350],[0,704,350,350],[352,0,350,350],[704,0,350,350]]},
		{name:"storage_atlas_14", frames: [[0,0,350,350],[0,352,350,350],[0,704,350,350],[352,0,350,350],[704,0,350,350],[352,352,350,350],[352,704,350,350],[704,352,350,350],[704,704,350,350]]},
		{name:"storage_atlas_15", frames: [[352,0,350,350],[704,0,350,350],[352,352,350,350],[352,704,350,350],[704,352,350,350],[704,704,350,350],[0,0,350,350],[0,352,350,350],[0,704,350,350]]},
		{name:"storage_atlas_16", frames: [[0,0,350,350],[0,352,350,350],[0,704,350,350],[352,363,263,400],[617,594,338,308],[690,0,397,300],[690,302,400,290],[674,916,320,320],[957,594,320,320],[352,904,320,320],[352,0,336,361]]},
		{name:"storage_atlas_17", frames: [[0,322,320,320],[1080,0,214,373],[0,644,238,421],[322,202,380,260],[828,0,250,363],[322,0,504,200],[240,644,239,387],[1020,375,280,280],[481,464,257,329],[733,795,280,280],[1015,657,280,280],[1015,939,280,280],[481,795,250,320],[0,0,320,320],[740,365,278,285]]},
		{name:"storage_atlas_18", frames: [[137,866,200,230],[202,564,200,300],[0,564,200,300],[1082,0,179,274],[514,997,178,245],[0,282,241,280],[729,493,250,258],[729,753,150,378],[339,997,173,254],[0,0,280,280],[694,1133,285,152],[404,775,250,220],[881,798,250,220],[486,493,241,280],[282,0,280,280],[564,279,327,212],[893,279,327,212],[1133,798,135,392],[564,0,257,277],[0,866,135,392],[823,0,257,277],[243,282,241,280],[981,493,200,303]]},
		{name:"storage_atlas_19", frames: [[404,203,200,201],[202,609,200,201],[404,406,200,201],[606,203,200,201],[202,812,200,201],[404,609,200,201],[0,852,200,201],[0,1055,200,201],[202,203,200,201],[202,406,200,201],[181,0,200,201],[383,0,200,201],[585,0,200,201],[787,0,200,201],[606,406,200,201],[808,203,200,201],[202,1015,200,201],[404,812,200,201],[0,243,200,201],[0,446,200,201],[974,1007,200,171],[404,1015,195,203],[601,1090,200,193],[606,867,179,221],[606,609,157,256],[1010,203,154,259],[765,609,169,215],[808,406,200,200],[0,0,179,241],[974,654,200,177],[958,833,200,172],[989,0,200,201],[803,1043,169,215],[1010,464,200,188],[787,826,169,215],[0,649,200,201]]},
		{name:"storage_atlas_20", frames: [[396,533,180,180],[737,985,75,300],[578,524,150,201],[1032,911,230,93],[578,727,200,148],[0,167,196,167],[198,167,196,167],[198,505,196,167],[0,674,196,167],[198,674,196,167],[0,843,196,167],[198,843,196,167],[0,1012,196,167],[198,1012,196,167],[396,0,196,167],[0,336,196,167],[198,336,196,167],[0,505,196,167],[1096,1006,150,142],[396,169,180,180],[578,169,161,199],[1009,803,218,106],[830,803,177,142],[396,351,180,180],[943,82,250,106],[0,1181,250,106],[788,307,250,106],[788,415,250,106],[578,877,250,106],[780,695,250,106],[1040,307,200,129],[0,0,200,165],[830,947,200,123],[814,1072,280,80],[578,370,208,152],[895,523,200,131],[741,82,200,158],[202,0,182,146],[1096,1150,164,125],[578,985,157,149],[1195,0,100,245],[578,1136,150,142],[1097,613,180,120],[396,1079,180,180],[1097,438,129,173],[814,1154,215,99],[741,242,425,63],[396,715,180,180],[396,897,180,180],[730,524,163,169],[594,0,400,80]]},
		{name:"storage_atlas_21", frames: [[352,212,120,120],[122,202,120,120],[0,688,50,50],[352,0,200,88],[484,577,50,73],[324,334,129,16],[896,0,120,120],[718,424,100,116],[554,0,136,123],[596,251,90,50],[244,261,90,50],[896,244,120,120],[0,245,120,120],[474,247,120,120],[744,302,120,120],[352,90,120,120],[896,122,120,120],[692,0,50,309],[796,0,48,300],[846,0,48,300],[52,688,48,48],[596,125,80,124],[440,661,220,30],[820,424,40,40],[0,0,169,121],[662,668,50,97],[714,668,50,97],[766,668,50,97],[840,668,50,50],[920,530,40,147],[244,398,50,41],[626,433,50,210],[818,668,20,197],[744,0,50,297],[122,398,120,120],[102,688,40,40],[144,688,40,40],[186,693,40,40],[228,693,40,40],[270,693,40,40],[312,693,40,40],[354,693,40,40],[396,693,40,40],[438,693,40,40],[480,693,40,40],[122,324,200,72],[324,369,200,72],[244,443,380,30],[273,0,77,259],[596,311,120,120],[202,661,236,30],[866,366,120,120],[0,367,120,120],[892,679,50,50],[962,530,25,200],[989,530,25,200],[0,123,120,120],[474,125,120,120],[346,475,100,100],[448,475,100,100],[678,542,240,40],[0,562,240,40],[242,577,240,40],[678,584,240,40],[0,604,240,40],[242,619,240,40],[678,626,240,40],[0,520,240,40],[820,488,200,40],[0,646,200,40],[244,475,100,100],[550,475,50,144],[526,369,64,62],[122,123,32,70],[171,0,100,200]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.animation_for_pointer_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.apparat = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.apple = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shoes1 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ariel_top1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_10_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_11_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_3_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_4_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_5_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_6_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_7_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_8_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_9_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banana = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.banner_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banner_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bg_title_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.blesk = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.body_round_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.body_semicircular_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.bread1 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.brussel = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.check = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.cheese = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.cherta_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.corner_filters_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.credits_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.d1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.dollar = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.egg = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.elsa_accessory1 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.elsa_body = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.elsa_bottom0 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.elsa_clothes1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.elsa_clothes2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.elsa_clothes3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.elsa_clothes4 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.elsa_clothes5 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.elsa_clothes6 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.elsa_face = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.elsa_hand = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shoes0 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.elsa_top0 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.eritrocit = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.explosion_0_3_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.explosion_10_3_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.explosion_11_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.explosion_12_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.explosion_13_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.explosion_14_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.explosion_15_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.explosion_16_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.explosion_17_3_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.explosion_18_3_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.explosion_19_3_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.explosion_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.explosion_20_3_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.explosion_21_3_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.explosion_22_3_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.explosion_23_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.explosion_24_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.explosion_25_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.explosion_26_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.explosion_2_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.explosion_3_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.explosion_4_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.explosion_5_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.explosion_6_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.explosion_7_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.explosion_8_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.explosion_9_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.facebook_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.filters_bg_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.filters_exit_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.filters_open_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.forward_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.forward_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.free_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.free_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.free_games_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.fringle1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.fringle2 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.full_sreen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.full_sreen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.glasses1 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.glasses2 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.glasses3 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.glasses4 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.glasses5 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.glasses6 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.gradusnik = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.gradusnik1 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.gradusnik2 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.gravity_explosion_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.hair1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.hair2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.hanger1 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.heart = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.hint_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.hint_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.indicator_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.indicator_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_4_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.instruction_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.ivl_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_bottom1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.kapla3_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.kapla5_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.kapla7_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.kassa_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.line_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.location_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.location_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.location_0_3_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.lower_shadow_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.mask1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.mask1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.mask2_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.mask3_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.mask4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.mask5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.mask6_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.mask7_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.mask8_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.mask9_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.microskop1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.milk_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.monitor_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.more_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.more_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.more_games_3_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.more_games_4_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.more_games_5_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.more_games_6_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.more_games_7_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.more_games_8_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.more_games_9_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.more_games_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.mulan_body_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.mulan_clothes1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.mulan_clothes2_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.mulan_clothes3_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.mulan_clothes4_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.mulan_clothes5_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.mulan_face2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.mulan_fringe_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.mulan_hand_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.nav_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.nav_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.next_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.next_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.old_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_0_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_3_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_4_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_5_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_6_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_7_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_8_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_9_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.pacet_whis_ice_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.patient1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.patient2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.patient_mask_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.petri3_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.petri3_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.photo_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.pipe_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.pipetka_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.pipetka_krupno_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.play_again_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.play_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.podnos1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.pointer_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.polka3_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.probirki1 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_0_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.rentgen1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.rentgen2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.shamp = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.shelf_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.shine_1_6_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.shopping_bag = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.shpric = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.shpric2 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.sound_3_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.sound_4_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.table = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.telega = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.telegka = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.text_bubble = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.tiana_accessory1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.tiana_accessory1cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.tiana_accessory2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.tiana_accessory2cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.tiana_body = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.tiana_clothes1 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.tiana_clothes2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.tiana_clothes3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.tiana_clothes4 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.tiana_clothes5 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.tiana_clothes6 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.tiana_face2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.tiana_hand = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.title_en_2_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.title_en_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_en_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_en_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_en_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_en_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.title_ru_2_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.title_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.track_move_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.tumba = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.vakcine = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.virus1 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.virus2 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.vitrin1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.vitrin2_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.vopr_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.water_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(74);
}).prototype = p = new cjs.Sprite();



(lib.z1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.z2_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.preloader_20_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("AiVAAICVhiICWBiIiWBjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F82991").s().p("AkqAAIEqjGIErDGIkrDHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-20,60,40);
p.frameBounds = [rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#9B27B0","#9325AD","#691A99"],[0,0.325,1],0,4,0,0,4,130).s().p("AtyNzQlulugBoFQABoEFuluQFuluIEgBQIFABFuFuQFvFuAAIEQAAIFlvFuQluFvoFAAQoEAAlulvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-125,250,250);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#9B27B0","#9325AD","#691A99"],[0,0.325,1],4.6,124.8,0,4.6,124.8,255.8).s().p("AuWOWQl8l8AAoaQAAoZF8l9QF9l8IZAAQIaAAF8F8QF9F9AAIZQAAIal9F8Ql8F9oaAAQoZAAl9l9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-130,260,260);
p.frameBounds = [rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFFFF","#FFCCFF"],[0,1],0,-49.9,0,50).s().p("AlhHmQgVgOgMgWQgMgZAAgbIAAsbQAAgbAMgZQAMgWAVgOQAVgOAYAAQAYAAAWAOIJoGPQAVANAMAYQAMAYAAAZQAAAagMAYQgMAYgVANIpoGPQgWAOgYAAQgYAAgVgOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A07FeQigAAAAihIAAl5QAAihCgAAMAp3AAAQCgAAAAChIAAF5QAAChigAAg");
	this.shape.setTransform(150,35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,70);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("A0TgGIAAhkMAonAAAIAABkQqGBxqKAAQqIAAqPhxg");
	this.shape.setTransform(130,10.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,21.5);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#F77EBB","#F82991"],[0,1],0,17,0,-17).s().p("Ax8CqQhHAAgygyQgygyABhGQgBhFAygyQAygyBHABMAj5AAAQBHgBAyAyQAxAyAABFQAABGgxAyQgyAyhHAAg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#F77EBB","#F82991"],[0,1],0,-25,0,25).s().p("AyvD5QhTABg6g7Qg6g7AAhTIAAhiQAAhTA6g6QA6g6BTAAMAlfAAAQBTAAA6A6QA6A6ABBTIAABiQgBBTg6A7Qg6A7hTgBg");
	this.shape_1.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,280,50);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#66CCFF","#6699FF","#66CCFF"],[0,0.494,1],20,15,20,-15).s().p("A0TCVIAAkqMAonAAAIAAEqg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,30);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A3bXcMAAAgu3MAu3AAAMAAAAu3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F82991").s().p("AAADWIgDADIAAgHQhihIhJgjQhMgkgZguQgZgsACg0QABg2AygvQAxgvBIAIQBFAHA5BQQA6hQBFgHQBIgIAxAvQAyAvACA2QABA0gZAsQgZAuhMAkQhJAkhiBHIAAAHIgEgDg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-21.7,60,43.6);
p.frameBounds = [rect];


(lib.preloader_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.instruction_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.text = new cjs.Text("text", "100px 'Arial'");
	this.text.lineHeight = 114;
	this.text.lineWidth = 317;
	this.text.setTransform(-158.4,-55.8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160.4,-57.8,321,115.8);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCCFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.z2_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cherta_img();
	this.instance.setTransform(11.1,55.6);

	this.instance_1 = new lib.cherta_img();
	this.instance_1.setTransform(0,-40.7);

	this.instance_2 = new lib.cherta_img();
	this.instance_2.setTransform(0,-138.9);

	this.instance_3 = new lib.cherta_img();
	this.instance_3.setTransform(-152.2,118.3);

	this.instance_4 = new lib.cherta_img();
	this.instance_4.setTransform(-130.5,0);

	this.instance_5 = new lib.cherta_img();
	this.instance_5.setTransform(28.6,133.9);

	this.instance_6 = new lib.cherta_img();
	this.instance_6.setTransform(-130.5,-79.2);

	this.instance_7 = new lib.cherta_img();
	this.instance_7.setTransform(-137.6,-138.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_8 = new lib.z2_img();
	this.instance_8.setTransform(-168,-180.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168,-180.5,336,361);
p.frameBounds = [rect];


(lib.z2_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cherta_img();
	this.instance.setTransform(0,-40.7);

	this.instance_1 = new lib.cherta_img();
	this.instance_1.setTransform(0,-138.9);

	this.instance_2 = new lib.cherta_img();
	this.instance_2.setTransform(-152.2,118.3);

	this.instance_3 = new lib.cherta_img();
	this.instance_3.setTransform(-130.5,0);

	this.instance_4 = new lib.cherta_img();
	this.instance_4.setTransform(28.6,133.9);

	this.instance_5 = new lib.cherta_img();
	this.instance_5.setTransform(-130.5,-79.2);

	this.instance_6 = new lib.cherta_img();
	this.instance_6.setTransform(-137.6,-138.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_7 = new lib.z2_img();
	this.instance_7.setTransform(-168,-180.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168,-180.5,336,361);
p.frameBounds = [rect];


(lib.z2_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cherta_img();
	this.instance.setTransform(0,-138.9);

	this.instance_1 = new lib.cherta_img();
	this.instance_1.setTransform(-152.2,118.3);

	this.instance_2 = new lib.cherta_img();
	this.instance_2.setTransform(-130.5,0);

	this.instance_3 = new lib.cherta_img();
	this.instance_3.setTransform(28.6,133.9);

	this.instance_4 = new lib.cherta_img();
	this.instance_4.setTransform(-130.5,-79.2);

	this.instance_5 = new lib.cherta_img();
	this.instance_5.setTransform(-137.6,-138.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_6 = new lib.z2_img();
	this.instance_6.setTransform(-168,-180.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168,-180.5,336,361);
p.frameBounds = [rect];


(lib.z2_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cherta_img();
	this.instance.setTransform(-152.2,118.3);

	this.instance_1 = new lib.cherta_img();
	this.instance_1.setTransform(-130.5,0);

	this.instance_2 = new lib.cherta_img();
	this.instance_2.setTransform(28.6,133.9);

	this.instance_3 = new lib.cherta_img();
	this.instance_3.setTransform(-130.5,-79.2);

	this.instance_4 = new lib.cherta_img();
	this.instance_4.setTransform(-137.6,-138.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_5 = new lib.z2_img();
	this.instance_5.setTransform(-168,-180.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168,-180.5,336,361);
p.frameBounds = [rect];


(lib.z2_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cherta_img();
	this.instance.setTransform(-130.5,0);

	this.instance_1 = new lib.cherta_img();
	this.instance_1.setTransform(28.6,133.9);

	this.instance_2 = new lib.cherta_img();
	this.instance_2.setTransform(-130.5,-79.2);

	this.instance_3 = new lib.cherta_img();
	this.instance_3.setTransform(-137.6,-138.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_4 = new lib.z2_img();
	this.instance_4.setTransform(-168,-180.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168,-180.5,336,361);
p.frameBounds = [rect];


(lib.z2_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cherta_img();
	this.instance.setTransform(28.6,133.9);

	this.instance_1 = new lib.cherta_img();
	this.instance_1.setTransform(-130.5,-79.2);

	this.instance_2 = new lib.cherta_img();
	this.instance_2.setTransform(-137.6,-138.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_3 = new lib.z2_img();
	this.instance_3.setTransform(-168,-180.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168,-180.5,336,361);
p.frameBounds = [rect];


(lib.z2_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cherta_img();
	this.instance.setTransform(-130.5,-79.2);

	this.instance_1 = new lib.cherta_img();
	this.instance_1.setTransform(-137.6,-138.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_2 = new lib.z2_img();
	this.instance_2.setTransform(-168,-180.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168,-180.5,336,361);
p.frameBounds = [rect];


(lib.z2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cherta_img();
	this.instance.setTransform(-137.6,-138.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.z2_img();
	this.instance_1.setTransform(-168,-180.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168,-180.5,336,361);
p.frameBounds = [rect];


(lib.z2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.z2_img();
	this.instance.setTransform(-168,-180.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168,-180.5,336,361);
p.frameBounds = [rect];


(lib.z1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.z1_img();
	this.instance.setTransform(-105.7,-108.4,0.761,0.761);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105.7,-108.4,211.5,216.8);
p.frameBounds = [rect];


(lib.water = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.water_img();
	this.instance.setTransform(-50,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-100,100,200);
p.frameBounds = [rect];


(lib.wardrobe_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_img();
	this.instance.setTransform(-210,-255);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-255,420,510);
p.frameBounds = [rect];


(lib.vopr = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.vopr_img();
	this.instance.setTransform(-16,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-16,-35,32,70);
p.frameBounds = [rect];


(lib.virus2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.virus2();
	this.instance.setTransform(-100,-100.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100.5,200,201);
p.frameBounds = [rect];


(lib.virus1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.virus1();
	this.instance.setTransform(-69.9,-67.7,2.186,2.186);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.9,-67.7,139.9,135.6);
p.frameBounds = [rect];


(lib.vakcine_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.vakcine();
	this.instance.setTransform(-25,-72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-72,50,144);
p.frameBounds = [rect];


(lib.v2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.virus2();
	this.instance.setTransform(-100,-100.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100.5,200,201);
p.frameBounds = [rect];


(lib.title_filter_body_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_en_img();
	this.instance.setTransform(-100,-20);

	this.instance_1 = new lib.title_filter_ru_img();
	this.instance_1.setTransform(-100,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-20,200,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_3_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_3_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.title_filter_body_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_2_en_img();

	this.instance_1 = new lib.title_filter_2_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,240,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_1_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_1_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, new cjs.Rectangle(0,0,240,40)];


(lib.title_filter_body_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_0_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_0_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.tiana2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// fringle2.png
	this.instance = new lib.fringle2();
	this.instance.setTransform(-75.2,-501.2,0.928,0.964);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.mask1_img();
	this.instance_1.setTransform(-48.3,-332.7,0.497,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// tiana_face2.PNG
	this.instance_2 = new lib.tiana_face2_img();
	this.instance_2.setTransform(-71,-448.7,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// tiana_hand.png
	this.instance_3 = new lib.tiana_hand();
	this.instance_3.setTransform(-87.3,-136.7,1.205,1.205);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// jasmine_bottom1.png
	this.instance_4 = new lib.tiana_clothes1();
	this.instance_4.setTransform(-153.6,-263,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// tiana_body.png
	this.instance_5 = new lib.tiana_body();
	this.instance_5.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.6,-501.2,312.5,957.4);
p.frameBounds = [rect];


(lib.tiana_mask_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask1_img();
	this.instance.setTransform(-55.5,-31,0.534,0.409);

	this.instance_1 = new lib.mask2_img();
	this.instance_1.setTransform(-50.1,-29.1,0.516,0.413);

	this.instance_2 = new lib.mask3_img();
	this.instance_2.setTransform(-42.4,-40.7,0.439,0.439);

	this.instance_3 = new lib.mask4_img();
	this.instance_3.setTransform(-38.5,-39.1,0.4,0.385);

	this.instance_4 = new lib.mask5_img();
	this.instance_4.setTransform(-42.2,-39.1,0.417,0.39);

	this.instance_5 = new lib.mask6_img();
	this.instance_5.setTransform(-40.8,-36.4,0.465,0.465);

	this.instance_6 = new lib.mask7_img();
	this.instance_6.setTransform(-42.5,-34.8,0.524,0.524);

	this.instance_7 = new lib.mask8_img();
	this.instance_7.setTransform(-38.8,-35,0.481,0.443);

	this.instance_8 = new lib.mask9_img();
	this.instance_8.setTransform(-37.5,-42.4,0.39,0.363);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.5,-31,111.1,62.1);
p.frameBounds = [rect, new cjs.Rectangle(-50.1,-29.1,103.2,54.2), new cjs.Rectangle(-42.4,-40.7,87.8,69.4), new cjs.Rectangle(-38.5,-39.1,80,68.1), new cjs.Rectangle(-42.2,-39.1,83.4,67.1), new cjs.Rectangle(-40.8,-36.4,84.6,67.9), new cjs.Rectangle(-42.5,-34.8,86,65.6), new cjs.Rectangle(-38.8,-35,75.6,66), new cjs.Rectangle(-37.5,-42.4,78.1,72.9), null];


(lib.tiana_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.tiana_accessory1();
	this.instance.setTransform(-41.6,-271.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.mask1_img();
	this.instance_1.setTransform(-50.2,-334.7,0.534,0.409);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.fringle2();
	this.instance_2.setTransform(-75.2,-501.2,0.928,0.964);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// moana_hand.png
	this.instance_3 = new lib.tiana_hand();
	this.instance_3.setTransform(-87.3,-136.7,1.205,1.205);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// одежда
	this.instance_4 = new lib.tiana_clothes1();
	this.instance_4.setTransform(-155,-262.6,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// harley_face.png
	this.instance_5 = new lib.tiana_face2_img();
	this.instance_5.setTransform(-69.9,-448.7,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// moana_body.png
	this.instance_6 = new lib.tiana_body();
	this.instance_6.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-155,-501.2,312.5,957.9);
p.frameBounds = [rect];


(lib.tiana_glasses_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses1();
	this.instance.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_1 = new lib.glasses2();
	this.instance_1.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_2 = new lib.glasses3();
	this.instance_2.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_3 = new lib.glasses4();
	this.instance_3.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_4 = new lib.glasses5();
	this.instance_4.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_5 = new lib.glasses6();
	this.instance_5.setTransform(-71.4,-30.3,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.4,-30.3,142.9,60.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.tiana_accessory_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_accessory1();
	this.instance.setTransform(-48.6,-141.1,0.72,0.72);

	this.instance_1 = new lib.tiana_accessory2();
	this.instance_1.setTransform(-48.6,-141.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.6,-141.1,97.2,282.3);
p.frameBounds = [rect, rect, null];


(lib.tiana = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// fringle2.png
	this.instance = new lib.fringle2();
	this.instance.setTransform(-75.2,-501.2,0.928,0.964);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// tiana_face2.PNG
	this.instance_1 = new lib.tiana_face2_img();
	this.instance_1.setTransform(-71,-448.7,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// tiana_hand.png
	this.instance_2 = new lib.tiana_hand();
	this.instance_2.setTransform(-87.3,-136.7,1.205,1.205);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// jasmine_bottom1.png
	this.instance_3 = new lib.tiana_clothes1();
	this.instance_3.setTransform(-153.6,-263,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// tiana_body.png
	this.instance_4 = new lib.tiana_body();
	this.instance_4.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.6,-501.2,312.5,957.4);
p.frameBounds = [rect];


(lib.text_bubble4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuZIqQl+jmAAlEQAAk4FljiIBKAAIAAgrQFvjJH5AAQIcAAF+DlQF+DmAAFDQAAFEl+DmQl+DlocAAQobAAl+jlg");
	mask.setTransform(2.1,15.3);

	// Слой 2
	this.instance = new lib.old_img();
	this.instance.setTransform(-101.4,-55.4,0.736,0.736);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.text_bubble();
	this.instance_1.setTransform(148.1,107.3,0.74,0.74,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-148,-107.3,296.1,214.7);
p.frameBounds = [rect];


(lib.telega_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.telega();
	this.instance.setTransform(209.1,-192.5,0.873,0.873,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-209.1,-192.5,418.2,385);
p.frameBounds = [rect];


(lib.table_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.table();
	this.instance.setTransform(-437,-134.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437,-134.5,874,269);
p.frameBounds = [rect];


(lib.shpric2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shpric2();
	this.instance.setTransform(-63.6,-8.8,0.637,0.637,-75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.6,-24.2,127.3,48.4);
p.frameBounds = [rect];


(lib.shpric_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shpric();
	this.instance.setTransform(-63.6,-8.8,0.637,0.637,-75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.6,-24.2,127.3,48.4);
p.frameBounds = [rect];


(lib.shopping_bag_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shopping_bag();
	this.instance.setTransform(-125,-160);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-160,250,320);
p.frameBounds = [rect];


(lib.shelf_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shelf_img();
	this.instance.setTransform(-196,-39,0.98,0.981);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-196,-39,392,78.5);
p.frameBounds = [rect];


(lib.shamp_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shamp();
	this.instance.setTransform(-81.5,-84.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.5,-84.5,163,169);
p.frameBounds = [rect];


(lib.set_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AlgFgQiTiSAAjOQAAjNCTiTQCTiTDNAAQDOAACTCTQCTCTAADNQAADOiTCSQiTCUjOAAQjNAAiTiUg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.respirator_9_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask9_img();
	this.instance.setTransform(-50,-50.2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_9_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask9_img();
	this.instance.setTransform(-50,-50.2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_9_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask9_img();
	this.instance.setTransform(-50,-50.2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask8_img();
	this.instance.setTransform(-45.5,-43.1,0.58,0.58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask8_img();
	this.instance.setTransform(-45.5,-43.1,0.58,0.58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask8_img();
	this.instance.setTransform(-45.5,-43.1,0.58,0.58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask7_img();
	this.instance.setTransform(-47.5,-36.2,0.58,0.58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask7_img();
	this.instance.setTransform(-47.5,-36.2,0.58,0.58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask7_img();
	this.instance.setTransform(-47.5,-36.2,0.58,0.58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask6_img();
	this.instance.setTransform(-45.5,-36.5,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask6_img();
	this.instance.setTransform(-45.5,-36.5,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask6_img();
	this.instance.setTransform(-45.5,-36.5,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask5_img();
	this.instance.setTransform(-50,-43,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask5_img();
	this.instance.setTransform(-50,-43,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask5_img();
	this.instance.setTransform(-50,-43,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask4_img();
	this.instance.setTransform(-50,-44.2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask4_img();
	this.instance.setTransform(-50,-44.2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask4_img();
	this.instance.setTransform(-50,-44.2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask3_img();
	this.instance.setTransform(-50,-39.5,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask3_img();
	this.instance.setTransform(-50,-39.5,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask3_img();
	this.instance.setTransform(-50,-39.5,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask2_img();
	this.instance.setTransform(-50,-32.7,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask2_img();
	this.instance.setTransform(-50,-32.7,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask2_img();
	this.instance.setTransform(-50,-32.7,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask1_img();
	this.instance.setTransform(-52,-38,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokIlIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask1_img();
	this.instance.setTransform(-52,-38,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.respirator_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask1_img();
	this.instance.setTransform(-52,-38,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.rentgen1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rentgen1();
	this.instance.setTransform(-163.5,-106);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-163.5,-106,327,212);
p.frameBounds = [rect];


(lib.probirki1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.probirki1();
	this.instance.setTransform(-198.5,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-198.5,-150,397,300);
p.frameBounds = [rect];


(lib.polka3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.polka3_img();
	this.instance.setTransform(-189.1,-17.1,0.89,0.544);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-189.1,-17.1,378.3,34.3);
p.frameBounds = [rect];


(lib.pipetka_krupno = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.pipetka_krupno_img();
	this.instance.setTransform(-121.3,-110.2,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-121.3,-110.2,243.4,221.8);
p.frameBounds = [rect];


(lib.pipetka = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.pipetka_img();
	this.instance.setTransform(-39.7,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.7,-58,77,259);
p.frameBounds = [rect];


(lib.pipe_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pipe_img();
	this.instance.setTransform(-185,-15,0.974,0.973);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-15,370,29.2);
p.frameBounds = [rect];


(lib.petri3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.petri3_1_img();
	this.instance.setTransform(-100,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-36,200,72);
p.frameBounds = [rect];


(lib.petri3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.petri3_img();
	this.instance.setTransform(-100,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-36,200,72);
p.frameBounds = [rect];


(lib.patient2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.patient2_img();
	this.instance.setTransform(-335.1,-60.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-335.1,-60.8,670.3,121.7);
p.frameBounds = [rect];


(lib.patient1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.patient1_img();
	this.instance.setTransform(-335.1,-60.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-335.1,-60.8,670.3,121.7);
p.frameBounds = [rect];


(lib.patient_mask = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.patient_mask_img();
	this.instance.setTransform(-77.4,-35.6,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.4,-35.6,154.8,71.3);
p.frameBounds = [rect];


(lib.pacet_whis_ice = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.pacet_whis_ice_img();
	this.instance.setTransform(5.6,-22,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(5.6,-22,92.9,124.6);
p.frameBounds = [rect];


(lib.old = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.old_img();
	this.instance.setTransform(-110.4,-158.2,0.736,0.736);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110.4,-158.2,220.8,316.5);
p.frameBounds = [rect];


(lib.object_22_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Egu2Au4MAAAhdvMBdtAAAMAAABdvg");
	this.shape.setTransform(85.1,26.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-214.9,-273.9,600,600);
p.frameBounds = [rect];


(lib.object_14_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCLDQklklABmeQgBmdElklQElkkGdAAQGeAAElEkQEkElAAGdQAAGekkElQklEkmeAAQmdAAklkkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_13_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Egu2Au3MAAAhdtMBdtAAAMAAABdtg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-300,-300,600,600);
p.frameBounds = [rect];


(lib.object_12_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A+XeYQsmslAAxzQAAxxMmsmQMmsmRxAAQRzAAMlMmQMlMmABRxQgBRzslMlQslMlxzABQxxgBsmslg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-275,-275,550,550);
p.frameBounds = [rect];


(lib.object_10_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArsYNMAAAgwZIXZAAMAAAAwZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-155,150,310);
p.frameBounds = [rect];


(lib.object_10_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF1AAEHEIQEIEHAAF0QAAF1kIEHQkHEIl1AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_9_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Egu2Au3MAAAhdtMBdtAAAMAAABdtg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-300,-300,600,600);
p.frameBounds = [rect];


(lib.object_9_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuWOWQl9l8AAoaQAAoZF9l9QF9l8IZAAQIaAAF9F8QF9F9AAIZQAAIal9F8Ql9F9oaAAQoZAAl9l9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-130,260.1,260);
p.frameBounds = [rect];


(lib.object_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A+XeYQslsmAAxyQAAxxMlsmQMmslRxgBQRyABMmMlQMlMmAARxQAARyslMmQsmMlxyABQxxgBsmslg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-274.9,-275,550,550);
p.frameBounds = [rect];


(lib.object_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AwkQlQm2m4gBptQABpsG2m3QG4m4JsAAQJtAAG3G4QG4G3AAJsQAAJtm4G4Qm3G2ptABQpsgBm4m2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.object_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtyNzQlvluAAoFQAAoEFvluQFuluIEgBQIFABFuFuQFuFuABIEQgBIFluFuQluFuoFABQoEgBlulug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-125,250,250);
p.frameBounds = [rect];


(lib.object_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCLDQklklABmeQgBmdElklQElklGdABQGegBElElQEkElAAGdQAAGekkElQklEkmeAAQmdAAklkkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AvdPeQmamaAApEQAApDGamaQGamZJDgBQJEABGZGZQGbGaAAJDQAAJEmbGaQmZGZpEABQpDgBmamZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.object_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EgV3AooMAAAhRPMArvAAAMAAABRPg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-260,280,520);
p.frameBounds = [rect];


(lib.object_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuWOWQl8l8AAoaQAAoZF8l8QF9l9IZAAQIaAAF8F9QF9F8AAIZQAAIal9F8Ql8F9oaAAQoZAAl9l9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-130,260,260);
p.frameBounds = [rect];


(lib.object_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEIkIFzAAQF1AAEHEIQEIEHAAF0QAAF1kIEHQkHEIl1AAQlzAAkIkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtPNQQlflfAAnxQAAnwFflfQFflfHwAAQHxAAFfFfQFfFfAAHwQAAHxlfFfQlfFfnxAAQnwAAlflfg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-120,240,240);
p.frameBounds = [rect];


(lib.object_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsIMJQlClCAAnHQAAnHFClBQFClCHGAAQHIAAFBFCQFCFBAAHHQAAHHlCFCQlBFDnIgBQnGABlClDg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,220,220);
p.frameBounds = [rect];


(lib.object_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuWOXQl8l9AAoaQAAoZF8l8QF9l9IZAAQIaAAF8F9QF9F8AAIZQAAIal9F9Ql8F8oaAAQoZAAl9l8g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-130,260,260);
p.frameBounds = [rect];


(lib.object_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuWOXQl8l9AAoaQAAoZF8l9QF9l9IZAAQIaAAF8F9QF9F9AAIZQAAIal9F9Ql8F9oaAAQoZAAl9l9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-130,260,260.1);
p.frameBounds = [rect];


(lib.object_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EhADAfPMAAAg+dMCAHAAAMAAAA+dg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-410,-200,820,400);
p.frameBounds = [rect];


(lib.object_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCLDQkkklAAmeQAAmdEkklQElkkGdAAQGeAAElEkQEkElAAGdQAAGekkElQklEkmeAAQmdAAklkkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtzNzQluluAAoFQAAoEFuluQFvluIEgBQIFABFuFuQFvFuAAIEQAAIFlvFuQluFvoFAAQoEAAlvlvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-125,250,250);
p.frameBounds = [rect];


(lib.nav_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_img();
	this.instance.setTransform(-40,-40,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.mulan_mask_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask1_img();
	this.instance.setTransform(-55.5,-31,0.534,0.409);

	this.instance_1 = new lib.mask2_img();
	this.instance_1.setTransform(-50.1,-29.1,0.516,0.413);

	this.instance_2 = new lib.mask3_img();
	this.instance_2.setTransform(-42.4,-40.7,0.439,0.439);

	this.instance_3 = new lib.mask4_img();
	this.instance_3.setTransform(-38.5,-39.1,0.4,0.385);

	this.instance_4 = new lib.mask5_img();
	this.instance_4.setTransform(-42.2,-39.1,0.417,0.39);

	this.instance_5 = new lib.mask6_img();
	this.instance_5.setTransform(-40.8,-36.4,0.465,0.465);

	this.instance_6 = new lib.mask7_img();
	this.instance_6.setTransform(-42.5,-34.8,0.524,0.524);

	this.instance_7 = new lib.mask8_img();
	this.instance_7.setTransform(-38.8,-35,0.481,0.443);

	this.instance_8 = new lib.mask9_img();
	this.instance_8.setTransform(-37.5,-42.4,0.39,0.363);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.5,-31,111.1,62.1);
p.frameBounds = [rect, new cjs.Rectangle(-50.1,-29.1,103.2,54.2), new cjs.Rectangle(-42.4,-40.7,87.8,69.4), new cjs.Rectangle(-38.5,-39.1,80,68.1), new cjs.Rectangle(-42.2,-39.1,83.4,67.1), new cjs.Rectangle(-40.8,-36.4,84.6,67.9), new cjs.Rectangle(-42.5,-34.8,86,65.6), new cjs.Rectangle(-38.8,-35,75.6,66), new cjs.Rectangle(-37.5,-42.4,78.1,72.9), null];


(lib.mulan_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// одежда
	this.instance = new lib.mulan_hand_img();
	this.instance.setTransform(-88.6,-134.8,1.205,1.205);

	this.instance_1 = new lib.mulan_clothes1_img();
	this.instance_1.setTransform(-113.5,-272.4,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// аксессуар
	this.instance_2 = new lib.glasses5();
	this.instance_2.setTransform(-65.4,-374.9,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// аксессуар
	this.instance_3 = new lib.mulan_fringe_img();
	this.instance_3.setTransform(-88.4,-464.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// harley_face.png
	this.instance_4 = new lib.mulan_face2_img();
	this.instance_4.setTransform(-71,-448.7,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// rapunzel_body.png
	this.instance_5 = new lib.mulan_body_img();
	this.instance_5.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// ariel_top1.png
	this.instance_6 = new lib.hair2();
	this.instance_6.setTransform(-74.1,-427.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.3,-464.8,311.3,913.5);
p.frameBounds = [rect];


(lib.mulan_glasses_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses1();
	this.instance.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_1 = new lib.glasses2();
	this.instance_1.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_2 = new lib.glasses3();
	this.instance_2.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_3 = new lib.glasses4();
	this.instance_3.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_4 = new lib.glasses5();
	this.instance_4.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_5 = new lib.glasses6();
	this.instance_5.setTransform(-71.4,-30.3,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.4,-30.3,142.9,60.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.mulan = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.mulan_clothes5_img();
	this.instance.setTransform(-154.6,-476.3,0.72,0.72);

	this.instance_1 = new lib.mulan_body_img();
	this.instance_1.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// аксессуар
	this.instance_2 = new lib.mulan_fringe_img();
	this.instance_2.setTransform(-88.4,-464.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// harley_face.png
	this.instance_3 = new lib.mulan_face2_img();
	this.instance_3.setTransform(-71,-448.7,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// ariel_top1.png
	this.instance_4 = new lib.hair2();
	this.instance_4.setTransform(-74.1,-427.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-154.6,-476.3,322.5,931.7);
p.frameBounds = [rect];


(lib.monitor1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.monitor_img();
	this.instance.setTransform(-119.5,-193.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-119.5,-193.5,239,387);
p.frameBounds = [rect];


(lib.milk = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.milk_img();
	this.instance.setTransform(-50,-122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-122.5,100,245);
p.frameBounds = [rect];


(lib.microskop1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.microskop1_img();
	this.instance.setTransform(-131.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-131.5,-200,263,400);
p.frameBounds = [rect];


(lib.mask111 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask1_img();
	this.instance.setTransform(-51.6,-30.4,0.497,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51.6,-30.4,103.3,60.8);
p.frameBounds = [rect];


(lib.mask1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask1_1_img();
	this.instance.setTransform(-142.5,-76);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-142.5,-76,285,152);
p.frameBounds = [rect];


(lib.mask1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask1_img();
	this.instance.setTransform(-102.6,-76);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-102.6,-76,208,152);
p.frameBounds = [rect];


(lib.lower_shadow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.lower_shadow_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_3_img();
	this.instance.setTransform(-175,-175);

	this.instance_1 = new lib.location_1_3_img();
	this.instance_1.setTransform(-175,-175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-175,350,350);
p.frameBounds = [rect, rect, rect];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_2_img();
	this.instance.setTransform(-175,-175);

	this.instance_1 = new lib.location_1_2_img();
	this.instance_1.setTransform(-175,-175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-175,350,350);
p.frameBounds = [rect, rect, rect];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_1_img();
	this.instance.setTransform(-175,-175);

	this.instance_1 = new lib.location_1_1_img();
	this.instance_1.setTransform(-175,-175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-175,350,350);
p.frameBounds = [rect, rect, rect];


(lib.line = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("Aw5GNIgFAAIBvsfIW7AMIivMUI12AFg");
	var mask_graphics_1 = new cjs.Graphics().p("AwgGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_2 = new cjs.Graphics().p("AwIGNIgEAAIBusfIW7AMIivMUI12AFg");
	var mask_graphics_3 = new cjs.Graphics().p("AvvGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_4 = new cjs.Graphics().p("AvXGNIgEAAIBusfIW7AMIivMUI12AFg");
	var mask_graphics_5 = new cjs.Graphics().p("Au+GNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_6 = new cjs.Graphics().p("AulGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_7 = new cjs.Graphics().p("AuNGNIgFAAIBvsfIW7AMIivMUI12AFg");
	var mask_graphics_8 = new cjs.Graphics().p("At0GNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_9 = new cjs.Graphics().p("AtcGNIgFAAIBvsfIW7AMIivMUI12AFg");
	var mask_graphics_10 = new cjs.Graphics().p("AtDGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_11 = new cjs.Graphics().p("AsrGNIgEAAIBusfIW7AMIivMUI12AFg");
	var mask_graphics_12 = new cjs.Graphics().p("AsSGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_13 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_14 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_15 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_16 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_17 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_18 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_19 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_20 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_21 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_22 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_23 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_24 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_25 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_26 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_27 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_28 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");
	var mask_graphics_29 = new cjs.Graphics().p("AsPGNIgFAAIBvsfIW6AMIivMUI11AFg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:-108.7,y:0.7}).wait(1).to({graphics:mask_graphics_1,x:-106.3,y:0.7}).wait(1).to({graphics:mask_graphics_2,x:-103.8,y:0.7}).wait(1).to({graphics:mask_graphics_3,x:-101.3,y:0.7}).wait(1).to({graphics:mask_graphics_4,x:-98.9,y:0.7}).wait(1).to({graphics:mask_graphics_5,x:-96.4,y:0.7}).wait(1).to({graphics:mask_graphics_6,x:-94,y:0.7}).wait(1).to({graphics:mask_graphics_7,x:-91.5,y:0.7}).wait(1).to({graphics:mask_graphics_8,x:-89.1,y:0.7}).wait(1).to({graphics:mask_graphics_9,x:-86.6,y:0.7}).wait(1).to({graphics:mask_graphics_10,x:-84.1,y:0.7}).wait(1).to({graphics:mask_graphics_11,x:-81.7,y:0.7}).wait(1).to({graphics:mask_graphics_12,x:-79.2,y:0.7}).wait(1).to({graphics:mask_graphics_13,x:-74.6,y:0.7}).wait(1).to({graphics:mask_graphics_14,x:-69.7,y:0.7}).wait(1).to({graphics:mask_graphics_15,x:-64.8,y:0.7}).wait(1).to({graphics:mask_graphics_16,x:-59.8,y:0.7}).wait(1).to({graphics:mask_graphics_17,x:-54.9,y:0.7}).wait(1).to({graphics:mask_graphics_18,x:-50,y:0.7}).wait(1).to({graphics:mask_graphics_19,x:-45.1,y:0.7}).wait(1).to({graphics:mask_graphics_20,x:-40.2,y:0.7}).wait(1).to({graphics:mask_graphics_21,x:-35.3,y:0.7}).wait(1).to({graphics:mask_graphics_22,x:-30.4,y:0.7}).wait(1).to({graphics:mask_graphics_23,x:-25.4,y:0.7}).wait(1).to({graphics:mask_graphics_24,x:-20.5,y:0.7}).wait(1).to({graphics:mask_graphics_25,x:-15.6,y:0.7}).wait(1).to({graphics:mask_graphics_26,x:-10.7,y:0.7}).wait(1).to({graphics:mask_graphics_27,x:-5.8,y:0.7}).wait(1).to({graphics:mask_graphics_28,x:-0.9,y:0.7}).wait(1).to({graphics:mask_graphics_29,x:4,y:0.7}).wait(1).to({graphics:null,x:0,y:0}).wait(10));

	// Слой 1
	this.instance = new lib.line_img();
	this.instance.setTransform(-73.8,-29.3,0.293,0.293);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.8,-29.3,14.3,58.6);
p.frameBounds = [rect, new cjs.Rectangle(-73.8,-29.3,19.2,58.6), new cjs.Rectangle(-73.8,-29.3,24.2,58.6), new cjs.Rectangle(-73.8,-29.3,29.1,58.6), new cjs.Rectangle(-73.8,-29.3,33.9,58.6), new cjs.Rectangle(-73.8,-29.3,38.8,58.6), new cjs.Rectangle(-73.8,-29.3,43.8,58.6), new cjs.Rectangle(-73.8,-29.3,48.7,58.6), new cjs.Rectangle(-73.8,-29.3,53.6,58.6), new cjs.Rectangle(-73.8,-29.3,58.6,58.6), new cjs.Rectangle(-73.8,-29.3,63.5,58.6), new cjs.Rectangle(-73.8,-29.3,68.4,58.6), new cjs.Rectangle(-73.8,-29.3,73.3,58.6), new cjs.Rectangle(-73.8,-29.3,78.2,58.6), new cjs.Rectangle(-73.8,-29.3,83.1,58.6), new cjs.Rectangle(-73.8,-29.3,88,58.6), new cjs.Rectangle(-73.8,-29.3,92.9,58.6), new cjs.Rectangle(-73.8,-29.3,97.9,58.6), new cjs.Rectangle(-73.8,-29.3,102.8,58.6), new cjs.Rectangle(-73.8,-29.3,107.7,58.6), new cjs.Rectangle(-73.8,-29.3,112.6,58.6), new cjs.Rectangle(-73.8,-29.3,117.5,58.6), new cjs.Rectangle(-73.8,-29.3,122.4,58.6), new cjs.Rectangle(-73.8,-29.3,127.3,58.6), new cjs.Rectangle(-73.8,-29.3,132.3,58.6), new cjs.Rectangle(-73.8,-29.3,137.2,58.6), new cjs.Rectangle(-73.8,-29.3,142.1,58.6), new cjs.Rectangle(-73.8,-29.3,147,58.6), rect=new cjs.Rectangle(-73.8,-29.3,147.6,58.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.kassa = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.kassa_img();
	this.instance.setTransform(-393.5,-278);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-393.5,-278,787,556);
p.frameBounds = [rect];


(lib.kapla7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.kapla7_img();
	this.instance.setTransform(-25,-48.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-48.5,50,97);
p.frameBounds = [rect];


(lib.kapla5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.kapla5_img();
	this.instance.setTransform(-25,-48.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-48.5,50,97);
p.frameBounds = [rect];


(lib.kapla3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.kapla3_img();
	this.instance.setTransform(-25,-48.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-48.5,50,97);
p.frameBounds = [rect];


(lib.ivl = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ivl_img();
	this.instance.setTransform(-125,-181.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-181.5,250,363);
p.frameBounds = [rect];


(lib.indicator_part_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_4_img();
	this.instance.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.indicator_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,220,30);
p.frameBounds = [rect];


(lib.indicator_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.indicator_1_img();
	this.instance.setTransform(-140,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-40,280,80);
p.frameBounds = [rect];


(lib.hint_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hint_2_img();
	this.instance.setTransform(-33,-51.1,0.825,0.825);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33,-51.1,66,102.3);
p.frameBounds = [rect];


(lib.heart_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.heart();
	this.instance.setTransform(-100,-82.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-82.5,200,165);
p.frameBounds = [rect];


(lib.harley_dress0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_bottom1_img();
	this.instance.setTransform(-94,15.6,1.112,1.112);

	this.instance_1 = new lib.ariel_top1();
	this.instance_1.setTransform(46.6,-150.2,0.69,0.69,0,0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94,-150.2,188,300.4);
p.frameBounds = [rect];


(lib.hanger1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hanger1();
	this.instance.setTransform(-48.3,-29.3,0.497,0.497);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.3,-29.3,99.5,64.2);
p.frameBounds = [rect];


(lib.gradusnik2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gradusnik2();
	this.instance.setTransform(18.6,-59.2,0.409,0.409,26.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-36.2,-59.2,72.4,118.5);
p.frameBounds = [rect];


(lib.gradusnik1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gradusnik1();
	this.instance.setTransform(18.6,-59.2,0.409,0.409,26.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-36.2,-59.2,72.4,118.5);
p.frameBounds = [rect];


(lib.gradusnik_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gradusnik();
	this.instance.setTransform(-25,-154.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-154.5,50,309);
p.frameBounds = [rect];


(lib.glasses1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses1();
	this.instance.setTransform(-125,-53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-53,250,106);
p.frameBounds = [rect];


(lib.glasses_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses6();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses6();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses6();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses5();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses5();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses5();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses4();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses4();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses4();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses3();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses3();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses3();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses2();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses2();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses2();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses1();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses1();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.glasses_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses1();
	this.instance.setTransform(-62,-26.3,0.496,0.496);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7HCIAAuDIV3AAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-45,140,90);
p.frameBounds = [rect];


(lib.filters_body_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_open_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_body_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_exit_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_bg_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_bg_img();
	this.instance.setTransform(-190,-130);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-130,380,260);
p.frameBounds = [rect];


(lib.er1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.eritrocit();
	this.instance.setTransform(-68,-61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68,-61.5,136,123);
p.frameBounds = [rect];


(lib.elsa2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// аксессуар
	this.instance = new lib.fringle1();
	this.instance.setTransform(-85.5,-474.8,0.734,0.734,-1.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.elsa_face();
	this.instance_1.setTransform(-71,-448.7,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// mulan_hand.png
	this.instance_2 = new lib.mulan_hand_img();
	this.instance_2.setTransform(-87.3,-136.7,1.205,1.205);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// jasmine_bottom1.png
	this.instance_3 = new lib.elsa_bottom0();
	this.instance_3.setTransform(-102.9,-84.1,1.17,1.17);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// ariel_shoes1.png
	this.instance_4 = new lib.elsa_shoes0();
	this.instance_4.setTransform(-153,333.4,1.17,1.17);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// ariel_top1.png
	this.instance_5 = new lib.elsa_top0();
	this.instance_5.setTransform(-77.1,-265.4,1.17,1.17);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// elsa_body.png
	this.instance_6 = new lib.elsa_body();
	this.instance_6.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 9
	this.instance_7 = new lib.hair1();
	this.instance_7.setTransform(0.9,-339.7,0.543,0.543,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.3,-480.4,306.7,937.8);
p.frameBounds = [rect];


(lib.elsa_mask_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mask1_img();
	this.instance.setTransform(-55.5,-31,0.534,0.409);

	this.instance_1 = new lib.mask2_img();
	this.instance_1.setTransform(-50.1,-29.1,0.516,0.413);

	this.instance_2 = new lib.mask3_img();
	this.instance_2.setTransform(-42.4,-40.7,0.439,0.439);

	this.instance_3 = new lib.mask4_img();
	this.instance_3.setTransform(-38.5,-39.1,0.4,0.385);

	this.instance_4 = new lib.mask5_img();
	this.instance_4.setTransform(-42.2,-39.1,0.417,0.39);

	this.instance_5 = new lib.mask6_img();
	this.instance_5.setTransform(-40.8,-36.4,0.465,0.465);

	this.instance_6 = new lib.mask7_img();
	this.instance_6.setTransform(-42.5,-34.8,0.524,0.524);

	this.instance_7 = new lib.mask8_img();
	this.instance_7.setTransform(-38.8,-35,0.481,0.443);

	this.instance_8 = new lib.mask9_img();
	this.instance_8.setTransform(-37.5,-42.4,0.39,0.363);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.5,-31,111.1,62.1);
p.frameBounds = [rect, new cjs.Rectangle(-50.1,-29.1,103.2,54.2), new cjs.Rectangle(-42.4,-40.7,87.8,69.4), new cjs.Rectangle(-38.5,-39.1,80,68.1), new cjs.Rectangle(-42.2,-39.1,83.4,67.1), new cjs.Rectangle(-40.8,-36.4,84.6,67.9), new cjs.Rectangle(-42.5,-34.8,86,65.6), new cjs.Rectangle(-38.8,-35,75.6,66), new cjs.Rectangle(-37.5,-42.4,78.1,72.9), null];


(lib.elsa_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 9
	this.instance = new lib.glasses2();
	this.instance.setTransform(-63.1,-374.9,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.mask2_img();
	this.instance_1.setTransform(-42.8,-332.7,0.516,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// fringle1.png
	this.instance_2 = new lib.fringle1();
	this.instance_2.setTransform(-85.5,-474.8,0.734,0.734,-1.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// elsa_hand.png
	this.instance_3 = new lib.elsa_hand();
	this.instance_3.setTransform(-87.3,-136.7,1.205,1.205);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 11
	this.instance_4 = new lib.elsa_accessory1();
	this.instance_4.setTransform(0,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// elsa_dress_all
	this.instance_5 = new lib.elsa_clothes2();
	this.instance_5.setTransform(-98.7,-259.8,1.45,1.45);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// elsa_face.PNG
	this.instance_6 = new lib.elsa_face();
	this.instance_6.setTransform(-69.1,-449.6,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// elsa_body.png
	this.instance_7 = new lib.elsa_body();
	this.instance_7.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// hair1.png
	this.instance_8 = new lib.hair1();
	this.instance_8.setTransform(0.9,-339.7,0.543,0.543,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.3,-480.4,314.4,929.1);
p.frameBounds = [rect];


(lib.elsa_glasses_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses1();
	this.instance.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_1 = new lib.glasses2();
	this.instance_1.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_2 = new lib.glasses3();
	this.instance_2.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_3 = new lib.glasses4();
	this.instance_3.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_4 = new lib.glasses5();
	this.instance_4.setTransform(-71.4,-30.3,0.571,0.571);

	this.instance_5 = new lib.glasses6();
	this.instance_5.setTransform(-71.4,-30.3,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.4,-30.3,142.9,60.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.elsa_accessory_all1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_accessory1();
	this.instance.setTransform(-80.5,-99.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80.5,-99.5,161,199);
p.frameBounds = [rect, null];


(lib.elsa = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// аксессуар
	this.instance = new lib.fringle1();
	this.instance.setTransform(-85.5,-474.8,0.734,0.734,-1.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.elsa_face();
	this.instance_1.setTransform(-71,-448.7,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 4
	this.instance_2 = new lib.ariel_shoes1();
	this.instance_2.setTransform(98.5,352.3,1.104,1.104,0,0,180);

	this.instance_3 = new lib.mulan_hand_img();
	this.instance_3.setTransform(-87.3,-136.7,1.205,1.205);

	this.instance_4 = new lib.jasmine_bottom1_img();
	this.instance_4.setTransform(-39.3,-90.3,1.112,1.112);

	this.instance_5 = new lib.ariel_top1();
	this.instance_5.setTransform(101.3,-256.1,0.69,0.69,0,0,180);

	this.instance_6 = new lib.elsa_body();
	this.instance_6.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 9
	this.instance_7 = new lib.hair1();
	this.instance_7.setTransform(0.9,-339.7,0.543,0.543,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-155.5,-480.4,308.9,935.4);
p.frameBounds = [rect];


(lib.egg_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.egg();
	this.instance.setTransform(-100,-96.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-96.5,200,193);
p.frameBounds = [rect];


(lib.dress_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_clothes5_img();
	this.instance.setTransform(-77,-222.4,0.344,0.344);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("EgMfAjKMAAAhGTIY/AAMAAABGTg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-225,160,450);
p.frameBounds = [rect];


(lib.dress_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_clothes4_img();
	this.instance.setTransform(-79.8,-219.2,0.356,0.339);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("EgM4AjEMADOhFLISFhDIEeYhMgEcArOIiOCmg");
	this.shape.setTransform(0.4,-3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-82.1,-228.1,165.1,450.4);
p.frameBounds = [rect];


(lib.dress_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_clothes3_img();
	this.instance.setTransform(-79.8,-219.2,0.356,0.339);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("EgM4AjEMADOhFLISFhDIEeYhMgEcArOIiOCmg");
	this.shape.setTransform(0.4,-3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-82.1,-228.1,165.1,450.4);
p.frameBounds = [rect];


(lib.dollar_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dollar();
	this.instance.setTransform(-50,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-58,100,116);
p.frameBounds = [rect];


(lib.d1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.d1();
	this.instance.setTransform(-87.2,-90.8,0.895,0.895);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.2,-90.8,174.5,181.6);
p.frameBounds = [rect];


(lib.cheese_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cheese();
	this.instance.setTransform(-100,-85.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-85.5,200,171);
p.frameBounds = [rect];


(lib.checkpoint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AnzPnIAA/NIPnAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-100,100,200);
p.frameBounds = [rect];


(lib.check_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.check();
	this.instance.setTransform(-25,-36.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-36.5,50,73);
p.frameBounds = [rect];


(lib.brussel_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.brussel();
	this.instance.setTransform(-75,-71);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-71,150,142);
p.frameBounds = [rect];


(lib.bread1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bread1();
	this.instance.setTransform(-100,-44);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-44,200,88);
p.frameBounds = [rect];


(lib.body_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_en_img();
	this.instance.setTransform(-160,-160);

	this.instance_1 = new lib.title_ru_img();
	this.instance_1.setTransform(-160,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-160,320,320);
p.frameBounds = [rect, rect];


(lib.body_title_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_en_2_img();
	this.instance.setTransform(-160,-160);

	this.instance_1 = new lib.title_ru_2_img();
	this.instance_1.setTransform(-160,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-160,320,320);
p.frameBounds = [rect, rect];


(lib.body_semicircular_arrow_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_semicircular_arrow_1_img();

	this.instance_1 = new lib.body_semicircular_arrow_2_img();

	this.instance_2 = new lib.body_semicircular_arrow_3_img();

	this.instance_3 = new lib.body_semicircular_arrow_4_img();

	this.instance_4 = new lib.body_semicircular_arrow_5_img();

	this.instance_5 = new lib.body_semicircular_arrow_6_img();

	this.instance_6 = new lib.body_semicircular_arrow_7_img();

	this.instance_7 = new lib.body_semicircular_arrow_8_img();

	this.instance_8 = new lib.body_semicircular_arrow_9_img();

	this.instance_9 = new lib.body_semicircular_arrow_10_img();

	this.instance_10 = new lib.body_semicircular_arrow_11_img();

	this.instance_11 = new lib.body_semicircular_arrow_12_img();

	this.instance_12 = new lib.body_semicircular_arrow_13_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_3}]},2).to({state:[{t:this.instance_4}]},2).to({state:[{t:this.instance_5}]},2).to({state:[{t:this.instance_6}]},2).to({state:[{t:this.instance_7}]},2).to({state:[{t:this.instance_8}]},2).to({state:[{t:this.instance_9}]},2).to({state:[{t:this.instance_10}]},2).to({state:[{t:this.instance_11}]},2).to({state:[{t:this.instance_12}]},2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,196,167);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.body_round_arrow_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_round_arrow_1_img();

	this.instance_1 = new lib.body_round_arrow_2_img();

	this.instance_2 = new lib.body_round_arrow_3_img();

	this.instance_3 = new lib.body_round_arrow_4_img();

	this.instance_4 = new lib.body_round_arrow_5_img();

	this.instance_5 = new lib.body_round_arrow_6_img();

	this.instance_6 = new lib.body_round_arrow_7_img();

	this.instance_7 = new lib.body_round_arrow_8_img();

	this.instance_8 = new lib.body_round_arrow_9_img();

	this.instance_9 = new lib.body_round_arrow_10_img();

	this.instance_10 = new lib.body_round_arrow_11_img();

	this.instance_11 = new lib.body_round_arrow_12_img();

	this.instance_12 = new lib.body_round_arrow_13_img();

	this.instance_13 = new lib.body_round_arrow_14_img();

	this.instance_14 = new lib.body_round_arrow_15_img();

	this.instance_15 = new lib.body_round_arrow_16_img();

	this.instance_16 = new lib.body_round_arrow_17_img();

	this.instance_17 = new lib.body_round_arrow_18_img();

	this.instance_18 = new lib.body_round_arrow_19_img();

	this.instance_19 = new lib.body_round_arrow_20_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_3}]},2).to({state:[{t:this.instance_4}]},2).to({state:[{t:this.instance_5}]},2).to({state:[{t:this.instance_6}]},2).to({state:[{t:this.instance_7}]},2).to({state:[{t:this.instance_8}]},2).to({state:[{t:this.instance_9}]},2).to({state:[{t:this.instance_10}]},2).to({state:[{t:this.instance_11}]},2).to({state:[{t:this.instance_12}]},2).to({state:[{t:this.instance_13}]},2).to({state:[{t:this.instance_14}]},2).to({state:[{t:this.instance_15}]},2).to({state:[{t:this.instance_16}]},2).to({state:[{t:this.instance_17}]},2).to({state:[{t:this.instance_18}]},2).to({state:[{t:this.instance_19}]},2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,200,201);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.body_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_img();
	this.instance.setTransform(-90,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-60,180,120);
p.frameBounds = [rect];


(lib.bg_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_title_img();
	this.instance.setTransform(-160,-160);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-160,320,320);
p.frameBounds = [rect];


(lib.banana_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.banana();
	this.instance.setTransform(-100,-74);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-74,200,148);
p.frameBounds = [rect];


(lib.background_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.background_5_img();
	this.instance.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.background_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.background_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.d1();
	this.instance.setTransform(23.5,36.5,0.169,0.169);

	this.instance_1 = new lib.z1_img();
	this.instance_1.setTransform(19.4,-4.5,0.144,0.144);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_2 = new lib.background_2_img();
	this.instance_2.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.background_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("EhdvAu3MAAAhdtMC7fAAAMAAABdtg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.apple_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.apple();
	this.instance.setTransform(-75,-100.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-100.5,150,201);
p.frameBounds = [rect];


(lib.apparat_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.apparat();
	this.instance.setTransform(-37.5,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.5,-150,75,300);
p.frameBounds = [rect];


(lib.animation_for_pointer_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.animation_for_pointer_1_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.animation_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.blesk();
	this.instance.setTransform(-25,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.accessory_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_accessory2cl();
	this.instance.setTransform(-87.5,-94.3,0.681,0.681);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AuDO1IAA9qIcHAAIAAdqg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-95,180,190);
p.frameBounds = [rect];


(lib.accessory_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_accessory1cl();
	this.instance.setTransform(-87.5,-94.3,0.681,0.681);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AuDO1IAA9qIcHAAIAAdqg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-95,180,190);
p.frameBounds = [rect];


(lib.accessory_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_accessory1();
	this.instance.setTransform(-64.5,-79.7,0.801,0.801);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq6kCIIipgIFngDIHgIhIAMR9I1FAtg");
	this.shape.setTransform(0.3,0.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.6,-86.5,139.9,174);
p.frameBounds = [rect];


(lib.copyright_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.shine_3_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shine_1_6_img();
	this.instance.setTransform(-25,-24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-24,50,50);
p.frameBounds = [rect];


(lib.radio_button_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.radio_button_0_img();
	this.instance.setTransform(-20,-20,0.222,0.222);

	this.instance_1 = new lib.radio_button_1_img();
	this.instance_1.setTransform(-20,-20,0.222,0.222);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect];


(lib.output_numbers_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// numbers
	this.instance = new lib.output_numbers_0_img();
	this.instance.setTransform(-20,-20);

	this.instance_1 = new lib.output_numbers_1_img();
	this.instance_1.setTransform(-20,-20);

	this.instance_2 = new lib.output_numbers_2_img();
	this.instance_2.setTransform(-20,-20);

	this.instance_3 = new lib.output_numbers_3_img();
	this.instance_3.setTransform(-20,-20);

	this.instance_4 = new lib.output_numbers_4_img();
	this.instance_4.setTransform(-20,-20);

	this.instance_5 = new lib.output_numbers_5_img();
	this.instance_5.setTransform(-20,-20);

	this.instance_6 = new lib.output_numbers_6_img();
	this.instance_6.setTransform(-20,-20);

	this.instance_7 = new lib.output_numbers_7_img();
	this.instance_7.setTransform(-20,-20);

	this.instance_8 = new lib.output_numbers_8_img();
	this.instance_8.setTransform(-20,-20);

	this.instance_9 = new lib.output_numbers_9_img();
	this.instance_9.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.ParticleGravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.gravity_explosion_img();
	this.instance.setTransform(-18,-18,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.explosion_0_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_27 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(27).call(this.frame_27).wait(1));

	// animation
	this.instance = new lib.explosion_0_3_img();
	this.instance.setTransform(-175,-175);

	this.instance_1 = new lib.explosion_1_3_img();
	this.instance_1.setTransform(-175,-175);

	this.instance_2 = new lib.explosion_2_3_img();
	this.instance_2.setTransform(-175,-175);

	this.instance_3 = new lib.explosion_3_3_img();
	this.instance_3.setTransform(-175,-175);

	this.instance_4 = new lib.explosion_4_3_img();
	this.instance_4.setTransform(-175,-175);

	this.instance_5 = new lib.explosion_5_3_img();
	this.instance_5.setTransform(-175,-175);

	this.instance_6 = new lib.explosion_6_3_img();
	this.instance_6.setTransform(-175,-175);

	this.instance_7 = new lib.explosion_7_3_img();
	this.instance_7.setTransform(-175,-175);

	this.instance_8 = new lib.explosion_8_3_img();
	this.instance_8.setTransform(-175,-175);

	this.instance_9 = new lib.explosion_9_3_img();
	this.instance_9.setTransform(-175,-175);

	this.instance_10 = new lib.explosion_10_3_img();
	this.instance_10.setTransform(-175,-175);

	this.instance_11 = new lib.explosion_11_3_img();
	this.instance_11.setTransform(-175,-175);

	this.instance_12 = new lib.explosion_12_3_img();
	this.instance_12.setTransform(-175,-175);

	this.instance_13 = new lib.explosion_13_3_img();
	this.instance_13.setTransform(-175,-175);

	this.instance_14 = new lib.explosion_14_3_img();
	this.instance_14.setTransform(-175,-175);

	this.instance_15 = new lib.explosion_15_3_img();
	this.instance_15.setTransform(-175,-175);

	this.instance_16 = new lib.explosion_16_3_img();
	this.instance_16.setTransform(-175,-175);

	this.instance_17 = new lib.explosion_17_3_img();
	this.instance_17.setTransform(-175,-175);

	this.instance_18 = new lib.explosion_18_3_img();
	this.instance_18.setTransform(-175,-175);

	this.instance_19 = new lib.explosion_19_3_img();
	this.instance_19.setTransform(-175,-175);

	this.instance_20 = new lib.explosion_20_3_img();
	this.instance_20.setTransform(-175,-175);

	this.instance_21 = new lib.explosion_21_3_img();
	this.instance_21.setTransform(-175,-175);

	this.instance_22 = new lib.explosion_22_3_img();
	this.instance_22.setTransform(-175,-175);

	this.instance_23 = new lib.explosion_23_3_img();
	this.instance_23.setTransform(-175,-175);

	this.instance_24 = new lib.explosion_24_3_img();
	this.instance_24.setTransform(-175,-175);

	this.instance_25 = new lib.explosion_25_3_img();
	this.instance_25.setTransform(-175,-175);

	this.instance_26 = new lib.explosion_26_3_img();
	this.instance_26.setTransform(-175,-175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_26}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-175,350,350);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, null];


(lib.track_move_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.track_move_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_4_img();
	this.instance.setTransform(-9.2,-8.6,0.18,0.18,-4.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.sound_3_img();
	this.instance_1.setTransform(-25,-25,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.sound_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_3_img();
	this.instance.setTransform(-25,-25,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// bg
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-30,-30,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect, null];


(lib.play_again_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.play_again_img();
	this.instance.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.play_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_1_img();
	this.instance.setTransform(-40,-40,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.next_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.next_1_img();
	this.instance.setTransform(-62,-62,0.687,0.687);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62,-62,123.8,123.8);
p.frameBounds = [rect];


(lib.more_games_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_8_img();
	this.instance.setTransform(-29.2,-27.7,0.39,0.39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-29.2,-27.7,58.5,55.4);
p.frameBounds = [rect];


(lib.more_games_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_6_img();
	this.instance.setTransform(-6.5,-38.6,0.26,0.26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-6.5,-38.6,13,77.3);
p.frameBounds = [rect];


(lib.more_games_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_5_img();
	this.instance.setTransform(-3.9,-38.4,0.39,0.39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-3.9,-38.4,7.8,76.9);
p.frameBounds = [rect];


(lib.more_games_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_4_img();
	this.instance.setTransform(-6.2,-26.2,0.25,0.25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-6.2,-26.2,12.5,52.4);
p.frameBounds = [rect];


(lib.more_games_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_3_img();
	this.instance.setTransform(-25,-20.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-20.5,50,41);
p.frameBounds = [rect];


(lib.more_games_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_2_img();
	this.instance.setTransform(-7.8,-28.7,0.39,0.39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-7.8,-28.7,15.6,57.4);
p.frameBounds = [rect];


(lib.more_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_1_img();
	this.instance.setTransform(-25,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.more_games_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_img();
	this.instance.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.logo_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#DDDDDD","#FFFFFF"],[0,1],-4.4,51.8,4.8,-47.6).s().p("AEFGGQgTgNgIgiQhLA3hPAAQhnAAhYhMQgsgmgbhAQgag/AAhOQAAiQBohZQBohaCVAAQBZAABJAhQBOAkAABMQAABGg3AAQgQAAgQgIIgTgJQgLgHgMgFQgxgWgsAAQg8AAgyAoQgzAoAABMQAABUArArQAqAsA4AAQApAAAngOQAAg4AGgkQAGgmATgQQATgQAnAAQAnAAASAQQATAPAJAnQAIArAAA1QAAA/gIAiQgJAngSAPQgSAQgnAAQgmAAgSgOgA9fFYQhegSgLhMQgKhBAAibQAAiZAKhBQAKhLBfgTQBMgOBWAAQCgAABfBWQBgBXAACZQAACbhgBXQhfBWigAAQhWAAhMgOgA7xiUQgNAMgDAfQgHA1AABNQAABYAHA2QADAgANAKQAOAMAmAAQA/AAAlg0QAlg0AAhXQAAhVglg0Qglgzg/AAQgmAAgOAKgAMMEMQgJgqAAiHQAAh7AJgrQAKhPBcAAQAwAAAWASQAWASgCAxIADAAQA6hVBMAAQApAAAaAcQAaAcAAArQAAAqgYAZQgYAbgjAAQgYAAgYgSQgYgSgTAAQg4AAAABoIAACXQAAApgZAZQgaAYgqAAQhZAAgKhQgAY2EsQgzgZAAg1QAAhAAzAAQAGAAA7AbQA7AbAsAAQAuAAAAgbQAAgYhAgUQgUgGg/gaQhygwAAhdQAAg5AognQBDhACHAAQDJAAAABhQAAA+grAAQgRAAgygWQgzgXglAAQgyAAAAAaQAAAbA2ARIBeAfQB1AoAABmQAAAvgYAjQgYAigoARQhHAchBAAQiCAAg7gagAUZCzQgIg7AAivQAAioAIg9QAJhDBFAAQBFAAAIBDQAIA9AACoQAACvgIA7QgIBFhEAAQhGAAgJhFgAx8DDQghgCgSgQQgRgQgFgiQgIg4AAiSQAAhoAIgmQAIhEBBAAQBCAAAIBEQAIAmAABoQAAAWgDArIgCA6QAAAWAJAKQAJAKAVAAQAkAAApgMQAsgOAIAAQA2AAAAA/QAABBhPAEQgxAEgoAAQhOAAg1gFgAIPBUQgJgrAAhXQAAhVAJgoQAHg7A8AAQA8AAAIA7QAIAoAABVQAABXgIArQgIA8g7AAQg9AAgHg8gAphByQhcAAAAhKQAAhJBcAAICpAAQBcAAAABIQAABLhcAAgAIfkkQgTgRAAgdQAAgeATgRQAUgSAfAAQAfAAATASQATARAAAeQAAAdgTARQgTASgfAAQgfAAgUgSg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200.3,-40.4,400.8,80.9);
p.frameBounds = [rect];


(lib.logo_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0.502)","rgba(255,255,255,0)"],[0,1],-0.3,-34.4,0.3,34.5).s().p("AlyEJQiZhuAAibQAAiaCZhuQCahuDYAAQDZAACZBuQCbBugBCaQABCbibBuQiZBujZAAQjYAAiahug");
	this.shape.setTransform(-0.4,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#F38EB0","#F38EB0","#EB3F79"],[0,0.325,1],-0.4,15.9,0,-0.4,15.9,46.9).s().p("AnZHZQjDjEAAkVQAAkUDDjFQDFjDEUAAQEVAADEDDQDFDFgBEUQABEVjFDEQjEDFkVgBQkUABjFjFg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67,-67,134,134);
p.frameBounds = [rect];


(lib.logo_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0.502)","rgba(255,255,255,0)"],[0,1],-0.3,-34.4,0.3,34.5).s().p("AlyEJQiZhuAAibQAAiaCZhuQCahuDYAAQDZAACZBuQCbBugBCaQABCbibBuQiZBujZAAQjYAAiahug");
	this.shape.setTransform(-0.4,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#EB3F79","#EB3F79","#AC1356"],[0,0.325,1],-0.4,15.9,0,-0.4,15.9,46.9).s().p("AnZHZQjDjEAAkVQAAkUDDjFQDFjDEUAAQEVAADEDDQDFDFgBEUQABEVjFDEQjEDFkVgBQkUABjFjFg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67,-67,134,134);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0.502)","rgba(255,255,255,0)"],[0,1],-0.3,-34.4,0.3,34.5).s().p("AlyEJQiZhuAAibQAAiaCZhuQCahuDYAAQDZAACZBuQCbBugBCaQABCbibBuQiZBujZAAQjYAAiahug");
	this.shape.setTransform(-0.4,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#9B27B0","#9325AD","#691A99"],[0,0.325,1],-0.4,15.9,0,-0.4,15.9,46.9).s().p("AnZHZQjDjEAAkVQAAkUDDjFQDFjDEUAAQEVAADEDDQDFDFgBEUQABEVjFDEQjEDFkVgBQkUABjFjFg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67,-67,134,134);
p.frameBounds = [rect];


(lib.instruction_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.instruction_img();
	this.instance.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// graph
	this.instance = new lib.full_sreen_1_img();
	this.instance.setTransform(-35,-35,0.583,0.583);

	this.instance_1 = new lib.full_sreen_2_img();
	this.instance_1.setTransform(-35,-35,0.583,0.583);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, rect];


(lib.free_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_2_img();
	this.instance.setTransform(-40,-40,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.free_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_1_img();
	this.instance.setTransform(-40,-40,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.forward_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.forward_2_img();
	this.instance.setTransform(-100,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.forward_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.forward_1_img();
	this.instance.setTransform(-40,-40,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.facebook_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.facebook_img();
	this.instance.setTransform(-60,-60,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.beam_light_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0.024,0.494,0.984],-75.1,0,74.9,0).s().p("EgLsAnEMAAAhOHIXZAAMAAABOHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.banner_play_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_13_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.25,scaleY:1.25,x:-10},5).to({x:10},10).to({scaleX:1,scaleY:1,x:0},5).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-44,-52.5,84,105), new cjs.Rectangle(-48,-55,88,110), new cjs.Rectangle(-52,-57.5,92,115), new cjs.Rectangle(-56,-60,96,120), new cjs.Rectangle(-60,-62.5,100,125), new cjs.Rectangle(-57.9,-62.5,100,125), new cjs.Rectangle(-55.9,-62.5,100,125), new cjs.Rectangle(-53.9,-62.5,100,125), new cjs.Rectangle(-51.9,-62.5,100,125), new cjs.Rectangle(-50,-62.5,100,125), new cjs.Rectangle(-48,-62.5,100,125), new cjs.Rectangle(-46,-62.5,100,125), new cjs.Rectangle(-44,-62.5,100,125), new cjs.Rectangle(-42,-62.5,100,125), new cjs.Rectangle(-40,-62.5,100,125), new cjs.Rectangle(-40,-60,96,120), new cjs.Rectangle(-40,-57.5,92,115), new cjs.Rectangle(-40,-55,88,110), new cjs.Rectangle(-40,-52.5,84,105), rect=new cjs.Rectangle(-40,-50,80,100), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_17_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.078)").s().p("AvlEeQAAmdElklQElklGcABQGegBElElQEHEIAbFnQyhpHrNRGQhdjDAAjpg");
	this.shape.setTransform(-0.1,-28.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.instance = new lib.preloader_16_mc();
	this.instance.setTransform(0,0,0.8,0.8);
	this.instance.alpha = 0.301;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.preloader_15_mc();
	this.instance_1.setTransform(0,0,0.769,0.769);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.preloader_16_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.preloader_15_mc();
	this.instance_3.setTransform(0,0,1.077,1.077);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(8,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_17_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_14_mc();
	this.instance.setTransform(0,0.1,0.462,0.462,0,0,0,0,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("AntHuQjOjNAAkhQAAkgDOjOQAygyA5gmQCph1DZAAQDaAACqB1QA4AmAzAyQDMDOABEgQgBEhjMDNQjODOkhAAQkgAAjNjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkHkIgBl0QABlzEHkIQBChBBHgxQDbiWEXAAQEYAADbCWQBIAxBBBBQEIEIAAFzQAAF0kIEIQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// decor
	this.instance = new lib.preloader_20_mc();
	this.instance.setTransform(130,32,0.4,0.4);

	this.instance_1 = new lib.preloader_20_mc();
	this.instance_1.setTransform(130,-2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(100));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAVCVIgVgYIgUAYIxtAAQg7gBgqgrQgrgqgCg8IAAgFQACg8ArgqQAqgrA7gCIRtAAIAUAaIAVgaIRtAAQA7ACArArQAqAqACA8IAAAFQgCA8gqAqQgrArg7ABg");
	mask.setTransform(130,15);

	// shadow
	this.instance_2 = new lib.preloader_10_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// animation
	this.instance_3 = new lib.preloader_7_mc();
	this.instance_3.setTransform(0,0,0.003,1);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1},99).wait(1));

	// bg
	this.instance_4 = new lib.preloader_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// shadow
	this.instance_5 = new lib.preloader_11_mc();
	this.instance_5.setTransform(-20,-20);
	this.instance_5.alpha = 0.102;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,70);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-525,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-455,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-385,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-315,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-245,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-105.5,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-175,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(525,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(455,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(385,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(315,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(245,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(175,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(105,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(35,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(-35,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-555,-21.7,1110,43.6);
p.frameBounds = [rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-560,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-490,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-420,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-350,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-280,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-210,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-140,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(-70,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(560,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(490,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(420,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(350,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(280,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(210,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(140,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(70,0);

	this.instance_16 = new lib.preloader_2_mc();
	this.instance_16.setTransform(0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-590,-21.7,1180,43.6);
p.frameBounds = [rect];


(lib.preloader_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_4_mc();
	this.instance.setTransform(400,50);
	this.instance.alpha = 0.199;

	this.instance_1 = new lib.preloader_4_mc();
	this.instance_1.setTransform(400,550);
	this.instance_1.alpha = 0.199;

	this.instance_2 = new lib.preloader_3_mc();
	this.instance_2.setTransform(400,500);
	this.instance_2.alpha = 0.148;

	this.instance_3 = new lib.preloader_3_mc();
	this.instance_3.setTransform(400,100);
	this.instance_3.alpha = 0.148;

	this.instance_4 = new lib.preloader_4_mc();
	this.instance_4.setTransform(400,450);
	this.instance_4.alpha = 0.102;

	this.instance_5 = new lib.preloader_4_mc();
	this.instance_5.setTransform(400,150);
	this.instance_5.alpha = 0.102;

	this.instance_6 = new lib.preloader_3_mc();
	this.instance_6.setTransform(400,400);
	this.instance_6.alpha = 0.051;

	this.instance_7 = new lib.preloader_3_mc();
	this.instance_7.setTransform(400,200);
	this.instance_7.alpha = 0.051;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_8 = new lib.preloader_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.vitrina1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.water();
	this.instance.setTransform(-189.6,-182.5,0.324,0.324);

	this.instance_1 = new lib.water();
	this.instance_1.setTransform(-222,-182.5,0.324,0.324);

	this.instance_2 = new lib.water();
	this.instance_2.setTransform(-254.4,-182.5,0.324,0.324);

	this.instance_3 = new lib.water();
	this.instance_3.setTransform(-286.7,-182.5,0.324,0.324);

	this.instance_4 = new lib.water();
	this.instance_4.setTransform(-157.3,-182.5,0.324,0.324);

	this.instance_5 = new lib.vitrin1_img();
	this.instance_5.setTransform(-481.7,-151.4,0.995,0.995);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-481.7,-214.9,963.5,429.8);
p.frameBounds = [rect];


(lib.vitrin2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bread1_1();
	this.instance.setTransform(312,-143.4,0.643,0.643,9.5);

	this.instance_1 = new lib.bread1_1();
	this.instance_1.setTransform(314.8,-102.2,0.643,0.643,9.5);

	this.instance_2 = new lib.brussel_1();
	this.instance_2.setTransform(320,177.7,0.707,0.707);

	this.instance_3 = new lib.banana_1();
	this.instance_3.setTransform(-40.3,117.4,0.496,0.496,0,3.5,-176.5);

	this.instance_4 = new lib.banana_1();
	this.instance_4.setTransform(-34,107.2,0.496,0.496,0,-6,174);

	this.instance_5 = new lib.banana_1();
	this.instance_5.setTransform(-57.3,128.6,0.496,0.496,0,24.7,-155.3);

	this.instance_6 = new lib.banana_1();
	this.instance_6.setTransform(-47.7,121.4,0.496,0.496,0,15.2,-164.8);

	this.instance_7 = new lib.banana_1();
	this.instance_7.setTransform(28.7,117.4,0.496,0.496,0,3.5,-176.5);

	this.instance_8 = new lib.banana_1();
	this.instance_8.setTransform(35,107.2,0.496,0.496,0,-6,174);

	this.instance_9 = new lib.banana_1();
	this.instance_9.setTransform(11.7,128.6,0.496,0.496,0,24.7,-155.3);

	this.instance_10 = new lib.banana_1();
	this.instance_10.setTransform(21.3,121.4,0.496,0.496,0,15.2,-164.8);

	this.instance_11 = new lib.vitrin2_img();
	this.instance_11.setTransform(-393.5,-286.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-393.5,-286.5,787,573);
p.frameBounds = [rect];


(lib.vitrin1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.water();
	this.instance.setTransform(-175.5,-198.2,0.3,0.3);

	this.instance_1 = new lib.water();
	this.instance_1.setTransform(-205.4,-198.2,0.3,0.3);

	this.instance_2 = new lib.water();
	this.instance_2.setTransform(-235.4,-198.2,0.3,0.3);

	this.instance_3 = new lib.water();
	this.instance_3.setTransform(-265.3,-198.2,0.3,0.3);

	this.instance_4 = new lib.water();
	this.instance_4.setTransform(-55.4,-198.2,0.3,0.3);

	this.instance_5 = new lib.water();
	this.instance_5.setTransform(-85.6,-198.2,0.3,0.3);

	this.instance_6 = new lib.water();
	this.instance_6.setTransform(-115.6,-198.2,0.3,0.3);

	this.instance_7 = new lib.water();
	this.instance_7.setTransform(-145.5,-198.2,0.3,0.3);

	this.instance_8 = new lib.milk();
	this.instance_8.setTransform(-171.8,-83.2,0.25,0.25);

	this.instance_9 = new lib.cheese_1();
	this.instance_9.setTransform(57.5,30.2,0.352,0.352,-2.7);

	this.instance_10 = new lib.egg_1();
	this.instance_10.setTransform(134,26.9,0.3,0.3);

	this.instance_11 = new lib.milk();
	this.instance_11.setTransform(-203.3,-83.2,0.25,0.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_12 = new lib.vitrin1_img();
	this.instance_12.setTransform(-445.8,-169.5,0.921,0.921);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-445.8,-228.2,891.6,397.7);
p.frameBounds = [rect];


(lib.virus2_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_50 = function() {
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(50).call(this.frame_50).wait(1));

	// Слой 2
	this.instance = new lib.virus1_1();
	this.instance.setTransform(-5,5);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(17).to({_off:false},0).to({alpha:1},9).to({scaleX:0.51,scaleY:0.51},11).to({scaleX:0.35,scaleY:0.35,alpha:0.012},12).to({_off:true},1).wait(1));

	// Слой 1
	this.instance_1 = new lib.v2();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleY:1,skewX:3.9,y:-11.9},2).to({scaleY:1,skewX:0,y:0},2).to({scaleY:1,skewX:-2,y:23.8},2).to({scaleY:1,skewX:0,y:0},3).to({scaleY:1,skewX:3.9,y:-11.9},2).to({scaleY:1,skewX:0,y:0},2).to({scaleY:1,skewX:-2,y:23.8},2).to({scaleY:1,skewX:0,y:0},2).to({scaleX:0.79,scaleY:0.79,alpha:0.012},9).to({_off:true},1).wait(24));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100.5,200,201);
p.frameBounds = [rect, new cjs.Rectangle(-103.1,-106.5,206.4,201.1), new cjs.Rectangle(-106.9,-112.4,213.8,201), new cjs.Rectangle(-103.1,-106.5,206.4,201.1), new cjs.Rectangle(-100,-100.5,200,201), new cjs.Rectangle(-101.4,-88.6,202.9,201.1), new cjs.Rectangle(-103.4,-76.7,206.9,201), new cjs.Rectangle(-102.2,-84.6,204.5,201), new cjs.Rectangle(-100.9,-92.5,201.9,201), new cjs.Rectangle(-100,-100.5,200,201), new cjs.Rectangle(-103.1,-106.5,206.4,201.1), new cjs.Rectangle(-106.9,-112.4,213.8,201), new cjs.Rectangle(-103.1,-106.5,206.4,201.1), new cjs.Rectangle(-100,-100.5,200,201), new cjs.Rectangle(-101.4,-88.6,202.9,201.1), new cjs.Rectangle(-103.4,-76.7,206.9,201), new cjs.Rectangle(-101.4,-88.5,202.9,201.1), new cjs.Rectangle(-100,-100.5,200,201), new cjs.Rectangle(-97.7,-98.1,195.4,196.4), new cjs.Rectangle(-95.3,-95.8,190.8,191.8), new cjs.Rectangle(-93,-93.5,186.2,187.1), new cjs.Rectangle(-90.8,-91.2,181.6,182.5), new cjs.Rectangle(-88.4,-88.9,177,177.9), new cjs.Rectangle(-86.1,-86.6,172.4,173.3), new cjs.Rectangle(-83.9,-84.3,167.8,168.6), new cjs.Rectangle(-81.5,-82,163.2,164), new cjs.Rectangle(-79.3,-79.7,158.6,159.4), new cjs.Rectangle(-71.8,-59.7,133.7,129.5), new cjs.Rectangle(-68.6,-56.6,127.4,123.4), new cjs.Rectangle(-65.5,-53.6,121.1,117.3), new cjs.Rectangle(-62.4,-50.5,114.8,111.2), new cjs.Rectangle(-59.2,-47.5,108.6,105.2), new cjs.Rectangle(-56.1,-44.5,102.3,99.1), new cjs.Rectangle(-52.9,-41.4,96,93), new cjs.Rectangle(-49.8,-38.4,89.7,86.9), new cjs.Rectangle(-46.7,-35.4,83.5,80.9), new cjs.Rectangle(-43.5,-32.3,77.2,74.8), new cjs.Rectangle(-40.4,-29.3,70.9,68.7), new cjs.Rectangle(-39.5,-28.4,69.1,67), new cjs.Rectangle(-38.6,-27.6,67.4,65.3), new cjs.Rectangle(-37.7,-26.7,65.6,63.5), new cjs.Rectangle(-36.8,-25.8,63.8,61.8), new cjs.Rectangle(-36,-25,62,60.1), new cjs.Rectangle(-35.1,-24.1,60.2,58.4), new cjs.Rectangle(-34.2,-23.3,58.5,56.6), new cjs.Rectangle(-33.3,-22.4,56.7,54.9), new cjs.Rectangle(-32.4,-21.5,54.9,53.2), new cjs.Rectangle(-31.5,-20.7,53.1,51.5), new cjs.Rectangle(-30.6,-19.8,51.4,49.8), new cjs.Rectangle(-29.8,-19,49.6,48), null];


(lib.virus2_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.v2();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:47.6},19).to({y:0},20).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100.5,200,201);
p.frameBounds = [rect, new cjs.Rectangle(-100,-98,200,201), new cjs.Rectangle(-100,-95.5,200,201), new cjs.Rectangle(-100,-93,200,201), new cjs.Rectangle(-100,-90.5,200,201), new cjs.Rectangle(-100,-87.9,200,201), new cjs.Rectangle(-100,-85.4,200,201), new cjs.Rectangle(-100,-82.9,200,201), new cjs.Rectangle(-100,-80.4,200,201), new cjs.Rectangle(-100,-77.9,200,201), new cjs.Rectangle(-100,-75.4,200,201), new cjs.Rectangle(-100,-72.9,200,201), new cjs.Rectangle(-100,-70.4,200,201), new cjs.Rectangle(-100,-67.9,200,201), new cjs.Rectangle(-100,-65.4,200,201), new cjs.Rectangle(-100,-62.9,200,201), new cjs.Rectangle(-100,-60.4,200,201), new cjs.Rectangle(-100,-57.9,200,201), new cjs.Rectangle(-100,-55.4,200,201), new cjs.Rectangle(-100,-52.9,200,201), new cjs.Rectangle(-100,-55.3,200,201), new cjs.Rectangle(-100,-57.6,200,201), new cjs.Rectangle(-100,-60,200,201), new cjs.Rectangle(-100,-62.4,200,201), new cjs.Rectangle(-100,-64.8,200,201), new cjs.Rectangle(-100,-67.2,200,201), new cjs.Rectangle(-100,-69.5,200,201), new cjs.Rectangle(-100,-71.9,200,201), new cjs.Rectangle(-100,-74.3,200,201), new cjs.Rectangle(-100,-76.7,200,201), new cjs.Rectangle(-100,-79.1,200,201), new cjs.Rectangle(-100,-81.4,200,201), new cjs.Rectangle(-100,-83.8,200,201), new cjs.Rectangle(-100,-86.2,200,201), new cjs.Rectangle(-100,-88.6,200,201), new cjs.Rectangle(-100,-91,200,201), new cjs.Rectangle(-100,-93.3,200,201), new cjs.Rectangle(-100,-95.7,200,201), new cjs.Rectangle(-100,-98.1,200,201), new cjs.Rectangle(-100,-100.5,200,201)];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-160,320,320);
p.frameBounds = [rect];


(lib.title_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-19.5,200,40);
p.frameBounds = [rect];


(lib.title_filter_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_3_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_2_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0.5,240,40);
p.frameBounds = [rect];


(lib.title_filter_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_1_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_0_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_2_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-160,320,320);
p.frameBounds = [rect];


(lib.tiana3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// fringle2.png
	this.instance = new lib.fringle2();
	this.instance.setTransform(-75.2,-501.2,0.928,0.964);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(10));

	// Слой 2
	this.instance_1 = new lib.mask111();
	this.instance_1.setTransform(4.6,-271,1,1,0,0,0,1.2,31.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.77,scaleY:0.44,x:8,y:-259.9},9).wait(1));

	// tiana_face2.PNG
	this.instance_2 = new lib.tiana_face2_img();
	this.instance_2.setTransform(-71,-448.7,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// tiana_hand.png
	this.instance_3 = new lib.tiana_hand();
	this.instance_3.setTransform(-87.3,-136.7,1.205,1.205);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// jasmine_bottom1.png
	this.instance_4 = new lib.tiana_clothes1();
	this.instance_4.setTransform(-153.6,-263,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// tiana_body.png
	this.instance_5 = new lib.tiana_body();
	this.instance_5.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.6,-501.2,312.5,957.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.tiana_dress_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.harley_dress0();

	this.instance_1 = new lib.tiana_clothes1();
	this.instance_1.setTransform(-209.7,-156.7,0.72,0.72);

	this.instance_2 = new lib.tiana_clothes2();
	this.instance_2.setTransform(-164.7,-153.7,0.72,0.72);

	this.instance_3 = new lib.tiana_clothes3();
	this.instance_3.setTransform(-165.7,-154.7,0.72,0.72);

	this.instance_4 = new lib.tiana_clothes4();
	this.instance_4.setTransform(-168.7,-155.7,0.72,0.72);

	this.instance_5 = new lib.tiana_clothes5();
	this.instance_5.setTransform(-168.7,-156.7,0.72,0.72);

	this.instance_6 = new lib.tiana_clothes6();
	this.instance_6.setTransform(-166.7,-169.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94,-150.2,188,300.4);
p.frameBounds = [rect, new cjs.Rectangle(-209.7,-156.7,312.5,719.3), new cjs.Rectangle(-164.7,-153.7,260.7,614.2), new cjs.Rectangle(-165.7,-154.7,259.9,614.2), new cjs.Rectangle(-168.7,-155.7,262.8,614.2), new cjs.Rectangle(-168.7,-156.7,262.8,614.2), new cjs.Rectangle(-166.7,-169.7,262.8,627.1)];


(lib.tiana_clothes6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_clothes1.png
	this.instance = new lib.tiana_clothes6();
	this.instance.setTransform(-62.5,-246.4,0.38,0.38);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(4.4,-239.1,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.5,-266.2,138.8,351);
p.frameBounds = [rect];


(lib.tiana_clothes5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_clothes1.png
	this.instance = new lib.tiana_clothes5();
	this.instance.setTransform(-62.5,-240.4,0.38,0.38);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(4.4,-239.1,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.5,-266.2,138.8,350.1);
p.frameBounds = [rect];


(lib.tiana_clothes4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_clothes1.png
	this.instance = new lib.tiana_clothes4();
	this.instance.setTransform(-62.5,-240.4,0.38,0.38);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(4.4,-239.1,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.5,-266.2,138.8,350.1);
p.frameBounds = [rect];


(lib.tiana_clothes3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_clothes1.png
	this.instance = new lib.tiana_clothes3();
	this.instance.setTransform(-60.5,-240.4,0.38,0.38);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(4.4,-239.1,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60.5,-266.2,137.3,350.1);
p.frameBounds = [rect];


(lib.tiana_clothes2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_clothes1.png
	this.instance = new lib.tiana_clothes2();
	this.instance.setTransform(-60.5,-240.4,0.38,0.38);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(4.4,-239.1,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60.5,-266.2,137.7,350.1);
p.frameBounds = [rect];


(lib.tiana_clothes1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// tiana_clothes1.png
	this.instance = new lib.tiana_clothes1();
	this.instance.setTransform(-83.5,-239.4,0.38,0.38);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(4.4,-239.1,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83.5,-266.2,165,406.6);
p.frameBounds = [rect];


(lib.text_bubble1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// Слой 5
	this.instance = new lib.shopping_bag_1();
	this.instance.setTransform(-2.2,135.5,0.23,0.23);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).to({scaleX:0.27,scaleY:0.27,x:-70.6,y:13.1},10).wait(1));

	// Слой 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuZIqQl+jmAAlEQAAk4FljiIBKAAIAAgrQFvjJH5AAQIcAAF+DlQF+DmAAFDQAAFEl+DmQl+DlocAAQobAAl+jlg");
	mask.setTransform(2.1,15.3);

	// Слой 2
	this.instance_1 = new lib.old();
	this.instance_1.setTransform(9,102.9);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.69,scaleY:0.69,x:40.5,y:55.2},19).wait(1));

	// Слой 1
	this.instance_2 = new lib.text_bubble();
	this.instance_2.setTransform(148.1,107.3,0.74,0.74,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(20));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-148,-107.3,296.1,214.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-148,-107.3,296.1,279.6), new cjs.Rectangle(-148,-107.3,296.1,268), new cjs.Rectangle(-148,-107.3,296.1,256.5), new cjs.Rectangle(-148,-107.3,296.1,245), new cjs.Rectangle(-148,-107.3,296.1,233.4), new cjs.Rectangle(-148,-107.3,296.1,221.8), rect=new cjs.Rectangle(-148,-107.3,296.1,214.7), rect, rect, rect, rect];


(lib.telegka_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// podnos1.png
	this.instance = new lib.podnos1_img();
	this.instance.setTransform(-126.1,-122.2,0.661,0.661);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.shpric_1();
	this.instance_1.setTransform(-18.7,-121.1,1.129,1.129,-24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// telegka.png
	this.instance_2 = new lib.telegka();
	this.instance_2.setTransform(-121.1,-103.3,1.211,1.211);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126.1,-175.9,247.2,300.3);
p.frameBounds = [rect];


(lib.semicircular_arrow_14_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_13_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_12_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_11_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_10_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_9_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.semicircular_arrow_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(60,-60,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-45,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-60,60,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_semicircular_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,98,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166,-166,332.1,332.1);
p.frameBounds = [rect];


(lib.round_arrow_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(0,-80);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-80,0,1,1,-90);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(0,80);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_round_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,100,100.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,280,360);
p.frameBounds = [rect];


(lib.round_arrow_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(0,-80);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-80,0,1,1,-90);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(0,80);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_round_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,100,100.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,280,360);
p.frameBounds = [rect];


(lib.round_arrow_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(0,-80);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-80,0,1,1,-90);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(0,80);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_round_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,100,100.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,280,360);
p.frameBounds = [rect];


(lib.round_arrow_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(0,-80);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-80,0,1,1,-90);
	this.checkpoint_2.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(0,80);
	this.checkpoint_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_1},{t:this.checkpoint_2},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.body_round_arrow_1_mc();
	this.instance.setTransform(0,0,1,1,0,0,0,100,100.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,280,360);
p.frameBounds = [rect];


(lib.respirator_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.prev_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_mc();
	this.instance.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.pipetka6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/* this.stop();
		*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Слой 2
	this.instance = new lib.pipetka_img();
	this.instance.setTransform(-39.7,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.kapla7();
	this.instance_1.setTransform(-0.1,131.7,0.413,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 5
	this.instance_2 = new lib.kapla7();
	this.instance_2.setTransform(-0.1,151.3,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.kapla7();
	this.instance_3.setTransform(-0.1,174.6,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.7,-58,77,259);
p.frameBounds = [rect];


(lib.pipetka5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Слой 2
	this.instance = new lib.pipetka_img();
	this.instance.setTransform(-39.7,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(30));

	// Слой 3
	this.instance_1 = new lib.kapla7();
	this.instance_1.setTransform(-0.1,190.3,0.413,0.114);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleY:0.26,y:131.7},29).wait(1));

	// Слой 5
	this.instance_2 = new lib.kapla7();
	this.instance_2.setTransform(-0.1,190.3,0.413,0.114);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(9).to({_off:false},0).to({scaleY:0.41,y:151.3},20).wait(1));

	// Слой 6
	this.instance_3 = new lib.kapla7();
	this.instance_3.setTransform(-0.1,190.3,0.413,0.114);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).to({scaleY:0.41,y:174.6},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.7,-58,77,259);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pipetka4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		/* this.stop();
		*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// Слой 2
	this.instance = new lib.pipetka_img();
	this.instance.setTransform(-39.7,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(20));

	// Слой 3
	this.instance_1 = new lib.kapla3();
	this.instance_1.setTransform(-0.1,131.7,0.413,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleY:0.39,x:-0.4,y:153.5},4).to({x:0.1,y:172.3},3).to({x:0.4,y:177},2).to({rotation:-6.4,x:0.7,y:205.6},3).to({rotation:-35.4,x:9,y:212},2).to({scaleY:0.18,x:75.8,y:294.4},5).wait(1));

	// Слой 5
	this.instance_2 = new lib.kapla3();
	this.instance_2.setTransform(-0.1,151.3,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:-0.6,y:177.6},4).to({x:1.5,y:203.2},3).to({rotation:-27.7,x:8.5,y:213.5},2).to({scaleY:0.25,rotation:-38.7,x:60.1,y:274.5},5).to({_off:true},1).wait(5));

	// Слой 6
	this.instance_3 = new lib.kapla3();
	this.instance_3.setTransform(-0.1,174.6,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:-1,y:211.7},4).to({rotation:-21.2,x:6.1,y:219},2).to({scaleY:0.26,rotation:-40.9,x:72.9,y:289},6).to({_off:true},1).wait(7));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.7,-58,77,259);
p.frameBounds = [rect, new cjs.Rectangle(-39.7,-58,77,261.9), new cjs.Rectangle(-39.7,-58,77,271.2), new cjs.Rectangle(-39.7,-58,77,280.5), new cjs.Rectangle(-39.7,-58,77,289.8), new cjs.Rectangle(-39.7,-58,77,295), new cjs.Rectangle(-39.7,-58,77,299.5), new cjs.Rectangle(-39.7,-58,77,310.1), new cjs.Rectangle(-39.7,-58,85.3,320.8), new cjs.Rectangle(-39.7,-58,96.3,331.4), new cjs.Rectangle(-39.7,-58,107.3,342.1), new cjs.Rectangle(-39.7,-58,118.1,352.7), new cjs.Rectangle(-39.7,-58,128.7,363.4), new cjs.Rectangle(-39.7,-58,105.9,337.4), new cjs.Rectangle(-39.7,-58,115.4,348.4), new cjs.Rectangle(-39.7,-58,80.2,306.3), new cjs.Rectangle(-39.7,-58,92.3,321.1), new cjs.Rectangle(-39.7,-58,104.6,336), new cjs.Rectangle(-39.7,-58,116.8,350.8), new cjs.Rectangle(-39.7,-58,129,365.7)];


(lib.pipetka3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/* this.stop();
		*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Слой 2
	this.instance = new lib.pipetka_img();
	this.instance.setTransform(-39.7,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.kapla3();
	this.instance_1.setTransform(-0.1,131.7,0.413,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 5
	this.instance_2 = new lib.kapla3();
	this.instance_2.setTransform(-0.1,151.3,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.kapla3();
	this.instance_3.setTransform(-0.1,174.6,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.7,-58,77,259);
p.frameBounds = [rect];


(lib.pipetka2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		/* this.stop();
		*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Слой 2
	this.instance = new lib.pipetka_img();
	this.instance.setTransform(-39.7,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(30));

	// Слой 3
	this.instance_1 = new lib.kapla3();
	this.instance_1.setTransform(-0.1,190.3,0.413,0.114);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleY:0.26,y:131.7},29).wait(1));

	// Слой 5
	this.instance_2 = new lib.kapla3();
	this.instance_2.setTransform(-0.1,190.3,0.413,0.114);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(9).to({_off:false},0).to({scaleY:0.41,y:151.3},20).wait(1));

	// Слой 6
	this.instance_3 = new lib.kapla3();
	this.instance_3.setTransform(-0.1,190.3,0.413,0.114);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).to({scaleY:0.41,y:174.6},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.7,-58,77,259);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.next_2_mc_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance_1 = new lib.nav_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ApAECIiygXQA3jcg3j5ICogIIAokCIUVH0I0JH1g");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},20).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF0AAEIEIQEIEHAAF0QAAF1kIEHQkIEIl0AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180.1,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.mulan_dress_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.mulan_hand_img();
	this.instance.setTransform(-143.3,-28.9,1.205,1.205);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:true},1).wait(3));

	// Слой 1
	this.instance_1 = new lib.harley_dress0();

	this.instance_2 = new lib.mulan_clothes1_img();
	this.instance_2.setTransform(-168.2,-166.5,0.72,0.72);

	this.instance_3 = new lib.mulan_clothes2_img();
	this.instance_3.setTransform(-134.2,-152.1,0.72,0.72);

	this.instance_4 = new lib.mulan_clothes3_img();
	this.instance_4.setTransform(-209.3,-365.9,0.72,0.72);

	this.instance_5 = new lib.mulan_clothes4_img();
	this.instance_5.setTransform(-209.3,-365.9,0.72,0.72);

	this.instance_6 = new lib.mulan_clothes5_img();
	this.instance_6.setTransform(-212.3,-364.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-143.3,-150.2,237.3,380.3);
p.frameBounds = [rect, new cjs.Rectangle(-168.2,-166.5,271.5,624.3), new cjs.Rectangle(-143.3,-152.1,239.5,400.3), rect=new cjs.Rectangle(-209.3,-365.9,322.6,931), rect, new cjs.Rectangle(-212.3,-364.8,322.6,931.7)];


(lib.mulan_clothes2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_clothes1.PNG
	this.instance = new lib.mulan_clothes2_img();
	this.instance.setTransform(-57,-154.7,0.41,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-7.4,-158.9,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57,-186,131.2,253.7);
p.frameBounds = [rect];


(lib.mulan_clothes1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mulan_clothes1.PNG
	this.instance = new lib.mulan_clothes1_img();
	this.instance.setTransform(-77.3,-160.7,0.41,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-7.4,-158.9,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.3,-186,154.6,372.1);
p.frameBounds = [rect];


(lib.hint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hint_1_mc();
	this.instance.setTransform(-59.6,-12.6,1,1,-55.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-33.5,x:-36.6,y:-31.6},7).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:65.5,x:46.4,y:-15.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:-33.5,x:-36.6,y:-31.6},8).to({rotation:-55.9,x:-59.6,y:-12.6},7).wait(1));

	// Слой 1
	this.instance_1 = new lib.hint_1_img();
	this.instance_1.setTransform(-100,-61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120.5,-68.6,220.5,130.2);
p.frameBounds = [rect, new cjs.Rectangle(-116.9,-72.5,216.9,134), new cjs.Rectangle(-113.3,-76.3,213.3,137.9), new cjs.Rectangle(-109.5,-79.9,209.5,141.4), new cjs.Rectangle(-105.4,-83.2,205.5,144.8), new cjs.Rectangle(-101.2,-86.5,201.2,148), new cjs.Rectangle(-100,-89.5,200,151.1), new cjs.Rectangle(-100,-92.5,200,154.1), new cjs.Rectangle(-100,-93.5,200,155.1), new cjs.Rectangle(-100,-94.2,200,155.7), new cjs.Rectangle(-100,-94.5,200,156.1), new cjs.Rectangle(-100,-94.3,200,155.9), new cjs.Rectangle(-100,-93.9,200,155.4), new cjs.Rectangle(-100,-92.9,200,154.5), new cjs.Rectangle(-100,-91.7,200,153.3), new cjs.Rectangle(-100,-93.2,200,154.8), new cjs.Rectangle(-100,-94.3,200,155.9), new cjs.Rectangle(-100,-94.9,200,156.5), new cjs.Rectangle(-100,-95.1,200,156.6), new cjs.Rectangle(-100,-94.7,200,156.3), new cjs.Rectangle(-100,-93.8,200,155.4), new cjs.Rectangle(-100,-92.4,200,154), new cjs.Rectangle(-100,-90.6,200,152.2), new cjs.Rectangle(-100,-87.7,200,149.3), new cjs.Rectangle(-100,-84.8,200,146.3), new cjs.Rectangle(-100,-81.5,200,143), new cjs.Rectangle(-100,-78,200.8,139.6), new cjs.Rectangle(-100,-74.4,202.9,136), new cjs.Rectangle(-100,-70.7,204.8,132.3), new cjs.Rectangle(-100,-66.9,206.6,128.4), new cjs.Rectangle(-100,-70.2,205.1,131.7), new cjs.Rectangle(-100,-73.6,203.4,135.1), new cjs.Rectangle(-100,-76.7,201.6,138.3), new cjs.Rectangle(-100,-79.8,200,141.3), new cjs.Rectangle(-100,-82.7,200,144.2), new cjs.Rectangle(-100,-85.4,200,147), new cjs.Rectangle(-100,-88.1,200,149.6), new cjs.Rectangle(-100,-90.6,200,152.2), new cjs.Rectangle(-100,-92.7,200,154.3), new cjs.Rectangle(-100,-94.2,200,155.7), new cjs.Rectangle(-100,-95,200,156.5), new cjs.Rectangle(-100,-95.1,200,156.6), new cjs.Rectangle(-100,-94.6,200,156.1), new cjs.Rectangle(-100,-93.4,200,155), new cjs.Rectangle(-100,-91.7,200,153.3), new cjs.Rectangle(-100,-92.8,200,154.3), new cjs.Rectangle(-100,-93.6,200,155.2), new cjs.Rectangle(-100,-94.3,200,155.8), rect=new cjs.Rectangle(-100,-94.4,200,156), rect, new cjs.Rectangle(-100,-94.1,200,155.7), new cjs.Rectangle(-100,-93.4,200,154.9), new cjs.Rectangle(-100,-92.5,200,154.1), new cjs.Rectangle(-100,-89.5,200,151.1), new cjs.Rectangle(-101.2,-86.5,201.3,148.1), new cjs.Rectangle(-105.4,-83.3,205.5,144.8), new cjs.Rectangle(-109.5,-79.9,209.5,141.4), new cjs.Rectangle(-113.3,-76.3,213.4,137.9), new cjs.Rectangle(-117,-72.5,217,134), new cjs.Rectangle(-120.5,-68.6,220.5,130.2)];


(lib.heroes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.instance = new lib.mulan_main();
	this.instance.setTransform(404.3,601.9,1,1,0,0,0,2.3,-8.1);

	this.instance_1 = new lib.elsa_main();
	this.instance_1.setTransform(104.8,594.1,1,1,0,0,0,3.8,-15.9);

	this.instance_2 = new lib.tiana_main();
	this.instance_2.setTransform(253.2,537.7,1,1,0,0,0,1.2,-22.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52.3,58.8,612.3,999.9);
p.frameBounds = [rect];


(lib.hero3_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// petri3
	this.instance = new lib.petri3_1();
	this.instance.setTransform(-152,34.6,0.397,0.273,-28.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 8
	this.instance_1 = new lib.apparat_1();
	this.instance_1.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// probirki1
	this.instance_2 = new lib.probirki1_1();
	this.instance_2.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// microskop1
	this.instance_3 = new lib.microskop1();
	this.instance_3.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// back_hairsalon1.png
	this.instance_4 = new lib.background_10_img();
	this.instance_4.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero3_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pipetka
	this.instance = new lib.pipetka6();
	this.instance.setTransform(-35.7,-93.2,0.688,0.688,40.5,0,0,-1.3,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// petri3
	this.instance_1 = new lib.petri3_1();
	this.instance_1.setTransform(-152,34.6,0.397,0.273,-28.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.apparat_1();
	this.instance_2.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// probirki1
	this.instance_3 = new lib.probirki1_1();
	this.instance_3.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// microskop1
	this.instance_4 = new lib.microskop1();
	this.instance_4.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// back_hairsalon1.png
	this.instance_5 = new lib.background_10_img();
	this.instance_5.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero3_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_49 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(49).call(this.frame_49).wait(1));

	// pipetka
	this.instance = new lib.pipetka5();
	this.instance.setTransform(154.3,-65.6,0.688,0.688,0,0,0,-1.3,71.5);

	this.instance_1 = new lib.pipetka6();
	this.instance_1.setTransform(154.3,-65.6,0.688,0.688,0,0,0,-1.3,71.5);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({_off:true},1).wait(20));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(29).to({_off:false},1).to({y:-172.2},9).to({rotation:40.5,x:-35.7,y:-93.2},10).wait(1));

	// petri3
	this.instance_2 = new lib.petri3_1();
	this.instance_2.setTransform(-152,34.6,0.397,0.273,-28.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(50));

	// Слой 8
	this.instance_3 = new lib.apparat_1();
	this.instance_3.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(50));

	// probirki1
	this.instance_4 = new lib.probirki1_1();
	this.instance_4.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(50));

	// microskop1
	this.instance_5 = new lib.microskop1();
	this.instance_5.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(50));

	// back_hairsalon1.png
	this.instance_6 = new lib.background_10_img();
	this.instance_6.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero3_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pipetka
	this.instance = new lib.pipetka();
	this.instance.setTransform(154.3,-65.6,0.688,0.688,0,0,0,-1.3,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// petri3
	this.instance_1 = new lib.petri3_1();
	this.instance_1.setTransform(-152,34.6,0.397,0.273,-28.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.apparat_1();
	this.instance_2.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// probirki1
	this.instance_3 = new lib.probirki1_1();
	this.instance_3.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// microskop1
	this.instance_4 = new lib.microskop1();
	this.instance_4.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// back_hairsalon1.png
	this.instance_5 = new lib.background_10_img();
	this.instance_5.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero3_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pipetka
	this.instance = new lib.pipetka();
	this.instance.setTransform(154.3,-65.6,0.688,0.688,0,0,0,-1.3,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// petri3
	this.instance_1 = new lib.petri3_1();
	this.instance_1.setTransform(-152,34.6,0.397,0.273,-28.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.apparat_1();
	this.instance_2.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// probirki1
	this.instance_3 = new lib.probirki1_1();
	this.instance_3.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// microskop1
	this.instance_4 = new lib.microskop1();
	this.instance_4.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// back_hairsalon1.png
	this.instance_5 = new lib.background_10_img();
	this.instance_5.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero3_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// pipetka
	this.instance = new lib.pipetka();
	this.instance.setTransform(154.3,-65.6,0.688,0.688,0,0,0,-1.3,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(20));

	// petri3
	this.instance_1 = new lib.petri3_1();
	this.instance_1.setTransform(8,205,0.721,0.721);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.56,scaleY:0.56,rotation:-13,x:-24,y:-18},10).to({scaleX:0.4,scaleY:0.27,rotation:-28.2,x:-152,y:34.6},9).wait(1));

	// Слой 8
	this.instance_2 = new lib.apparat_1();
	this.instance_2.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(20));

	// probirki1
	this.instance_3 = new lib.probirki1_1();
	this.instance_3.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(20));

	// microskop1
	this.instance_4 = new lib.microskop1();
	this.instance_4.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(20));

	// back_hairsalon1.png
	this.instance_5 = new lib.background_10_img();
	this.instance_5.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(20));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero3_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pipetka
	this.instance = new lib.pipetka();
	this.instance.setTransform(154.3,-65.6,0.688,0.688,0,0,0,-1.3,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// petri3
	this.instance_1 = new lib.petri3_1();
	this.instance_1.setTransform(8,205,0.721,0.721);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.apparat_1();
	this.instance_2.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// probirki1
	this.instance_3 = new lib.probirki1_1();
	this.instance_3.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// microskop1
	this.instance_4 = new lib.microskop1();
	this.instance_4.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// back_hairsalon1.png
	this.instance_5 = new lib.background_10_img();
	this.instance_5.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero3_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_30 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(30).call(this.frame_30).wait(1));

	// pipetka
	this.instance = new lib.pipetka4();
	this.instance.setTransform(117.1,10.2,0.688,0.688,40.2);

	this.instance_1 = new lib.pipetka();
	this.instance_1.setTransform(117.1,10.2,0.688,0.688,40.2);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(19).to({_off:true},1).wait(11));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(19).to({_off:false},1).to({rotation:104.4,x:381.1,y:-39.8,alpha:0.012},9).to({_off:true},1).wait(1));

	// pipetka
	this.instance_2 = new lib.pipetka();
	this.instance_2.setTransform(154.3,-65.6,0.688,0.688,0,0,0,-1.3,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(31));

	// petri3
	this.instance_3 = new lib.petri3_1();
	this.instance_3.setTransform(8,205,0.721,0.721);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({alpha:1},19).wait(12));

	// petri3
	this.instance_4 = new lib.petri3();
	this.instance_4.setTransform(8,205,0.721,0.721);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(8).to({alpha:0.012},10).to({_off:true},1).wait(12));

	// Слой 8
	this.instance_5 = new lib.apparat_1();
	this.instance_5.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(31));

	// probirki1
	this.instance_6 = new lib.probirki1_1();
	this.instance_6.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(31));

	// microskop1
	this.instance_7 = new lib.microskop1();
	this.instance_7.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(31));

	// back_hairsalon1.png
	this.instance_8 = new lib.background_10_img();
	this.instance_8.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero3_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pipetka
	this.instance = new lib.pipetka3();
	this.instance.setTransform(117.1,10.2,0.688,0.688,40.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// pipetka
	this.instance_1 = new lib.pipetka();
	this.instance_1.setTransform(154.3,-65.6,0.688,0.688,0,0,0,-1.3,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// petri3
	this.instance_2 = new lib.petri3();
	this.instance_2.setTransform(8,205,0.721,0.721);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.apparat_1();
	this.instance_3.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// probirki1
	this.instance_4 = new lib.probirki1_1();
	this.instance_4.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// microskop1
	this.instance_5 = new lib.microskop1();
	this.instance_5.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// back_hairsalon1.png
	this.instance_6 = new lib.background_10_img();
	this.instance_6.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero3_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_49 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(49).call(this.frame_49).wait(1));

	// pipetka
	this.instance = new lib.pipetka2();
	this.instance.setTransform(316.2,-65.6,0.688,0.688,0,0,0,-1.3,71.5);

	this.instance_1 = new lib.pipetka3();
	this.instance_1.setTransform(317.1,-114.8,0.688,0.688);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({_off:true,regX:0,regY:0,x:317.1,y:-114.8},1).wait(20));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(29).to({_off:false},1).to({y:-235.8},9).to({rotation:40.2,x:117.1,y:10.2},10).wait(1));

	// pipetka
	this.instance_2 = new lib.pipetka();
	this.instance_2.setTransform(154.3,-65.6,0.688,0.688,0,0,0,-1.3,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(50));

	// petri3
	this.instance_3 = new lib.petri3();
	this.instance_3.setTransform(8,205,0.721,0.721);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(50));

	// Слой 8
	this.instance_4 = new lib.apparat_1();
	this.instance_4.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(50));

	// probirki1
	this.instance_5 = new lib.probirki1_1();
	this.instance_5.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(50));

	// microskop1
	this.instance_6 = new lib.microskop1();
	this.instance_6.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(50));

	// back_hairsalon1.png
	this.instance_7 = new lib.background_10_img();
	this.instance_7.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero3_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pipetka
	this.instance = new lib.pipetka();
	this.instance.setTransform(316.2,-65.6,0.688,0.688,0,0,0,-1.3,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// pipetka
	this.instance_1 = new lib.pipetka();
	this.instance_1.setTransform(154.3,-65.6,0.688,0.688,0,0,0,-1.3,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// petri3
	this.instance_2 = new lib.petri3();
	this.instance_2.setTransform(8,205,0.721,0.721);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.apparat_1();
	this.instance_3.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// probirki1
	this.instance_4 = new lib.probirki1_1();
	this.instance_4.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// microskop1
	this.instance_5 = new lib.microskop1();
	this.instance_5.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// back_hairsalon1.png
	this.instance_6 = new lib.background_10_img();
	this.instance_6.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Слой 3
	this.instance = new lib.background_8_img();
	this.instance.setTransform(-396.6,-52.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(30));

	// harley
	this.instance_1 = new lib.mulan();
	this.instance_1.setTransform(750,13.9,0.601,0.601);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({regX:0.1,regY:0.1,x:750.1},0).to({regX:0,regY:0,x:118.6},15).wait(1));

	// back_hairsalon1.png
	this.instance_2 = new lib.background_9_img();
	this.instance_2.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1450.9,600.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-600,-300,1408.7,600.9), new cjs.Rectangle(-600,-300,1366.6,600.9), new cjs.Rectangle(-600,-300,1324.5,600.9), new cjs.Rectangle(-600,-300,1282.4,600.9), new cjs.Rectangle(-600,-300,1240.3,600.9), rect=new cjs.Rectangle(-600,-300,1200,600.9), rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero2_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// harley
	this.instance = new lib.tiana2();
	this.instance.setTransform(215.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.patient1();
	this.instance_1.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.table_1();
	this.instance_2.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.ivl();
	this.instance_3.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 7
	this.instance_4 = new lib.monitor1();
	this.instance_4.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 8
	this.instance_5 = new lib.gradusnik_1();
	this.instance_5.setTransform(-267,-66.4,0.36,0.36,87.6);

	this.instance_6 = new lib.pacet_whis_ice();
	this.instance_6.setTransform(-309.8,-96.4,0.789,0.789,0,-80.1,99.9,40.7,40.9);

	this.instance_7 = new lib.tumba();
	this.instance_7.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(1));

	// Слой 5
	this.instance_8 = new lib.rentgen1_1();
	this.instance_8.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// back_hairsalon1.png
	this.instance_9 = new lib.background_7_img();
	this.instance_9.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect];


(lib.hero2_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_34 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(34).call(this.frame_34).wait(1));

	// harley
	this.instance = new lib.tiana();
	this.instance.setTransform(147.6,13.9,0.601,0.601);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.1,scaleY:0.1,x:-60.4,y:154.9},16).to({scaleX:0.08,scaleY:0.08,alpha:0.012},5).to({_off:true},1).wait(13));

	// harley
	this.instance_1 = new lib.tiana2();
	this.instance_1.setTransform(579.4,171.8,0.864,0.864);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(22).to({_off:false},0).to({x:215.6,alpha:1},12).wait(1));

	// Слой 4
	this.instance_2 = new lib.patient1();
	this.instance_2.setTransform(11,63);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(22).to({_off:false},0).wait(13));

	// Слой 2
	this.instance_3 = new lib.table_1();
	this.instance_3.setTransform(15,195);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(22).to({_off:false},0).wait(13));

	// Слой 6
	this.instance_4 = new lib.ivl();
	this.instance_4.setTransform(-17.9,51,1,1,0,0,180);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(22).to({_off:false},0).wait(13));

	// Слой 7
	this.instance_5 = new lib.monitor1();
	this.instance_5.setTransform(-120.9,33.8,0.849,0.849);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(22).to({_off:false},0).wait(13));

	// Слой 8
	this.instance_6 = new lib.gradusnik_1();
	this.instance_6.setTransform(-267,-66.4,0.36,0.36,87.6);

	this.instance_7 = new lib.pacet_whis_ice();
	this.instance_7.setTransform(-309.8,-96.4,0.789,0.789,0,-80.1,99.9,40.7,40.9);

	this.instance_8 = new lib.tumba();
	this.instance_8.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]},22).wait(13));

	// Слой 5
	this.instance_9 = new lib.rentgen1_1();
	this.instance_9.setTransform(73,-184.9);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(22).to({_off:false},0).wait(13));

	// back_hairsalon1.png
	this.instance_10 = new lib.background_6_img();
	this.instance_10.setTransform(-600,-300);

	this.instance_11 = new lib.background_7_img();
	this.instance_11.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10}]}).to({state:[{t:this.instance_11}]},22).wait(13));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-600,-300,1316.7,865.9), new cjs.Rectangle(-600,-300,1286.3,866), new cjs.Rectangle(-600,-300,1256,866), new cjs.Rectangle(-600,-300,1225.7,866), rect=new cjs.Rectangle(-600,-300,1200,866), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-600,-300,1200,865.9)];


(lib.hero2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// harley
	this.instance = new lib.tiana();
	this.instance.setTransform(147.6,13.9,0.601,0.601);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// back_hairsalon1.png
	this.instance_1 = new lib.background_6_img();
	this.instance_1.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero1_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.glasses1_1();
	this.instance.setTransform(7.4,-84.6,0.636,0.636);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 8
	this.instance_1 = new lib.mask1();
	this.instance_1.setTransform(5.7,-35.6,0.617,0.474);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// harley
	this.instance_2 = new lib.elsa2();
	this.instance_2.setTransform(-0.4,331.8,1.21,1.21);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// back_hairsalon1.png
	this.instance_3 = new lib.background_2_mc();
	this.instance_3.setTransform(-16,130,1.607,1.607);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-979.9,-352,1927.8,1237);
p.frameBounds = [rect];


(lib.hero1_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_39 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(39).call(this.frame_39).wait(1));

	// Слой 7
	this.instance = new lib.glasses1_1();
	this.instance.setTransform(-257.5,-37.6,0.712,0.712);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:6.4,y:-91.6},18).to({scaleX:0.64,scaleY:0.64,x:7.4,y:-84.6},11).wait(11));

	// Слой 8
	this.instance_1 = new lib.mask1();
	this.instance_1.setTransform(5.7,-35.6,0.617,0.474);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(40));

	// Слой 6
	this.instance_2 = new lib.polka3();
	this.instance_2.setTransform(423.8,4.2,1.528,2.807,0,0,0,-0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(29).to({x:863.9,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 5
	this.instance_3 = new lib.polka3();
	this.instance_3.setTransform(-391.9,4.2,1.528,2.807,0,0,0,-0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(29).to({x:-1040.1,alpha:0.012},9).to({_off:true},1).wait(1));

	// harley
	this.instance_4 = new lib.elsa2();
	this.instance_4.setTransform(-0.4,331.8,1.21,1.21);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(40));

	// back_hairsalon1.png
	this.instance_5 = new lib.background_2_mc();
	this.instance_5.setTransform(-16,130,1.607,1.607);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-979.9,-352,1927.8,1237);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-1040.9,-352,1998.3,1237), new cjs.Rectangle(-1112.9,-352,2119.2,1237), new cjs.Rectangle(-1184.9,-352,2240.1,1237), new cjs.Rectangle(-1257,-352,2361,1237), new cjs.Rectangle(-1329,-352,2482,1237), new cjs.Rectangle(-979.9,-352,1927.8,1237)];


(lib.hero1_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 8
	this.instance = new lib.mask1();
	this.instance.setTransform(5.7,-35.6,0.617,0.474);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.glasses1_1();
	this.instance_1.setTransform(-257.5,-37.6,0.712,0.712);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 6
	this.instance_2 = new lib.polka3();
	this.instance_2.setTransform(423.8,4.2,1.528,2.807,0,0,0,-0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.polka3();
	this.instance_3.setTransform(-391.9,4.2,1.528,2.807,0,0,0,-0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// harley
	this.instance_4 = new lib.elsa2();
	this.instance_4.setTransform(-0.4,331.8,1.21,1.21);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// back_hairsalon1.png
	this.instance_5 = new lib.background_2_mc();
	this.instance_5.setTransform(-16,130,1.607,1.607);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-979.9,-352,1927.8,1237);
p.frameBounds = [rect];


(lib.hero1_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_24 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(24).call(this.frame_24).wait(1));

	// Слой 8
	this.instance = new lib.mask1_1();
	this.instance.setTransform(349.9,-43.6,0.776,0.776);

	this.instance_1 = new lib.mask1();
	this.instance_1.setTransform(5.7,-35.6,0.617,0.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},15).to({state:[{t:this.instance}]},8).to({state:[{t:this.instance_1}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:8.9},15).to({scaleX:0.58,scaleY:0.47,x:8,y:-37.6},8).to({_off:true,scaleX:0.62,x:5.7,y:-35.6},1).wait(1));

	// Слой 7
	this.instance_2 = new lib.glasses1_1();
	this.instance_2.setTransform(-257.5,-37.6,0.712,0.712);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(25));

	// Слой 6
	this.instance_3 = new lib.polka3();
	this.instance_3.setTransform(423.8,4.2,1.528,2.807,0,0,0,-0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(25));

	// Слой 5
	this.instance_4 = new lib.polka3();
	this.instance_4.setTransform(-391.9,4.2,1.528,2.807,0,0,0,-0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(25));

	// harley
	this.instance_5 = new lib.elsa2();
	this.instance_5.setTransform(-0.4,331.8,1.21,1.21);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(25));

	// back_hairsalon1.png
	this.instance_6 = new lib.background_2_mc();
	this.instance_6.setTransform(-16,130,1.607,1.607);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-979.9,-352,1927.8,1237);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 8
	this.instance = new lib.mask1_1();
	this.instance.setTransform(349.9,-43.6,0.776,0.776);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.glasses1_1();
	this.instance_1.setTransform(-257.5,-37.6,0.712,0.712);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 6
	this.instance_2 = new lib.polka3();
	this.instance_2.setTransform(423.8,4.2,1.528,2.807,0,0,0,-0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.polka3();
	this.instance_3.setTransform(-391.9,4.2,1.528,2.807,0,0,0,-0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// harley
	this.instance_4 = new lib.elsa2();
	this.instance_4.setTransform(-0.4,331.8,1.21,1.21);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// back_hairsalon1.png
	this.instance_5 = new lib.background_2_mc();
	this.instance_5.setTransform(-16,130,1.607,1.607);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-979.9,-352,1927.8,1237);
p.frameBounds = [rect];


(lib.hero1_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// Слой 8
	this.instance = new lib.mask1_1();
	this.instance.setTransform(753.9,-43.6,0.776,0.776);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(40).to({_off:false},0).to({x:349.9},19).wait(1));

	// Слой 7
	this.instance_1 = new lib.glasses1_1();
	this.instance_1.setTransform(-679.5,-37.6,0.712,0.712);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(40).to({_off:false},0).to({x:-257.5},19).wait(1));

	// Слой 6
	this.instance_2 = new lib.polka3();
	this.instance_2.setTransform(827.8,4.2,1.528,2.807,0,0,0,-0.1,0);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(40).to({_off:false},0).to({x:423.8},19).wait(1));

	// Слой 5
	this.instance_3 = new lib.polka3();
	this.instance_3.setTransform(-813.9,4.2,1.528,2.807,0,0,0,-0.1,0);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(40).to({_off:false},0).to({x:-391.9},19).wait(1));

	// harley
	this.instance_4 = new lib.elsa();
	this.instance_4.setTransform(147.6,23.9,0.581,0.581);

	this.instance_5 = new lib.elsa2();
	this.instance_5.setTransform(673.4,23.9,0.581,0.581);
	this.instance_5.alpha = 0.012;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:673.4,alpha:0.012},16).to({_off:true},1).wait(43));
	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(18).to({_off:false},0).to({x:-2.4,alpha:1},11).wait(11).to({scaleX:1.21,scaleY:1.21,x:-0.4,y:331.8},19).wait(1));

	// back_hairsalon1.png
	this.instance_6 = new lib.background_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(40).to({scaleX:1.61,scaleY:1.61,x:-16,y:130},19).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-600,-300,1231.1,600), new cjs.Rectangle(-600,-300,1263.9,600), new cjs.Rectangle(-600,-300,1296.8,600), new cjs.Rectangle(-600,-300,1329.7,600), new cjs.Rectangle(-600,-300,1362.5,600), new cjs.Rectangle(-600,-300,1200,600), new cjs.Rectangle(-600,-300,1362.5,600), new cjs.Rectangle(-600,-300,1301.1,600), new cjs.Rectangle(-600,-300,1239.6,600), rect=new cjs.Rectangle(-600,-300,1200,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-1102.8,-300,2219.8,600), new cjs.Rectangle(-1080.6,-302.7,2176.2,623.6), new cjs.Rectangle(-1058.4,-305.4,2132.7,657.7), new cjs.Rectangle(-1036.2,-308.2,2089.2,691.8), new cjs.Rectangle(-1014,-310.9,2045.8,725.8), new cjs.Rectangle(-991.8,-313.6,2002.3,759.9), new cjs.Rectangle(-969.6,-316.4,1958.8,794), new cjs.Rectangle(-947.3,-319.1,1915.3,828.1), new cjs.Rectangle(-925.1,-321.9,1871.9,862.2), new cjs.Rectangle(-902.9,-324.6,1828.4,896.3), new cjs.Rectangle(-880.7,-327.3,1784.9,930.4), new cjs.Rectangle(-858.5,-330,1741.5,964.4), new cjs.Rectangle(-839.9,-332.8,1701.6,998.5), new cjs.Rectangle(-859.9,-335.5,1700.3,1032.5), new cjs.Rectangle(-879.9,-338.3,1736.3,1066.7), new cjs.Rectangle(-899.9,-341,1774.6,1100.7), new cjs.Rectangle(-919.8,-343.7,1812.9,1134.8), new cjs.Rectangle(-939.8,-346.5,1851.2,1168.9), new cjs.Rectangle(-959.9,-349.2,1889.5,1202.9), new cjs.Rectangle(-979.9,-352,1927.8,1237)];


(lib.heart1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.heart_1();
	this.instance.setTransform(0,0,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.94,scaleY:0.94},4).to({scaleX:0.85,scaleY:0.85},4).to({scaleX:0.94,scaleY:0.94},5).to({scaleX:0.85,scaleY:0.85},4).wait(13));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84.8,-69.9,169.6,139.9);
p.frameBounds = [rect, new cjs.Rectangle(-87.1,-71.9,174.3,143.8), new cjs.Rectangle(-89.5,-73.8,179,147.7), new cjs.Rectangle(-91.8,-75.7,183.7,151.6), new cjs.Rectangle(-94.2,-77.7,188.4,155.5), new cjs.Rectangle(-91.8,-75.7,183.7,151.6), new cjs.Rectangle(-89.5,-73.8,179,147.7), new cjs.Rectangle(-87.1,-71.9,174.3,143.8), new cjs.Rectangle(-84.8,-69.9,169.6,139.9), new cjs.Rectangle(-86.6,-71.5,173.4,143.1), new cjs.Rectangle(-88.5,-73,177.1,146.1), new cjs.Rectangle(-90.4,-74.6,180.9,149.3), new cjs.Rectangle(-92.3,-76.1,184.6,152.4), new cjs.Rectangle(-94.2,-77.7,188.4,155.5), new cjs.Rectangle(-91.8,-75.7,183.7,151.6), new cjs.Rectangle(-89.5,-73.8,179,147.7), new cjs.Rectangle(-87.1,-71.9,174.3,143.8), new cjs.Rectangle(-84.8,-69.9,169.6,139.9), rect=new cjs.Rectangle(-84.7,-69.9,169.6,139.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-84.8,-69.9,169.6,139.9)];


(lib.glasses_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.filters_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.filters_body_open_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.801},19).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.filters_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.filters_body_exit_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.9,scaleY:0.9},19).to({scaleX:1,scaleY:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect, new cjs.Rectangle(-44.7,-24.8,89.6,49.8), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.2,-24.6,88.6,49.2), new cjs.Rectangle(-44,-24.4,88.1,49), new cjs.Rectangle(-43.8,-24.3,87.7,48.7), new cjs.Rectangle(-43.5,-24.2,87.2,48.4), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.1,-23.9,86.2,47.9), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-42.6,-23.6,85.3,47.3), new cjs.Rectangle(-42.3,-23.5,84.8,47.1), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-41.9,-23.2,83.9,46.6), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.4,-23,82.9,46.1), new cjs.Rectangle(-41.2,-22.8,82.4,45.8), new cjs.Rectangle(-40.9,-22.7,82,45.6), new cjs.Rectangle(-40.7,-22.6,81.5,45.3), new cjs.Rectangle(-40.5,-22.5,81,45), new cjs.Rectangle(-40.6,-22.5,81.3,45.2), new cjs.Rectangle(-40.7,-22.6,81.6,45.3), new cjs.Rectangle(-40.9,-22.7,81.9,45.5), new cjs.Rectangle(-41,-22.8,82.2,45.7), new cjs.Rectangle(-41.2,-22.9,82.5,45.8), new cjs.Rectangle(-41.3,-22.9,82.8,46), new cjs.Rectangle(-41.5,-23,83.1,46.2), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.8,-23.2,83.7,46.5), new cjs.Rectangle(-41.9,-23.3,84,46.7), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-42.2,-23.4,84.6,47), new cjs.Rectangle(-42.4,-23.5,84.9,47.2), new cjs.Rectangle(-42.5,-23.6,85.2,47.3), new cjs.Rectangle(-42.7,-23.7,85.5,47.5), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-43,-23.9,86.1,47.8), new cjs.Rectangle(-43.1,-23.9,86.4,48), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.4,-24.1,87,48.3), new cjs.Rectangle(-43.6,-24.2,87.3,48.5), new cjs.Rectangle(-43.7,-24.3,87.6,48.7), new cjs.Rectangle(-43.9,-24.4,87.9,48.8), new cjs.Rectangle(-44,-24.4,88.2,49), new cjs.Rectangle(-44.2,-24.5,88.5,49.2), new cjs.Rectangle(-44.3,-24.6,88.8,49.3), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.6,-24.8,89.4,49.7), new cjs.Rectangle(-44.8,-24.9,89.7,49.8), new cjs.Rectangle(-45,-25,90,50)];


(lib.eritrocit2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.er1();
	this.instance.setTransform(0,24.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:0},24).to({y:24.4},25).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68,-37.1,136,123);
p.frameBounds = [rect, new cjs.Rectangle(-68,-38.1,136,123), new cjs.Rectangle(-68,-39.1,136,123), new cjs.Rectangle(-68,-40.1,136,123), new cjs.Rectangle(-68,-41.1,136,123), new cjs.Rectangle(-68,-42.2,136,123), new cjs.Rectangle(-68,-43.2,136,123), new cjs.Rectangle(-68,-44.2,136,123), new cjs.Rectangle(-68,-45.2,136,123), new cjs.Rectangle(-68,-46.2,136,123), new cjs.Rectangle(-68,-47.2,136,123), new cjs.Rectangle(-68,-48.3,136,123), new cjs.Rectangle(-68,-49.3,136,123), new cjs.Rectangle(-68,-50.3,136,123), new cjs.Rectangle(-68,-51.3,136,123), new cjs.Rectangle(-68,-52.3,136,123), new cjs.Rectangle(-68,-53.3,136,123), new cjs.Rectangle(-68,-54.4,136,123), new cjs.Rectangle(-68,-55.4,136,123), new cjs.Rectangle(-68,-56.4,136,123), new cjs.Rectangle(-68,-57.4,136,123), new cjs.Rectangle(-68,-58.4,136,123), new cjs.Rectangle(-68,-59.4,136,123), new cjs.Rectangle(-68,-60.5,136,123), new cjs.Rectangle(-68,-61.5,136,123), new cjs.Rectangle(-68,-60.5,136,123), new cjs.Rectangle(-68,-59.5,136,123), new cjs.Rectangle(-68,-58.5,136,123), new cjs.Rectangle(-68,-57.6,136,123), new cjs.Rectangle(-68,-56.6,136,123), new cjs.Rectangle(-68,-55.6,136,123), new cjs.Rectangle(-68,-54.6,136,123), new cjs.Rectangle(-68,-53.7,136,123), new cjs.Rectangle(-68,-52.7,136,123), new cjs.Rectangle(-68,-51.7,136,123), new cjs.Rectangle(-68,-50.7,136,123), new cjs.Rectangle(-68,-49.8,136,123), new cjs.Rectangle(-68,-48.8,136,123), new cjs.Rectangle(-68,-47.8,136,123), new cjs.Rectangle(-68,-46.8,136,123), new cjs.Rectangle(-68,-45.9,136,123), new cjs.Rectangle(-68,-44.9,136,123), new cjs.Rectangle(-68,-43.9,136,123), new cjs.Rectangle(-68,-42.9,136,123), new cjs.Rectangle(-68,-42,136,123), new cjs.Rectangle(-68,-41,136,123), new cjs.Rectangle(-68,-40,136,123), new cjs.Rectangle(-68,-39,136,123), new cjs.Rectangle(-68,-38.1,136,123), new cjs.Rectangle(-68,-37.1,136,123)];


(lib.eritrocit_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.er1();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:-24.3},29).to({y:0},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68,-61.5,136,123);
p.frameBounds = [rect, new cjs.Rectangle(-68,-62.3,136,123), new cjs.Rectangle(-68,-63.2,136,123), new cjs.Rectangle(-68,-64,136,123), new cjs.Rectangle(-68,-64.8,136,123), new cjs.Rectangle(-68,-65.7,136,123), new cjs.Rectangle(-68,-66.5,136,123), new cjs.Rectangle(-68,-67.3,136,123), new cjs.Rectangle(-68,-68.2,136,123), new cjs.Rectangle(-68,-69,136,123), new cjs.Rectangle(-68,-69.9,136,123), new cjs.Rectangle(-68,-70.7,136,123), new cjs.Rectangle(-68,-71.5,136,123), new cjs.Rectangle(-68,-72.4,136,123), new cjs.Rectangle(-68,-73.2,136,123), new cjs.Rectangle(-68,-74,136,123), new cjs.Rectangle(-68,-74.9,136,123), new cjs.Rectangle(-68,-75.7,136,123), new cjs.Rectangle(-68,-76.6,136,123), new cjs.Rectangle(-68,-77.4,136,123), new cjs.Rectangle(-68,-78.2,136,123), new cjs.Rectangle(-68,-79.1,136,123), new cjs.Rectangle(-68,-79.9,136,123), new cjs.Rectangle(-68,-80.7,136,123), new cjs.Rectangle(-68,-81.6,136,123), new cjs.Rectangle(-68,-82.4,136,123), new cjs.Rectangle(-68,-83.3,136,123), new cjs.Rectangle(-68,-84.1,136,123), new cjs.Rectangle(-68,-84.9,136,123), new cjs.Rectangle(-68,-85.8,136,123), new cjs.Rectangle(-68,-85,136,123), new cjs.Rectangle(-68,-84.2,136,123), new cjs.Rectangle(-68,-83.3,136,123), new cjs.Rectangle(-68,-82.5,136,123), new cjs.Rectangle(-68,-81.7,136,123), new cjs.Rectangle(-68,-80.9,136,123), new cjs.Rectangle(-68,-80.1,136,123), new cjs.Rectangle(-68,-79.3,136,123), new cjs.Rectangle(-68,-78.5,136,123), new cjs.Rectangle(-68,-77.7,136,123), new cjs.Rectangle(-68,-76.9,136,123), new cjs.Rectangle(-68,-76.1,136,123), new cjs.Rectangle(-68,-75.2,136,123), new cjs.Rectangle(-68,-74.4,136,123), new cjs.Rectangle(-68,-73.6,136,123), new cjs.Rectangle(-68,-72.8,136,123), new cjs.Rectangle(-68,-72,136,123), new cjs.Rectangle(-68,-71.2,136,123), new cjs.Rectangle(-68,-70.4,136,123), new cjs.Rectangle(-68,-69.6,136,123), new cjs.Rectangle(-68,-68.8,136,123), new cjs.Rectangle(-68,-68,136,123), new cjs.Rectangle(-68,-67.1,136,123), new cjs.Rectangle(-68,-66.3,136,123), new cjs.Rectangle(-68,-65.5,136,123), new cjs.Rectangle(-68,-64.7,136,123), new cjs.Rectangle(-68,-63.9,136,123), new cjs.Rectangle(-68,-63.1,136,123), new cjs.Rectangle(-68,-62.3,136,123), new cjs.Rectangle(-68,-61.5,136,123)];


(lib.elsa3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses1_1();
	this.instance.setTransform(7.9,-402.5,0.636,0.636);

	this.instance_1 = new lib.mask1();
	this.instance_1.setTransform(6.2,-353.5,0.617,0.474);

	this.instance_2 = new lib.elsa2();
	this.instance_2.setTransform(0,13.9,1.21,1.21);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185.5,-567.1,371,1134.3);
p.frameBounds = [rect];


(lib.elsa_dress_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.harley_dress0();

	this.instance_1 = new lib.elsa_clothes1();
	this.instance_1.setTransform(-153.4,-153.9,1.45,1.45);

	this.instance_2 = new lib.elsa_clothes2();
	this.instance_2.setTransform(-153.4,-153.9,1.45,1.45);

	this.instance_3 = new lib.elsa_clothes3();
	this.instance_3.setTransform(-148.4,-154.9,1.45,1.45);

	this.instance_4 = new lib.elsa_clothes4();
	this.instance_4.setTransform(-111.4,-149.9,1.45,1.45);

	this.instance_5 = new lib.elsa_clothes5();
	this.instance_5.setTransform(-111.4,-151.9,1.45,1.45);

	this.instance_6 = new lib.elsa_clothes6();
	this.instance_6.setTransform(-192.4,-158.9,1.45,1.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94,-150.2,188,300.4);
p.frameBounds = [rect, new cjs.Rectangle(-153.4,-153.9,259.6,320.5), new cjs.Rectangle(-153.4,-153.9,259.6,397.3), new cjs.Rectangle(-148.4,-154.9,258.1,355.3), new cjs.Rectangle(-111.4,-149.9,227.7,371.2), new cjs.Rectangle(-111.4,-151.9,223.3,375.6), new cjs.Rectangle(-192.4,-158.9,345.1,610.5)];


(lib.elsa_clothes6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_clothes1.png
	this.instance = new lib.elsa_clothes6();
	this.instance.setTransform(-117.5,-94.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(11.6,15.8,0.923,0.923);

	this.instance_2 = new lib.hanger1_1();
	this.instance_2.setTransform(-12.4,-101.2,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-117.5,-128.3,238,454.6);
p.frameBounds = [rect];


(lib.elsa_clothes5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_clothes1.png
	this.instance = new lib.elsa_clothes5();
	this.instance.setTransform(-62.5,-93.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-12.4,-101.2,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.5,-128.3,154,293.6);
p.frameBounds = [rect];


(lib.elsa_clothes4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_clothes1.png
	this.instance = new lib.elsa_clothes4();
	this.instance.setTransform(-63.5,-90.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(11.6,17.1,0.923,0.923);

	this.instance_2 = new lib.hanger1_1();
	this.instance_2.setTransform(-12.4,-101.2,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.5,-128.3,157,293.6);
p.frameBounds = [rect];


(lib.elsa_clothes3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_clothes1.png
	this.instance = new lib.elsa_clothes3();
	this.instance.setTransform(-84.5,-92.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(14.6,16.8,0.923,0.923);

	this.instance_2 = new lib.hanger1_1();
	this.instance_2.setTransform(-12.4,-101.2,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84.5,-128.3,178,280.6);
p.frameBounds = [rect];


(lib.elsa_clothes2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_clothes1.png
	this.instance = new lib.elsa_clothes2();
	this.instance.setTransform(-89.5,-92.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-12.4,-101.2,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-128.3,179,309.6);
p.frameBounds = [rect];


(lib.elsa_clothes1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// elsa_clothes1.png
	this.instance = new lib.elsa_clothes1();
	this.instance.setTransform(-89.5,-92.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(12.6,24.8,0.923,0.923);

	this.instance_2 = new lib.hanger1_1();
	this.instance_2.setTransform(-12.4,-101.2,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-128.3,179,256.6);
p.frameBounds = [rect];


(lib.dress_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_clothes6_1();
	this.instance.setTransform(-5.8,266.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq2aDMADugvyIFymoIEGACIIHJnMgA0AtiIqlBkg");
	this.shape.setTransform(-2.2,180.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.7,-1.3,142.2,363.3);
p.frameBounds = [rect];


(lib.dress_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_clothes6_1();
	this.instance.setTransform(10.5,128.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Auiz1IIUoQIDmgBIJ/MBMAHMAp7I81CRg");
	this.shape.setTransform(29.5,175.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-107,-4.2,238,458.8);
p.frameBounds = [rect];


(lib.dress_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_clothes5_1();
	this.instance.setTransform(-6.4,266.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("ArGagMADagvQIGgn3ID1ACIIeKuMgBqAsxIpqBug");
	this.shape.setTransform(-1.7,178);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.8,-5.2,142.6,366.5);
p.frameBounds = [rect];


(lib.dress_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_clothes5_1();
	this.instance.setTransform(10.5,128.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AsYWAMAAognJIGEmzIEaAAIH0LFMAF3AibIrhCZg");
	this.shape.setTransform(23.6,148.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.7,-4.5,158.7,306.7);
p.frameBounds = [rect];


(lib.dress_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_clothes4_1();
	this.instance.setTransform(-6.3,266.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("ArRahMAEAgwXIFsm/IEcgCIIbLOMgBtAsaIqJCHg");
	this.shape.setTransform(-0.7,177.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.9,-7,144.4,369.7);
p.frameBounds = [rect];


(lib.dress_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_clothes4_1();
	this.instance.setTransform(10.5,128.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AtATZMAB0gk6IFCnMIEiAAIGXJtMAISAiVIqtFZg");
	this.shape.setTransform(26.1,154.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.2,-4,166.7,316.6);
p.frameBounds = [rect];


(lib.dress_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_clothes3_1();
	this.instance.setTransform(-6.6,266.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq/aUMADPguqIFcoJIFyAFIHiKbMgCfAtPIq1BQg");
	this.shape.setTransform(0.1,177.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.3,-4.7,140.9,364.8);
p.frameBounds = [rect];


(lib.dress_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_clothes3_1();
	this.instance.setTransform(10.5,128.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("ApSTxIk2tJIDU1eIHCoTIEFgDINCPRIA0bfIsLDpg");
	this.shape.setTransform(14.3,143.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76.2,-5.2,181.2,297.1);
p.frameBounds = [rect];


(lib.dress_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_clothes2();
	this.instance.setTransform(5.5,186.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aqhg6IAxroIGfoJID5ABIJ6L/IgacHIxDBQg");
	this.shape.setTransform(12.9,126.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.5,-6.2,134.9,265);
p.frameBounds = [rect];


(lib.dress_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_clothes2_1();
	this.instance.setTransform(-6.3,266.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("ArLaBMAD7gvsIFknOIEHAAIIxKrMgBaAtMIsGB8g");
	this.shape.setTransform(-0.3,178);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.9,-7,143.4,370.2);
p.frameBounds = [rect];


(lib.dress_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_clothes2_1();
	this.instance.setTransform(10,128.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AoKYZImDvPICB1LIIUsoIGogDILePVIh6XnIi+Kdg");
	this.shape.setTransform(9.8,154.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.2,-3.5,182.1,316.3);
p.frameBounds = [rect];


(lib.dress_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mulan_clothes1();
	this.instance.setTransform(5.5,186.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AsXb9MADGgw/IGxo7IFWgDIJiNWMgDCAtcIrABPg");
	this.shape.setTransform(5,187);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.1,-5.1,158.4,384.3);
p.frameBounds = [rect];


(lib.dress_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tiana_clothes1_1();
	this.instance.setTransform(-6,266.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AtXd/MAHqg3fIFQm5IEagBIJbMwMgD5Aw9Ih+CbIzZAtg");
	this.shape.setTransform(-8,204.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-93.6,-3.2,171.4,415.2);
p.frameBounds = [rect];


(lib.dress_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_clothes1_1();
	this.instance.setTransform(10,128.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0.008)").ss(2,1,1).p("Ao2gBIRtAD");
	this.shape.setTransform(21.2,-4.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.008)").s().p("ArnUcIikoQICj27IH+p1IHOAAIKoQyIgzUCIjaEVg");
	this.shape_1.setTransform(9.2,128.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.7,-5.5,181.8,265.6);
p.frameBounds = [rect];


(lib.dress_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.corner_filters_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_filter_mc();
	this.instance.setTransform(14.9,-14.7,1,1,45,0,0,0.6,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.corner_filters_img();
	this.instance_1.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-99.3,189.4,189.3);
p.frameBounds = [rect];


(lib.closet_for_clothes3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.dress_1 = new lib.dress_1_mc();
	this.dress_1.setTransform(-194,-200);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(-194,-160);

	this.respirator_0 = new lib.respirator_0_mc();
	this.respirator_0.setTransform(-194,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.dress_1}]}).to({state:[{t:this.glasses_0}]},3).to({state:[{t:this.respirator_0}]},1).wait(1));

	// options
	this.dress_3 = new lib.dress_3_3_mc();
	this.dress_3.setTransform(70,-208);

	this.dress_2 = new lib.dress_2_3_mc();
	this.dress_2.setTransform(-80,-208);

	this.dress_5 = new lib.dress_5_3_mc();
	this.dress_5.setTransform(70,15);

	this.dress_4 = new lib.dress_4_3_mc();
	this.dress_4.setTransform(-80,15);

	this.dress_6 = new lib.dress_6_3_mc();
	this.dress_6.setTransform(-10,10);

	this.glasses_6 = new lib.glasses_6_3_mc();
	this.glasses_6.setTransform(80,100);

	this.glasses_5 = new lib.glasses_5_3_mc();
	this.glasses_5.setTransform(-80,100);

	this.glasses_4 = new lib.glasses_4_3_mc();
	this.glasses_4.setTransform(80,-20);

	this.glasses_3 = new lib.glasses_3_3_mc();
	this.glasses_3.setTransform(-80,-20);

	this.glasses_2 = new lib.glasses_2_3_mc();
	this.glasses_2.setTransform(80,-140);

	this.glasses_1 = new lib.glasses_1_3_mc();
	this.glasses_1.setTransform(-80,-140);

	this.respirator_9 = new lib.respirator_9_3_mc();
	this.respirator_9.setTransform(0,90);

	this.respirator_8 = new lib.respirator_8_3_mc();
	this.respirator_8.setTransform(110,97.5);

	this.respirator_7 = new lib.respirator_7_3_mc();
	this.respirator_7.setTransform(-110,100);

	this.respirator_6 = new lib.respirator_6_3_mc();
	this.respirator_6.setTransform(0,-25);

	this.respirator_5 = new lib.respirator_5_3_mc();
	this.respirator_5.setTransform(110,-25);

	this.respirator_4 = new lib.respirator_4_3_mc();
	this.respirator_4.setTransform(-110,-25);

	this.respirator_3 = new lib.respirator_3_3_mc();
	this.respirator_3.setTransform(0,-140);

	this.respirator_2 = new lib.respirator_2_3_mc();
	this.respirator_2.setTransform(110,-140);

	this.respirator_1 = new lib.respirator_1_3_mc();
	this.respirator_1.setTransform(-110,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.dress_2},{t:this.dress_3}]}).to({state:[{t:this.dress_4},{t:this.dress_5}]},1).to({state:[{t:this.dress_6}]},1).to({state:[{t:this.glasses_1},{t:this.glasses_2},{t:this.glasses_3},{t:this.glasses_4},{t:this.glasses_5},{t:this.glasses_6}]},1).to({state:[{t:this.respirator_1},{t:this.respirator_2},{t:this.respirator_3},{t:this.respirator_4},{t:this.respirator_5},{t:this.respirator_6},{t:this.respirator_7},{t:this.respirator_8},{t:this.respirator_9}]},1).wait(1));

	// decor
	this.instance = new lib.pipe_mc();
	this.instance.setTransform(0,-200);

	this.instance_1 = new lib.shelf_mc();
	this.instance_1.setTransform(0,-110);

	this.instance_2 = new lib.shelf_mc();
	this.instance_2.setTransform(0,130);

	this.instance_3 = new lib.shelf_mc();
	this.instance_3.setTransform(0,10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[]},1).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]},2).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-214,-220,399,391.2);
p.frameBounds = [rect, new cjs.Rectangle(-214,-220,366.9,457.3), new cjs.Rectangle(-214,-220,284,455), new cjs.Rectangle(-214,-185,410,354.5), new cjs.Rectangle(-214,-195,410,364.5)];


(lib.bodyDressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_3
	this.hero_3 = new lib.closet_for_clothes3();

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-214,-220,399,391.2);
p.frameBounds = [rect];


(lib.body_2_subject_9_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// Слой 1
	this.instance = new lib.hero3_17();
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},19).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.blesk_anim = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.animation_7("synched",0);
	this.instance.setTransform(0.5,0.5,0.44,0.44,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,rotation:0},9).to({scaleX:0.14,scaleY:0.14,rotation:135},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10.4,-10.6,22,22);
p.frameBounds = [rect, new cjs.Rectangle(-14,-14,29.1,29.1), new cjs.Rectangle(-17.4,-17.5,36.1,36.1), new cjs.Rectangle(-20.9,-20.9,42.8,42.8), new cjs.Rectangle(-23.7,-23.7,48.5,48.5), new cjs.Rectangle(-25.9,-25.9,52.9,52.9), new cjs.Rectangle(-27.3,-27.2,55.5,55.5), new cjs.Rectangle(-27.6,-27.5,56.1,56.1), new cjs.Rectangle(-26.7,-26.6,54.3,54.3), new cjs.Rectangle(-24.5,-24.5,50,50), new cjs.Rectangle(-27,-27,55.1,55.1), new cjs.Rectangle(-27.2,-27.2,55.6,55.6), new cjs.Rectangle(-25.6,-25.6,52.2,52.2), new cjs.Rectangle(-22.4,-22.3,45.7,45.7), new cjs.Rectangle(-18.1,-18.1,37.2,37.2), new cjs.Rectangle(-13.3,-13.2,27.6,27.6), new cjs.Rectangle(-10.2,-10.1,21.3,21.3), new cjs.Rectangle(-9.4,-9.3,19.6,19.6), new cjs.Rectangle(-7.3,-7.2,15.5,15.5), new cjs.Rectangle(-4.4,-4.4,9.8,9.8)];


(lib.banana1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.banana_1();
	this.instance.setTransform(1.2,1,0.572,0.572,-9.5);

	this.instance_1 = new lib.banana_1();
	this.instance_1.setTransform(-7.3,-9.8,0.572,0.572);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.5,-52.1,129.1,104.4);
p.frameBounds = [rect];


(lib.apparat2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.apparat();
	this.instance.setTransform(-37.5,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.kapla5();
	this.instance_1.setTransform(10.8,137.3,0.058,0.11,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.5,-150,75,300);
p.frameBounds = [rect];


(lib.animation_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(89).to({alpha:0.398},5).to({alpha:1},5).to({alpha:0.398},5).to({alpha:1},5).wait(11));

	// title
	this.instance_1 = new lib.title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(120));

	// bg
	this.instance_2 = new lib.bg_title_mc();
	this.instance_2.setTransform(0,0,1,1,-10);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({scaleX:0.88,scaleY:0.88,rotation:0},29).to({scaleX:1,scaleY:1,rotation:10},30).to({scaleX:0.88,scaleY:0.88,rotation:0},30).to({scaleX:1,scaleY:1,rotation:-10},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185.3,-185.3,370.7,370.7);
p.frameBounds = [rect, new cjs.Rectangle(-183.4,-183.4,366.9,366.9), new cjs.Rectangle(-181.9,-181.9,364,364), new cjs.Rectangle(-180.1,-180.1,360.3,360.3), new cjs.Rectangle(-178.7,-178.7,357.5,357.5), new cjs.Rectangle(-177.3,-177.3,354.7,354.7), new cjs.Rectangle(-175.4,-175.5,351,351), new cjs.Rectangle(-174,-174.1,348.2,348.2), new cjs.Rectangle(-172.2,-172.2,344.5,344.5), new cjs.Rectangle(-170.8,-170.8,341.7,341.7), new cjs.Rectangle(-169.4,-169.4,338.9,338.9), new cjs.Rectangle(-167.5,-167.5,335.2,335.2), new cjs.Rectangle(-166.1,-166.1,332.4,332.4), new cjs.Rectangle(-164.7,-164.7,329.5,329.5), new cjs.Rectangle(-162.9,-162.9,325.9,325.9), new cjs.Rectangle(-161.5,-161.5,323.1,323.1), rect=new cjs.Rectangle(-160,-160,320,320), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-160.6,-160.6,321.3,321.3), new cjs.Rectangle(-161.9,-162,324,324), new cjs.Rectangle(-163.8,-163.8,327.7,327.7), new cjs.Rectangle(-165.1,-165.1,330.4,330.4), new cjs.Rectangle(-166.5,-166.5,333.1,333.1), new cjs.Rectangle(-168.3,-168.3,336.8,336.8), new cjs.Rectangle(-169.7,-169.7,339.5,339.5), new cjs.Rectangle(-171.1,-171.1,342.3,342.3), new cjs.Rectangle(-172.9,-172.9,345.9,345.9), new cjs.Rectangle(-174.2,-174.2,348.6,348.6), new cjs.Rectangle(-175.6,-175.6,351.4,351.4), new cjs.Rectangle(-177.4,-177.4,355,355), new cjs.Rectangle(-178.8,-178.8,357.8,357.8), new cjs.Rectangle(-180.2,-180.2,360.5,360.5), new cjs.Rectangle(-182,-182,364.1,364.1), new cjs.Rectangle(-183.4,-183.4,366.9,366.9), new cjs.Rectangle(-185.3,-185.3,370.7,370.7), new cjs.Rectangle(-183.4,-183.4,366.9,366.9), new cjs.Rectangle(-182,-182,364.1,364.1), new cjs.Rectangle(-180.2,-180.2,360.5,360.5), new cjs.Rectangle(-178.8,-178.8,357.8,357.8), new cjs.Rectangle(-177.4,-177.4,355,355), new cjs.Rectangle(-175.6,-175.6,351.4,351.4), new cjs.Rectangle(-174.2,-174.2,348.6,348.6), new cjs.Rectangle(-172.9,-172.9,345.9,345.9), new cjs.Rectangle(-171.1,-171.1,342.3,342.3), new cjs.Rectangle(-169.7,-169.7,339.5,339.5), new cjs.Rectangle(-168.3,-168.3,336.7,336.7), new cjs.Rectangle(-166.5,-166.5,333.1,333.1), new cjs.Rectangle(-165.1,-165.1,330.4,330.4), new cjs.Rectangle(-163.8,-163.8,327.7,327.7), new cjs.Rectangle(-161.9,-162,324,324), new cjs.Rectangle(-160.6,-160.6,321.3,321.3), rect=new cjs.Rectangle(-160,-160,320,320), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-160.6,-160.6,321.3,321.3), new cjs.Rectangle(-161.9,-161.9,324,324), new cjs.Rectangle(-163.8,-163.7,327.6,327.6), new cjs.Rectangle(-165.1,-165.1,330.4,330.4), new cjs.Rectangle(-166.5,-166.5,333.1,333.1), new cjs.Rectangle(-168.3,-168.3,336.7,336.7), new cjs.Rectangle(-169.7,-169.7,339.5,339.5), new cjs.Rectangle(-171.1,-171.1,342.3,342.3), new cjs.Rectangle(-172.9,-172.9,345.9,345.9), new cjs.Rectangle(-174.2,-174.2,348.6,348.6), new cjs.Rectangle(-175.6,-175.6,351.4,351.4), new cjs.Rectangle(-177.4,-177.4,355,355), new cjs.Rectangle(-178.8,-178.8,357.8,357.8), new cjs.Rectangle(-180.2,-180.2,360.5,360.5), new cjs.Rectangle(-182,-182,364.1,364.1), new cjs.Rectangle(-183.4,-183.4,366.9,366.9), new cjs.Rectangle(-185.3,-185.3,370.7,370.7)];


(lib.animation_for_pointer_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_for_pointer_2_mc();
	this.instance.setTransform(0,0,0.111,0.111);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(35));

	// animation
	this.instance_1 = new lib.animation_for_pointer_2_mc();
	this.instance_1.setTransform(0,0,0.111,0.111);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(30));

	// animation
	this.instance_2 = new lib.animation_for_pointer_2_mc();
	this.instance_2.setTransform(0,0,0.111,0.111);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, new cjs.Rectangle(-10,-10,20,20), new cjs.Rectangle(-11.9,-11.9,24,24), new cjs.Rectangle(-13.9,-13.9,28,28), new cjs.Rectangle(-15.9,-15.9,32,32), new cjs.Rectangle(-17.9,-17.9,36,36), new cjs.Rectangle(-20,-20,40,40), new cjs.Rectangle(-23.9,-23.9,48,48), new cjs.Rectangle(-27.9,-27.9,56,56), new cjs.Rectangle(-31.9,-31.9,64,64), new cjs.Rectangle(-35.9,-35.9,72,72), new cjs.Rectangle(-39.9,-39.9,80,80), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-47.9,-47.9,96,96), new cjs.Rectangle(-51.9,-51.9,104,104), new cjs.Rectangle(-55.9,-55.9,112,112), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), rect=null, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_for_pointer_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.animation_for_pointer_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect];


(lib.accessory_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_3_mc();
	this.instance.setTransform(200,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(50,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(46.3,106.8,302.5,181.5), new cjs.Rectangle(35.2,97.1,309.9,186), new cjs.Rectangle(16.7,81.1,322.2,193.4), new cjs.Rectangle(-9.3,58.6,339.5,203.7), new cjs.Rectangle(-42.6,29.7,361.7,217.1), new cjs.Rectangle(-83.3,-5.5,388.9,233.4), new cjs.Rectangle(-131.4,-47.2,421,252.6), new cjs.Rectangle(-187,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.shine_2_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.shine_3_6_mc("synched",0);
	this.instance.setTransform(0,0,0.44,0.44,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,rotation:0},9).to({scaleX:0.14,scaleY:0.14,rotation:135},20).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10.5,-11,22,22);
p.frameBounds = [rect, new cjs.Rectangle(-14,-14.4,29.1,29.1), new cjs.Rectangle(-17.5,-17.8,36.1,36.1), new cjs.Rectangle(-20.8,-21.1,42.8,42.8), new cjs.Rectangle(-23.6,-23.8,48.5,48.5), new cjs.Rectangle(-25.9,-25.8,52.9,52.9), new cjs.Rectangle(-27.3,-27,55.5,55.5), new cjs.Rectangle(-27.7,-27.1,56.1,56.1), new cjs.Rectangle(-26.9,-26.2,54.3,54.3), new cjs.Rectangle(-25,-24,50,50), new cjs.Rectangle(-26.6,-25.6,53.1,53.1), new cjs.Rectangle(-27.7,-26.6,55.1,55.1), new cjs.Rectangle(-28.2,-27,55.8,55.8), new cjs.Rectangle(-28.1,-27,55.6,55.6), new cjs.Rectangle(-27.6,-26.5,54.4,54.4), new cjs.Rectangle(-26.5,-25.5,52.2,52.2), new cjs.Rectangle(-25.2,-24.1,49.3,49.3), new cjs.Rectangle(-23.4,-22.4,45.7,45.7), new cjs.Rectangle(-21.3,-20.5,41.6,41.6), new cjs.Rectangle(-19.1,-18.3,37.2,37.2), new cjs.Rectangle(-16.7,-16,32.4,32.4), new cjs.Rectangle(-14.2,-13.7,27.6,27.6), new cjs.Rectangle(-11.9,-11.4,22.9,22.9), new cjs.Rectangle(-11,-10.6,21.3,21.3), new cjs.Rectangle(-10.7,-10.4,20.8,20.8), new cjs.Rectangle(-10.1,-9.8,19.6,19.6), new cjs.Rectangle(-9.1,-8.9,17.8,17.8), new cjs.Rectangle(-7.9,-7.8,15.5,15.5), new cjs.Rectangle(-6.5,-6.4,12.8,12.8), new cjs.Rectangle(-5,-4.9,9.8,9.8)];


(lib.shine_1_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.instance = new lib.shine_2_6_mc();
	this.instance.setTransform(0,0.1,0.765,0.765,30,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-11.2,-11.3,23,23);
p.frameBounds = [rect];


(lib.radio_button_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_3_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_2_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40.5);
p.frameBounds = [rect];


(lib.radio_button_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_1_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_0_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.output_numbers_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// chars
	this.char_2 = new lib.output_numbers_3_mc();
	this.char_2.setTransform(26,0);

	this.char_1 = new lib.output_numbers_3_mc();

	this.char_0 = new lib.output_numbers_3_mc();
	this.char_0.setTransform(-26,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.char_0},{t:this.char_1},{t:this.char_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,92,40);
p.frameBounds = [rect];


(lib.output_numbers_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 3.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.chars_mc.gotoAndStop(0);
		/*
		
		*/
		var _INTERVAL = 100;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _value_str = "0";
		var _startValue_num = 0;
		var _finalValue_num = 0;
		var _duration_num = 0;
		var _partValue_num = 0;
		var _maxChars_num = Number(this.chars_mc.numChildren);
		var _idInterval;
		/*
		
		*/
		_updateValueFunc();
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		this.setAnimatedValueFunc = function(startValue_num, finalValue_num, duration_num, delay_num)
		{
			/*
			
			*/
			if(startValue_num === undefined)
			{
				startValue_num = 0;
			}
			else
			{
				startValue_num = Number(startValue_num);
			}
			/*
			
			*/
			if(finalValue_num === undefined)
			{
				finalValue_num = 0;
			}
			else
			{
				finalValue_num = Number(finalValue_num);
			}
			/*
			
			*/
			if(duration_num === undefined)
			{
				duration_num = 1;
			}
			else
			{
				duration_num = Number(duration_num);
			}
			/*
			
			*/
			if(delay_num === undefined)
			{
				delay_num = 0;
			}
			else
			{
				delay_num = Number(delay_num);
			}
			/*
			
			*/
			_value_num = startValue_num;
			_startValue_num = startValue_num;
			_finalValue_num = finalValue_num;
			_duration_num = duration_num;
			/*
			
			*/
			if(delay_num > 0)
			{
				setTimeout(_onStartIntervalFunc, delay_num * 1000);
			}
			else
			{
				_onStartIntervalFunc();
			}
		}
		/*
		
		*/
		function _onStartIntervalFunc()
		{
			var tick_num = (_duration_num * 1000) / _INTERVAL;
			_partValue_num = Math.ceil((_finalValue_num - _startValue_num) / tick_num);
			_idInterval = setInterval(_onTickIntervalFunc, _INTERVAL);
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			/*
			
			*/
			_value_num += _partValue_num;
			/*
			
			*/
			if(_value_num > _finalValue_num)
			{
				/*
				
				*/
				_value_num = _finalValue_num;
				/*
				
				*/
				clearInterval(_idInterval);
				/*
				
				*/
				var user_event = new createjs.Event("completed_animation");
				user_event.numberValue = _value_num;
				_that.dispatchEvent(user_event);
			}
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		function _updateValueFunc()
		{
			/*
			
			*/
			_value_str = _value_num.toString();
			_value_str = String(_value_str).trim();
			/*
			
			*/
			if(_value_str.length > _maxChars_num)
			{
				_value_str = _value_str.substr(0, _maxChars_num);
			}
			/*
			
			*/
			var i = _maxChars_num - 1;
			var j = _value_str.length - 1;
			var char_mc;
			while(i >= 0)
			{
				/*
				
				*/
				if(_that.chars_mc["char_" + i])
				{
					/*
					
					*/
					char_mc = _that.chars_mc["char_" + i];
					char_mc.name = "char_" + i;
					/*
					
					*/
					if(j >= 0)
					{
						char_mc.visible = true;
						char_mc.gotoAndStop(parseInt(_value_str.charAt(j)));
					}
					else
					{
						char_mc.visible = false;
						char_mc.gotoAndStop(0);
					}
				}
				/*
				
				*/
				i--;
				j--;
			}
		}
		/*
		
		*/
		function _getNumberValueFunc()
		{
			/*
			
			*/
			var result_num = parseInt(_value_str);
			/*
			
			*/
			if(isNaN(result_num))
			{
				result_num = 0;
			}
			/*
			
			*/
			return result_num;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// text
	this.chars_mc = new lib.output_numbers_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.chars_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_5_mc();
	this.instance.setTransform(60,0,0.899,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,124,40);
p.frameBounds = [rect];


(lib.gravity_explosion_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// container
	this.example_mc = new lib.ParticleGravityExplosionMC();

	this.timeline.addTween(cjs.Tween.get(this.example_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.explosion_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.explosion_0_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-175,350,350);
p.frameBounds = [rect];


(lib.TrackMove = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.parent.removeChild(this);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// animation
	this.instance = new lib.track_move_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-49.1,-49.1,98.3,98.3), new cjs.Rectangle(-48.2,-48.2,96.6,96.6), new cjs.Rectangle(-47.4,-47.4,94.9,94.9), new cjs.Rectangle(-46.5,-46.5,93.1,93.1), new cjs.Rectangle(-45.6,-45.6,91.4,91.4), new cjs.Rectangle(-44.8,-44.8,89.7,89.7), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-43.1,-43.1,86.2,86.2), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-41.3,-41.3,82.8,82.8), new cjs.Rectangle(-40.5,-40.5,81.1,81.1), new cjs.Rectangle(-39.6,-39.6,79.3,79.3), new cjs.Rectangle(-38.7,-38.7,77.6,77.6), new cjs.Rectangle(-37.9,-37.9,75.9,75.9), new cjs.Rectangle(-37,-37,74.2,74.2), new cjs.Rectangle(-36.2,-36.2,72.4,72.4), new cjs.Rectangle(-35.3,-35.3,70.7,70.7), new cjs.Rectangle(-34.4,-34.4,69,69), new cjs.Rectangle(-33.6,-33.6,67.3,67.3), new cjs.Rectangle(-32.7,-32.7,65.5,65.5), new cjs.Rectangle(-31.8,-31.8,63.8,63.8), new cjs.Rectangle(-31,-31,62.1,62.1), new cjs.Rectangle(-30.1,-30.1,60.4,60.4), new cjs.Rectangle(-29.3,-29.3,58.6,58.6), new cjs.Rectangle(-28.4,-28.4,56.9,56.9), new cjs.Rectangle(-27.5,-27.5,55.2,55.2), new cjs.Rectangle(-26.7,-26.7,53.5,53.5), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-25,-25,50,50)];


(lib.sound_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-28.9,-28.9,57.9,57.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-24.9,-24.9,50,50), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-27.4,-27.4,54.9,54.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-28.9,-28.9,57.9,57.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), rect=new cjs.Rectangle(-25,-25,50,50), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.sound_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-28.9,-28.9,57.9,57.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-24.9,-24.9,50,50), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-27.4,-27.4,54.9,54.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-28.9,-28.9,57.9,57.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), rect=new cjs.Rectangle(-25,-25,50,50), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();
	this.instance.setTransform(0,0,1.167,1.167);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40,-40,80,80)];


(lib.play_again_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.play_again_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({scaleX:1.06,scaleY:1.06},5).to({scaleX:1,scaleY:1},10).wait(26));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-83,-83,166,166), new cjs.Rectangle(-84,-84,168,168), new cjs.Rectangle(-85,-85,170,170), new cjs.Rectangle(-84.4,-84.4,169,169), new cjs.Rectangle(-83.9,-83.9,168,168), new cjs.Rectangle(-83.4,-83.4,167,167), new cjs.Rectangle(-82.9,-82.9,166,166), new cjs.Rectangle(-82.4,-82.4,165,165), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-81.4,-81.4,163,163), new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-80.4,-80.4,161,161), rect=new cjs.Rectangle(-80,-80,160,160), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.play_2_mc();
	this.instance.setTransform(5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({scaleX:1.13,scaleY:1.13,x:15},5).to({scaleX:0.88,scaleY:0.88,x:-5},5).to({scaleX:1,scaleY:1,x:5},5).wait(26));

	// bg
	this.instance_1 = new lib.play_img();
	this.instance_1.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.photo_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.shine_mc = new lib.shine_1_6_mc();
	this.shine_mc.setTransform(20.3,-19.5);

	this.timeline.addTween(cjs.Tween.get(this.shine_mc).wait(1));

	// graph
	this.instance = new lib.photo_img();
	this.instance.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.13,scaleY:1.13},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.13,scaleY:1.13,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.next_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.next_2_mc();
	this.instance.setTransform(10,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.17,scaleY:1.17,x:15,y:-8},5).to({scaleX:1,scaleY:1,x:10,y:-5},10).wait(56));

	// bg
	this.instance_1 = new lib.next_img();
	this.instance_1.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-80,-80,161,160), new cjs.Rectangle(-80,-80,164.1,160), new cjs.Rectangle(-80,-80.3,167.1,160.4), new cjs.Rectangle(-80,-80,165.6,160), new cjs.Rectangle(-80,-80,164,160), new cjs.Rectangle(-80,-80,162.5,160), new cjs.Rectangle(-80,-80,161,160), rect=new cjs.Rectangle(-80,-80,160,160), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.more_games_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_17 = function() {
		/* this.stop();
		*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(17).call(this.frame_17).wait(1));

	// Слой 1
	this.instance = new lib.more_games_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.45,scaleY:1.45,y:-179.9,alpha:0},16).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-20.5,50,41);
p.frameBounds = [rect, new cjs.Rectangle(-25.7,-32.3,51.4,42.2), new cjs.Rectangle(-26.4,-44.1,52.8,43.3), new cjs.Rectangle(-27.1,-55.9,54.2,44.5), new cjs.Rectangle(-27.8,-67.8,55.7,45.6), new cjs.Rectangle(-28.5,-79.6,57.1,46.7), new cjs.Rectangle(-29.2,-91.4,58.5,47.9), new cjs.Rectangle(-29.9,-103.2,59.9,49.1), new cjs.Rectangle(-30.6,-115.1,61.3,50.3), new cjs.Rectangle(-31.3,-126.8,62.7,51.4), new cjs.Rectangle(-32,-138.7,64.1,52.5), new cjs.Rectangle(-32.7,-150.5,65.5,53.7), new cjs.Rectangle(-33.4,-162.3,66.9,54.9), new cjs.Rectangle(-34.1,-174.1,68.3,56), new cjs.Rectangle(-34.8,-186,69.7,57.2), new cjs.Rectangle(-35.5,-197.8,71.1,58.3), new cjs.Rectangle(-36.2,-209.6,72.5,59.4), null];


(lib.more_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_2_mc("synched",0);
	this.instance.setTransform(0.5,0.5,0.44,0.44,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,rotation:0},9).to({scaleX:0.14,scaleY:0.14,rotation:135},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10.4,-10.6,22,22);
p.frameBounds = [rect, new cjs.Rectangle(-14,-14,29.1,29.1), new cjs.Rectangle(-17.4,-17.5,36.1,36.1), new cjs.Rectangle(-20.9,-20.9,42.8,42.8), new cjs.Rectangle(-23.7,-23.7,48.5,48.5), new cjs.Rectangle(-25.9,-25.9,52.9,52.9), new cjs.Rectangle(-27.3,-27.2,55.5,55.5), new cjs.Rectangle(-27.6,-27.5,56.1,56.1), new cjs.Rectangle(-26.7,-26.6,54.3,54.3), new cjs.Rectangle(-24.5,-24.5,50,50), new cjs.Rectangle(-27,-27,55.1,55.1), new cjs.Rectangle(-27.2,-27.2,55.6,55.6), new cjs.Rectangle(-25.6,-25.6,52.2,52.2), new cjs.Rectangle(-22.4,-22.3,45.7,45.7), new cjs.Rectangle(-18.1,-18.1,37.2,37.2), new cjs.Rectangle(-13.3,-13.2,27.6,27.6), new cjs.Rectangle(-10.2,-10.1,21.3,21.3), new cjs.Rectangle(-9.4,-9.3,19.6,19.6), new cjs.Rectangle(-7.3,-7.2,15.5,15.5), new cjs.Rectangle(-4.4,-4.4,9.8,9.8)];


(lib.more_game_box2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_3_mc();
	this.instance.setTransform(-35.1,-27.5,0.418,0.418,-30,0,0,0.6,0.5);

	this.instance_1 = new lib.more_games_3_mc();
	this.instance_1.setTransform(22.4,2.1,0.418,0.418,-30,0,0,0.6,0.5);

	this.instance_2 = new lib.more_games_3_mc();
	this.instance_2.setTransform(40.5,-37.1,0.659,0.659,-45,0,0,0.6,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_3 = new lib.more_games_9_img();
	this.instance_3.setTransform(-53.1,-46.8,0.425,0.425);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.1,-47.4,106.4,94.2);
p.frameBounds = [rect];


(lib.more_game_box1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_3_mc();
	this.instance.setTransform(-39.6,17.8,0.418,0.418,-30,0,0,0.6,0.5);

	this.instance_1 = new lib.more_games_3_mc();
	this.instance_1.setTransform(13.2,-24.5,0.418,0.418,-30,0,0,0.6,0.5);

	this.instance_2 = new lib.more_games_3_mc();
	this.instance_2.setTransform(17.9,27.5,0.418,0.418,-30,0,0,0.6,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_3 = new lib.more_games_7_img();
	this.instance_3.setTransform(-53.1,-46.8,0.425,0.425);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.1,-46.8,106.4,93.6);
p.frameBounds = [rect];


(lib.logo_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.logo_3_mc();
	this.instance.setTransform(0,0,1.269,1.269);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.34,scaleY:1.34},5).to({scaleX:1.27,scaleY:1.27},10).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-86,-86,172,172), new cjs.Rectangle(-87,-87,174,174), new cjs.Rectangle(-88,-88,176,176), new cjs.Rectangle(-89,-89,178,178), new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-89.5,-89.5,179,179), new cjs.Rectangle(-89,-89,178,178), new cjs.Rectangle(-88.5,-88.5,177,177), new cjs.Rectangle(-88,-88,176,176), new cjs.Rectangle(-87.5,-87.5,175,175), new cjs.Rectangle(-87,-87,174,174), new cjs.Rectangle(-86.5,-86.5,173,173), new cjs.Rectangle(-86,-86,172,172), new cjs.Rectangle(-85.5,-85.5,171,171), rect=new cjs.Rectangle(-85,-85,170,170), rect, rect, rect, rect, rect];


(lib.logo_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(0,0,0.97,0.97);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(14).to({scaleX:1.04,scaleY:1.04},5).to({scaleX:0.97,scaleY:0.97},10).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-65,130,130);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-66,-66,132,132), new cjs.Rectangle(-67,-67,134,134), new cjs.Rectangle(-68,-68,136,136), new cjs.Rectangle(-69,-69,138,138), new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-69,-69,138,138), new cjs.Rectangle(-68.5,-68.5,137,137), new cjs.Rectangle(-68,-68,136,136), new cjs.Rectangle(-67.5,-67.5,135,135), new cjs.Rectangle(-67,-67,134,134), new cjs.Rectangle(-66.5,-66.5,133,133), new cjs.Rectangle(-66,-66,132,132), new cjs.Rectangle(-65.5,-65.5,131,131), rect=new cjs.Rectangle(-65,-65,130,130), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.logo_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.logo_1_mc();
	this.instance.setTransform(0,0,1.455,1.455);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.57,scaleY:1.57},4).to({scaleX:1.46,scaleY:1.46},10).wait(36));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-97.5,-97.5,195,195);
p.frameBounds = [rect, new cjs.Rectangle(-99.3,-99.3,198.7,198.7), new cjs.Rectangle(-101.2,-101.2,202.5,202.5), new cjs.Rectangle(-103.1,-103.1,206.2,206.2), new cjs.Rectangle(-105,-105,210,210), new cjs.Rectangle(-104.2,-104.2,208.5,208.5), new cjs.Rectangle(-103.5,-103.5,207,207), new cjs.Rectangle(-102.7,-102.7,205.5,205.5), new cjs.Rectangle(-102,-102,204,204), new cjs.Rectangle(-101.2,-101.2,202.5,202.5), new cjs.Rectangle(-100.5,-100.5,201,201), new cjs.Rectangle(-99.7,-99.7,199.5,199.5), new cjs.Rectangle(-99,-99,198,198), new cjs.Rectangle(-98.2,-98.2,196.5,196.5), rect=new cjs.Rectangle(-97.5,-97.5,195,195), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.logo_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200.3,-40.4,400.8,80.9);
p.frameBounds = [rect];


(lib.logo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.logo_4_mc();
	this.instance.setTransform(20,-3.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.logo_5_mc();
	this.instance_1.setTransform(-34,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.logo_6_mc();
	this.instance_2.setTransform(-155,0);

	this.instance_3 = new lib.logo_6_mc();
	this.instance_3.setTransform(90,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// graph
	this.instance_4 = new lib.logo_7_mc();
	this.instance_4.setTransform(-240.1,0,0.353,0.353,0,0,0,-0.3,0);

	this.instance_5 = new lib.logo_7_mc();
	this.instance_5.setTransform(185,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,0,0,0.008)").s().p("EgjJAPnQjOAAiTiSQiTiTAAjOIAAvnQAAjOCTiTQCTiSDOAAMBGTAAAQDOAACTCSQCTCTAADOIAAPnQAADOiTCTQiTCSjOAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-275,-100,550,200);
p.frameBounds = [rect];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.13,scaleY:1.13},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.13,scaleY:1.13,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.free_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.free_games_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({y:-5},5).to({y:0},5).to({y:-5},5).to({y:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-40,-41,80,80), new cjs.Rectangle(-40,-42,80,80), new cjs.Rectangle(-40,-43,80,80), new cjs.Rectangle(-40,-44,80,80), new cjs.Rectangle(-40,-45,80,80), new cjs.Rectangle(-40,-44,80,80), new cjs.Rectangle(-40,-43,80,80), new cjs.Rectangle(-40,-42,80,80), new cjs.Rectangle(-40,-41,80,80), new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-40,-41,80,80), new cjs.Rectangle(-40,-42,80,80), new cjs.Rectangle(-40,-43,80,80), new cjs.Rectangle(-40,-44,80,80), new cjs.Rectangle(-40,-45,80,80), new cjs.Rectangle(-40,-44,80,80), new cjs.Rectangle(-40,-43,80,80), new cjs.Rectangle(-40,-42,80,80), new cjs.Rectangle(-40,-41,80,80), new cjs.Rectangle(-40,-40,80,80)];


(lib.forward_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.forward_1_mc();
	this.instance.setTransform(5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({scaleX:1.13,scaleY:1.13,x:15},5).to({scaleX:0.88,scaleY:0.88,x:-5},5).to({scaleX:1,scaleY:1,x:5},5).wait(1));

	// graph
	this.instance_1 = new lib.forward_2_mc();
	this.instance_1.setTransform(-1,-1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(55));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkIAAl0QAAl0EIkIQEHkGF0gBQF0ABEIEGQEHEIABF0QgBF0kHEIQkIEHl0ABQl0gBkHkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(55));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-101,-101,200,200);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.facebook_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.17,scaleY:1.17,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-70,-70,140,140)];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92},0).wait(1).to({scaleX:1,scaleY:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.banner_play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_play_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:0.83,scaleY:0.83,x:-5},10).to({x:5},10).to({scaleX:1,scaleY:1,x:0},10).wait(21));

	// bg
	this.instance_1 = new lib.banner_play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.banner_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_2_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUUMAAAgomIcHAAMAAAAomg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.banner_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_1_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUTMAAAgolIcHAAMAAAAolg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_6_mc();
	this.indicator_mc.setTransform(-130,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-35,300,70);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.instance = new lib.instruction_2_mc();
	this.instance.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.instruction_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.vitrin2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banana1();
	this.instance.setTransform(31.9,78.8,0.868,0.868,0,15.2,-164.8);

	this.instance_1 = new lib.banana1();
	this.instance_1.setTransform(-50.1,67.8,0.868,0.868);

	this.instance_2 = new lib.apple_1();
	this.instance_2.setTransform(-264.9,78,0.413,0.413);

	this.instance_3 = new lib.apple_1();
	this.instance_3.setTransform(-200.4,78,0.413,0.413);

	this.instance_4 = new lib.apple_1();
	this.instance_4.setTransform(-234.9,128.5,0.413,0.413);

	this.instance_5 = new lib.apple_1();
	this.instance_5.setTransform(-170.4,128.5,0.413,0.413);

	this.instance_6 = new lib.apple_1();
	this.instance_6.setTransform(-295.4,128.5,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 3
	this.instance_7 = new lib.bread1_1();
	this.instance_7.setTransform(189,-137.7,0.643,0.643,9.5);

	this.instance_8 = new lib.bread1_1();
	this.instance_8.setTransform(192.7,-102.2,0.643,0.643,9.5);

	this.instance_9 = new lib.bread1_1();
	this.instance_9.setTransform(312,-143.4,0.643,0.643,9.5);

	this.instance_10 = new lib.bread1_1();
	this.instance_10.setTransform(314.8,-102.2,0.643,0.643,9.5);

	this.instance_11 = new lib.brussel_1();
	this.instance_11.setTransform(320,177.7,0.707,0.707);

	this.instance_12 = new lib.brussel_1();
	this.instance_12.setTransform(189,177.7,0.707,0.707);

	this.instance_13 = new lib.banana_1();
	this.instance_13.setTransform(-40.3,117.4,0.496,0.496,0,3.5,-176.5);

	this.instance_14 = new lib.banana_1();
	this.instance_14.setTransform(-34,107.2,0.496,0.496,0,-6,174);

	this.instance_15 = new lib.banana_1();
	this.instance_15.setTransform(-57.3,128.6,0.496,0.496,0,24.7,-155.3);

	this.instance_16 = new lib.banana_1();
	this.instance_16.setTransform(-47.7,121.4,0.496,0.496,0,15.2,-164.8);

	this.instance_17 = new lib.banana_1();
	this.instance_17.setTransform(28.7,117.4,0.496,0.496,0,3.5,-176.5);

	this.instance_18 = new lib.banana_1();
	this.instance_18.setTransform(35,107.2,0.496,0.496,0,-6,174);

	this.instance_19 = new lib.banana_1();
	this.instance_19.setTransform(11.7,128.6,0.496,0.496,0,24.7,-155.3);

	this.instance_20 = new lib.banana_1();
	this.instance_20.setTransform(21.3,121.4,0.496,0.496,0,15.2,-164.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(1));

	// Слой 1
	this.instance_21 = new lib.vitrin2_img();
	this.instance_21.setTransform(-393.5,-286.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-393.5,-286.5,787,573);
p.frameBounds = [rect];


(lib.virus2_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_39 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(39).call(this.frame_39).wait(1));

	// Слой 2
	this.instance = new lib.v2();

	this.instance_1 = new lib.virus2_1_1();
	this.instance_1.setTransform(-175.8,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},9).to({state:[{t:this.instance}]},9).to({state:[{t:this.instance}]},6).to({state:[{t:this.instance_1}]},15).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleY:0.88,y:-8.6},9).to({scaleX:1.16,scaleY:1,x:-1.7,y:0},9).to({scaleX:1,x:-75.8},6).to({_off:true,x:-175.8},15).wait(1));

	// Слой 1
	this.instance_2 = new lib.v2();

	this.instance_3 = new lib.virus2_1_1();
	this.instance_3.setTransform(175.9,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_2}]},9).to({state:[{t:this.instance_2}]},9).to({state:[{t:this.instance_2}]},6).to({state:[{t:this.instance_3}]},15).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({scaleY:0.88,y:-8.6},9).to({scaleX:1.16,scaleY:1,x:-1.7,y:0},9).to({scaleX:1,x:117.3},6).to({_off:true,x:175.9},15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100.5,200,201);
p.frameBounds = [rect, new cjs.Rectangle(-100,-100.1,200,198.3), new cjs.Rectangle(-100,-99.7,200,195.7), new cjs.Rectangle(-100,-99.3,200,193), new cjs.Rectangle(-100,-98.9,200,190.3), new cjs.Rectangle(-100,-98.5,200,187.6), new cjs.Rectangle(-100,-98.1,200,184.9), new cjs.Rectangle(-100,-97.8,200,182.2), new cjs.Rectangle(-100,-97.4,200,179.6), new cjs.Rectangle(-100,-97,200,176.8), new cjs.Rectangle(-101.9,-97.4,203.5,179.5), new cjs.Rectangle(-103.8,-97.8,206.9,182.2), new cjs.Rectangle(-105.7,-98.1,210.4,184.9), new cjs.Rectangle(-107.6,-98.6,213.8,187.6), new cjs.Rectangle(-109.5,-98.9,217.2,190.3), new cjs.Rectangle(-111.4,-99.3,220.7,193), new cjs.Rectangle(-113.3,-99.7,224.1,195.7), new cjs.Rectangle(-115.2,-100.1,227.6,198.3), new cjs.Rectangle(-117.2,-100.5,231,201), new cjs.Rectangle(-127,-100.4,258,201), new cjs.Rectangle(-136.7,-100.4,285,201), new cjs.Rectangle(-146.4,-100.4,312,201), new cjs.Rectangle(-156.3,-100.4,339.1,201), new cjs.Rectangle(-166.1,-100.4,366,201), new cjs.Rectangle(-175.8,-100.5,393.1,201), new cjs.Rectangle(-182.5,-100.5,403.7,201), new cjs.Rectangle(-189.2,-100.5,414.3,201), new cjs.Rectangle(-195.8,-100.5,424.8,201), new cjs.Rectangle(-202.5,-100.5,435.4,201), new cjs.Rectangle(-209.2,-100.5,446,201), new cjs.Rectangle(-215.8,-100.5,456.6,201), new cjs.Rectangle(-222.5,-100.5,467.1,201), new cjs.Rectangle(-229.2,-100.5,477.7,201), new cjs.Rectangle(-235.8,-100.5,488.3,201), new cjs.Rectangle(-242.5,-100.5,498.8,201), new cjs.Rectangle(-249.2,-100.5,509.4,201), new cjs.Rectangle(-255.8,-100.5,520,201), new cjs.Rectangle(-262.5,-100.5,530.6,201), new cjs.Rectangle(-269.2,-100.5,541.2,201), new cjs.Rectangle(-275.8,-100.5,551.7,201)];


(lib.tiana_for_dressup = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// glasses
	this.glasses = new lib.tiana_glasses_all();
	this.glasses.setTransform(7.3,-344.6);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// respirator
	this.respirator = new lib.tiana_mask_all();
	this.respirator.setTransform(5.3,-303.6);

	this.timeline.addTween(cjs.Tween.get(this.respirator).wait(1));

	// body
	this.instance = new lib.fringle2();
	this.instance.setTransform(-75.2,-501.2,0.928,0.964);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// accessory
	this.accessory = new lib.tiana_accessory_all();
	this.accessory.setTransform(8.5,-133.3);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// body
	this.instance_1 = new lib.tiana_hand();
	this.instance_1.setTransform(-87.3,-136.7,1.205,1.205);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// dress
	this.dress = new lib.tiana_dress_all();
	this.dress.setTransform(54.7,-105.9);

	this.timeline.addTween(cjs.Tween.get(this.dress).wait(1));

	// body
	this.instance_2 = new lib.tiana_face2_img();
	this.instance_2.setTransform(-69.9,-448.7,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// body
	this.instance_3 = new lib.tiana_body();
	this.instance_3.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.3,-501.2,306.7,949.9);
p.frameBounds = [rect];


(lib.telega2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.telega_1();
	this.instance.setTransform(0.1,0,0.905,0.905);

	this.instance_1 = new lib.egg_1();
	this.instance_1.setTransform(-51.9,-47.5,0.414,0.414);

	this.instance_2 = new lib.cheese_1();
	this.instance_2.setTransform(-63.6,5.7,0.381,0.381,-2.7);

	this.instance_3 = new lib.water();
	this.instance_3.setTransform(43.3,6.1,0.429,0.429,17.2);

	this.instance_4 = new lib.water();
	this.instance_4.setTransform(-4.3,3,0.422,0.422,11.5);

	this.instance_5 = new lib.milk();
	this.instance_5.setTransform(40.5,-12.6,0.5,0.5,5.7);

	this.instance_6 = new lib.milk();
	this.instance_6.setTransform(5.5,-16.6,0.48,0.48,9);

	this.instance_7 = new lib.bread1_1();
	this.instance_7.setTransform(35.1,-15.8,0.736,0.736,-30.5);

	this.instance_8 = new lib.bread1_1();
	this.instance_8.setTransform(-20.1,-32.4,0.72,0.72,-45.2);

	this.instance_9 = new lib.banana1();
	this.instance_9.setTransform(21.7,5.5,0.868,0.868);

	this.instance_10 = new lib.apple_1();
	this.instance_10.setTransform(25.1,3.8,0.413,0.413);

	this.instance_11 = new lib.apple_1();
	this.instance_11.setTransform(-34.3,-4.6,0.413,0.413);

	this.instance_12 = new lib.apple_1();
	this.instance_12.setTransform(-98.8,-13.7,0.413,0.413);

	this.instance_13 = new lib.apple_1();
	this.instance_13.setTransform(-140.3,-20.6,0.413,0.413);

	this.instance_14 = new lib.apple_1();
	this.instance_14.setTransform(-65.3,-11.7,0.413,0.413);

	this.instance_15 = new lib.banana1();
	this.instance_15.setTransform(21.7,-17.1,0.868,0.868,0,15.2,-164.8);

	this.instance_16 = new lib.brussel_1();
	this.instance_16.setTransform(-97.8,-33.4,0.82,0.82);

	this.instance_17 = new lib.water();
	this.instance_17.setTransform(-50.6,-33.9,0.462,0.462,14);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-189.1,-174.1,378.3,348.3);
p.frameBounds = [rect];


(lib.subject_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_11();

	this.instance_1 = new lib.hero3_12();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect];


(lib.subject_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_7();

	this.instance_1 = new lib.hero3_8();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect];


(lib.subject_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_5();

	this.instance_1 = new lib.hero3_6();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect];


(lib.subject_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_5();

	this.instance_1 = new lib.hero1_6();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-979.9,-352,1927.8,1237);
p.frameBounds = [rect, rect];


(lib.subject_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_3();

	this.instance_1 = new lib.hero3_4();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect];


(lib.subject_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_3();

	this.instance_1 = new lib.hero1_4();
	this.instance_1.setTransform(-16,266.5,1,1,0,0,0,-16,266.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-979.9,-352,1927.8,1237);
p.frameBounds = [rect, rect];


(lib.subject_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_1();

	this.instance_1 = new lib.hero2_2();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect];


(lib.prev_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(133.3,0,0.889,0.889,0,0,180,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.next_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(-133.3,0,0.889,0.889,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346.5,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.mulan2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.blesk_anim();
	this.instance.setTransform(-39.9,98.3,1.305,1.305,0,0,0,0.5,0.5);

	this.instance_1 = new lib.blesk_anim();
	this.instance_1.setTransform(-59.8,64.4,1.305,1.305,0,0,0,0.5,0.5);

	this.instance_2 = new lib.blesk_anim();
	this.instance_2.setTransform(-39.9,14.4,1.305,1.305,0,0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 6
	this.instance_3 = new lib.vakcine_1();
	this.instance_3.setTransform(-48.4,59.5,0.666,0.666);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 5
	this.instance_4 = new lib.mulan_hand_img();
	this.instance_4.setTransform(-76.8,-135.5,1.13,1.13);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 3
	this.instance_5 = new lib.ariel_shoes1();
	this.instance_5.setTransform(99.2,353.8,1.1,1.1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 2
	this.instance_6 = new lib.mulan_clothes1_img();
	this.instance_6.setTransform(-112.6,-276,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// аксессуар
	this.instance_7 = new lib.mulan_fringe_img();
	this.instance_7.setTransform(-88.4,-464.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// harley_face.png
	this.instance_8 = new lib.mulan_face2_img();
	this.instance_8.setTransform(-71,-448.7,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 4
	this.instance_9 = new lib.mulan_body_img();
	this.instance_9.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// ariel_top1.png
	this.instance_10 = new lib.hair2();
	this.instance_10.setTransform(-74.1,-427.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.8,-464.8,312.7,920.9);
p.frameBounds = [rect];


(lib.mulan_for_dressup = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// dress
	this.dress = new lib.mulan_dress_all();
	this.dress.setTransform(54.7,-105.9);

	this.timeline.addTween(cjs.Tween.get(this.dress).wait(1));

	// glasses
	this.glasses = new lib.mulan_glasses_all();
	this.glasses.setTransform(7.3,-344.6);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// respirator
	this.respirator = new lib.mulan_mask_all();
	this.respirator.setTransform(4.3,-303.6);

	this.timeline.addTween(cjs.Tween.get(this.respirator).wait(1));

	// body
	this.instance = new lib.mulan_fringe_img();
	this.instance.setTransform(-88.4,-464.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.instance_1 = new lib.mulan_face2_img();
	this.instance_1.setTransform(-71,-448.7,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// body
	this.instance_2 = new lib.mulan_body_img();
	this.instance_2.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// body
	this.instance_3 = new lib.hair2();
	this.instance_3.setTransform(-74.1,-427.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.3,-464.8,306.7,913.5);
p.frameBounds = [rect];


(lib.monitor2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.heart1();
	this.instance.setTransform(-36.4,-156.7,0.204,0.204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.line();
	this.instance_1.setTransform(9.5,-136.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.monitor_img();
	this.instance_2.setTransform(-119.5,-193.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-207.9,-193.5,327.4,387);
p.frameBounds = [rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// decor
	this.explosion_3_comp = new lib.explosion_1_3_mc();
	this.explosion_3_comp.setTransform(220,100);
	this.explosion_3_comp._off = true;

	this.timeline.addTween(cjs.Tween.get(this.explosion_3_comp).wait(34).to({_off:false},0).wait(26));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(220,100,0.914,0.914);
	this.location_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(44).to({scaleX:0.57,scaleY:0.57},0).to({scaleX:1,scaleY:1,alpha:1},10).to({scaleX:0.91,scaleY:0.91},5).wait(1));

	// decor
	this.explosion_3_comp_1 = new lib.explosion_1_3_mc();
	this.explosion_3_comp_1.setTransform(0,-100);
	this.explosion_3_comp_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.explosion_3_comp_1).wait(24).to({_off:false},0).to({_off:true},35).wait(1));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(0,-100,0.914,0.914);
	this.location_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(34).to({scaleX:0.57,scaleY:0.57},0).to({scaleX:1,scaleY:1,alpha:1},10).to({scaleX:0.91,scaleY:0.91},5).wait(11));

	// decor
	this.explosion_3_comp_2 = new lib.explosion_1_3_mc();
	this.explosion_3_comp_2.setTransform(-220,100);
	this.explosion_3_comp_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.explosion_3_comp_2).wait(14).to({_off:false},0).wait(46));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-220,100,0.914,0.914);
	this.location_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(24).to({regX:0.1,scaleX:0.57,scaleY:0.57,x:-219.9},0).to({regX:0,scaleX:1,scaleY:1,x:-220,alpha:1},10).to({scaleX:0.91,scaleY:0.91},5).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-380,-260,760,520);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-395,-260,775,535), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-395,-275,775,550), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-395,-275,790,550), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-395,-260,790,535)];


(lib.indicator_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuqCLQg2ABgngmQglgmgBg2QABg0AlgnQAnglA2gBIdqAAQA1ABAmAlQAnAngBA0QABA2gnAmQgmAmg1gBg");
	mask.setTransform(109,14);

	// text
	this.output_numbers_comp = new lib.output_numbers_1_mc();
	this.output_numbers_comp.setTransform(110.1,-19.4,0.6,0.6,0,0,0,0.1,1);

	this.output_numbers_comp.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.output_numbers_comp).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_2_mc();

	this.indicator_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2,2,216,26);
p.frameBounds = [rect];


(lib.hero3_23_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// harley
	this.instance = new lib.mulan2();
	this.instance.setTransform(32.6,11.9,0.601,0.601);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// back_hairsalon1.png
	this.instance_1 = new lib.background_9_img();
	this.instance_1.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero3_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 2
	this.instance = new lib.forward_mc();
	this.instance.setTransform(-120.1,-5,0.5,0.5,0,0,0,-0.2,0);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:-0.3,regY:-0.1,scaleX:0.9,scaleY:0.9,x:-120.2,y:-5.1,alpha:1},9).to({regX:-0.1,regY:0.1,scaleX:0.7,scaleY:0.7,x:-120,y:-4.9},5).wait(1));

	// harley
	this.instance_1 = new lib.mulan2();
	this.instance_1.setTransform(32.6,11.9,0.601,0.601);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// back_hairsalon1.png
	this.instance_2 = new lib.background_9_img();
	this.instance_2.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero3_22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.eritrocit2();
	this.instance.setTransform(1.5,17.5,0.287,0.287,0,0,180);

	this.instance_1 = new lib.eritrocit2();
	this.instance_1.setTransform(-20,-118.8,0.287,0.287);

	this.instance_2 = new lib.eritrocit2();
	this.instance_2.setTransform(-135.4,52.8,0.287,0.287,0,0,180);

	this.instance_3 = new lib.eritrocit2();
	this.instance_3.setTransform(130,-48.2,0.287,0.287);

	this.instance_4 = new lib.eritrocit_1();
	this.instance_4.setTransform(-34.5,107.5,0.353,0.353,0,0,180);

	this.instance_5 = new lib.eritrocit_1();
	this.instance_5.setTransform(50,-84.4,0.353,0.353);

	this.instance_6 = new lib.eritrocit_1();
	this.instance_6.setTransform(-107,-41,0.353,0.353,0,0,180);

	this.instance_7 = new lib.eritrocit_1();
	this.instance_7.setTransform(101,76,0.353,0.353);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// back_hairsalon1.png
	this.instance_8 = new lib.background_11_img();
	this.instance_8.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero3_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_166 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(166).call(this.frame_166).wait(1));

	// virus2_1
	this.instance = new lib.virus2_1_1();
	this.instance.setTransform(-30,-68,0.29,0.29);

	this.instance_1 = new lib.virus2_4();
	this.instance_1.setTransform(-30,-68,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},9).wait(158));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},9).wait(158));

	// virus2_1
	this.instance_2 = new lib.virus2_1_1();
	this.instance_2.setTransform(72,-68,0.29,0.29);

	this.instance_3 = new lib.virus2_4();
	this.instance_3.setTransform(72,-68,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},72).wait(95));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},72).wait(95));

	// virus2_1
	this.instance_4 = new lib.virus2_1_1();
	this.instance_4.setTransform(-22.5,83.4,0.29,0.29);

	this.instance_5 = new lib.virus2_4();
	this.instance_5.setTransform(-22.5,83.4,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4}]}).to({state:[{t:this.instance_5}]},37).wait(130));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({_off:true},37).wait(130));

	// virus2_1
	this.instance_6 = new lib.virus2_1_1();
	this.instance_6.setTransform(79.5,83.4,0.29,0.29);

	this.instance_7 = new lib.virus2_4();
	this.instance_7.setTransform(79.5,83.4,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6}]}).to({state:[{t:this.instance_7}]},113).wait(54));
	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({_off:true},113).wait(54));

	// virus2_1
	this.instance_8 = new lib.virus2_1_1();
	this.instance_8.setTransform(-103,21.1,0.29,0.29);

	this.instance_9 = new lib.virus2_4();
	this.instance_9.setTransform(-103,21.1,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8}]}).to({state:[{t:this.instance_9}]},94).wait(73));
	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({_off:true},94).wait(73));

	// virus2_1
	this.instance_10 = new lib.virus2_1_1();
	this.instance_10.setTransform(-1,21.1,0.29,0.29);

	this.instance_11 = new lib.virus2_4();
	this.instance_11.setTransform(-1,21.1,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10}]}).to({state:[{t:this.instance_11}]},57).wait(110));
	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({_off:true},57).wait(110));

	// Слой 2
	this.instance_12 = new lib.eritrocit2();
	this.instance_12.setTransform(1.5,17.5,0.287,0.287,0,0,180);

	this.instance_13 = new lib.eritrocit2();
	this.instance_13.setTransform(-20,-118.8,0.287,0.287);

	this.instance_14 = new lib.eritrocit2();
	this.instance_14.setTransform(-135.4,52.8,0.287,0.287,0,0,180);

	this.instance_15 = new lib.eritrocit2();
	this.instance_15.setTransform(130,-48.2,0.287,0.287);

	this.instance_16 = new lib.eritrocit_1();
	this.instance_16.setTransform(-34.5,107.5,0.353,0.353,0,0,180);

	this.instance_17 = new lib.eritrocit_1();
	this.instance_17.setTransform(50,-84.4,0.353,0.353);

	this.instance_18 = new lib.eritrocit_1();
	this.instance_18.setTransform(-107,-41,0.353,0.353,0,0,180);

	this.instance_19 = new lib.eritrocit_1();
	this.instance_19.setTransform(101,76,0.353,0.353);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(167));

	// back_hairsalon1.png
	this.instance_20 = new lib.background_11_img();
	this.instance_20.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(167));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero3_20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_55 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(55).call(this.frame_55).wait(1));

	// Слой 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A7GbHQrPrPAAv4QAAv3LPrQQLPrPP3AAQP4AALPLPQLPLQAAP3QAAP4rPLPQrPLQv4AAQv3AArPrQg");
	mask.setTransform(-0.3,0.6);

	// Слой 4
	this.instance = new lib.pipetka_krupno();
	this.instance.setTransform(306.2,-203.7);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:177.2,y:-118.7},29).wait(10).to({x:306.2,y:-203.7},15).to({_off:true},1).wait(1));

	// Слой 11
	this.instance_1 = new lib.kapla5();
	this.instance_1.setTransform(290.4,-185.5,1.709,1.59,54.8);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:161.4,y:-100.5},29).to({x:53.4,y:-29.5},10).to({_off:true},1).wait(16));

	// Слой 12
	this.instance_2 = new lib.shamp_1();
	this.instance_2.setTransform(16,-12);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39).to({_off:false},0).to({scaleX:1.73,scaleY:1.73,x:10.3,y:-7,alpha:0.012},15).to({_off:true},1).wait(1));

	// virus2_1
	this.instance_3 = new lib.virus2_1_1();
	this.instance_3.setTransform(-30,-68,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(56));

	// virus2_1
	this.instance_4 = new lib.virus2_1_1();
	this.instance_4.setTransform(72,-68,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(56));

	// virus2_1
	this.instance_5 = new lib.virus2_1_1();
	this.instance_5.setTransform(-22.5,83.4,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(56));

	// virus2_1
	this.instance_6 = new lib.virus2_1_1();
	this.instance_6.setTransform(79.5,83.4,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(56));

	// virus2_1
	this.instance_7 = new lib.virus2_1_1();
	this.instance_7.setTransform(-103,21.1,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(56));

	// virus2_1
	this.instance_8 = new lib.virus2_1_1();
	this.instance_8.setTransform(-1,21.1,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(56));

	// Слой 2
	this.instance_9 = new lib.eritrocit2();
	this.instance_9.setTransform(1.5,17.5,0.287,0.287,0,0,180);

	this.instance_10 = new lib.eritrocit2();
	this.instance_10.setTransform(-20,-118.8,0.287,0.287);

	this.instance_11 = new lib.eritrocit2();
	this.instance_11.setTransform(-135.4,52.8,0.287,0.287,0,0,180);

	this.instance_12 = new lib.eritrocit2();
	this.instance_12.setTransform(130,-48.2,0.287,0.287);

	this.instance_13 = new lib.eritrocit_1();
	this.instance_13.setTransform(-34.5,107.5,0.353,0.353,0,0,180);

	this.instance_14 = new lib.eritrocit_1();
	this.instance_14.setTransform(50,-84.4,0.353,0.353);

	this.instance_15 = new lib.eritrocit_1();
	this.instance_15.setTransform(-107,-41,0.353,0.353,0,0,180);

	this.instance_16 = new lib.eritrocit_1();
	this.instance_16.setTransform(101,76,0.353,0.353);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(56));

	// back_hairsalon1.png
	this.instance_17 = new lib.background_11_img();
	this.instance_17.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(56));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero3_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// petri3
	this.instance = new lib.petri3_1();
	this.instance.setTransform(-152,34.6,0.397,0.273,-28.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 8
	this.instance_1 = new lib.apparat2();
	this.instance_1.setTransform(-10.1,-97.5,1,1,53.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// probirki1
	this.instance_2 = new lib.probirki1_1();
	this.instance_2.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// microskop1
	this.instance_3 = new lib.microskop1();
	this.instance_3.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// back_hairsalon1.png
	this.instance_4 = new lib.background_10_img();
	this.instance_4.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero3_18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// petri3
	this.instance = new lib.petri3_1();
	this.instance.setTransform(-152,34.6,0.397,0.273,-28.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(30));

	// Слой 8
	this.instance_1 = new lib.apparat2();
	this.instance_1.setTransform(196.9,-81.5,1,1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({y:-226.5},9).to({rotation:53.5},9).to({x:-10.1,y:-97.5},11).wait(1));

	// probirki1
	this.instance_2 = new lib.probirki1_1();
	this.instance_2.setTransform(233.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(30));

	// microskop1
	this.instance_3 = new lib.microskop1();
	this.instance_3.setTransform(-182,13.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(30));

	// back_hairsalon1.png
	this.instance_4 = new lib.background_10_img();
	this.instance_4.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-600,-312.3,1200,612.3), new cjs.Rectangle(-600,-328.4,1200,628.4), new cjs.Rectangle(-600,-344.5,1200,644.6), new cjs.Rectangle(-600,-360.6,1200,660.7), new cjs.Rectangle(-600,-376.8,1200,676.9), new cjs.Rectangle(-600,-379.5,1200,679.6), new cjs.Rectangle(-600,-380.8,1200,680.9), new cjs.Rectangle(-600,-380.5,1200,680.6), new cjs.Rectangle(-600,-378.5,1200,678.6), new cjs.Rectangle(-600,-375,1200,675.1), new cjs.Rectangle(-600,-369.8,1200,669.8), new cjs.Rectangle(-600,-363.2,1200,663.3), new cjs.Rectangle(-600,-355,1200,655.1), new cjs.Rectangle(-600,-345.9,1200,646), new cjs.Rectangle(-600,-334.1,1200,634.2), new cjs.Rectangle(-600,-322.4,1200,622.5), new cjs.Rectangle(-600,-310.7,1200,610.7), rect=new cjs.Rectangle(-600,-300,1200,600), rect, rect, rect, rect, rect, rect, rect];


(lib.hero3_16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// virus2
	this.instance = new lib.virus2_1_1();
	this.instance.setTransform(-30,-68,0.29,0.29);

	this.instance_1 = new lib.virus2_1_1();
	this.instance_1.setTransform(72,-68,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// virus2
	this.instance_2 = new lib.virus2_1_1();
	this.instance_2.setTransform(-22.5,83.4,0.29,0.29);

	this.instance_3 = new lib.virus2_1_1();
	this.instance_3.setTransform(79.5,83.4,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// virus2
	this.instance_4 = new lib.virus2_1_1();
	this.instance_4.setTransform(-103,21.1,0.29,0.29);

	this.instance_5 = new lib.virus2_1_1();
	this.instance_5.setTransform(-1,21.1,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Слой 2
	this.instance_6 = new lib.eritrocit2();
	this.instance_6.setTransform(1.5,17.5,0.287,0.287,0,0,180);

	this.instance_7 = new lib.eritrocit2();
	this.instance_7.setTransform(-20,-118.8,0.287,0.287);

	this.instance_8 = new lib.eritrocit2();
	this.instance_8.setTransform(-135.4,52.8,0.287,0.287,0,0,180);

	this.instance_9 = new lib.eritrocit2();
	this.instance_9.setTransform(130,-48.2,0.287,0.287);

	this.instance_10 = new lib.eritrocit_1();
	this.instance_10.setTransform(-34.5,107.5,0.353,0.353,0,0,180);

	this.instance_11 = new lib.eritrocit_1();
	this.instance_11.setTransform(50,-84.4,0.353,0.353);

	this.instance_12 = new lib.eritrocit_1();
	this.instance_12.setTransform(-107,-41,0.353,0.353,0,0,180);

	this.instance_13 = new lib.eritrocit_1();
	this.instance_13.setTransform(101,76,0.353,0.353);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// back_hairsalon1.png
	this.instance_14 = new lib.background_11_img();
	this.instance_14.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect];


(lib.hero3_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_139 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(139).call(this.frame_139).wait(1));

	// virus2
	this.instance = new lib.virus2_1_1();
	this.instance.setTransform(21,-68,0.29,0.29);

	this.instance_1 = new lib.virus2_2();
	this.instance_1.setTransform(21,-68,0.29,0.29);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},35).wait(105));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},35).wait(105));

	// virus2
	this.instance_2 = new lib.virus2_1_1();
	this.instance_2.setTransform(89,75.1,0.29,0.29);

	this.instance_3 = new lib.virus2_2();
	this.instance_3.setTransform(28.5,83.4,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_2}]},35).to({state:[{t:this.instance_3}]},45).wait(60));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(35).to({_off:true,x:28.5,y:83.4},45).wait(60));

	// virus2
	this.instance_4 = new lib.virus2_1_1();
	this.instance_4.setTransform(-105.4,38.5,0.29,0.29);

	this.instance_5 = new lib.virus2_2();
	this.instance_5.setTransform(-52,21.1,0.29,0.29);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4}]}).to({state:[{t:this.instance_4}]},35).to({state:[{t:this.instance_5}]},90).wait(15));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(35).to({_off:true,x:-52,y:21.1},90).wait(15));

	// Слой 2
	this.instance_6 = new lib.eritrocit2();
	this.instance_6.setTransform(1.5,17.5,0.287,0.287,0,0,180);

	this.instance_7 = new lib.eritrocit2();
	this.instance_7.setTransform(-20,-118.8,0.287,0.287);

	this.instance_8 = new lib.eritrocit2();
	this.instance_8.setTransform(-135.4,52.8,0.287,0.287,0,0,180);

	this.instance_9 = new lib.eritrocit2();
	this.instance_9.setTransform(130,-48.2,0.287,0.287);

	this.instance_10 = new lib.eritrocit_1();
	this.instance_10.setTransform(-34.5,107.5,0.353,0.353,0,0,180);

	this.instance_11 = new lib.eritrocit_1();
	this.instance_11.setTransform(50,-84.4,0.353,0.353);

	this.instance_12 = new lib.eritrocit_1();
	this.instance_12.setTransform(-107,-41,0.353,0.353,0,0,180);

	this.instance_13 = new lib.eritrocit_1();
	this.instance_13.setTransform(101,76,0.353,0.353);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(140));

	// back_hairsalon1.png
	this.instance_14 = new lib.background_11_img();
	this.instance_14.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(140));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero3_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_79 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(79).call(this.frame_79).wait(1));

	// Слой 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A7GbHQrPrPAAv4QAAv3LPrQQLPrPP3AAQP4AALPLPQLPLQAAP3QAAP4rPLPQrPLQv4AAQv3AArPrQg");
	mask.setTransform(-0.3,0.6);

	// Слой 4
	this.instance = new lib.pipetka_krupno();
	this.instance.setTransform(306.2,-203.7);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:134.2,y:-81.7},30).wait(23).to({x:306.2,y:-203.7},25).to({_off:true},1).wait(1));

	// virus2
	this.instance_1 = new lib.virus2_1();
	this.instance_1.setTransform(302,-163.2,0.29,0.29);

	this.instance_2 = new lib.virus2_1_1();
	this.instance_2.setTransform(21,-68,0.29,0.29);

	this.instance_1.mask = this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_1}]},30).to({state:[{t:this.instance_1}]},7).to({state:[{t:this.instance_1}]},8).to({state:[{t:this.instance_1}]},8).to({state:[{t:this.instance_2}]},13).wait(14));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:130,y:-41.2},30).to({x:101,y:-22.3},7).to({x:55,y:-1.3},8).to({x:-43,y:13},8).to({_off:true,x:21,y:-68},13).wait(14));

	// virus2
	this.instance_3 = new lib.virus2_1();
	this.instance_3.setTransform(253.5,-137.7,0.29,0.29);

	this.instance_4 = new lib.virus2_1_1();
	this.instance_4.setTransform(89,75.1,0.29,0.29);

	this.instance_3.mask = this.instance_4.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3}]}).to({state:[{t:this.instance_3}]},30).to({state:[{t:this.instance_3}]},7).to({state:[{t:this.instance_3}]},8).to({state:[{t:this.instance_3}]},8).to({state:[{t:this.instance_4}]},13).wait(14));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:81.5,y:-15.7},30).to({x:29,y:9.8},7).to({x:21,y:100},8).wait(8).to({_off:true,x:89,y:75.1},13).wait(14));

	// virus2
	this.instance_5 = new lib.virus2_1();
	this.instance_5.setTransform(253.5,-196,0.29,0.29);

	this.instance_6 = new lib.virus2_1_1();
	this.instance_6.setTransform(-105.4,38.5,0.29,0.29);

	this.instance_5.mask = this.instance_6.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5}]}).to({state:[{t:this.instance_5}]},30).to({state:[{t:this.instance_5}]},7).to({state:[{t:this.instance_5}]},8).to({state:[{t:this.instance_5}]},8).to({state:[{t:this.instance_6}]},13).wait(14));
	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:81.5,y:-74},30).to({x:62.5,y:-55},7).to({x:1.5,y:-8},8).to({x:-98.5,y:-48.5},8).to({_off:true,x:-105.4,y:38.5},13).wait(14));

	// Слой 2
	this.instance_7 = new lib.eritrocit2();
	this.instance_7.setTransform(1.5,17.5,0.287,0.287,0,0,180);

	this.instance_8 = new lib.eritrocit2();
	this.instance_8.setTransform(-20,-118.8,0.287,0.287);

	this.instance_9 = new lib.eritrocit2();
	this.instance_9.setTransform(-135.4,52.8,0.287,0.287,0,0,180);

	this.instance_10 = new lib.eritrocit2();
	this.instance_10.setTransform(130,-48.2,0.287,0.287);

	this.instance_11 = new lib.eritrocit_1();
	this.instance_11.setTransform(-34.5,107.5,0.353,0.353,0,0,180);

	this.instance_12 = new lib.eritrocit_1();
	this.instance_12.setTransform(50,-84.4,0.353,0.353);

	this.instance_13 = new lib.eritrocit_1();
	this.instance_13.setTransform(-107,-41,0.353,0.353,0,0,180);

	this.instance_14 = new lib.eritrocit_1();
	this.instance_14.setTransform(101,76,0.353,0.353);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(80));

	// back_hairsalon1.png
	this.instance_15 = new lib.background_11_img();
	this.instance_15.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero3_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// Слой 3
	this.instance = new lib.background_0_mc();
	this.instance.setTransform(-400,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.012},19).to({_off:true},1).wait(80));

	// Слой 2
	this.instance_1 = new lib.eritrocit2();
	this.instance_1.setTransform(1.5,17.5,0.287,0.287,0,0,180);

	this.instance_2 = new lib.eritrocit2();
	this.instance_2.setTransform(-20,-118.8,0.287,0.287);

	this.instance_3 = new lib.eritrocit2();
	this.instance_3.setTransform(-135.4,52.8,0.287,0.287,0,0,180);

	this.instance_4 = new lib.eritrocit2();
	this.instance_4.setTransform(130,-48.2,0.287,0.287);

	this.instance_5 = new lib.eritrocit_1();
	this.instance_5.setTransform(-34.5,107.5,0.353,0.353,0,0,180);

	this.instance_6 = new lib.eritrocit_1();
	this.instance_6.setTransform(50,-84.4,0.353,0.353);

	this.instance_7 = new lib.eritrocit_1();
	this.instance_7.setTransform(-107,-41,0.353,0.353,0,0,180);

	this.instance_8 = new lib.eritrocit_1();
	this.instance_8.setTransform(101,76,0.353,0.353);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(100));

	// back_hairsalon1.png
	this.instance_9 = new lib.background_11_img();
	this.instance_9.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero2_20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// Слой 12 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_10 = new cjs.Graphics().p("Egr4AZnMAAAgxzIBuAAIAAhaMBWDAAAMAAAAzNUgtbgAngqWAAng");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(10).to({graphics:mask_graphics_10,x:-161.8,y:-71.9}).wait(50));

	// gradusnik2
	this.instance = new lib.gradusnik1_1();
	this.instance.setTransform(-105.9,59.6,0.933,0.933,8.4);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(19).to({_off:false},0).to({alpha:1},12).wait(29));

	// gradusnik2
	this.instance_1 = new lib.gradusnik2_1();
	this.instance_1.setTransform(53.1,192,0.78,0.78,62);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.93,scaleY:0.93,rotation:8.4,x:-76.9,y:-53},10).to({rotation:8.4,x:-105.9,y:59.6},9).to({_off:true},12).wait(29));

	// pacet_whis_ice
	this.instance_2 = new lib.pacet_whis_ice();
	this.instance_2.setTransform(105.2,179.5,0.441,0.618,0,-78.7,101.4,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(60));

	// podnos1.png
	this.instance_3 = new lib.podnos1_img();
	this.instance_3.setTransform(-105.1,178.6,0.661,0.661);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(60));

	// shpric
	this.instance_4 = new lib.shpric2_1();
	this.instance_4.setTransform(-14.9,178.7,1.129,1.129,-24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(60));

	// telegka.png
	this.instance_5 = new lib.telegka();
	this.instance_5.setTransform(-100.1,197.5,1.211,1.211);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(60));

	// harley
	this.instance_6 = new lib.tiana2();
	this.instance_6.setTransform(107.6,171.8,0.864,0.864);

	this.instance_7 = new lib.tiana3();
	this.instance_7.setTransform(107.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6}]}).to({state:[{t:this.instance_7}]},47).wait(13));

	// Слой 9
	this.instance_8 = new lib.patient2();
	this.instance_8.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(60));

	// Слой 4
	this.instance_9 = new lib.patient1();
	this.instance_9.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(60));

	// Слой 2
	this.instance_10 = new lib.table_1();
	this.instance_10.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(60));

	// Слой 6
	this.instance_11 = new lib.ivl();
	this.instance_11.setTransform(-62.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(60));

	// Слой 7
	this.instance_12 = new lib.monitor2();
	this.instance_12.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(60));

	// Слой 8
	this.instance_13 = new lib.tumba();
	this.instance_13.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(60));

	// Слой 5
	this.instance_14 = new lib.rentgen1_1();
	this.instance_14.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(60));

	// back_hairsalon1.png
	this.instance_15 = new lib.background_7_img();
	this.instance_15.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero2_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.gradusnik2_1();
	this.instance.setTransform(53.1,192,0.78,0.78,62);

	this.instance_1 = new lib.pacet_whis_ice();
	this.instance_1.setTransform(105.2,179.5,0.441,0.618,0,-78.7,101.4,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// podnos1.png
	this.instance_2 = new lib.podnos1_img();
	this.instance_2.setTransform(-105.1,178.6,0.661,0.661);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// shpric
	this.instance_3 = new lib.shpric2_1();
	this.instance_3.setTransform(-14.9,178.7,1.129,1.129,-24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// telegka.png
	this.instance_4 = new lib.telegka();
	this.instance_4.setTransform(-100.1,197.5,1.211,1.211);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// harley
	this.instance_5 = new lib.tiana2();
	this.instance_5.setTransform(107.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 9
	this.instance_6 = new lib.patient2();
	this.instance_6.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 4
	this.instance_7 = new lib.patient1();
	this.instance_7.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 2
	this.instance_8 = new lib.table_1();
	this.instance_8.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 6
	this.instance_9 = new lib.ivl();
	this.instance_9.setTransform(-62.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 7
	this.instance_10 = new lib.monitor2();
	this.instance_10.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 8
	this.instance_11 = new lib.tumba();
	this.instance_11.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 5
	this.instance_12 = new lib.rentgen1_1();
	this.instance_12.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// back_hairsalon1.png
	this.instance_13 = new lib.background_7_img();
	this.instance_13.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect];


(lib.hero2_18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_69 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(69).call(this.frame_69).wait(1));

	// Слой 10
	this.instance = new lib.gradusnik2_1();
	this.instance.setTransform(53.1,192,0.78,0.78,62);

	this.instance_1 = new lib.pacet_whis_ice();
	this.instance_1.setTransform(105.2,179.5,0.441,0.618,0,-78.7,101.4,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(70));

	// podnos1.png
	this.instance_2 = new lib.podnos1_img();
	this.instance_2.setTransform(-105.1,178.6,0.661,0.661);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(70));

	// shpric
	this.instance_3 = new lib.shpric2_1();
	this.instance_3.setTransform(-14.9,178.7,1.129,1.129,-24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(70));

	// telegka.png
	this.instance_4 = new lib.telegka();
	this.instance_4.setTransform(-100.1,197.5,1.211,1.211);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(70));

	// harley
	this.instance_5 = new lib.tiana2();
	this.instance_5.setTransform(107.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(70));

	// Слой 3
	this.instance_6 = new lib.patient_mask();
	this.instance_6.setTransform(-170.3,56);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(12).to({_off:false},0).to({alpha:1},6).wait(40).to({alpha:0.012},6).to({_off:true},1).wait(5));

	// Слой 9
	this.instance_7 = new lib.patient2();
	this.instance_7.setTransform(11,63);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(21).to({_off:false},0).to({alpha:1},37).wait(12));

	// Слой 4
	this.instance_8 = new lib.patient1();
	this.instance_8.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(70));

	// Слой 2
	this.instance_9 = new lib.table_1();
	this.instance_9.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(70));

	// Слой 6
	this.instance_10 = new lib.ivl();
	this.instance_10.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({x:-62.9},12).wait(58));

	// Слой 7
	this.instance_11 = new lib.monitor2();
	this.instance_11.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(70));

	// Слой 8
	this.instance_12 = new lib.tumba();
	this.instance_12.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(70));

	// Слой 5
	this.instance_13 = new lib.rentgen1_1();
	this.instance_13.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(70));

	// back_hairsalon1.png
	this.instance_14 = new lib.background_7_img();
	this.instance_14.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(70));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero2_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.gradusnik2_1();
	this.instance.setTransform(53.1,192,0.78,0.78,62);

	this.instance_1 = new lib.pacet_whis_ice();
	this.instance_1.setTransform(105.2,179.5,0.441,0.618,0,-78.7,101.4,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// podnos1.png
	this.instance_2 = new lib.podnos1_img();
	this.instance_2.setTransform(-105.1,178.6,0.661,0.661);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// shpric
	this.instance_3 = new lib.shpric2_1();
	this.instance_3.setTransform(-14.9,178.7,1.129,1.129,-24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// telegka.png
	this.instance_4 = new lib.telegka();
	this.instance_4.setTransform(-100.1,197.5,1.211,1.211);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// harley
	this.instance_5 = new lib.tiana2();
	this.instance_5.setTransform(107.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 4
	this.instance_6 = new lib.patient1();
	this.instance_6.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 2
	this.instance_7 = new lib.table_1();
	this.instance_7.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 6
	this.instance_8 = new lib.ivl();
	this.instance_8.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 7
	this.instance_9 = new lib.monitor2();
	this.instance_9.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 8
	this.instance_10 = new lib.tumba();
	this.instance_10.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 5
	this.instance_11 = new lib.rentgen1_1();
	this.instance_11.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// back_hairsalon1.png
	this.instance_12 = new lib.background_7_img();
	this.instance_12.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect];


(lib.hero2_16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_38 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(38).call(this.frame_38).wait(1));

	// Слой 10
	this.instance = new lib.gradusnik2_1();
	this.instance.setTransform(53.1,192,0.78,0.78,62);

	this.instance_1 = new lib.pacet_whis_ice();
	this.instance_1.setTransform(105.2,179.5,0.441,0.618,0,-78.7,101.4,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(39));

	// podnos1.png
	this.instance_2 = new lib.podnos1_img();
	this.instance_2.setTransform(-105.1,178.6,0.661,0.661);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39));

	// shpric
	this.instance_3 = new lib.shpric_1();
	this.instance_3.setTransform(2.3,179.7,1.129,1.129,-24.7);

	this.instance_4 = new lib.shpric2_1();
	this.instance_4.setTransform(-44.7,60.8,0.769,0.769,-66.2);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:0.77,scaleY:0.77,rotation:-66.2,x:-10.7,y:-14.2},8).to({x:-44.7,y:60.8},10).to({_off:true},7).wait(14));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(18).to({_off:false},7).to({scaleX:0.9,scaleY:0.9,x:-0.7,y:-0.2},7).to({scaleX:1.13,scaleY:1.13,rotation:-24.7,x:-14.9,y:178.7},6).wait(1));

	// telegka.png
	this.instance_5 = new lib.telegka();
	this.instance_5.setTransform(-100.1,197.5,1.211,1.211);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(39));

	// harley
	this.instance_6 = new lib.tiana2();
	this.instance_6.setTransform(107.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(39));

	// Слой 4
	this.instance_7 = new lib.patient1();
	this.instance_7.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(39));

	// Слой 2
	this.instance_8 = new lib.table_1();
	this.instance_8.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(39));

	// Слой 6
	this.instance_9 = new lib.ivl();
	this.instance_9.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(39));

	// Слой 7
	this.instance_10 = new lib.monitor2();
	this.instance_10.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(39));

	// Слой 8
	this.instance_11 = new lib.tumba();
	this.instance_11.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(39));

	// Слой 5
	this.instance_12 = new lib.rentgen1_1();
	this.instance_12.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(39));

	// back_hairsalon1.png
	this.instance_13 = new lib.background_7_img();
	this.instance_13.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(39));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero2_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.gradusnik2_1();
	this.instance.setTransform(53.1,192,0.78,0.78,62);

	this.instance_1 = new lib.pacet_whis_ice();
	this.instance_1.setTransform(105.2,179.5,0.441,0.618,0,-78.7,101.4,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// podnos1.png
	this.instance_2 = new lib.podnos1_img();
	this.instance_2.setTransform(-105.1,178.6,0.661,0.661);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// shpric
	this.instance_3 = new lib.shpric_1();
	this.instance_3.setTransform(2.3,179.7,1.129,1.129,-24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// telegka.png
	this.instance_4 = new lib.telegka();
	this.instance_4.setTransform(-100.1,197.5,1.211,1.211);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// harley
	this.instance_5 = new lib.tiana2();
	this.instance_5.setTransform(107.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 4
	this.instance_6 = new lib.patient1();
	this.instance_6.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 2
	this.instance_7 = new lib.table_1();
	this.instance_7.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 6
	this.instance_8 = new lib.ivl();
	this.instance_8.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 7
	this.instance_9 = new lib.monitor2();
	this.instance_9.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 8
	this.instance_10 = new lib.tumba();
	this.instance_10.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 5
	this.instance_11 = new lib.rentgen1_1();
	this.instance_11.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// back_hairsalon1.png
	this.instance_12 = new lib.background_7_img();
	this.instance_12.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect];


(lib.hero2_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_16 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(16).call(this.frame_16).wait(1));

	// Слой 9 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("Egr4AZnMAAAgxzIBuAAIAAhaMBWDAAAMAAAAzNUgtbgAngqWAAng");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:-161.8,y:-71.9}).wait(5).to({graphics:null,x:0,y:0}).wait(12));

	// Слой 10
	this.instance = new lib.gradusnik2_1();
	this.instance.setTransform(-127.5,57);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-90.5,y:-16},5).to({scaleX:0.78,scaleY:0.78,rotation:62,x:53.1,y:192},11).wait(1));

	// Слой 3
	this.instance_1 = new lib.pacet_whis_ice();
	this.instance_1.setTransform(105.2,179.5,0.441,0.618,0,-78.7,101.4,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(17));

	// Слой 11
	this.instance_2 = new lib.telegka_1();
	this.instance_2.setTransform(21,300.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(17));

	// harley
	this.instance_3 = new lib.tiana2();
	this.instance_3.setTransform(107.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(17));

	// Слой 4
	this.instance_4 = new lib.patient1();
	this.instance_4.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(17));

	// Слой 2
	this.instance_5 = new lib.table_1();
	this.instance_5.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(17));

	// Слой 6
	this.instance_6 = new lib.ivl();
	this.instance_6.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(17));

	// Слой 7
	this.instance_7 = new lib.monitor2();
	this.instance_7.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(17));

	// Слой 8
	this.instance_8 = new lib.tumba();
	this.instance_8.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(17));

	// Слой 5
	this.instance_9 = new lib.rentgen1_1();
	this.instance_9.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(17));

	// back_hairsalon1.png
	this.instance_10 = new lib.background_7_img();
	this.instance_10.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(17));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero2_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.pacet_whis_ice();
	this.instance.setTransform(105.2,179.5,0.441,0.618,0,-78.7,101.4,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 9 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Egr4AZnMAAAgxzIBuAAIAAhaMBWDAAAMAAAAzNUgtbgAngqWAAng");
	mask.setTransform(-161.8,-71.9);

	// Слой 10
	this.instance_1 = new lib.gradusnik2_1();
	this.instance_1.setTransform(-127.5,57);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 11
	this.instance_2 = new lib.telegka_1();
	this.instance_2.setTransform(21,300.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// harley
	this.instance_3 = new lib.tiana2();
	this.instance_3.setTransform(107.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 4
	this.instance_4 = new lib.patient1();
	this.instance_4.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 2
	this.instance_5 = new lib.table_1();
	this.instance_5.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 6
	this.instance_6 = new lib.ivl();
	this.instance_6.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 7
	this.instance_7 = new lib.monitor2();
	this.instance_7.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 8
	this.instance_8 = new lib.tumba();
	this.instance_8.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 5
	this.instance_9 = new lib.rentgen1_1();
	this.instance_9.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// back_hairsalon1.png
	this.instance_10 = new lib.background_7_img();
	this.instance_10.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect];


(lib.hero2_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_20 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(20).call(this.frame_20).wait(1));

	// Слой 3
	this.instance = new lib.pacet_whis_ice();
	this.instance.setTransform(-312.8,46.7,0.86,0.86,0,-127.4,52.6,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewX:-111.6,skewY:68.4,x:-152.8,y:19.8},11).to({scaleX:0.44,scaleY:0.62,skewX:-78.7,skewY:101.4,x:105.2,y:179.5},9).wait(1));

	// Слой 9 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Egr4AZnMAAAgxzIBuAAIAAhaMBWDAAAMAAAAzNUgtbgAngqWAAng");
	mask.setTransform(-161.8,-71.9);

	// Слой 10
	this.instance_1 = new lib.gradusnik2_1();
	this.instance_1.setTransform(-127.5,57);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(21));

	// Слой 11
	this.instance_2 = new lib.telegka_1();
	this.instance_2.setTransform(21,300.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(21));

	// harley
	this.instance_3 = new lib.tiana2();
	this.instance_3.setTransform(107.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(21));

	// Слой 4
	this.instance_4 = new lib.patient1();
	this.instance_4.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(21));

	// Слой 2
	this.instance_5 = new lib.table_1();
	this.instance_5.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(21));

	// Слой 6
	this.instance_6 = new lib.ivl();
	this.instance_6.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(21));

	// Слой 7
	this.instance_7 = new lib.monitor2();
	this.instance_7.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(21));

	// Слой 8
	this.instance_8 = new lib.tumba();
	this.instance_8.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(21));

	// Слой 5
	this.instance_9 = new lib.rentgen1_1();
	this.instance_9.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(21));

	// back_hairsalon1.png
	this.instance_10 = new lib.background_7_img();
	this.instance_10.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero2_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.pacet_whis_ice();
	this.instance.setTransform(-312.8,46.7,0.86,0.86,0,-127.4,52.6,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 9 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Egr4AZnMAAAgxzIBuAAIAAhaMBWDAAAMAAAAzNUgtbgAngqWAAng");
	mask.setTransform(-161.8,-71.9);

	// Слой 10
	this.instance_1 = new lib.gradusnik2_1();
	this.instance_1.setTransform(-127.5,57);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 11
	this.instance_2 = new lib.telegka_1();
	this.instance_2.setTransform(21,300.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// harley
	this.instance_3 = new lib.tiana2();
	this.instance_3.setTransform(107.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 4
	this.instance_4 = new lib.patient1();
	this.instance_4.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 2
	this.instance_5 = new lib.table_1();
	this.instance_5.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 6
	this.instance_6 = new lib.ivl();
	this.instance_6.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 7
	this.instance_7 = new lib.monitor2();
	this.instance_7.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 8
	this.instance_8 = new lib.tumba();
	this.instance_8.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 5
	this.instance_9 = new lib.rentgen1_1();
	this.instance_9.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// back_hairsalon1.png
	this.instance_10 = new lib.background_7_img();
	this.instance_10.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect];


(lib.hero2_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_28 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(1));

	// Слой 3
	this.instance = new lib.pacet_whis_ice();
	this.instance.setTransform(-312.8,46.7,0.86,0.86,0,-127.4,52.6,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29));

	// Слой 9 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Egr4AZnMAAAgxzIBuAAIAAhaMBWDAAAMAAAAzNUgtbgAngqWAAng");
	mask.setTransform(-161.8,-71.9);

	// Слой 10
	this.instance_1 = new lib.gradusnik2_1();
	this.instance_1.setTransform(-127.5,57);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(29));

	// Слой 11
	this.instance_2 = new lib.telegka_1();
	this.instance_2.setTransform(564.8,300.8);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15).to({_off:false},0).to({x:21,alpha:1},13).wait(1));

	// harley
	this.instance_3 = new lib.tiana2();
	this.instance_3.setTransform(215.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:651.4,alpha:0.012},13).to({_off:true},1).wait(1).to({_off:false},0).to({x:107.6,alpha:1},13).wait(1));

	// Слой 4
	this.instance_4 = new lib.patient1();
	this.instance_4.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(29));

	// Слой 2
	this.instance_5 = new lib.table_1();
	this.instance_5.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(29));

	// Слой 6
	this.instance_6 = new lib.ivl();
	this.instance_6.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(29));

	// Слой 7
	this.instance_7 = new lib.monitor2();
	this.instance_7.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(29));

	// Слой 8
	this.instance_8 = new lib.tumba();
	this.instance_8.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(29));

	// Слой 5
	this.instance_9 = new lib.rentgen1_1();
	this.instance_9.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(29));

	// back_hairsalon1.png
	this.instance_10 = new lib.background_7_img();
	this.instance_10.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(29));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect=new cjs.Rectangle(-600,-300,1200,866), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-600,-300,1221,866), new cjs.Rectangle(-600,-300,1254.6,866), new cjs.Rectangle(-600,-300,1288.1,866), new cjs.Rectangle(-600,-300,1321.6,866), new cjs.Rectangle(-600,-300,1355.1,866), new cjs.Rectangle(-600,-300,1388.7,865.9), new cjs.Rectangle(-600,-300,1200,629.5), new cjs.Rectangle(-600,-300,1388.7,865.9), new cjs.Rectangle(-600,-300,1346.8,866), new cjs.Rectangle(-600,-300,1305,866), new cjs.Rectangle(-600,-300,1263.1,866), new cjs.Rectangle(-600,-300,1221.3,866), rect=new cjs.Rectangle(-600,-300,1200,866), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-600,-300,1200,865.9)];


(lib.hero2_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.pacet_whis_ice();
	this.instance.setTransform(-312.8,46.7,0.86,0.86,0,-127.4,52.6,40.6,40.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 9 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Egr4AZnMAAAgxzIBuAAIAAhaMBWDAAAMAAAAzNUgtbgAngqWAAng");
	mask.setTransform(-161.8,-71.9);

	// Слой 10
	this.instance_1 = new lib.gradusnik2_1();
	this.instance_1.setTransform(-127.5,57);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// harley
	this.instance_2 = new lib.tiana2();
	this.instance_2.setTransform(215.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 4
	this.instance_3 = new lib.patient1();
	this.instance_3.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 2
	this.instance_4 = new lib.table_1();
	this.instance_4.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 6
	this.instance_5 = new lib.ivl();
	this.instance_5.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 7
	this.instance_6 = new lib.monitor2();
	this.instance_6.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 8
	this.instance_7 = new lib.tumba();
	this.instance_7.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 5
	this.instance_8 = new lib.rentgen1_1();
	this.instance_8.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// back_hairsalon1.png
	this.instance_9 = new lib.background_7_img();
	this.instance_9.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect];


(lib.hero2_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Слой 3
	this.instance = new lib.pacet_whis_ice();
	this.instance.setTransform(-309.8,-96.4,0.789,0.789,0,-80.1,99.9,40.7,40.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:40.6,regY:40.8,scaleX:0.86,scaleY:0.86,skewX:-49.6,skewY:130.4,x:-229.9,y:-145.2},13).to({regY:40.9,skewX:-127.4,skewY:52.6,x:-312.8,y:46.7},16).wait(1));

	// Слой 9 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Egr4AZnMAAAgxzIBuAAIAAhaMBWDAAAMAAAAzNUgtbgAngqWAAng");
	mask.setTransform(-161.8,-71.9);

	// Слой 10
	this.instance_1 = new lib.gradusnik2_1();
	this.instance_1.setTransform(-127.5,57);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(30));

	// harley
	this.instance_2 = new lib.tiana2();
	this.instance_2.setTransform(215.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(30));

	// Слой 4
	this.instance_3 = new lib.patient1();
	this.instance_3.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(30));

	// Слой 2
	this.instance_4 = new lib.table_1();
	this.instance_4.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(30));

	// Слой 6
	this.instance_5 = new lib.ivl();
	this.instance_5.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(30));

	// Слой 7
	this.instance_6 = new lib.monitor2();
	this.instance_6.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(30));

	// Слой 8
	this.instance_7 = new lib.tumba();
	this.instance_7.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(30));

	// Слой 5
	this.instance_8 = new lib.rentgen1_1();
	this.instance_8.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(30));

	// back_hairsalon1.png
	this.instance_9 = new lib.background_7_img();
	this.instance_9.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero2_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 9 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Egr4AZnMAAAgxzIBuAAIAAhaMBWDAAAMAAAAzNUgtbgAngqWAAng");
	mask.setTransform(-161.8,-71.9);

	// Слой 10
	this.instance = new lib.gradusnik2_1();
	this.instance.setTransform(-127.5,57);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// harley
	this.instance_1 = new lib.tiana2();
	this.instance_1.setTransform(215.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 4
	this.instance_2 = new lib.patient1();
	this.instance_2.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 2
	this.instance_3 = new lib.table_1();
	this.instance_3.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 6
	this.instance_4 = new lib.ivl();
	this.instance_4.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 7
	this.instance_5 = new lib.monitor2();
	this.instance_5.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 8
	this.instance_6 = new lib.pacet_whis_ice();
	this.instance_6.setTransform(-309.8,-96.4,0.789,0.789,0,-80.1,99.9,40.7,40.9);

	this.instance_7 = new lib.tumba();
	this.instance_7.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// Слой 5
	this.instance_8 = new lib.rentgen1_1();
	this.instance_8.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// back_hairsalon1.png
	this.instance_9 = new lib.background_7_img();
	this.instance_9.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect];


(lib.hero2_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_44 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(44).call(this.frame_44).wait(1));

	// Слой 9 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Egr4AZnMAAAgxzIBuAAIAAhaMBWDAAAMAAAAzNUgtbgAngqWAAng");
	mask.setTransform(-161.8,-71.9);

	// Слой 10
	this.instance = new lib.gradusnik2_1();
	this.instance.setTransform(-127.5,57);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(32).to({_off:false},0).to({alpha:1},11).wait(2));

	// Слой 3
	this.instance_1 = new lib.gradusnik_1();
	this.instance_1.setTransform(-267,-66.4,0.36,0.36,87.6);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.4,scaleY:0.4,rotation:20.4,x:-104.1,y:-111.4},13).to({rotation:26.9,x:-127.4,y:56.6},14).wait(16).to({_off:true},1).wait(1));

	// harley
	this.instance_2 = new lib.tiana2();
	this.instance_2.setTransform(215.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(45));

	// Слой 4
	this.instance_3 = new lib.patient1();
	this.instance_3.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(45));

	// Слой 2
	this.instance_4 = new lib.table_1();
	this.instance_4.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(45));

	// Слой 6
	this.instance_5 = new lib.ivl();
	this.instance_5.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(45));

	// Слой 7
	this.instance_6 = new lib.monitor2();
	this.instance_6.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(45));

	// Слой 8
	this.instance_7 = new lib.pacet_whis_ice();
	this.instance_7.setTransform(-309.8,-96.4,0.789,0.789,0,-80.1,99.9,40.7,40.9);

	this.instance_8 = new lib.tumba();
	this.instance_8.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(45));

	// Слой 5
	this.instance_9 = new lib.rentgen1_1();
	this.instance_9.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(45));

	// back_hairsalon1.png
	this.instance_10 = new lib.background_7_img();
	this.instance_10.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(45));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero2_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// harley
	this.instance = new lib.tiana2();
	this.instance.setTransform(215.6,171.8,0.864,0.864);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.patient1();
	this.instance_1.setTransform(11,63);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.table_1();
	this.instance_2.setTransform(15,195);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.ivl();
	this.instance_3.setTransform(-17.9,51,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 7
	this.instance_4 = new lib.monitor2();
	this.instance_4.setTransform(-120.9,33.8,0.849,0.849);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 8
	this.instance_5 = new lib.gradusnik_1();
	this.instance_5.setTransform(-267,-66.4,0.36,0.36,87.6);

	this.instance_6 = new lib.pacet_whis_ice();
	this.instance_6.setTransform(-309.8,-96.4,0.789,0.789,0,-80.1,99.9,40.7,40.9);

	this.instance_7 = new lib.tumba();
	this.instance_7.setTransform(-394.9,-106.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(1));

	// Слой 5
	this.instance_8 = new lib.rentgen1_1();
	this.instance_8.setTransform(73,-184.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// back_hairsalon1.png
	this.instance_9 = new lib.background_7_img();
	this.instance_9.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect];


(lib.hero1_40 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_209 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(209).call(this.frame_209).wait(1));

	// Слой 2
	this.instance = new lib.telega2();
	this.instance.setTransform(84.2,224.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-893.4},46).to({_off:true},1).wait(163));

	// Слой 8
	this.instance_1 = new lib.check_1();
	this.instance_1.setTransform(100.3,136.3,1.056,1.056,147.7);

	this.instance_2 = new lib.shopping_bag_1();
	this.instance_2.setTransform(780.1,328.3,1.352,1.352);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:-877.3},46).to({_off:true},1).wait(163));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(48).to({_off:false},0).to({x:142.3},36).wait(18).to({x:28.3,y:546.2},23).to({_off:true},1).wait(84));

	// Слой 3
	this.instance_3 = new lib.elsa3();
	this.instance_3.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:-718.2},46).to({_off:true},1).wait(1).to({_off:false,scaleX:1.3,scaleY:1.3,x:839.3,y:449.1},0).to({x:201.5},36).wait(41).to({x:823.3},34).to({scaleX:0.6,scaleY:0.6,x:141.5,y:155.2},1).wait(4).to({x:710.6,alpha:0.012},45).wait(1));

	// Слой 9
	this.instance_4 = new lib.kassa();
	this.instance_4.setTransform(-16.6,38);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({_off:true},47).wait(163));

	// back2.png
	this.instance_5 = new lib.background_3_mc();

	this.instance_6 = new lib.background_3_img();
	this.instance_6.setTransform(600,-300,1,1,0,0,180);

	this.instance_7 = new lib.shopping_bag_1();
	this.instance_7.setTransform(-3.6,96.3,0.216,0.216);

	this.instance_8 = new lib.background_2_img();
	this.instance_8.setTransform(600,-300,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5}]}).to({state:[{t:this.instance_6}]},47).to({state:[{t:this.instance_8},{t:this.instance_7}]},113).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-615,-300,1215,826.8), new cjs.Rectangle(-636.2,-300,1236.3,826.8), new cjs.Rectangle(-657.5,-300,1257.5,826.8), new cjs.Rectangle(-678.7,-300,1278.8,826.8), new cjs.Rectangle(-700,-300,1300,826.8), new cjs.Rectangle(-721.2,-300,1321.3,826.8), new cjs.Rectangle(-742.5,-300,1342.5,826.8), new cjs.Rectangle(-763.7,-300,1363.8,826.8), new cjs.Rectangle(-785,-300,1385,826.8), new cjs.Rectangle(-806.2,-300,1406.3,826.8), new cjs.Rectangle(-827.5,-300,1427.5,826.8), new cjs.Rectangle(-848.7,-300,1448.8,826.8), new cjs.Rectangle(-870,-300,1470,826.8), new cjs.Rectangle(-891.2,-300,1491.3,826.8), new cjs.Rectangle(-912.5,-300,1512.5,826.8), new cjs.Rectangle(-933.8,-300,1533.8,826.8), new cjs.Rectangle(-955,-300,1555.1,826.8), new cjs.Rectangle(-976.3,-300,1576.3,826.8), new cjs.Rectangle(-997.5,-300,1597.6,826.8), new cjs.Rectangle(-1018.8,-300,1618.8,826.8), new cjs.Rectangle(-1040,-300,1640.1,826.8), new cjs.Rectangle(-1061.3,-300,1661.3,826.8), new cjs.Rectangle(-1082.5,-300,1682.6,826.8), new cjs.Rectangle(-600,-300,1200,600), new cjs.Rectangle(-600,-300,1679.9,1484.6), new cjs.Rectangle(-600,-300,1662.1,1484.6), new cjs.Rectangle(-600,-300,1644.4,1484.6), new cjs.Rectangle(-600,-300,1626.7,1484.6), new cjs.Rectangle(-600,-300,1609,1484.6), new cjs.Rectangle(-600,-300,1591.2,1484.6), new cjs.Rectangle(-600,-300,1573.5,1484.6), new cjs.Rectangle(-600,-300,1555.8,1484.6), new cjs.Rectangle(-600,-300,1538.1,1484.6), new cjs.Rectangle(-600,-300,1520.4,1484.6), new cjs.Rectangle(-600,-300,1502.7,1484.6), new cjs.Rectangle(-600,-300,1484.9,1484.6), new cjs.Rectangle(-600,-300,1467.2,1484.6), new cjs.Rectangle(-600,-300,1449.5,1484.6), new cjs.Rectangle(-600,-300,1431.8,1484.6), new cjs.Rectangle(-600,-300,1414.1,1484.6), new cjs.Rectangle(-600,-300,1396.4,1484.6), new cjs.Rectangle(-600,-300,1378.6,1484.6), new cjs.Rectangle(-600,-300,1360.9,1484.6), new cjs.Rectangle(-600,-300,1343.2,1484.6), new cjs.Rectangle(-600,-300,1325.5,1484.6), new cjs.Rectangle(-600,-300,1307.8,1484.6), new cjs.Rectangle(-600,-300,1290.1,1484.6), new cjs.Rectangle(-600,-300,1272.3,1484.6), new cjs.Rectangle(-600,-300,1254.6,1484.6), new cjs.Rectangle(-600,-300,1236.9,1484.6), new cjs.Rectangle(-600,-300,1219.2,1484.6), new cjs.Rectangle(-600,-300,1201.5,1484.6), rect=new cjs.Rectangle(-600,-300,1200,1484.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-600,-300,1206.6,1484.6), new cjs.Rectangle(-600,-300,1224.9,1484.6), new cjs.Rectangle(-600,-300,1243.2,1484.6), new cjs.Rectangle(-600,-300,1261.5,1484.6), new cjs.Rectangle(-600,-300,1279.8,1484.6), new cjs.Rectangle(-600,-300,1298,1484.6), new cjs.Rectangle(-600,-300,1316.3,1484.6), new cjs.Rectangle(-600,-300,1334.6,1484.6), new cjs.Rectangle(-600,-300,1352.9,1484.6), new cjs.Rectangle(-600,-300,1371.2,1484.6), new cjs.Rectangle(-600,-300,1389.5,1484.6), new cjs.Rectangle(-600,-300,1407.8,1484.6), new cjs.Rectangle(-600,-300,1426,1484.6), new cjs.Rectangle(-600,-300,1444.3,1484.6), new cjs.Rectangle(-600,-300,1462.6,1484.6), new cjs.Rectangle(-600,-300,1480.9,1484.6), new cjs.Rectangle(-600,-300,1499.2,1484.6), new cjs.Rectangle(-600,-300,1517.5,1484.6), new cjs.Rectangle(-600,-300,1535.8,1484.6), new cjs.Rectangle(-600,-300,1554.1,1484.6), new cjs.Rectangle(-600,-300,1572.3,1484.6), new cjs.Rectangle(-600,-300,1590.6,1484.6), new cjs.Rectangle(-600,-300,1608.9,1484.6), new cjs.Rectangle(-600,-300,1627.2,1484.6), new cjs.Rectangle(-600,-300,1645.5,1484.6), new cjs.Rectangle(-600,-300,1663.8,1484.6), new cjs.Rectangle(-600,-300,1200,793.4), rect=new cjs.Rectangle(-600,-300,1200,793.3), rect, rect, new cjs.Rectangle(-600,-300,1200,793.4), rect=new cjs.Rectangle(-600,-300,1200,793.3), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-600,-300,1206.1,793.3), new cjs.Rectangle(-600,-300,1218.8,793.3), new cjs.Rectangle(-600,-300,1231.4,793.3), new cjs.Rectangle(-600,-300,1244.1,793.3), new cjs.Rectangle(-600,-300,1256.7,793.3), new cjs.Rectangle(-600,-300,1269.4,793.3), new cjs.Rectangle(-600,-300,1282,793.3), new cjs.Rectangle(-600,-300,1294.7,793.3), new cjs.Rectangle(-600,-300,1307.3,793.3), new cjs.Rectangle(-600,-300,1320,793.3), new cjs.Rectangle(-600,-300,1332.6,793.3), new cjs.Rectangle(-600,-300,1345.2,793.3), new cjs.Rectangle(-600,-300,1357.9,793.3), new cjs.Rectangle(-600,-300,1370.5,793.3), new cjs.Rectangle(-600,-300,1383.2,793.3), new cjs.Rectangle(-600,-300,1395.8,793.3), new cjs.Rectangle(-600,-300,1408.5,793.3), new cjs.Rectangle(-600,-300,1421.2,793.4)];


(lib.hero1_39 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.telega2();
	this.instance.setTransform(84.2,224.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 8
	this.instance_1 = new lib.check_1();
	this.instance_1.setTransform(100.3,136.3,1.056,1.056,147.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 9
	this.instance_3 = new lib.kassa();
	this.instance_3.setTransform(-16.6,38);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// back2.png
	this.instance_4 = new lib.background_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect];


(lib.hero1_38 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_69 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(69).call(this.frame_69).wait(1));

	// Слой 4
	this.instance = new lib.dollar_1();
	this.instance.setTransform(208.3,78.3,0.64,0.64,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,rotation:-42.4,x:42.4,y:-45.6},9).to({scaleX:0.6,scaleY:0.6,rotation:-74.7,x:-131.6,y:38.2,alpha:0.012},10).to({_off:true},1).wait(50));

	// Слой 5
	this.instance_1 = new lib.dollar_1();
	this.instance_1.setTransform(208.3,78.3,0.64,0.64,-30);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(8).to({_off:false},0).to({scaleX:1,scaleY:1,rotation:-42.4,x:42.4,y:-45.6},9).to({scaleX:0.6,scaleY:0.6,rotation:-74.7,x:-131.6,y:38.2,alpha:0.012},10).to({_off:true},1).wait(42));

	// Слой 6
	this.instance_2 = new lib.dollar_1();
	this.instance_2.setTransform(208.3,78.3,0.64,0.64,-30);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(17).to({_off:false},0).to({scaleX:1,scaleY:1,rotation:-42.4,x:42.4,y:-45.6},9).to({scaleX:0.6,scaleY:0.6,rotation:-74.7,x:-131.6,y:38.2,alpha:0.012},10).to({_off:true},1).wait(33));

	// Слой 2
	this.instance_3 = new lib.telega2();
	this.instance_3.setTransform(84.2,224.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(70));

	// Слой 8
	this.instance_4 = new lib.check_1();
	this.instance_4.setTransform(76.3,-131.6,1.056,1.056,13);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(61).to({_off:false},0).to({rotation:147.7,x:100.3,y:136.3},8).wait(1));

	// Слой 3
	this.instance_5 = new lib.elsa3();
	this.instance_5.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(70));

	// Слой 9
	this.instance_6 = new lib.kassa();
	this.instance_6.setTransform(-16.6,38);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(70));

	// Слой 7
	this.instance_7 = new lib.check_1();
	this.instance_7.setTransform(52.4,-23.6);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(37).to({_off:false},0).to({y:-85.6},19).to({scaleX:1.06,scaleY:1.06,rotation:13,x:76.3,y:-131.6},5).to({_off:true},1).wait(8));

	// back2.png
	this.instance_8 = new lib.background_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(70));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_37 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.telega2();
	this.instance.setTransform(84.2,224.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.elsa3();
	this.instance_1.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 9
	this.instance_2 = new lib.kassa();
	this.instance_2.setTransform(-16.6,38);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// back2.png
	this.instance_3 = new lib.background_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect];


(lib.hero1_36_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.z2_8();
	this.instance.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega2();
	this.instance_1.setTransform(84.2,224.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.vitrina1_1();
	this.instance_3.setTransform(0.4,-47.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// back2.png
	this.instance_4 = new lib.background_3_mc();
	this.instance_4.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect];


(lib.hero1_36 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_81 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(81).call(this.frame_81).wait(1));

	// Слой 4
	this.instance = new lib.z2_8();
	this.instance.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.19,scaleY:0.19,rotation:31.2,x:253.8,y:104.3,alpha:0.012},12).to({_off:true},1).wait(69));

	// Слой 2
	this.instance_1 = new lib.telega2();
	this.instance_1.setTransform(84.2,224.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(82));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(82));

	// Слой 9
	this.instance_3 = new lib.kassa();
	this.instance_3.setTransform(-1200,38);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(12).to({_off:false},0).to({x:-16.6},68).wait(2));

	// Слой 8
	this.instance_4 = new lib.vitrina1_1();
	this.instance_4.setTransform(0.4,-47.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(12).to({x:1200},68).to({_off:true},1).wait(1));

	// back2.png
	this.instance_5 = new lib.background_3_mc();
	this.instance_5.setTransform(-1198,0);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(12).to({_off:false},0).to({x:0},68).wait(2));

	// back2.png
	this.instance_6 = new lib.background_3_mc();
	this.instance_6.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(12).to({x:1200},68).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-1798,-300,2398,826.8), new cjs.Rectangle(-1780.4,-300,2398.1,826.8), new cjs.Rectangle(-1762.7,-300,2398.1,826.8), new cjs.Rectangle(-1745.1,-300,2398.1,826.8), new cjs.Rectangle(-1727.5,-300,2398.2,826.8), new cjs.Rectangle(-1709.9,-300,2398.2,826.8), new cjs.Rectangle(-1692.3,-300,2398.2,826.8), new cjs.Rectangle(-1674.7,-300,2398.2,826.8), new cjs.Rectangle(-1657,-300,2398.3,826.8), new cjs.Rectangle(-1639.4,-300,2398.3,826.8), new cjs.Rectangle(-1621.8,-300,2398.3,826.8), new cjs.Rectangle(-1604.2,-300,2398.3,826.8), new cjs.Rectangle(-1586.6,-300,2398.4,826.8), new cjs.Rectangle(-1568.9,-300,2398.4,826.8), new cjs.Rectangle(-1551.3,-300,2398.4,826.8), new cjs.Rectangle(-1533.7,-300,2398.5,826.8), new cjs.Rectangle(-1516.1,-300,2398.5,826.8), new cjs.Rectangle(-1498.5,-300,2398.5,826.8), new cjs.Rectangle(-1480.9,-300,2398.6,826.8), new cjs.Rectangle(-1463.2,-300,2398.6,826.8), new cjs.Rectangle(-1445.6,-300,2398.6,826.8), new cjs.Rectangle(-1428,-300,2398.7,826.8), new cjs.Rectangle(-1410.4,-300,2398.7,826.8), new cjs.Rectangle(-1392.8,-300,2398.7,826.8), new cjs.Rectangle(-1375.2,-300,2398.7,826.8), new cjs.Rectangle(-1357.5,-300,2398.7,826.8), new cjs.Rectangle(-1339.9,-300,2398.8,826.8), new cjs.Rectangle(-1322.3,-300,2398.8,826.8), new cjs.Rectangle(-1304.7,-300,2398.8,826.8), new cjs.Rectangle(-1287.1,-300,2398.9,826.8), new cjs.Rectangle(-1269.4,-300,2398.9,826.8), new cjs.Rectangle(-1251.8,-300,2398.9,826.8), new cjs.Rectangle(-1234.2,-300,2399,826.8), new cjs.Rectangle(-1216.6,-300,2399,826.8), new cjs.Rectangle(-1199,-300,2399,826.8), new cjs.Rectangle(-1181.4,-300,2399.1,826.8), new cjs.Rectangle(-1163.7,-300,2399.1,826.8), new cjs.Rectangle(-1146.1,-300,2399.1,826.8), new cjs.Rectangle(-1128.5,-300,2399.1,826.8), new cjs.Rectangle(-1110.9,-300,2399.2,826.8), new cjs.Rectangle(-1093.3,-300,2399.2,826.8), new cjs.Rectangle(-1075.7,-300,2399.2,826.8), new cjs.Rectangle(-1058,-300,2399.2,826.8), new cjs.Rectangle(-1040.4,-300,2399.3,826.8), new cjs.Rectangle(-1022.8,-300,2399.3,826.8), new cjs.Rectangle(-1005.2,-300,2399.3,826.8), new cjs.Rectangle(-987.6,-300,2399.4,826.8), new cjs.Rectangle(-969.9,-300,2399.4,826.8), new cjs.Rectangle(-952.3,-300,2399.4,826.8), new cjs.Rectangle(-934.7,-300,2399.5,826.8), new cjs.Rectangle(-917.1,-300,2399.5,826.8), new cjs.Rectangle(-899.5,-300,2399.5,826.8), new cjs.Rectangle(-881.9,-300,2399.6,826.8), new cjs.Rectangle(-864.2,-300,2399.6,826.8), new cjs.Rectangle(-846.6,-300,2399.6,826.8), new cjs.Rectangle(-829,-300,2399.6,826.8), new cjs.Rectangle(-811.4,-300,2399.7,826.8), new cjs.Rectangle(-793.8,-300,2399.7,826.8), new cjs.Rectangle(-776.2,-300,2399.7,826.8), new cjs.Rectangle(-758.5,-300,2399.8,826.8), new cjs.Rectangle(-740.9,-300,2399.8,826.8), new cjs.Rectangle(-723.3,-300,2399.8,826.8), new cjs.Rectangle(-705.7,-300,2399.8,826.8), new cjs.Rectangle(-688.1,-300,2399.9,826.8), new cjs.Rectangle(-670.4,-300,2399.9,826.8), new cjs.Rectangle(-652.8,-300,2399.9,826.8), new cjs.Rectangle(-635.2,-300,2400,826.8), new cjs.Rectangle(-617.6,-300,2400,826.8), new cjs.Rectangle(-600,-300,2400,826.8), new cjs.Rectangle(-600,-300,1200,826.8)];


(lib.hero1_35 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_24 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(24).call(this.frame_24).wait(1));

	// Слой 4
	this.instance = new lib.z2_7();
	this.instance.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.instance_1 = new lib.z2_8();
	this.instance_1.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},24).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},24).wait(1));

	// Слой 2
	this.instance_2 = new lib.telega_1();
	this.instance_2.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(25));

	// Слой 3
	this.instance_3 = new lib.elsa3();
	this.instance_3.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(25));

	// Слой 5
	this.instance_4 = new lib.egg_1();
	this.instance_4.setTransform(145.2,13.5,0.324,0.324);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({scaleX:0.41,scaleY:0.41,x:67.6,y:29.5},11).to({x:32.3,y:176.6},13).wait(1));

	// water
	this.instance_5 = new lib.cheese_1();
	this.instance_5.setTransform(20.6,229.8,0.381,0.381,-2.7);

	this.instance_6 = new lib.water();
	this.instance_6.setTransform(127.5,230.2,0.429,0.429,17.2);

	this.instance_7 = new lib.water();
	this.instance_7.setTransform(79.9,227.1,0.422,0.422,11.5);

	this.instance_8 = new lib.milk();
	this.instance_8.setTransform(124.7,211.5,0.5,0.5,5.7);

	this.instance_9 = new lib.milk();
	this.instance_9.setTransform(89.7,207.5,0.48,0.48,9);

	this.instance_10 = new lib.bread1_1();
	this.instance_10.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_11 = new lib.bread1_1();
	this.instance_11.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_12 = new lib.banana1();
	this.instance_12.setTransform(105.9,229.6,0.868,0.868);

	this.instance_13 = new lib.apple_1();
	this.instance_13.setTransform(109.3,227.9,0.413,0.413);

	this.instance_14 = new lib.apple_1();
	this.instance_14.setTransform(49.9,219.5,0.413,0.413);

	this.instance_15 = new lib.apple_1();
	this.instance_15.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_16 = new lib.apple_1();
	this.instance_16.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_17 = new lib.apple_1();
	this.instance_17.setTransform(18.9,212.4,0.413,0.413);

	this.instance_18 = new lib.banana1();
	this.instance_18.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.instance_19 = new lib.brussel_1();
	this.instance_19.setTransform(-13.6,190.7,0.82,0.82);

	this.instance_20 = new lib.water();
	this.instance_20.setTransform(33.6,190.2,0.462,0.462,14);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(25));

	// Слой 8
	this.instance_21 = new lib.water();
	this.instance_21.setTransform(-189.2,-229.8,0.324,0.324);

	this.instance_22 = new lib.water();
	this.instance_22.setTransform(-221.6,-229.8,0.324,0.324);

	this.instance_23 = new lib.water();
	this.instance_23.setTransform(-254,-229.8,0.324,0.324);

	this.instance_24 = new lib.water();
	this.instance_24.setTransform(-286.3,-229.8,0.324,0.324);

	this.instance_25 = new lib.water();
	this.instance_25.setTransform(-156.9,-229.8,0.324,0.324);

	this.instance_26 = new lib.vitrin1_img();
	this.instance_26.setTransform(-481.3,-198.7,0.995,0.995);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21}]}).wait(25));

	// back2.png
	this.instance_27 = new lib.background_3_mc();
	this.instance_27.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_34 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.z2_7();
	this.instance.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// water
	this.instance_3 = new lib.cheese_1();
	this.instance_3.setTransform(20.6,229.8,0.381,0.381,-2.7);

	this.instance_4 = new lib.water();
	this.instance_4.setTransform(127.5,230.2,0.429,0.429,17.2);

	this.instance_5 = new lib.water();
	this.instance_5.setTransform(79.9,227.1,0.422,0.422,11.5);

	this.instance_6 = new lib.milk();
	this.instance_6.setTransform(124.7,211.5,0.5,0.5,5.7);

	this.instance_7 = new lib.milk();
	this.instance_7.setTransform(89.7,207.5,0.48,0.48,9);

	this.instance_8 = new lib.bread1_1();
	this.instance_8.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_9 = new lib.bread1_1();
	this.instance_9.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_10 = new lib.banana1();
	this.instance_10.setTransform(105.9,229.6,0.868,0.868);

	this.instance_11 = new lib.apple_1();
	this.instance_11.setTransform(109.3,227.9,0.413,0.413);

	this.instance_12 = new lib.apple_1();
	this.instance_12.setTransform(49.9,219.5,0.413,0.413);

	this.instance_13 = new lib.apple_1();
	this.instance_13.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_14 = new lib.apple_1();
	this.instance_14.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_15 = new lib.apple_1();
	this.instance_15.setTransform(18.9,212.4,0.413,0.413);

	this.instance_16 = new lib.banana1();
	this.instance_16.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.instance_17 = new lib.brussel_1();
	this.instance_17.setTransform(-13.6,190.7,0.82,0.82);

	this.instance_18 = new lib.water();
	this.instance_18.setTransform(33.6,190.2,0.462,0.462,14);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 8
	this.instance_19 = new lib.water();
	this.instance_19.setTransform(-189.2,-229.8,0.324,0.324);

	this.instance_20 = new lib.water();
	this.instance_20.setTransform(-221.6,-229.8,0.324,0.324);

	this.instance_21 = new lib.water();
	this.instance_21.setTransform(-254,-229.8,0.324,0.324);

	this.instance_22 = new lib.water();
	this.instance_22.setTransform(-286.3,-229.8,0.324,0.324);

	this.instance_23 = new lib.water();
	this.instance_23.setTransform(-156.9,-229.8,0.324,0.324);

	this.instance_24 = new lib.egg_1();
	this.instance_24.setTransform(145.2,13.5,0.324,0.324);

	this.instance_25 = new lib.vitrin1_img();
	this.instance_25.setTransform(-481.3,-198.7,0.995,0.995);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19}]}).wait(1));

	// back2.png
	this.instance_26 = new lib.background_3_mc();
	this.instance_26.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect];


(lib.hero1_33 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_18 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(18).call(this.frame_18).wait(1));

	// Слой 4
	this.instance = new lib.z2_6();
	this.instance.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.instance_1 = new lib.z2_7();
	this.instance_1.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},18).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},18).wait(1));

	// Слой 2
	this.instance_2 = new lib.telega_1();
	this.instance_2.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(19));

	// Слой 3
	this.instance_3 = new lib.elsa3();
	this.instance_3.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19));

	// Слой 5
	this.instance_4 = new lib.cheese_1();
	this.instance_4.setTransform(62.6,17,0.381,0.381,-2.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:2.6,y:-3},9).to({x:20.6,y:229.8},9).wait(1));

	// water
	this.instance_5 = new lib.water();
	this.instance_5.setTransform(127.5,230.2,0.429,0.429,17.2);

	this.instance_6 = new lib.water();
	this.instance_6.setTransform(79.9,227.1,0.422,0.422,11.5);

	this.instance_7 = new lib.milk();
	this.instance_7.setTransform(124.7,211.5,0.5,0.5,5.7);

	this.instance_8 = new lib.milk();
	this.instance_8.setTransform(89.7,207.5,0.48,0.48,9);

	this.instance_9 = new lib.bread1_1();
	this.instance_9.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_10 = new lib.bread1_1();
	this.instance_10.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_11 = new lib.banana1();
	this.instance_11.setTransform(105.9,229.6,0.868,0.868);

	this.instance_12 = new lib.apple_1();
	this.instance_12.setTransform(109.3,227.9,0.413,0.413);

	this.instance_13 = new lib.apple_1();
	this.instance_13.setTransform(49.9,219.5,0.413,0.413);

	this.instance_14 = new lib.apple_1();
	this.instance_14.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_15 = new lib.apple_1();
	this.instance_15.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_16 = new lib.apple_1();
	this.instance_16.setTransform(18.9,212.4,0.413,0.413);

	this.instance_17 = new lib.banana1();
	this.instance_17.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.instance_18 = new lib.brussel_1();
	this.instance_18.setTransform(-13.6,190.7,0.82,0.82);

	this.instance_19 = new lib.water();
	this.instance_19.setTransform(33.6,190.2,0.462,0.462,14);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(19));

	// Слой 8
	this.instance_20 = new lib.water();
	this.instance_20.setTransform(-189.2,-229.8,0.324,0.324);

	this.instance_21 = new lib.water();
	this.instance_21.setTransform(-221.6,-229.8,0.324,0.324);

	this.instance_22 = new lib.water();
	this.instance_22.setTransform(-254,-229.8,0.324,0.324);

	this.instance_23 = new lib.water();
	this.instance_23.setTransform(-286.3,-229.8,0.324,0.324);

	this.instance_24 = new lib.water();
	this.instance_24.setTransform(-156.9,-229.8,0.324,0.324);

	this.instance_25 = new lib.egg_1();
	this.instance_25.setTransform(145.2,13.5,0.324,0.324);

	this.instance_26 = new lib.vitrin1_img();
	this.instance_26.setTransform(-481.3,-198.7,0.995,0.995);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20}]}).wait(19));

	// back2.png
	this.instance_27 = new lib.background_3_mc();
	this.instance_27.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(19));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_32 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.z2_6();
	this.instance.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// water
	this.instance_3 = new lib.water();
	this.instance_3.setTransform(127.5,230.2,0.429,0.429,17.2);

	this.instance_4 = new lib.water();
	this.instance_4.setTransform(79.9,227.1,0.422,0.422,11.5);

	this.instance_5 = new lib.milk();
	this.instance_5.setTransform(124.7,211.5,0.5,0.5,5.7);

	this.instance_6 = new lib.milk();
	this.instance_6.setTransform(89.7,207.5,0.48,0.48,9);

	this.instance_7 = new lib.bread1_1();
	this.instance_7.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_8 = new lib.bread1_1();
	this.instance_8.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_9 = new lib.banana1();
	this.instance_9.setTransform(105.9,229.6,0.868,0.868);

	this.instance_10 = new lib.apple_1();
	this.instance_10.setTransform(109.3,227.9,0.413,0.413);

	this.instance_11 = new lib.apple_1();
	this.instance_11.setTransform(49.9,219.5,0.413,0.413);

	this.instance_12 = new lib.apple_1();
	this.instance_12.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_13 = new lib.apple_1();
	this.instance_13.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_14 = new lib.apple_1();
	this.instance_14.setTransform(18.9,212.4,0.413,0.413);

	this.instance_15 = new lib.banana1();
	this.instance_15.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.instance_16 = new lib.brussel_1();
	this.instance_16.setTransform(-13.6,190.7,0.82,0.82);

	this.instance_17 = new lib.water();
	this.instance_17.setTransform(33.6,190.2,0.462,0.462,14);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 8
	this.instance_18 = new lib.water();
	this.instance_18.setTransform(-189.2,-229.8,0.324,0.324);

	this.instance_19 = new lib.water();
	this.instance_19.setTransform(-221.6,-229.8,0.324,0.324);

	this.instance_20 = new lib.water();
	this.instance_20.setTransform(-254,-229.8,0.324,0.324);

	this.instance_21 = new lib.water();
	this.instance_21.setTransform(-286.3,-229.8,0.324,0.324);

	this.instance_22 = new lib.water();
	this.instance_22.setTransform(-156.9,-229.8,0.324,0.324);

	this.instance_23 = new lib.cheese_1();
	this.instance_23.setTransform(62.6,17,0.381,0.381,-2.7);

	this.instance_24 = new lib.egg_1();
	this.instance_24.setTransform(145.2,13.5,0.324,0.324);

	this.instance_25 = new lib.vitrin1_img();
	this.instance_25.setTransform(-481.3,-198.7,0.995,0.995);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18}]}).wait(1));

	// back2.png
	this.instance_26 = new lib.background_3_mc();
	this.instance_26.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect];


(lib.hero1_31 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_50 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(50).call(this.frame_50).wait(1));

	// Слой 4
	this.instance = new lib.z2_5();
	this.instance.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.instance_1 = new lib.z2_6();
	this.instance_1.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},50).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},50).wait(1));

	// Слой 2
	this.instance_2 = new lib.telega_1();
	this.instance_2.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(51));

	// Слой 3
	this.instance_3 = new lib.elsa3();
	this.instance_3.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(51));

	// water
	this.instance_4 = new lib.water();
	this.instance_4.setTransform(-59.5,-229.8,0.324,0.324);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({scaleX:0.43,scaleY:0.43,rotation:17.2,x:-6.5,y:-90.8},9).to({x:127.5,y:230.2},9).wait(33));

	// water
	this.instance_5 = new lib.water();
	this.instance_5.setTransform(-92.1,-229.8,0.324,0.324);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(14).to({scaleX:0.42,scaleY:0.42,rotation:11.5,x:-4.1,y:-89.8},9).to({x:79.9,y:227.1},12).wait(16));

	// bread1
	this.instance_6 = new lib.milk();
	this.instance_6.setTransform(124.7,211.5,0.5,0.5,5.7);

	this.instance_7 = new lib.milk();
	this.instance_7.setTransform(89.7,207.5,0.48,0.48,9);

	this.instance_8 = new lib.bread1_1();
	this.instance_8.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_9 = new lib.bread1_1();
	this.instance_9.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_10 = new lib.banana1();
	this.instance_10.setTransform(105.9,229.6,0.868,0.868);

	this.instance_11 = new lib.apple_1();
	this.instance_11.setTransform(109.3,227.9,0.413,0.413);

	this.instance_12 = new lib.apple_1();
	this.instance_12.setTransform(49.9,219.5,0.413,0.413);

	this.instance_13 = new lib.apple_1();
	this.instance_13.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_14 = new lib.apple_1();
	this.instance_14.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_15 = new lib.apple_1();
	this.instance_15.setTransform(18.9,212.4,0.413,0.413);

	this.instance_16 = new lib.banana1();
	this.instance_16.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.instance_17 = new lib.brussel_1();
	this.instance_17.setTransform(-13.6,190.7,0.82,0.82);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(51));

	// water
	this.instance_18 = new lib.water();
	this.instance_18.setTransform(-124.5,-229.8,0.324,0.324);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(28).to({scaleX:0.41,scaleY:0.41,rotation:14,x:-52.5,y:-130.8},11).to({scaleX:0.46,scaleY:0.46,x:33.6,y:190.2},11).wait(1));

	// Слой 8
	this.instance_19 = new lib.water();
	this.instance_19.setTransform(-189.2,-229.8,0.324,0.324);

	this.instance_20 = new lib.water();
	this.instance_20.setTransform(-221.6,-229.8,0.324,0.324);

	this.instance_21 = new lib.water();
	this.instance_21.setTransform(-254,-229.8,0.324,0.324);

	this.instance_22 = new lib.water();
	this.instance_22.setTransform(-286.3,-229.8,0.324,0.324);

	this.instance_23 = new lib.water();
	this.instance_23.setTransform(-156.9,-229.8,0.324,0.324);

	this.instance_24 = new lib.cheese_1();
	this.instance_24.setTransform(62.6,17,0.381,0.381,-2.7);

	this.instance_25 = new lib.egg_1();
	this.instance_25.setTransform(145.2,13.5,0.324,0.324);

	this.instance_26 = new lib.vitrin1_img();
	this.instance_26.setTransform(-481.3,-198.7,0.995,0.995);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19}]}).wait(51));

	// back2.png
	this.instance_27 = new lib.background_3_mc();
	this.instance_27.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.z2_5();
	this.instance.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bread1
	this.instance_3 = new lib.milk();
	this.instance_3.setTransform(124.7,211.5,0.5,0.5,5.7);

	this.instance_4 = new lib.milk();
	this.instance_4.setTransform(89.7,207.5,0.48,0.48,9);

	this.instance_5 = new lib.bread1_1();
	this.instance_5.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_6 = new lib.bread1_1();
	this.instance_6.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_7 = new lib.banana1();
	this.instance_7.setTransform(105.9,229.6,0.868,0.868);

	this.instance_8 = new lib.apple_1();
	this.instance_8.setTransform(109.3,227.9,0.413,0.413);

	this.instance_9 = new lib.apple_1();
	this.instance_9.setTransform(49.9,219.5,0.413,0.413);

	this.instance_10 = new lib.apple_1();
	this.instance_10.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_11 = new lib.apple_1();
	this.instance_11.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_12 = new lib.apple_1();
	this.instance_12.setTransform(18.9,212.4,0.413,0.413);

	this.instance_13 = new lib.banana1();
	this.instance_13.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.instance_14 = new lib.brussel_1();
	this.instance_14.setTransform(-13.6,190.7,0.82,0.82);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 8
	this.instance_15 = new lib.water();
	this.instance_15.setTransform(-189.2,-229.8,0.324,0.324);

	this.instance_16 = new lib.water();
	this.instance_16.setTransform(-221.6,-229.8,0.324,0.324);

	this.instance_17 = new lib.water();
	this.instance_17.setTransform(-254,-229.8,0.324,0.324);

	this.instance_18 = new lib.water();
	this.instance_18.setTransform(-286.3,-229.8,0.324,0.324);

	this.instance_19 = new lib.water();
	this.instance_19.setTransform(-59.5,-229.8,0.324,0.324);

	this.instance_20 = new lib.water();
	this.instance_20.setTransform(-92.1,-229.8,0.324,0.324);

	this.instance_21 = new lib.water();
	this.instance_21.setTransform(-124.5,-229.8,0.324,0.324);

	this.instance_22 = new lib.water();
	this.instance_22.setTransform(-156.9,-229.8,0.324,0.324);

	this.instance_23 = new lib.cheese_1();
	this.instance_23.setTransform(62.6,17,0.381,0.381,-2.7);

	this.instance_24 = new lib.egg_1();
	this.instance_24.setTransform(145.2,13.5,0.324,0.324);

	this.instance_25 = new lib.vitrin1_img();
	this.instance_25.setTransform(-481.3,-198.7,0.995,0.995);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

	// back2.png
	this.instance_26 = new lib.background_3_mc();
	this.instance_26.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect];


(lib.hero1_29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_46 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(46).call(this.frame_46).wait(1));

	// Слой 4
	this.instance = new lib.z2_4();
	this.instance.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.instance_1 = new lib.z2_5();
	this.instance_1.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},46).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},46).wait(1));

	// Слой 2
	this.instance_2 = new lib.telega_1();
	this.instance_2.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(47));

	// Слой 3
	this.instance_3 = new lib.elsa3();
	this.instance_3.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(47));

	// milk
	this.instance_4 = new lib.milk();
	this.instance_4.setTransform(-185.3,-105.5,0.27,0.27);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({scaleX:0.42,scaleY:0.42,rotation:19.2,x:-11.3,y:-15.5},16).to({scaleX:0.5,scaleY:0.5,rotation:5.7,x:124.7,y:211.5},15).wait(16));

	// milk
	this.instance_5 = new lib.milk();
	this.instance_5.setTransform(-219.3,-105.5,0.27,0.27);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(16).to({scaleX:0.42,scaleY:0.42,rotation:9,x:-36.3,y:-45.5},15).to({scaleX:0.48,scaleY:0.48,x:89.7,y:207.5},15).wait(1));

	// bread1
	this.instance_6 = new lib.bread1_1();
	this.instance_6.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_7 = new lib.bread1_1();
	this.instance_7.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_8 = new lib.banana1();
	this.instance_8.setTransform(105.9,229.6,0.868,0.868);

	this.instance_9 = new lib.apple_1();
	this.instance_9.setTransform(109.3,227.9,0.413,0.413);

	this.instance_10 = new lib.apple_1();
	this.instance_10.setTransform(49.9,219.5,0.413,0.413);

	this.instance_11 = new lib.apple_1();
	this.instance_11.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_12 = new lib.apple_1();
	this.instance_12.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_13 = new lib.apple_1();
	this.instance_13.setTransform(18.9,212.4,0.413,0.413);

	this.instance_14 = new lib.banana1();
	this.instance_14.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.instance_15 = new lib.brussel_1();
	this.instance_15.setTransform(-13.6,190.7,0.82,0.82);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(47));

	// Слой 8
	this.instance_16 = new lib.water();
	this.instance_16.setTransform(-189.2,-229.8,0.324,0.324);

	this.instance_17 = new lib.water();
	this.instance_17.setTransform(-221.6,-229.8,0.324,0.324);

	this.instance_18 = new lib.water();
	this.instance_18.setTransform(-254,-229.8,0.324,0.324);

	this.instance_19 = new lib.water();
	this.instance_19.setTransform(-286.3,-229.8,0.324,0.324);

	this.instance_20 = new lib.water();
	this.instance_20.setTransform(-59.5,-229.8,0.324,0.324);

	this.instance_21 = new lib.water();
	this.instance_21.setTransform(-92.1,-229.8,0.324,0.324);

	this.instance_22 = new lib.water();
	this.instance_22.setTransform(-124.5,-229.8,0.324,0.324);

	this.instance_23 = new lib.water();
	this.instance_23.setTransform(-156.9,-229.8,0.324,0.324);

	this.instance_24 = new lib.cheese_1();
	this.instance_24.setTransform(62.6,17,0.381,0.381,-2.7);

	this.instance_25 = new lib.egg_1();
	this.instance_25.setTransform(145.2,13.5,0.324,0.324);

	this.instance_26 = new lib.vitrin1_img();
	this.instance_26.setTransform(-481.3,-198.7,0.995,0.995);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(47));

	// back2.png
	this.instance_27 = new lib.background_3_mc();
	this.instance_27.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(47));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.z2_4();
	this.instance.setTransform(-12.1,208.3,0.448,0.448,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bread1
	this.instance_3 = new lib.bread1_1();
	this.instance_3.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_4 = new lib.bread1_1();
	this.instance_4.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_5 = new lib.banana1();
	this.instance_5.setTransform(105.9,229.6,0.868,0.868);

	this.instance_6 = new lib.apple_1();
	this.instance_6.setTransform(109.3,227.9,0.413,0.413);

	this.instance_7 = new lib.apple_1();
	this.instance_7.setTransform(49.9,219.5,0.413,0.413);

	this.instance_8 = new lib.apple_1();
	this.instance_8.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_9 = new lib.apple_1();
	this.instance_9.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_10 = new lib.apple_1();
	this.instance_10.setTransform(18.9,212.4,0.413,0.413);

	this.instance_11 = new lib.banana1();
	this.instance_11.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.instance_12 = new lib.brussel_1();
	this.instance_12.setTransform(-13.6,190.7,0.82,0.82);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 8
	this.instance_13 = new lib.water();
	this.instance_13.setTransform(-189.2,-229.8,0.324,0.324);

	this.instance_14 = new lib.water();
	this.instance_14.setTransform(-221.6,-229.8,0.324,0.324);

	this.instance_15 = new lib.water();
	this.instance_15.setTransform(-254,-229.8,0.324,0.324);

	this.instance_16 = new lib.water();
	this.instance_16.setTransform(-286.3,-229.8,0.324,0.324);

	this.instance_17 = new lib.water();
	this.instance_17.setTransform(-59.5,-229.8,0.324,0.324);

	this.instance_18 = new lib.water();
	this.instance_18.setTransform(-92.1,-229.8,0.324,0.324);

	this.instance_19 = new lib.water();
	this.instance_19.setTransform(-124.5,-229.8,0.324,0.324);

	this.instance_20 = new lib.water();
	this.instance_20.setTransform(-156.9,-229.8,0.324,0.324);

	this.instance_21 = new lib.milk();
	this.instance_21.setTransform(-185.3,-105.5,0.27,0.27);

	this.instance_22 = new lib.cheese_1();
	this.instance_22.setTransform(62.6,17,0.381,0.381,-2.7);

	this.instance_23 = new lib.egg_1();
	this.instance_23.setTransform(145.2,13.5,0.324,0.324);

	this.instance_24 = new lib.milk();
	this.instance_24.setTransform(-219.3,-105.5,0.27,0.27);

	this.instance_25 = new lib.vitrin1_img();
	this.instance_25.setTransform(-481.3,-198.7,0.995,0.995);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(1));

	// back2.png
	this.instance_26 = new lib.background_3_mc();
	this.instance_26.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect];


(lib.hero1_27_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.z2_4();
	this.instance.setTransform(-254,-47.7,0.795,0.795,-2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bread1
	this.instance_3 = new lib.bread1_1();
	this.instance_3.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_4 = new lib.bread1_1();
	this.instance_4.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_5 = new lib.banana1();
	this.instance_5.setTransform(105.9,229.6,0.868,0.868);

	this.instance_6 = new lib.apple_1();
	this.instance_6.setTransform(109.3,227.9,0.413,0.413);

	this.instance_7 = new lib.apple_1();
	this.instance_7.setTransform(49.9,219.5,0.413,0.413);

	this.instance_8 = new lib.apple_1();
	this.instance_8.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_9 = new lib.apple_1();
	this.instance_9.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_10 = new lib.apple_1();
	this.instance_10.setTransform(18.9,212.4,0.413,0.413);

	this.instance_11 = new lib.banana1();
	this.instance_11.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.instance_12 = new lib.brussel_1();
	this.instance_12.setTransform(-13.6,190.7,0.82,0.82);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 7
	this.instance_13 = new lib.vitrin2_1();
	this.instance_13.setTransform(0.4,-12);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 8
	this.instance_14 = new lib.vitrin1();
	this.instance_14.setTransform(-1200,-15.6,1.081,1.081);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// back2.png
	this.instance_15 = new lib.background_3_mc();
	this.instance_15.setTransform(-1198,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

	// back2.png
	this.instance_16 = new lib.background_3_mc();
	this.instance_16.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1798,-300,2398,826.8);
p.frameBounds = [rect];


(lib.hero1_27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_69 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(69).call(this.frame_69).wait(1));

	// Слой 4
	this.instance = new lib.z2_4();
	this.instance.setTransform(-254,-47.7,0.795,0.795,-2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(58).to({scaleX:0.45,scaleY:0.45,rotation:-2.5,x:-12.1,y:208.3},11).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(70));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(70));

	// bread1
	this.instance_3 = new lib.bread1_1();
	this.instance_3.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_4 = new lib.bread1_1();
	this.instance_4.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_5 = new lib.banana1();
	this.instance_5.setTransform(105.9,229.6,0.868,0.868);

	this.instance_6 = new lib.apple_1();
	this.instance_6.setTransform(109.3,227.9,0.413,0.413);

	this.instance_7 = new lib.apple_1();
	this.instance_7.setTransform(49.9,219.5,0.413,0.413);

	this.instance_8 = new lib.apple_1();
	this.instance_8.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_9 = new lib.apple_1();
	this.instance_9.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_10 = new lib.apple_1();
	this.instance_10.setTransform(18.9,212.4,0.413,0.413);

	this.instance_11 = new lib.banana1();
	this.instance_11.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.instance_12 = new lib.brussel_1();
	this.instance_12.setTransform(-13.6,190.7,0.82,0.82);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(70));

	// Слой 7
	this.instance_13 = new lib.vitrin2_1();
	this.instance_13.setTransform(0.4,-12);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({x:1200},68).to({_off:true},1).wait(1));

	// Слой 8
	this.instance_14 = new lib.vitrin1();
	this.instance_14.setTransform(-1200,-15.6,1.081,1.081);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({x:0.4},68).wait(2));

	// back2.png
	this.instance_15 = new lib.background_3_mc();
	this.instance_15.setTransform(-1198,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).to({x:0},68).wait(2));

	// back2.png
	this.instance_16 = new lib.background_3_mc();
	this.instance_16.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).to({x:1200},68).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1798,-300,2398,826.8);
p.frameBounds = [rect, new cjs.Rectangle(-1780.4,-300,2398.1,826.8), new cjs.Rectangle(-1762.7,-300,2398.1,826.8), new cjs.Rectangle(-1745.1,-300,2398.1,826.8), new cjs.Rectangle(-1727.5,-300,2398.2,826.8), new cjs.Rectangle(-1709.9,-300,2398.2,826.8), new cjs.Rectangle(-1692.3,-300,2398.2,826.8), new cjs.Rectangle(-1674.7,-300,2398.2,826.8), new cjs.Rectangle(-1657,-300,2398.3,826.8), new cjs.Rectangle(-1639.4,-300,2398.3,826.8), new cjs.Rectangle(-1621.8,-300,2398.3,826.8), new cjs.Rectangle(-1604.2,-300,2398.3,826.8), new cjs.Rectangle(-1586.6,-300,2398.4,826.8), new cjs.Rectangle(-1568.9,-300,2398.4,826.8), new cjs.Rectangle(-1551.3,-300,2398.4,826.8), new cjs.Rectangle(-1533.7,-300,2398.5,826.8), new cjs.Rectangle(-1516.1,-300,2398.5,826.8), new cjs.Rectangle(-1498.5,-300,2398.5,826.8), new cjs.Rectangle(-1480.9,-300,2398.6,826.8), new cjs.Rectangle(-1463.2,-300,2398.6,826.8), new cjs.Rectangle(-1445.6,-300,2398.6,826.8), new cjs.Rectangle(-1428,-300,2398.7,826.8), new cjs.Rectangle(-1410.4,-300,2398.7,826.8), new cjs.Rectangle(-1392.8,-300,2398.7,826.8), new cjs.Rectangle(-1375.2,-300,2398.7,826.8), new cjs.Rectangle(-1357.5,-300,2398.7,826.8), new cjs.Rectangle(-1339.9,-300,2398.8,826.8), new cjs.Rectangle(-1322.3,-300,2398.8,826.8), new cjs.Rectangle(-1304.7,-300,2398.8,826.8), new cjs.Rectangle(-1287.1,-300,2398.9,826.8), new cjs.Rectangle(-1269.4,-300,2398.9,826.8), new cjs.Rectangle(-1251.8,-300,2398.9,826.8), new cjs.Rectangle(-1234.2,-300,2399,826.8), new cjs.Rectangle(-1216.6,-300,2399,826.8), new cjs.Rectangle(-1199,-300,2399,826.8), new cjs.Rectangle(-1181.4,-300,2399.1,826.8), new cjs.Rectangle(-1163.7,-300,2399.1,826.8), new cjs.Rectangle(-1146.1,-300,2399.1,826.8), new cjs.Rectangle(-1128.5,-300,2399.1,826.8), new cjs.Rectangle(-1110.9,-300,2399.2,826.8), new cjs.Rectangle(-1093.3,-300,2399.2,826.8), new cjs.Rectangle(-1075.7,-300,2399.2,826.8), new cjs.Rectangle(-1058,-300,2399.2,826.8), new cjs.Rectangle(-1040.4,-300,2399.3,826.8), new cjs.Rectangle(-1022.8,-300,2399.3,826.8), new cjs.Rectangle(-1005.2,-300,2399.3,826.8), new cjs.Rectangle(-987.6,-300,2399.4,826.8), new cjs.Rectangle(-969.9,-300,2399.4,826.8), new cjs.Rectangle(-952.3,-300,2399.4,826.8), new cjs.Rectangle(-934.7,-300,2399.5,826.8), new cjs.Rectangle(-917.1,-300,2399.5,826.8), new cjs.Rectangle(-899.5,-300,2399.5,826.8), new cjs.Rectangle(-881.9,-300,2399.6,826.8), new cjs.Rectangle(-864.2,-300,2399.6,826.8), new cjs.Rectangle(-846.6,-300,2399.6,826.8), new cjs.Rectangle(-829,-300,2399.6,826.8), new cjs.Rectangle(-811.4,-300,2399.7,826.8), new cjs.Rectangle(-793.8,-300,2399.7,826.8), new cjs.Rectangle(-776.2,-300,2399.7,826.8), new cjs.Rectangle(-758.5,-300,2399.8,826.8), new cjs.Rectangle(-740.9,-300,2399.8,826.8), new cjs.Rectangle(-723.3,-300,2399.8,826.8), new cjs.Rectangle(-705.7,-300,2399.8,826.8), new cjs.Rectangle(-688.1,-300,2399.9,826.8), new cjs.Rectangle(-670.4,-300,2399.9,826.8), new cjs.Rectangle(-652.8,-300,2399.9,826.8), new cjs.Rectangle(-635.2,-300,2400,826.8), new cjs.Rectangle(-617.6,-300,2400,826.8), new cjs.Rectangle(-600,-300,2400,826.8), new cjs.Rectangle(-600,-300,1200,826.8)];


(lib.hero1_26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_39 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(39).call(this.frame_39).wait(1));

	// Слой 4
	this.instance = new lib.z2_3();
	this.instance.setTransform(-12,206.3,0.421,0.421,-2.3);

	this.instance_1 = new lib.z2_4();
	this.instance_1.setTransform(-12,206.3,0.421,0.421,-2.3);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},29).wait(11));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},29).to({scaleX:0.8,scaleY:0.8,x:-254,y:-47.7},10).wait(1));

	// Слой 2
	this.instance_2 = new lib.telega_1();
	this.instance_2.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(40));

	// Слой 3
	this.instance_3 = new lib.elsa3();
	this.instance_3.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(40));

	// bread1
	this.instance_4 = new lib.bread1_1();
	this.instance_4.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_5 = new lib.bread1_1();
	this.instance_5.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_6 = new lib.banana1();
	this.instance_6.setTransform(105.9,229.6,0.868,0.868);

	this.instance_7 = new lib.apple_1();
	this.instance_7.setTransform(109.3,227.9,0.413,0.413);

	this.instance_8 = new lib.apple_1();
	this.instance_8.setTransform(49.9,219.5,0.413,0.413);

	this.instance_9 = new lib.apple_1();
	this.instance_9.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_10 = new lib.apple_1();
	this.instance_10.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_11 = new lib.apple_1();
	this.instance_11.setTransform(18.9,212.4,0.413,0.413);

	this.instance_12 = new lib.banana1();
	this.instance_12.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(40));

	// Слой 5
	this.instance_13 = new lib.brussel_1();
	this.instance_13.setTransform(189.4,165.7,0.707,0.707);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({x:63.4,y:38.7},13).to({scaleX:0.82,scaleY:0.82,x:-13.6,y:190.7},16).wait(11));

	// Слой 7
	this.instance_14 = new lib.bread1_1();
	this.instance_14.setTransform(312.4,-155.4,0.643,0.643,9.5);

	this.instance_15 = new lib.bread1_1();
	this.instance_15.setTransform(315.2,-114.2,0.643,0.643,9.5);

	this.instance_16 = new lib.brussel_1();
	this.instance_16.setTransform(320.4,165.7,0.707,0.707);

	this.instance_17 = new lib.banana_1();
	this.instance_17.setTransform(-40,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_18 = new lib.banana_1();
	this.instance_18.setTransform(-33.6,95.2,0.496,0.496,0,-6,174);

	this.instance_19 = new lib.banana_1();
	this.instance_19.setTransform(-57,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_20 = new lib.banana_1();
	this.instance_20.setTransform(-47.4,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_21 = new lib.banana_1();
	this.instance_21.setTransform(29,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_22 = new lib.banana_1();
	this.instance_22.setTransform(35.4,95.2,0.496,0.496,0,-6,174);

	this.instance_23 = new lib.banana_1();
	this.instance_23.setTransform(12,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_24 = new lib.banana_1();
	this.instance_24.setTransform(21.6,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_25 = new lib.vitrin2_img();
	this.instance_25.setTransform(-393.1,-298.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(40));

	// back2.png
	this.instance_26 = new lib.background_3_mc();
	this.instance_26.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.z2_3();
	this.instance.setTransform(-12,206.3,0.421,0.421,-2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bread1
	this.instance_3 = new lib.bread1_1();
	this.instance_3.setTransform(119.3,208.3,0.736,0.736,-30.5);

	this.instance_4 = new lib.bread1_1();
	this.instance_4.setTransform(64.1,191.7,0.72,0.72,-45.2);

	this.instance_5 = new lib.banana1();
	this.instance_5.setTransform(105.9,229.6,0.868,0.868);

	this.instance_6 = new lib.apple_1();
	this.instance_6.setTransform(109.3,227.9,0.413,0.413);

	this.instance_7 = new lib.apple_1();
	this.instance_7.setTransform(49.9,219.5,0.413,0.413);

	this.instance_8 = new lib.apple_1();
	this.instance_8.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_9 = new lib.apple_1();
	this.instance_9.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_10 = new lib.apple_1();
	this.instance_10.setTransform(18.9,212.4,0.413,0.413);

	this.instance_11 = new lib.banana1();
	this.instance_11.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 7
	this.instance_12 = new lib.bread1_1();
	this.instance_12.setTransform(312.4,-155.4,0.643,0.643,9.5);

	this.instance_13 = new lib.bread1_1();
	this.instance_13.setTransform(315.2,-114.2,0.643,0.643,9.5);

	this.instance_14 = new lib.brussel_1();
	this.instance_14.setTransform(320.4,165.7,0.707,0.707);

	this.instance_15 = new lib.brussel_1();
	this.instance_15.setTransform(189.4,165.7,0.707,0.707);

	this.instance_16 = new lib.banana_1();
	this.instance_16.setTransform(-40,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_17 = new lib.banana_1();
	this.instance_17.setTransform(-33.6,95.2,0.496,0.496,0,-6,174);

	this.instance_18 = new lib.banana_1();
	this.instance_18.setTransform(-57,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_19 = new lib.banana_1();
	this.instance_19.setTransform(-47.4,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_20 = new lib.banana_1();
	this.instance_20.setTransform(29,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_21 = new lib.banana_1();
	this.instance_21.setTransform(35.4,95.2,0.496,0.496,0,-6,174);

	this.instance_22 = new lib.banana_1();
	this.instance_22.setTransform(12,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_23 = new lib.banana_1();
	this.instance_23.setTransform(21.6,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_24 = new lib.vitrin2_img();
	this.instance_24.setTransform(-393.1,-298.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(1));

	// back2.png
	this.instance_25 = new lib.background_3_mc();
	this.instance_25.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect];


(lib.hero1_24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_49 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(49).call(this.frame_49).wait(1));

	// Слой 4
	this.instance = new lib.z2_2();
	this.instance.setTransform(-12,206.3,0.421,0.421,-2.3);

	this.instance_1 = new lib.z2_3();
	this.instance_1.setTransform(-12,206.3,0.421,0.421,-2.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},49).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},49).wait(1));

	// Слой 2
	this.instance_2 = new lib.telega_1();
	this.instance_2.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(50));

	// Слой 3
	this.instance_3 = new lib.elsa3();
	this.instance_3.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(50));

	// bread1
	this.instance_4 = new lib.bread1_1();
	this.instance_4.setTransform(189.3,-149.7,0.643,0.643,9.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({rotation:-30.5,x:91.3,y:-110.7},14).to({scaleX:0.74,scaleY:0.74,x:119.3,y:208.3},16).wait(20));

	// bread1
	this.instance_5 = new lib.bread1_1();
	this.instance_5.setTransform(193.1,-114.2,0.643,0.643,9.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(21).to({rotation:-17,x:74.1,y:-135.2},15).to({scaleX:0.72,scaleY:0.72,rotation:-45.2,x:64.1,y:191.7},13).wait(1));

	// banana1
	this.instance_6 = new lib.banana1();
	this.instance_6.setTransform(105.9,229.6,0.868,0.868);

	this.instance_7 = new lib.apple_1();
	this.instance_7.setTransform(109.3,227.9,0.413,0.413);

	this.instance_8 = new lib.apple_1();
	this.instance_8.setTransform(49.9,219.5,0.413,0.413);

	this.instance_9 = new lib.apple_1();
	this.instance_9.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_10 = new lib.apple_1();
	this.instance_10.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_11 = new lib.apple_1();
	this.instance_11.setTransform(18.9,212.4,0.413,0.413);

	this.instance_12 = new lib.banana1();
	this.instance_12.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(50));

	// Слой 7
	this.instance_13 = new lib.bread1_1();
	this.instance_13.setTransform(312.4,-155.4,0.643,0.643,9.5);

	this.instance_14 = new lib.bread1_1();
	this.instance_14.setTransform(315.2,-114.2,0.643,0.643,9.5);

	this.instance_15 = new lib.brussel_1();
	this.instance_15.setTransform(320.4,165.7,0.707,0.707);

	this.instance_16 = new lib.brussel_1();
	this.instance_16.setTransform(189.4,165.7,0.707,0.707);

	this.instance_17 = new lib.banana_1();
	this.instance_17.setTransform(-40,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_18 = new lib.banana_1();
	this.instance_18.setTransform(-33.6,95.2,0.496,0.496,0,-6,174);

	this.instance_19 = new lib.banana_1();
	this.instance_19.setTransform(-57,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_20 = new lib.banana_1();
	this.instance_20.setTransform(-47.4,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_21 = new lib.banana_1();
	this.instance_21.setTransform(29,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_22 = new lib.banana_1();
	this.instance_22.setTransform(35.4,95.2,0.496,0.496,0,-6,174);

	this.instance_23 = new lib.banana_1();
	this.instance_23.setTransform(12,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_24 = new lib.banana_1();
	this.instance_24.setTransform(21.6,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_25 = new lib.vitrin2_img();
	this.instance_25.setTransform(-393.1,-298.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(50));

	// back2.png
	this.instance_26 = new lib.background_3_mc();
	this.instance_26.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.z2_2();
	this.instance.setTransform(-12,206.3,0.421,0.421,-2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// banana1
	this.instance_3 = new lib.banana1();
	this.instance_3.setTransform(105.9,229.6,0.868,0.868);

	this.instance_4 = new lib.apple_1();
	this.instance_4.setTransform(109.3,227.9,0.413,0.413);

	this.instance_5 = new lib.apple_1();
	this.instance_5.setTransform(49.9,219.5,0.413,0.413);

	this.instance_6 = new lib.apple_1();
	this.instance_6.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_7 = new lib.apple_1();
	this.instance_7.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_8 = new lib.apple_1();
	this.instance_8.setTransform(18.9,212.4,0.413,0.413);

	this.instance_9 = new lib.banana1();
	this.instance_9.setTransform(105.9,207,0.868,0.868,0,15.2,-164.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 7
	this.instance_10 = new lib.bread1_1();
	this.instance_10.setTransform(189.3,-149.7,0.643,0.643,9.5);

	this.instance_11 = new lib.bread1_1();
	this.instance_11.setTransform(193.1,-114.2,0.643,0.643,9.5);

	this.instance_12 = new lib.bread1_1();
	this.instance_12.setTransform(312.4,-155.4,0.643,0.643,9.5);

	this.instance_13 = new lib.bread1_1();
	this.instance_13.setTransform(315.2,-114.2,0.643,0.643,9.5);

	this.instance_14 = new lib.brussel_1();
	this.instance_14.setTransform(320.4,165.7,0.707,0.707);

	this.instance_15 = new lib.brussel_1();
	this.instance_15.setTransform(189.4,165.7,0.707,0.707);

	this.instance_16 = new lib.banana_1();
	this.instance_16.setTransform(-40,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_17 = new lib.banana_1();
	this.instance_17.setTransform(-33.6,95.2,0.496,0.496,0,-6,174);

	this.instance_18 = new lib.banana_1();
	this.instance_18.setTransform(-57,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_19 = new lib.banana_1();
	this.instance_19.setTransform(-47.4,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_20 = new lib.banana_1();
	this.instance_20.setTransform(29,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_21 = new lib.banana_1();
	this.instance_21.setTransform(35.4,95.2,0.496,0.496,0,-6,174);

	this.instance_22 = new lib.banana_1();
	this.instance_22.setTransform(12,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_23 = new lib.banana_1();
	this.instance_23.setTransform(21.6,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_24 = new lib.vitrin2_img();
	this.instance_24.setTransform(-393.1,-298.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(1));

	// back2.png
	this.instance_25 = new lib.background_3_mc();
	this.instance_25.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect];


(lib.hero1_22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_39 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(39).call(this.frame_39).wait(1));

	// Слой 4
	this.instance = new lib.z2_1();
	this.instance.setTransform(-12,206.3,0.421,0.421,-2.3);

	this.instance_1 = new lib.z2_2();
	this.instance_1.setTransform(-12,206.3,0.421,0.421,-2.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},39).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},39).wait(1));

	// Слой 2
	this.instance_2 = new lib.telega_1();
	this.instance_2.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(40));

	// Слой 3
	this.instance_3 = new lib.elsa3();
	this.instance_3.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(40));

	// banana1
	this.instance_4 = new lib.banana1();
	this.instance_4.setTransform(-49.8,55.8,0.868,0.868);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(16).to({x:13.2,y:4.8},8).to({x:89.2,y:84.8},8).to({x:105.9,y:229.6},7).wait(1));

	// apple
	this.instance_5 = new lib.apple_1();
	this.instance_5.setTransform(109.3,227.9,0.413,0.413);

	this.instance_6 = new lib.apple_1();
	this.instance_6.setTransform(49.9,219.5,0.413,0.413);

	this.instance_7 = new lib.apple_1();
	this.instance_7.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_8 = new lib.apple_1();
	this.instance_8.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_9 = new lib.apple_1();
	this.instance_9.setTransform(18.9,212.4,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(40));

	// banana1
	this.instance_10 = new lib.banana1();
	this.instance_10.setTransform(32.2,66.8,0.868,0.868,0,15.2,-164.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({x:66,y:25.8},8).to({x:112,y:98.8},12).to({x:105.9,y:207},10).wait(10));

	// Слой 7
	this.instance_11 = new lib.bread1_1();
	this.instance_11.setTransform(189.3,-149.7,0.643,0.643,9.5);

	this.instance_12 = new lib.bread1_1();
	this.instance_12.setTransform(193.1,-114.2,0.643,0.643,9.5);

	this.instance_13 = new lib.bread1_1();
	this.instance_13.setTransform(312.4,-155.4,0.643,0.643,9.5);

	this.instance_14 = new lib.bread1_1();
	this.instance_14.setTransform(315.2,-114.2,0.643,0.643,9.5);

	this.instance_15 = new lib.brussel_1();
	this.instance_15.setTransform(320.4,165.7,0.707,0.707);

	this.instance_16 = new lib.brussel_1();
	this.instance_16.setTransform(189.4,165.7,0.707,0.707);

	this.instance_17 = new lib.banana_1();
	this.instance_17.setTransform(-40,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_18 = new lib.banana_1();
	this.instance_18.setTransform(-33.6,95.2,0.496,0.496,0,-6,174);

	this.instance_19 = new lib.banana_1();
	this.instance_19.setTransform(-57,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_20 = new lib.banana_1();
	this.instance_20.setTransform(-47.4,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_21 = new lib.banana_1();
	this.instance_21.setTransform(29,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_22 = new lib.banana_1();
	this.instance_22.setTransform(35.4,95.2,0.496,0.496,0,-6,174);

	this.instance_23 = new lib.banana_1();
	this.instance_23.setTransform(12,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_24 = new lib.banana_1();
	this.instance_24.setTransform(21.6,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_25 = new lib.vitrin2_img();
	this.instance_25.setTransform(-393.1,-298.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(40));

	// back2.png
	this.instance_26 = new lib.background_3_mc();
	this.instance_26.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.z2_1();
	this.instance.setTransform(-12,206.3,0.421,0.421,-2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// apple
	this.instance_3 = new lib.apple_1();
	this.instance_3.setTransform(109.3,227.9,0.413,0.413);

	this.instance_4 = new lib.apple_1();
	this.instance_4.setTransform(49.9,219.5,0.413,0.413);

	this.instance_5 = new lib.apple_1();
	this.instance_5.setTransform(-14.6,210.4,0.413,0.413);

	this.instance_6 = new lib.apple_1();
	this.instance_6.setTransform(-56.1,203.5,0.413,0.413);

	this.instance_7 = new lib.apple_1();
	this.instance_7.setTransform(18.9,212.4,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 7
	this.instance_8 = new lib.banana1();
	this.instance_8.setTransform(32.2,66.8,0.868,0.868,0,15.2,-164.8);

	this.instance_9 = new lib.banana1();
	this.instance_9.setTransform(-49.8,55.8,0.868,0.868);

	this.instance_10 = new lib.bread1_1();
	this.instance_10.setTransform(189.3,-149.7,0.643,0.643,9.5);

	this.instance_11 = new lib.bread1_1();
	this.instance_11.setTransform(193.1,-114.2,0.643,0.643,9.5);

	this.instance_12 = new lib.bread1_1();
	this.instance_12.setTransform(312.4,-155.4,0.643,0.643,9.5);

	this.instance_13 = new lib.bread1_1();
	this.instance_13.setTransform(315.2,-114.2,0.643,0.643,9.5);

	this.instance_14 = new lib.brussel_1();
	this.instance_14.setTransform(320.4,165.7,0.707,0.707);

	this.instance_15 = new lib.brussel_1();
	this.instance_15.setTransform(189.4,165.7,0.707,0.707);

	this.instance_16 = new lib.banana_1();
	this.instance_16.setTransform(-40,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_17 = new lib.banana_1();
	this.instance_17.setTransform(-33.6,95.2,0.496,0.496,0,-6,174);

	this.instance_18 = new lib.banana_1();
	this.instance_18.setTransform(-57,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_19 = new lib.banana_1();
	this.instance_19.setTransform(-47.4,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_20 = new lib.banana_1();
	this.instance_20.setTransform(29,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_21 = new lib.banana_1();
	this.instance_21.setTransform(35.4,95.2,0.496,0.496,0,-6,174);

	this.instance_22 = new lib.banana_1();
	this.instance_22.setTransform(12,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_23 = new lib.banana_1();
	this.instance_23.setTransform(21.6,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_24 = new lib.vitrin2_img();
	this.instance_24.setTransform(-393.1,-298.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(1));

	// back2.png
	this.instance_25 = new lib.background_3_mc();
	this.instance_25.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect];


(lib.hero1_20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// Слой 4
	this.instance = new lib.z2();
	this.instance.setTransform(-12,206.3,0.421,0.421,-2.3);

	this.instance_1 = new lib.z2_1();
	this.instance_1.setTransform(-12,206.3,0.421,0.421,-2.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},59).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},59).wait(1));

	// Слой 2
	this.instance_2 = new lib.telega_1();
	this.instance_2.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(60));

	// Слой 3
	this.instance_3 = new lib.elsa3();
	this.instance_3.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(60));

	// apple
	this.instance_4 = new lib.apple_1();
	this.instance_4.setTransform(-264.5,66,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:-182.6,y:4},9).to({x:9.4,y:101.9},10).to({x:109.3,y:227.9},11).wait(30));

	// apple
	this.instance_5 = new lib.apple_1();
	this.instance_5.setTransform(-200,66,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(6).to({x:-164,y:16},8).to({x:-54.1,y:41.6},9).to({x:49.9,y:219.5},11).wait(26));

	// apple
	this.instance_6 = new lib.apple_1();
	this.instance_6.setTransform(-234.5,116.5,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(12).to({x:-162.6,y:6.5},11).to({x:-18.6,y:60.5},10).to({x:-14.6,y:210.4},9).wait(18));

	// apple
	this.instance_7 = new lib.apple_1();
	this.instance_7.setTransform(-170,116.5,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(22).to({x:-118,y:41.6},10).to({x:-32.1,y:63.5},8).to({x:-56.1,y:203.5},11).wait(9));

	// apple
	this.instance_8 = new lib.apple_1();
	this.instance_8.setTransform(-295,116.5,0.413,0.413);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(33).to({x:-191.1,y:62.5},11).to({x:-27.1,y:82.5},8).to({x:18.9,y:212.4},7).wait(1));

	// Слой 7
	this.instance_9 = new lib.banana1();
	this.instance_9.setTransform(32.2,66.8,0.868,0.868,0,15.2,-164.8);

	this.instance_10 = new lib.banana1();
	this.instance_10.setTransform(-49.8,55.8,0.868,0.868);

	this.instance_11 = new lib.bread1_1();
	this.instance_11.setTransform(189.3,-149.7,0.643,0.643,9.5);

	this.instance_12 = new lib.bread1_1();
	this.instance_12.setTransform(193.1,-114.2,0.643,0.643,9.5);

	this.instance_13 = new lib.bread1_1();
	this.instance_13.setTransform(312.4,-155.4,0.643,0.643,9.5);

	this.instance_14 = new lib.bread1_1();
	this.instance_14.setTransform(315.2,-114.2,0.643,0.643,9.5);

	this.instance_15 = new lib.brussel_1();
	this.instance_15.setTransform(320.4,165.7,0.707,0.707);

	this.instance_16 = new lib.brussel_1();
	this.instance_16.setTransform(189.4,165.7,0.707,0.707);

	this.instance_17 = new lib.banana_1();
	this.instance_17.setTransform(-40,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_18 = new lib.banana_1();
	this.instance_18.setTransform(-33.6,95.2,0.496,0.496,0,-6,174);

	this.instance_19 = new lib.banana_1();
	this.instance_19.setTransform(-57,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_20 = new lib.banana_1();
	this.instance_20.setTransform(-47.4,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_21 = new lib.banana_1();
	this.instance_21.setTransform(29,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_22 = new lib.banana_1();
	this.instance_22.setTransform(35.4,95.2,0.496,0.496,0,-6,174);

	this.instance_23 = new lib.banana_1();
	this.instance_23.setTransform(12,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_24 = new lib.banana_1();
	this.instance_24.setTransform(21.6,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_25 = new lib.vitrin2_img();
	this.instance_25.setTransform(-393.1,-298.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(60));

	// back2.png
	this.instance_26 = new lib.background_3_mc();
	this.instance_26.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.z2();
	this.instance.setTransform(-12,206.3,0.421,0.421,-2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 7
	this.instance_3 = new lib.banana1();
	this.instance_3.setTransform(32.2,66.8,0.868,0.868,0,15.2,-164.8);

	this.instance_4 = new lib.banana1();
	this.instance_4.setTransform(-49.8,55.8,0.868,0.868);

	this.instance_5 = new lib.apple_1();
	this.instance_5.setTransform(-264.5,66,0.413,0.413);

	this.instance_6 = new lib.apple_1();
	this.instance_6.setTransform(-200,66,0.413,0.413);

	this.instance_7 = new lib.apple_1();
	this.instance_7.setTransform(-234.5,116.5,0.413,0.413);

	this.instance_8 = new lib.apple_1();
	this.instance_8.setTransform(-170,116.5,0.413,0.413);

	this.instance_9 = new lib.apple_1();
	this.instance_9.setTransform(-295,116.5,0.413,0.413);

	this.instance_10 = new lib.bread1_1();
	this.instance_10.setTransform(189.3,-149.7,0.643,0.643,9.5);

	this.instance_11 = new lib.bread1_1();
	this.instance_11.setTransform(193.1,-114.2,0.643,0.643,9.5);

	this.instance_12 = new lib.bread1_1();
	this.instance_12.setTransform(312.4,-155.4,0.643,0.643,9.5);

	this.instance_13 = new lib.bread1_1();
	this.instance_13.setTransform(315.2,-114.2,0.643,0.643,9.5);

	this.instance_14 = new lib.brussel_1();
	this.instance_14.setTransform(320.4,165.7,0.707,0.707);

	this.instance_15 = new lib.brussel_1();
	this.instance_15.setTransform(189.4,165.7,0.707,0.707);

	this.instance_16 = new lib.banana_1();
	this.instance_16.setTransform(-40,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_17 = new lib.banana_1();
	this.instance_17.setTransform(-33.6,95.2,0.496,0.496,0,-6,174);

	this.instance_18 = new lib.banana_1();
	this.instance_18.setTransform(-57,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_19 = new lib.banana_1();
	this.instance_19.setTransform(-47.4,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_20 = new lib.banana_1();
	this.instance_20.setTransform(29,105.4,0.496,0.496,0,3.5,-176.5);

	this.instance_21 = new lib.banana_1();
	this.instance_21.setTransform(35.4,95.2,0.496,0.496,0,-6,174);

	this.instance_22 = new lib.banana_1();
	this.instance_22.setTransform(12,116.6,0.496,0.496,0,24.7,-155.3);

	this.instance_23 = new lib.banana_1();
	this.instance_23.setTransform(21.6,109.4,0.496,0.496,0,15.2,-164.8);

	this.instance_24 = new lib.vitrin2_img();
	this.instance_24.setTransform(-393.1,-298.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// back2.png
	this.instance_25 = new lib.background_3_mc();
	this.instance_25.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect];


(lib.hero1_18_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.z2();
	this.instance.setTransform(-249.9,-3.6,0.81,0.81);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 7
	this.instance_3 = new lib.vitrin2();
	this.instance_3.setTransform(-1200,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// back2.png
	this.instance_4 = new lib.background_3_mc();
	this.instance_4.setTransform(-1198,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// back2.png
	this.instance_5 = new lib.background_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1798,-300,2398,826.8);
p.frameBounds = [rect];


(lib.hero1_18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_69 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(69).call(this.frame_69).wait(1));

	// Слой 4
	this.instance = new lib.z2();
	this.instance.setTransform(-249.9,-3.6,0.81,0.81);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.42,scaleY:0.42,rotation:-2.3,x:-12,y:206.3},13).wait(57));

	// Слой 2
	this.instance_1 = new lib.telega_1();
	this.instance_1.setTransform(84.3,224.1,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(70));

	// Слой 3
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(259.5,153.2,0.659,0.659);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(70));

	// Слой 7
	this.instance_3 = new lib.vitrin2();
	this.instance_3.setTransform(-1200,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:0.4,y:-12},68).wait(2));

	// back2.png
	this.instance_4 = new lib.background_3_mc();
	this.instance_4.setTransform(-1198,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:0},68).wait(2));

	// back2.png
	this.instance_5 = new lib.background_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:1200},68).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1798,-300,2398,826.8);
p.frameBounds = [rect, new cjs.Rectangle(-1780.4,-300,2398.1,826.8), new cjs.Rectangle(-1762.7,-300,2398.1,826.8), new cjs.Rectangle(-1745.1,-300,2398.1,826.8), new cjs.Rectangle(-1727.5,-300,2398.2,826.8), new cjs.Rectangle(-1709.9,-300,2398.2,826.8), new cjs.Rectangle(-1692.3,-300,2398.2,826.8), new cjs.Rectangle(-1674.7,-300,2398.2,826.8), new cjs.Rectangle(-1657,-300,2398.3,826.8), new cjs.Rectangle(-1639.4,-300,2398.3,826.8), new cjs.Rectangle(-1621.8,-300,2398.3,826.8), new cjs.Rectangle(-1604.2,-300,2398.3,826.8), new cjs.Rectangle(-1586.6,-300,2398.4,826.8), new cjs.Rectangle(-1568.9,-300,2398.4,826.8), new cjs.Rectangle(-1551.3,-300,2398.4,826.8), new cjs.Rectangle(-1533.7,-300,2398.5,826.8), new cjs.Rectangle(-1516.1,-300,2398.5,826.8), new cjs.Rectangle(-1498.5,-300,2398.5,826.8), new cjs.Rectangle(-1480.9,-300,2398.6,826.8), new cjs.Rectangle(-1463.2,-300,2398.6,826.8), new cjs.Rectangle(-1445.6,-300,2398.6,826.8), new cjs.Rectangle(-1428,-300,2398.7,826.8), new cjs.Rectangle(-1410.4,-300,2398.7,826.8), new cjs.Rectangle(-1392.8,-300,2398.7,826.8), new cjs.Rectangle(-1375.2,-300,2398.7,826.8), new cjs.Rectangle(-1357.5,-300,2398.7,826.8), new cjs.Rectangle(-1339.9,-300,2398.8,826.8), new cjs.Rectangle(-1322.3,-300,2398.8,826.8), new cjs.Rectangle(-1304.7,-300,2398.8,826.8), new cjs.Rectangle(-1287.1,-300,2398.9,826.8), new cjs.Rectangle(-1269.4,-300,2398.9,826.8), new cjs.Rectangle(-1251.8,-300,2398.9,826.8), new cjs.Rectangle(-1234.2,-300,2399,826.8), new cjs.Rectangle(-1216.6,-300,2399,826.8), new cjs.Rectangle(-1199,-300,2399,826.8), new cjs.Rectangle(-1181.4,-300,2399.1,826.8), new cjs.Rectangle(-1163.7,-300,2399.1,826.8), new cjs.Rectangle(-1146.1,-300,2399.1,826.8), new cjs.Rectangle(-1128.5,-300,2399.1,826.8), new cjs.Rectangle(-1110.9,-300,2399.2,826.8), new cjs.Rectangle(-1093.3,-300,2399.2,826.8), new cjs.Rectangle(-1075.7,-300,2399.2,826.8), new cjs.Rectangle(-1058,-300,2399.2,826.8), new cjs.Rectangle(-1040.4,-300,2399.3,826.8), new cjs.Rectangle(-1022.8,-300,2399.3,826.8), new cjs.Rectangle(-1005.2,-300,2399.3,826.8), new cjs.Rectangle(-987.6,-300,2399.4,826.8), new cjs.Rectangle(-969.9,-300,2399.4,826.8), new cjs.Rectangle(-952.3,-300,2399.4,826.8), new cjs.Rectangle(-934.7,-300,2399.5,826.8), new cjs.Rectangle(-917.1,-300,2399.5,826.8), new cjs.Rectangle(-899.5,-300,2399.5,826.8), new cjs.Rectangle(-881.9,-300,2399.6,826.8), new cjs.Rectangle(-864.2,-300,2399.6,826.8), new cjs.Rectangle(-846.6,-300,2399.6,826.8), new cjs.Rectangle(-829,-300,2399.6,826.8), new cjs.Rectangle(-811.4,-300,2399.7,826.8), new cjs.Rectangle(-793.8,-300,2399.7,826.8), new cjs.Rectangle(-776.2,-300,2399.7,826.8), new cjs.Rectangle(-758.5,-300,2399.8,826.8), new cjs.Rectangle(-740.9,-300,2399.8,826.8), new cjs.Rectangle(-723.3,-300,2399.8,826.8), new cjs.Rectangle(-705.7,-300,2399.8,826.8), new cjs.Rectangle(-688.1,-300,2399.9,826.8), new cjs.Rectangle(-670.4,-300,2399.9,826.8), new cjs.Rectangle(-652.8,-300,2399.9,826.8), new cjs.Rectangle(-635.2,-300,2400,826.8), new cjs.Rectangle(-617.6,-300,2400,826.8), new cjs.Rectangle(-600,-300,2400,826.8), new cjs.Rectangle(-600,-300,1200,826.8)];


(lib.hero1_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_44 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(44).call(this.frame_44).wait(1));

	// Слой 7
	this.instance = new lib.elsa3();
	this.instance.setTransform(267.5,385.8,1.177,1.177);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.14,scaleY:0.14,x:9.6,y:151.8},10).to({scaleX:0.1,scaleY:0.1,y:159.8,alpha:0.012},4).to({_off:true},1).wait(30));

	// Слой 4
	this.instance_1 = new lib.z2();
	this.instance_1.setTransform(239.9,108.8,0.25,0.25,25.4);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(29).to({_off:false},0).to({scaleX:0.81,scaleY:0.81,rotation:0,x:-249.9,y:-3.6,alpha:1},15).wait(1));

	// Слой 2
	this.instance_2 = new lib.telega_1();
	this.instance_2.setTransform(576.1,224.1,0.905,0.905);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15).to({_off:false},0).to({x:84.3},14).wait(16));

	// Слой 3
	this.instance_3 = new lib.elsa3();
	this.instance_3.setTransform(751.3,153.2,0.659,0.659);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15).to({_off:false},0).to({x:259.5},14).wait(16));

	// back2.png
	this.instance_4 = new lib.background_4_img();
	this.instance_4.setTransform(-600,-300);

	this.instance_5 = new lib.background_5_img();
	this.instance_5.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4}]}).to({state:[{t:this.instance_5}]},15).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect, new cjs.Rectangle(-600,-300,1200,1271.4), new cjs.Rectangle(-600,-300,1200,1189.2), new cjs.Rectangle(-600,-300,1200,1107.2), new cjs.Rectangle(-600,-300,1200,1025.1), new cjs.Rectangle(-600,-300,1200,943.1), new cjs.Rectangle(-600,-300,1200,861), new cjs.Rectangle(-600,-300,1200,778.9), new cjs.Rectangle(-600,-300,1200,696.9), new cjs.Rectangle(-600,-300,1200,614.7), rect=new cjs.Rectangle(-600,-300,1200,600), rect, rect, rect, rect, new cjs.Rectangle(-600,-300,1473.5,826.8), new cjs.Rectangle(-600,-300,1438.3,826.8), new cjs.Rectangle(-600,-300,1403.2,826.8), new cjs.Rectangle(-600,-300,1368.1,826.8), new cjs.Rectangle(-600,-300,1332.9,826.8), new cjs.Rectangle(-600,-300,1297.8,826.8), new cjs.Rectangle(-600,-300,1262.7,826.8), new cjs.Rectangle(-600,-300,1227.6,826.8), rect=new cjs.Rectangle(-600,-300,1200,826.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.elsa3();
	this.instance.setTransform(267.5,385.8,1.177,1.177);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// back2.png
	this.instance_1 = new lib.background_4_img();
	this.instance_1.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect];


(lib.hero1_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_27 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(27).call(this.frame_27).wait(1));

	// Слой 7
	this.instance = new lib.elsa3();
	this.instance.setTransform(197.6,385.8,1.177,1.177);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-752.1,alpha:0.012},11).to({_off:true},1).wait(1).to({_off:false,x:773.3},0).to({x:267.5,alpha:1},14).wait(1));

	// back2.png
	this.instance_1 = new lib.background_3_img();
	this.instance_1.setTransform(-600,-300);

	this.instance_2 = new lib.background_4_img();
	this.instance_2.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},12).wait(16));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect, rect=new cjs.Rectangle(-600,-300,1200,1353.4), rect, rect, rect, rect, rect, new cjs.Rectangle(-625.1,-300,1225.2,1353.4), new cjs.Rectangle(-711.5,-300,1311.5,1353.4), new cjs.Rectangle(-797.8,-300,1397.8,1353.4), new cjs.Rectangle(-884.1,-300,1484.2,1353.4), new cjs.Rectangle(-970.5,-300,1570.6,1353.5), new cjs.Rectangle(-600,-300,1200,600), new cjs.Rectangle(-600,-300,1591.7,1353.5), new cjs.Rectangle(-600,-300,1555.5,1353.4), new cjs.Rectangle(-600,-300,1519.4,1353.4), new cjs.Rectangle(-600,-300,1483.2,1353.4), new cjs.Rectangle(-600,-300,1447.1,1353.4), new cjs.Rectangle(-600,-300,1411,1353.4), new cjs.Rectangle(-600,-300,1374.9,1353.4), new cjs.Rectangle(-600,-300,1338.7,1353.4), new cjs.Rectangle(-600,-300,1302.6,1353.4), new cjs.Rectangle(-600,-300,1266.5,1353.4), new cjs.Rectangle(-600,-300,1230.3,1353.4), rect=new cjs.Rectangle(-600,-300,1200,1353.4), rect, rect, new cjs.Rectangle(-600,-300,1200,1353.5)];


(lib.hero1_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.elsa3();
	this.instance.setTransform(197.6,385.8,1.177,1.177);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// back2.png
	this.instance_1 = new lib.background_3_img();
	this.instance_1.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect];


(lib.hero1_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// d1.PNG
	this.instance = new lib.d1_1();
	this.instance.setTransform(-13.5,90);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.59,scaleY:0.59,rotation:20.7,x:160.4,y:293.9,alpha:0.012},13).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.elsa3();
	this.instance_1.setTransform(197.6,385.8,1.177,1.177);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// back2.png
	this.instance_2 = new lib.background_3_img();
	this.instance_2.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// d1.PNG
	this.instance = new lib.d1_1();
	this.instance.setTransform(-13.5,90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.elsa3();
	this.instance_1.setTransform(197.6,385.8,1.177,1.177);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// back2.png
	this.instance_2 = new lib.background_3_img();
	this.instance_2.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect];


(lib.hero1_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// z1.PNG
	this.instance = new lib.z1();
	this.instance.setTransform(-16.9,-109.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:-0.1,regY:-0.1,scaleX:0.75,scaleY:0.75,rotation:8.2,x:169,y:236.8,alpha:0.012},14).wait(1));

	// d1.PNG
	this.instance_1 = new lib.d1_1();
	this.instance_1.setTransform(-13.5,90);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// Слой 7
	this.instance_2 = new lib.elsa3();
	this.instance_2.setTransform(197.6,385.8,1.177,1.177);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15));

	// back2.png
	this.instance_3 = new lib.background_3_img();
	this.instance_3.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.elsa3();
	this.instance.setTransform(197.6,385.8,1.177,1.177);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// back_hairsalon1.png
	this.instance_1 = new lib.d1();
	this.instance_1.setTransform(-100.7,-0.8,0.895,0.895);

	this.instance_2 = new lib.z1_img();
	this.instance_2.setTransform(-122.6,-217.5,0.761,0.761);

	this.instance_3 = new lib.background_3_img();
	this.instance_3.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect];


(lib.hero1_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.elsa3();
	this.instance.setTransform(203.6,193.9,0.814,0.814);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// back_hairsalon1.png
	this.instance_1 = new lib.background_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,955.7);
p.frameBounds = [rect];


(lib.hero1_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_35 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(35).call(this.frame_35).wait(1));

	// Слой 7
	this.instance = new lib.elsa3();
	this.instance.setTransform(-0.4,317.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:1055.8,alpha:0.012},16).to({_off:true},1).wait(1).to({_off:false,scaleX:0.81,scaleY:0.81,x:543.7,y:193.9,alpha:1},0).to({x:203.6},17).wait(1));

	// back_hairsalon1.png
	this.instance_1 = new lib.background_1_mc();
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(17).to({_off:false},0).wait(19));

	// back_hairsalon1.png
	this.instance_2 = new lib.background_2_mc();
	this.instance_2.setTransform(-16,130,1.607,1.607);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},18).wait(18));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-979.9,-352,1927.8,1237);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-979.9,-352,1957.1,1237), new cjs.Rectangle(-979.9,-352,2023.1,1237), new cjs.Rectangle(-979.9,-352,2089.1,1237), new cjs.Rectangle(-979.9,-352,2155.2,1237), new cjs.Rectangle(-979.9,-352,2221.2,1237), new cjs.Rectangle(-979.9,-352,1927.8,963.9), new cjs.Rectangle(-600,-300,1294.7,955.7), new cjs.Rectangle(-600,-300,1274.6,955.7), new cjs.Rectangle(-600,-300,1254.6,955.7), new cjs.Rectangle(-600,-300,1234.6,955.7), new cjs.Rectangle(-600,-300,1214.6,955.7), rect=new cjs.Rectangle(-600,-300,1200,955.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hero1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_109 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(109).call(this.frame_109).wait(1));

	// Слой 5
	this.instance = new lib.forward_mc();
	this.instance.setTransform(-30,100.1,0.7,0.7,0,0,0,-0.1,0.1);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(94).to({regX:-0.2,scaleX:0.5,scaleY:0.5,x:-30.1},0).to({regX:-0.1,scaleX:0.9,scaleY:0.9,alpha:1},10).to({scaleX:0.7,scaleY:0.7,x:-30},5).wait(1));

	// Слой 3
	this.instance_1 = new lib.vopr();
	this.instance_1.setTransform(-43.6,-17.6,0.563,0.563);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(58).to({_off:false},0).to({scaleX:1,scaleY:1,x:-41.6,y:-47.6,alpha:1},5).to({scaleX:1.11,scaleY:1.11,rotation:23.7},4).to({scaleX:1,scaleY:1,rotation:0},4).to({scaleX:1.17,scaleY:1.17,rotation:-17.2},4).to({scaleX:0.56,scaleY:0.56,rotation:0,x:-43.6,y:-17.6,alpha:0.012},9).to({_off:true},1).wait(25));

	// Слой 2
	this.instance_2 = new lib.text_bubble4();
	this.instance_2.setTransform(67.5,-92,0.396,0.396,0,0,180);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.instance_3 = new lib.text_bubble1();
	this.instance_3.setTransform(-28.5,-12,1.111,1.111,0,0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_2}]},34).to({state:[{t:this.instance_2}]},16).to({state:[{t:this.instance_3}]},35).wait(25));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(34).to({_off:false},0).to({scaleX:1.11,scaleY:1.11,x:-28.5,y:-12,alpha:1},16).to({_off:true},35).wait(25));

	// harley
	this.instance_4 = new lib.elsa();
	this.instance_4.setTransform(700,23.9,0.581,0.581);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(14).to({regX:0.1,regY:0.1,x:700.1},0).to({regX:0,regY:0,x:147.6},20).wait(76));

	// back_hairsalon1.png
	this.instance_5 = new lib.background_1_img();
	this.instance_5.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(110));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1389.1,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-600,-300,1361.5,600), new cjs.Rectangle(-600,-300,1333.9,600), new cjs.Rectangle(-600,-300,1306.3,600), new cjs.Rectangle(-600,-300,1278.6,600), new cjs.Rectangle(-600,-300,1251,600), new cjs.Rectangle(-600,-300,1223.4,600), rect=new cjs.Rectangle(-600,-300,1200,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.elsa_for_dressup = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// glasses
	this.glasses = new lib.elsa_glasses_all();
	this.glasses.setTransform(8.3,-344.6);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// respirator
	this.respirator = new lib.elsa_mask_all();
	this.respirator.setTransform(7.3,-303.6);

	this.timeline.addTween(cjs.Tween.get(this.respirator).wait(1));

	// body
	this.instance = new lib.fringle1();
	this.instance.setTransform(-85.5,-474.8,0.734,0.734,-1.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.instance_1 = new lib.elsa_hand();
	this.instance_1.setTransform(-87.3,-136.7,1.205,1.205);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// accessory
	this.accessory = new lib.elsa_accessory_all1();
	this.accessory.setTransform(80.5,-8);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// dress
	this.dress = new lib.elsa_dress_all();
	this.dress.setTransform(54.7,-105.9);

	this.timeline.addTween(cjs.Tween.get(this.dress).wait(1));

	// body
	this.instance_2 = new lib.elsa_face();
	this.instance_2.setTransform(-69.1,-449.6,0.622,0.622);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// body
	this.instance_3 = new lib.elsa_body();
	this.instance_3.setTransform(-153.3,-299.3,1.247,1.247);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// body
	this.instance_4 = new lib.hair1();
	this.instance_4.setTransform(0.9,-339.7,0.543,0.543,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.3,-480.4,314.4,929.1);
p.frameBounds = [rect];


(lib.dressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_2_mc_1();
	this.next_mc.setTransform(190,30);

	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-190,30);

	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_1},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-450,460,705);
p.frameBounds = [rect];


(lib.closet_for_clothes2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.dress_1 = new lib.dress_1_mc();
	this.dress_1.setTransform(-194,-200);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(-194,-160);

	this.respirator_0 = new lib.respirator_0_mc();
	this.respirator_0.setTransform(-194,-160);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(-194,-110);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.dress_1}]}).to({state:[{t:this.glasses_0}]},3).to({state:[{t:this.respirator_0}]},1).to({state:[{t:this.accessory_0}]},1).wait(1));

	// options
	this.dress_3 = new lib.dress_3_2_mc();
	this.dress_3.setTransform(70,-208);

	this.dress_2 = new lib.dress_2_2_mc();
	this.dress_2.setTransform(-80,-208);

	this.dress_5 = new lib.dress_5_2_mc();
	this.dress_5.setTransform(70,-208);

	this.dress_4 = new lib.dress_4_2_mc();
	this.dress_4.setTransform(-80,-208);

	this.dress_7 = new lib.dress_7_2_mc();
	this.dress_7.setTransform(70,-208);

	this.dress_6 = new lib.dress_6_2_mc();
	this.dress_6.setTransform(-80,-208);

	this.glasses_6 = new lib.glasses_6_2_mc();
	this.glasses_6.setTransform(80,100);

	this.glasses_5 = new lib.glasses_5_2_mc();
	this.glasses_5.setTransform(-80,100);

	this.glasses_4 = new lib.glasses_4_2_mc();
	this.glasses_4.setTransform(80,-20);

	this.glasses_3 = new lib.glasses_3_2_mc();
	this.glasses_3.setTransform(-80,-20);

	this.glasses_2 = new lib.glasses_2_2_mc();
	this.glasses_2.setTransform(80,-140);

	this.glasses_1 = new lib.glasses_1_2_mc();
	this.glasses_1.setTransform(-80,-140);

	this.respirator_9 = new lib.respirator_9_2_mc();
	this.respirator_9.setTransform(0,90);

	this.respirator_8 = new lib.respirator_8_2_mc();
	this.respirator_8.setTransform(110,92.5);

	this.respirator_7 = new lib.respirator_7_2_mc();
	this.respirator_7.setTransform(-110,95);

	this.respirator_6 = new lib.respirator_6_2_mc();
	this.respirator_6.setTransform(0,-27.5);

	this.respirator_5 = new lib.respirator_5_2_mc();
	this.respirator_5.setTransform(110,-27.5);

	this.respirator_4 = new lib.respirator_4_2_mc();
	this.respirator_4.setTransform(-110,-27.5);

	this.respirator_3 = new lib.respirator_3_2_mc();
	this.respirator_3.setTransform(0,-145);

	this.respirator_2 = new lib.respirator_2_2_mc();
	this.respirator_2.setTransform(110,-145);

	this.respirator_1 = new lib.respirator_1_2_mc();
	this.respirator_1.setTransform(-110,-145);

	this.accessory_2 = new lib.accessory_2_2_mc();
	this.accessory_2.setTransform(50,100);

	this.accessory_1 = new lib.accessory_1_2_mc();
	this.accessory_1.setTransform(-50,-100);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.dress_2},{t:this.dress_3}]}).to({state:[{t:this.dress_4},{t:this.dress_5}]},1).to({state:[{t:this.dress_6},{t:this.dress_7}]},1).to({state:[{t:this.glasses_1},{t:this.glasses_2},{t:this.glasses_3},{t:this.glasses_4},{t:this.glasses_5},{t:this.glasses_6}]},1).to({state:[{t:this.respirator_1},{t:this.respirator_2},{t:this.respirator_3},{t:this.respirator_4},{t:this.respirator_5},{t:this.respirator_6},{t:this.respirator_7},{t:this.respirator_8},{t:this.respirator_9}]},1).to({state:[{t:this.accessory_1},{t:this.accessory_2}]},1).wait(1));

	// decor
	this.instance = new lib.pipe_mc();
	this.instance.setTransform(0,-200);

	this.instance_1 = new lib.shelf_mc();
	this.instance_1.setTransform(0,-110);

	this.instance_2 = new lib.shelf_mc();
	this.instance_2.setTransform(0,130);

	this.instance_3 = new lib.shelf_mc();
	this.instance_3.setTransform(0,10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]},1).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-214,-220,399,424);
p.frameBounds = [rect, new cjs.Rectangle(-214,-220,399,374.7), new cjs.Rectangle(-214,-220,399,374), new cjs.Rectangle(-214,-185,410,354.5), new cjs.Rectangle(-214,-200,410,369.5), new cjs.Rectangle(-214,-195,354,390)];


(lib.closet_for_clothes1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(-194,120);

	this.timeline.addTween(cjs.Tween.get(this.accessory_0).to({_off:true},1).wait(4));

	// no
	this.dress_1 = new lib.dress_1_mc();
	this.dress_1.setTransform(-194,-200);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(-194,-160);

	this.respirator_0 = new lib.respirator_0_mc();
	this.respirator_0.setTransform(-194,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.dress_1}]}).to({state:[{t:this.glasses_0}]},3).to({state:[{t:this.respirator_0}]},1).wait(1));

	// options
	this.dress_3 = new lib.dress_3_1_mc();
	this.dress_3.setTransform(60,-208);

	this.dress_2 = new lib.dress_2_1_mc();
	this.dress_2.setTransform(-100,-208);

	this.accessory_1 = new lib.accessory_1_1_mc();
	this.accessory_1.setTransform(-60,101);

	this.dress_5 = new lib.dress_5_1_mc();
	this.dress_5.setTransform(60,-208);

	this.dress_4 = new lib.dress_4_1_mc();
	this.dress_4.setTransform(-100,-208);

	this.dress_7 = new lib.dress_7_1_mc();
	this.dress_7.setTransform(60,-208);

	this.dress_6 = new lib.dress_6_1_mc();
	this.dress_6.setTransform(-100,-208);

	this.glasses_6 = new lib.glasses_6_1_mc();
	this.glasses_6.setTransform(80,100);

	this.glasses_5 = new lib.glasses_5_1_mc();
	this.glasses_5.setTransform(-80,100);

	this.glasses_4 = new lib.glasses_4_1_mc();
	this.glasses_4.setTransform(80,-20);

	this.glasses_3 = new lib.glasses_3_1_mc();
	this.glasses_3.setTransform(-80,-20);

	this.glasses_2 = new lib.glasses_2_1_mc();
	this.glasses_2.setTransform(80,-140);

	this.glasses_1 = new lib.glasses_1_1_mc();
	this.glasses_1.setTransform(-80,-140);

	this.respirator_9 = new lib.respirator_9_1_mc();
	this.respirator_9.setTransform(0,90);

	this.respirator_8 = new lib.respirator_8_1_mc();
	this.respirator_8.setTransform(110,95);

	this.respirator_7 = new lib.respirator_7_1_mc();
	this.respirator_7.setTransform(-110,95);

	this.respirator_6 = new lib.respirator_6_1_mc();
	this.respirator_6.setTransform(0,-25);

	this.respirator_5 = new lib.respirator_5_1_mc();
	this.respirator_5.setTransform(110,-25);

	this.respirator_4 = new lib.respirator_4_1_mc();
	this.respirator_4.setTransform(-110,-25);

	this.respirator_3 = new lib.respirator_3_1_mc();
	this.respirator_3.setTransform(0,-145);

	this.respirator_2 = new lib.respirator_2_1_mc();
	this.respirator_2.setTransform(110,-145);

	this.respirator_1 = new lib.respirator_1_1_mc();
	this.respirator_1.setTransform(-110,-145);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.accessory_1},{t:this.dress_2},{t:this.dress_3}]}).to({state:[{t:this.dress_4},{t:this.dress_5}]},1).to({state:[{t:this.dress_6},{t:this.dress_7}]},1).to({state:[{t:this.glasses_1},{t:this.glasses_2},{t:this.glasses_3},{t:this.glasses_4},{t:this.glasses_5},{t:this.glasses_6}]},1).to({state:[{t:this.respirator_1},{t:this.respirator_2},{t:this.respirator_3},{t:this.respirator_4},{t:this.respirator_5},{t:this.respirator_6},{t:this.respirator_7},{t:this.respirator_8},{t:this.respirator_9}]},1).wait(1));

	// decor
	this.instance = new lib.pipe_mc();
	this.instance.setTransform(0,30);

	this.instance_1 = new lib.pipe_mc();
	this.instance_1.setTransform(0,-200);

	this.instance_2 = new lib.shelf_mc();
	this.instance_2.setTransform(0,-110);

	this.instance_3 = new lib.shelf_mc();
	this.instance_3.setTransform(0,130);

	this.instance_4 = new lib.shelf_mc();
	this.instance_4.setTransform(0,10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance,p:{y:30}}]}).to({state:[{t:this.instance,p:{y:-200}}]},1).to({state:[{t:this.instance,p:{y:-200}}]},1).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]},1).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-214,-220,399,408.5);
p.frameBounds = [rect, new cjs.Rectangle(-214,-220,399,324.6), new cjs.Rectangle(-214,-220,405,466.6), new cjs.Rectangle(-214,-185,410,354.5), new cjs.Rectangle(-214,-200,410,369.5)];


(lib.bodyDressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_2
	this.hero_2 = new lib.closet_for_clothes2();

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-214,-220,399,424);
p.frameBounds = [rect];


(lib.bodyDressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.closet_for_clothes1();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-214,-220,399,408.5);
p.frameBounds = [rect];


(lib.body_pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pointer_img();
	this.instance.setTransform(-112,-59);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.animation_for_pointer_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect];


(lib.body_2_subject_13_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// Слой 1
	this.instance = new lib.hero3_23_0();
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},19).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_2_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.instance = new lib.copyright_1_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// button_0
	this.button_0_mc = new lib.radio_button_1_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.button_0_mc).wait(1));

	// button_1
	this.button_1_mc = new lib.radio_button_1_1_mc();
	this.button_1_mc.setTransform(0,40);

	this.timeline.addTween(cjs.Tween.get(this.button_1_mc).wait(1));

	// button_2
	this.button_2_mc = new lib.radio_button_1_2_mc();
	this.button_2_mc.setTransform(0,80);

	this.timeline.addTween(cjs.Tween.get(this.button_2_mc).wait(1));

	// button_3
	this.button_3_mc = new lib.radio_button_1_3_mc();
	this.button_3_mc.setTransform(0,120);

	this.timeline.addTween(cjs.Tween.get(this.button_3_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.radio_button_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = true;
		this.mouseChildren = true;
		/*
		
		*/
		var container_mc = this.body_mc;
		container_mc.gotoAndStop(0);
		container_mc.mouseEnabled = true;
		container_mc.mouseChildren = true;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _totalButtons_num = Number(container_mc.numChildren);
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			_updateValueFunc(value_num);
		}
		/*
		
		*/
		this.getValueFunc = function()
		{
			return _getValueFunc();
		}
		/*
		
		*/
		function _updateButtonsFunc()
		{
			/*
			
			*/
			var button_mc;
			var i = 0;
			/*
			
			*/
			while(i < _totalButtons_num)
			{
				/*
				
				*/
				if(container_mc["button_" + i + "_mc"])
				{
					/*
					
					*/
					button_mc = container_mc["button_" + i + "_mc"];
					button_mc.gotoAndStop(0);
					button_mc.name = "button_" + i + "_mc";
					/*
					
					*/
					if(i == _value_num)
					{
						/*
						
						*/
						button_mc.mouseEnabled = false;
						button_mc.mouseChildren = false;
						button_mc.cursor = "default";
						button_mc.removeEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(1);
						}
					}
					else
					{
						/*
						
						*/
						button_mc.mouseEnabled = true;
						button_mc.mouseChildren = true;
						button_mc.cursor = "pointer";
						button_mc.addEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(0);
						}
					}
				}
				/*
				
				*/
				i++;
			}
		}
		/*
		
		*/
		function _onClickButtonMcFunc(event)
		{
			var current_mc = event.currentTarget;
			var temp_arr = current_mc.name.split("_");
			_updateValueFunc(temp_arr[1]);
		}
		/*
		 
		*/
		function _updateValueFunc(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			if(value_num < 0)
			{
				value_num = 0;
			}
			else if(value_num >= _totalButtons_num)
			{
				value_num = Number(_totalButtons_num - 1);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateButtonsFunc();
			/*
			
			*/
			var user_event = new createjs.Event("change_radio_button");
			user_event.numberValue = _value_num;
			_that.dispatchEvent(user_event);
		}
		/*
		
		*/
		function _getValueFunc()
		{
			return _value_num;
		}
		/*
		
		*/
		_updateButtonsFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.radio_button_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.GravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2019 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		var body_mc = this.body_mc;
		body_mc.gotoAndStop(0);
		var example_mc = body_mc.example_mc;
		example_mc.gotoAndStop(0);
		example_mc.visible = false;
		/*
		переменные
		*/
		var _that = this;
		var _particleMaxSpeed_num = 4;
		var _particleFadeSpeed_num = 0.01;
		var _particleTotal_num = 25;
		var _particleRange_num = 100;
		var _gravity_num = 0.4;
		/*
		функция добавления частиц
		*/
		function _createExplosionFunc()
		{
			/*
			
			*/
			var particle_mc;
			var i = 0;
			/*
			
			*/
			while (i < _particleTotal_num)
			{
				/*
				
				*/
				var particle_mc = new lib.ParticleGravityExplosionMC();
				body_mc.addChild(particle_mc);
				particle_mc.gotoAndStop(0);
				particle_mc.gotoAndStop(Math.floor(Math.random() * particle_mc.totalFrames));
				particle_mc.x = 0;
				particle_mc.y = 0;
				particle_mc.rotation = Math.random() * 360;
				particle_mc.alpha = Math.random() * (1 - 0.5) + 0.5;
				/*
				
				*/
				particle_mc.boundyLeft_num = - _particleRange_num;
				particle_mc.boundyTop_num = - _particleRange_num;
				particle_mc.boundyRight_num = _particleRange_num;
				particle_mc.boundyBottom_num = _particleRange_num;
				/*
				
				*/
				particle_mc.speedX_num = Math.random() * _particleMaxSpeed_num - Math.random() * _particleMaxSpeed_num;
				particle_mc.speedY_num = Math.random() * _particleMaxSpeed_num - (Math.random() * _particleMaxSpeed_num);
				particle_mc.speedX_num *= _particleMaxSpeed_num;
				particle_mc.speedY_num *= _particleMaxSpeed_num;
				/*
				
				*/
				particle_mc.fadeSpeed_num = Math.random() * _particleFadeSpeed_num;
				/*
				
				*/
				particle_mc.addEventListener("tick", _onTickParticleFunc, false);
				/*
				
				*/
				i++;
			}
		}
		/*
		обновляем в каждом кадре
		*/
		function _onTickParticleFunc(event)
		{
			/*
			получаем частицу
			*/
			var target_mc = event.target;
			//target_mc.gotoAndStop(0);
			/*
			
			*/
			target_mc.alpha -= target_mc.fadeSpeed_num;
			target_mc.x += target_mc.speedX_num;
			target_mc.y += target_mc.speedY_num;
			/*
			
			*/
			if(target_mc.speedY_num < _particleMaxSpeed_num)
			{
				target_mc.speedY_num += _gravity_num;
			}
			/*
			
			*/
			if (target_mc.alpha <= 0 ||	target_mc.x < target_mc.boundyLeft_num || target_mc.x > target_mc.boundyRight_num || target_mc.y < target_mc.boundyTop_num || target_mc.y > target_mc.boundyBottom_num)
			{
				/*
				
				*/
				target_mc.parent.removeChild(target_mc);
				/*
				
				*/
				_particleTotal_num--;
				if(_particleTotal_num <= 0)
				{
					_that.parent.removeChild(_that);
				}
			}
		}
		/*
		запускаем
		*/
		_createExplosionFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.gravity_explosion_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// graph
	this.instance = new lib.sound_4_mc();
	this.instance.setTransform(3,0);

	this.instance_1 = new lib.sound_2_mc();
	this.instance_1.setTransform(3,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.sound_2_img();
	this.instance_2.setTransform(-35,-35,0.583,0.583);

	this.instance_3 = new lib.sound_1_img();
	this.instance_3.setTransform(-35,-35,0.583,0.583);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, rect];


(lib.play_again_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_again_1_mc();

	this.instance_1 = new lib.play_again_0_mc();
	this.instance_1.setTransform(0,0,1.125,1.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.play_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({scaleX:1.06,scaleY:1.06},5).to({scaleX:1,scaleY:1},10).wait(26));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-83,-83,166,166), new cjs.Rectangle(-84,-84,168,168), new cjs.Rectangle(-85,-85,170,170), new cjs.Rectangle(-84.4,-84.4,169,169), new cjs.Rectangle(-83.9,-83.9,168,168), new cjs.Rectangle(-83.4,-83.4,167,167), new cjs.Rectangle(-82.9,-82.9,166,166), new cjs.Rectangle(-82.4,-82.4,165,165), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-81.4,-81.4,163,163), new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-80.4,-80.4,161,161), rect=new cjs.Rectangle(-80,-80,160,160), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.next_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.next_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.06,scaleY:1.06},5).to({scaleX:1,scaleY:1},10).wait(56));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-83,-83,166,166), new cjs.Rectangle(-84,-84,168,168), new cjs.Rectangle(-85,-85,170,170), new cjs.Rectangle(-84.4,-84.4,169,169), new cjs.Rectangle(-83.9,-83.9,168,168), new cjs.Rectangle(-83.4,-83.4,167,167), new cjs.Rectangle(-82.9,-82.9,166,166), new cjs.Rectangle(-82.4,-82.4,165,165), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-81.4,-81.4,163,163), new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-80.4,-80.4,161,161), rect=new cjs.Rectangle(-80,-80,160,160), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.more_games_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.more_game_box2();
	this.instance.setTransform(0.7,10.2,1,1,-9.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:8.5,x:0.6},14).to({rotation:0,x:0.7},15).to({rotation:31.2,x:24.9,y:-34.3,alpha:0},10).to({_off:true},1).wait(28).to({_off:false},0).to({rotation:0,x:0.7,y:10.2,alpha:1},11).to({rotation:8.5,x:0.6},12).to({rotation:-9.5,x:0.7},12).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Al/DxIrsr8IJlhPIgJAAIStAEIAAAuIDBAAIENCzIoKKBQi1DAk3CPQlQiKiljgg");
	mask.setTransform(-11,-25.6);

	// animation
	this.instance_1 = new lib.more_games_5_mc();
	this.instance_1.setTransform(-30.1,-1.6,0.24,0.24,0,-45,135);
	this.instance_1._off = true;

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(51).to({_off:false},0).to({_off:true},17).wait(36));

	// animation
	this.instance_2 = new lib.more_games_5_mc();
	this.instance_2.setTransform(35.4,1.4,0.24,0.24,45);
	this.instance_2._off = true;

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(50).to({_off:false},0).to({_off:true},18).wait(36));

	// animation
	this.instance_3 = new lib.more_games_5_mc();
	this.instance_3.setTransform(0.4,7.4,0.24,0.24);
	this.instance_3._off = true;

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(48).to({_off:false},0).to({_off:true},20).wait(36));

	// animation
	this.instance_4 = new lib.more_games_5_mc();
	this.instance_4.setTransform(-14.6,1.4,0.24,0.24,0,-45,135);
	this.instance_4._off = true;

	this.instance_4.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(42).to({_off:false},0).to({_off:true},26).wait(36));

	// animation
	this.instance_5 = new lib.more_games_5_mc();
	this.instance_5.setTransform(14.4,1.4,0.24,0.24,45);
	this.instance_5._off = true;

	this.instance_5.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(41).to({_off:false},0).to({_off:true},27).wait(36));

	// animation
	this.instance_6 = new lib.more_games_5_mc();
	this.instance_6.setTransform(0.4,-2.6,0.24,0.24);
	this.instance_6._off = true;

	this.instance_6.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(39).to({_off:false},0).to({_off:true},29).wait(36));

	// animation
	this.instance_7 = new lib.more_games_7_mc();
	this.instance_7.setTransform(-21.7,7);
	this.instance_7._off = true;

	this.instance_7.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(29).to({_off:false},0).to({rotation:-15,x:-26.4,y:-2.7},10).wait(5).to({x:-30.4,y:-15.7},3).to({x:-26.4,y:-2.7},2).wait(19).to({rotation:0,x:-21.7,y:7},6).to({_off:true},1).wait(29));

	// animation
	this.instance_8 = new lib.more_games_9_mc();
	this.instance_8.setTransform(-34.2,-1.3,1,1,-15);
	this.instance_8._off = true;

	this.instance_8.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(29).to({_off:false},0).to({rotation:-30,x:-40.6,y:-7.5},10).wait(3).to({x:-49.1,y:-16.5},3).to({x:-40.6,y:-7.5},2).wait(21).to({rotation:-15,x:-34.2,y:-1.3},6).to({_off:true},1).wait(29));

	// animation
	this.instance_9 = new lib.more_games_11_mc();
	this.instance_9.setTransform(4.2,4.8);
	this.instance_9._off = true;

	this.instance_9.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(29).to({_off:false},0).to({y:-0.7},10).wait(10).to({y:-8.7},3).to({y:-0.7},3).wait(13).to({y:4.8},6).to({_off:true},1).wait(29));

	// animation
	this.instance_10 = new lib.more_games_4_mc();
	this.instance_10.setTransform(34.8,4.7,1,1,30);
	this.instance_10._off = true;

	this.instance_10.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(29).to({_off:false},0).to({rotation:38.5,x:38.6,y:-2.4},10).wait(21).to({x:47.6,y:-11.4},3).to({x:38.6,y:-2.4},3).wait(2).to({rotation:30,x:34.8,y:4.7},6).to({_off:true},1).wait(29));

	// animation
	this.instance_11 = new lib.more_games_8_mc();
	this.instance_11.setTransform(31.4,-2.9,1,1,15);
	this.instance_11._off = true;

	this.instance_11.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(29).to({_off:false},0).to({rotation:23.5,x:36.5,y:-10.4},10).wait(16).to({x:42,y:-26.9},3).to({x:36.5,y:-10.4},3).wait(7).to({rotation:15,x:31.4,y:-2.9},6).to({_off:true},1).wait(29));

	// animation
	this.instance_12 = new lib.more_game_box1();
	this.instance_12.setTransform(0.7,10.2,1,1,-9.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({rotation:8.5,x:0.6},14).to({rotation:0,x:0.7},15).wait(50).to({rotation:8.5,x:0.6},13).to({rotation:-9.5,x:0.7},11).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.4,-44.8,120.3,109.9);
p.frameBounds = [rect, new cjs.Rectangle(-58.4,-43.5,118.4,107.6), new cjs.Rectangle(-57.5,-42.5,116.7,105.5), new cjs.Rectangle(-56.7,-41.4,114.9,103.4), new cjs.Rectangle(-55.8,-40.4,113.1,101.3), new cjs.Rectangle(-54.8,-39.3,111.2,99.1), new cjs.Rectangle(-53.9,-38.3,109.2,97), new cjs.Rectangle(-52.9,-37.4,107.2,94.9), new cjs.Rectangle(-53.1,-37.2,107.6,95), new cjs.Rectangle(-54.1,-38.4,109.6,97.3), new cjs.Rectangle(-55.1,-39.5,111.5,99.5), new cjs.Rectangle(-56.1,-40.6,113.4,101.7), new cjs.Rectangle(-57,-41.7,115.3,103.9), new cjs.Rectangle(-57.9,-42.7,117,105.9), new cjs.Rectangle(-58.8,-44,119,108.3), new cjs.Rectangle(-58.3,-43.4,118.1,107.1), new cjs.Rectangle(-58,-42.9,117.3,106.3), new cjs.Rectangle(-57.6,-42.5,116.6,105.4), new cjs.Rectangle(-57.1,-41.9,115.6,104.3), new cjs.Rectangle(-56.8,-41.5,114.9,103.4), new cjs.Rectangle(-56.4,-41.1,114.2,102.5), new cjs.Rectangle(-56,-40.6,113.4,101.7), new cjs.Rectangle(-55.4,-40,112.3,100.4), new cjs.Rectangle(-55,-39.6,111.5,99.6), new cjs.Rectangle(-54.6,-39.1,110.7,98.7), new cjs.Rectangle(-54.3,-38.6,110,97.7), new cjs.Rectangle(-53.7,-38,108.9,96.4), new cjs.Rectangle(-53.3,-37.5,108.1,95.5), new cjs.Rectangle(-52.9,-37.1,107.2,94.6), new cjs.Rectangle(-52.5,-41.1,108.4,98.1), new cjs.Rectangle(-52.5,-43.8,111.3,100.8), new cjs.Rectangle(-53.4,-50.8,116.8,107.8), new cjs.Rectangle(-55,-57.8,123,114.8), new cjs.Rectangle(-56.5,-64.6,128.8,121.6), new cjs.Rectangle(-58,-71.3,134.6,128.3), new cjs.Rectangle(-59.6,-77.7,140.1,134.7), new cjs.Rectangle(-61.1,-84,145.5,141), new cjs.Rectangle(-62.6,-90.1,150.6,147.1), new cjs.Rectangle(-64,-96,155.5,153), new cjs.Rectangle(-65.6,-101.9,160.3,158.9), rect=new cjs.Rectangle(-65.5,-47.2,128,104.2), rect, new cjs.Rectangle(-65.6,-47.2,128.1,104.2), new cjs.Rectangle(-68.3,-47.2,130.9,104.2), new cjs.Rectangle(-71.1,-50.2,133.7,107.2), new cjs.Rectangle(-74.1,-53.2,136.6,110.2), new cjs.Rectangle(-69.7,-48.7,132.3,105.7), new cjs.Rectangle(-65.6,-47.2,128.1,104.2), rect=new cjs.Rectangle(-65.5,-47.2,128,104.2), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-65.5,-52.7,128,109.7), new cjs.Rectangle(-65.5,-58.2,128,115.2), new cjs.Rectangle(-65.5,-63.7,128,120.7), new cjs.Rectangle(-65.5,-58.3,128,115.3), new cjs.Rectangle(-65.5,-52.8,128.1,109.8), new cjs.Rectangle(-65.5,-47.2,131,104.2), new cjs.Rectangle(-65.5,-47.2,134,104.2), new cjs.Rectangle(-65.5,-47.2,137.1,104.2), new cjs.Rectangle(-65.5,-47.2,134.1,104.2), new cjs.Rectangle(-65.5,-47.2,131.1,104.2), new cjs.Rectangle(-65.5,-47.2,128.1,104.2), new cjs.Rectangle(-65.5,-47.2,128,104.2), new cjs.Rectangle(-65.6,-101.9,160.3,158.9), new cjs.Rectangle(-63.1,-96.6,154.8,153.6), new cjs.Rectangle(-60.6,-91.2,149.3,148.2), new cjs.Rectangle(-58,-85.7,143.3,142.7), new cjs.Rectangle(-55.5,-80.1,137.4,137.1), new cjs.Rectangle(-52.9,-74.3,131.4,131.3), new cjs.Rectangle(-52.5,-68.3,127.1,125.3), new cjs.Rectangle(-52.5,-62.3,123.3,119.3), new cjs.Rectangle(-52.5,-56.1,119.3,113.1), new cjs.Rectangle(-52.5,-49.6,115.1,106.6), new cjs.Rectangle(-52.5,-43.2,110.8,100.2), new cjs.Rectangle(-52.5,-37.2,106.4,94.2), new cjs.Rectangle(-52.9,-37.1,107.3,94.7), new cjs.Rectangle(-53.5,-37.8,108.5,95.9), new cjs.Rectangle(-54.1,-38.4,109.6,97.3), new cjs.Rectangle(-54.6,-39.1,110.7,98.7), new cjs.Rectangle(-55.2,-39.8,111.9,99.9), new cjs.Rectangle(-55.7,-40.2,112.8,100.9), new cjs.Rectangle(-56.3,-40.9,113.8,102.2), new cjs.Rectangle(-56.8,-41.5,114.9,103.4), new cjs.Rectangle(-57.3,-42.1,116,104.7), new cjs.Rectangle(-57.9,-42.7,117,105.9), new cjs.Rectangle(-58.4,-43.3,118,107.1), rect=new cjs.Rectangle(-58.8,-44,119,108.3), rect, new cjs.Rectangle(-57.6,-42.5,116.7,105.5), new cjs.Rectangle(-56.4,-41.1,114.2,102.6), new cjs.Rectangle(-55.2,-39.8,111.9,99.9), new cjs.Rectangle(-53.9,-38.2,109.3,96.9), new cjs.Rectangle(-52.9,-37.4,107.2,94.9), new cjs.Rectangle(-54,-38.5,109.6,97.4), new cjs.Rectangle(-55.2,-39.8,111.9,99.9), new cjs.Rectangle(-56.3,-41,114.1,102.5), new cjs.Rectangle(-57.3,-42.3,116.3,105), new cjs.Rectangle(-58.4,-43.5,118.3,107.5), new cjs.Rectangle(-59.4,-44.8,120.3,109.9)];


(lib.more_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.more_games_10_mc();
	this.instance.setTransform(0,-5,0.997,0.997);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.more_games_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-123.8,-90.6,225.8,170.6);
p.frameBounds = [rect];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_0_mc();
	this.instance.setTransform(0.1,0,0.363,0.362,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.38,scaleY:0.38},0).wait(1).to({scaleX:0.36,scaleY:0.36,alpha:0.801},0).wait(1).to({scaleX:0.38,scaleY:0.38,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.8,-36.2,199.6,72.5);
p.frameBounds = [rect, new cjs.Rectangle(-104.8,-38,209.6,76.1), new cjs.Rectangle(-99.8,-36.2,199.6,72.5), new cjs.Rectangle(-104.8,-38,209.6,76.1)];


(lib.free_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.free_games_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.free_games_img();
	this.instance_2.setTransform(-40,-40,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.free_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.13,scaleY:1.12},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.13,scaleY:1.12,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect, new cjs.Rectangle(-45,-45,90,90), new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-45,-45,90,90)];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_mc = new lib.preloader_5_mc();
	this.logo_mc.setTransform(400,260);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(1));

	// play
	this.play_mc = new lib.preloader_12_mc();
	this.play_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_9_mc();
	this.indicator_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.subject_22_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_39();

	this.instance_1 = new lib.hero1_40();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect];


(lib.subject_21_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_37();

	this.instance_1 = new lib.hero1_38();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect];


(lib.subject_20_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_36_0();

	this.instance_1 = new lib.hero1_36();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect];


(lib.subject_19_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_34();

	this.instance_1 = new lib.hero1_35();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect];


(lib.subject_18_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_32();

	this.instance_1 = new lib.hero1_33();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect];


(lib.subject_17_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_30();

	this.instance_1 = new lib.hero1_31();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect];


(lib.subject_16_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_28();

	this.instance_1 = new lib.hero1_29();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect];


(lib.subject_15_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_27_0();

	this.instance_1 = new lib.hero1_27();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1798,-300,2398,826.8);
p.frameBounds = [rect, rect];


(lib.subject_14_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_25();

	this.instance_1 = new lib.hero1_26();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect];


(lib.subject_13_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.body_2_subject_13_3_mc();
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Слой 1
	this.instance_1 = new lib.hero3_22();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect];


(lib.subject_13_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_23();

	this.instance_1 = new lib.hero1_24();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect];


(lib.subject_12_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_21();

	this.instance_1 = new lib.hero1_22();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect];


(lib.subject_11_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_19();

	this.instance_1 = new lib.hero3_20();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, new cjs.Rectangle(-600,-313.9,1200,613.9)];


(lib.subject_11_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_19();

	this.instance_1 = new lib.hero1_20();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,826.8);
p.frameBounds = [rect, rect];


(lib.subject_10_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_17();

	this.instance_1 = new lib.hero3_18();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect];


(lib.subject_10_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_19();

	this.instance_1 = new lib.hero2_20();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect];


(lib.subject_10_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_18_0();

	this.instance_1 = new lib.hero1_18();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1798,-300,2398,826.8);
p.frameBounds = [rect, rect];


(lib.subject_9_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.body_2_subject_9_3_mc();
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Слой 1
	this.instance_1 = new lib.hero3_16();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect];


(lib.subject_9_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_17();

	this.instance_1 = new lib.hero2_18();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect];


(lib.subject_9_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_16();

	this.instance_1 = new lib.hero1_17();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect, rect];


(lib.subject_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_15();

	this.instance_1 = new lib.hero2_16();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect];


(lib.subject_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_14();

	this.instance_1 = new lib.hero1_15();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect, rect];


(lib.subject_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_13();

	this.instance_1 = new lib.hero3_14();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, new cjs.Rectangle(-600,-313.9,1200,613.9)];


(lib.subject_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_13();

	this.instance_1 = new lib.hero2_14();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect];


(lib.subject_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_12();

	this.instance_1 = new lib.hero1_13();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect, rect];


(lib.subject_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_11();

	this.instance_1 = new lib.hero2_12();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect];


(lib.subject_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_10();

	this.instance_1 = new lib.hero1_11();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,1353.5);
p.frameBounds = [rect, rect];


(lib.subject_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_9();

	this.instance_1 = new lib.hero3_10();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600);
p.frameBounds = [rect, rect];


(lib.subject_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_9();

	this.instance_1 = new lib.hero2_10();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect];


(lib.subject_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_7();

	this.instance_1 = new lib.hero2_8();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect];


(lib.subject_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_7();

	this.instance_1 = new lib.hero1_8();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-979.9,-352,1927.8,1237);
p.frameBounds = [rect, rect];


(lib.subject_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_5();

	this.instance_1 = new lib.hero2_6();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,865.9);
p.frameBounds = [rect, rect];


(lib.subject_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_1();

	this.instance_1 = new lib.hero1_2();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1389.1,600);
p.frameBounds = [rect, new cjs.Rectangle(-600,-300,1200,600)];


(lib.pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_pointer_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.83,scaleY:0.83},14).to({scaleX:1,scaleY:1},15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-110.6,-58.2,118.6,118.6), new cjs.Rectangle(-109.3,-57.5,117.2,117.2), new cjs.Rectangle(-107.9,-56.8,115.7,115.7), new cjs.Rectangle(-106.6,-56.1,114.3,114.3), new cjs.Rectangle(-105.3,-55.4,112.9,112.9), new cjs.Rectangle(-104,-54.7,111.5,111.5), new cjs.Rectangle(-102.6,-54,110,110), new cjs.Rectangle(-101.3,-53.3,108.6,108.6), new cjs.Rectangle(-99.9,-52.6,107.2,107.2), new cjs.Rectangle(-98.6,-51.9,105.7,105.7), new cjs.Rectangle(-97.3,-51.2,104.3,104.3), new cjs.Rectangle(-95.9,-50.5,102.9,102.9), new cjs.Rectangle(-94.6,-49.8,101.5,101.5), new cjs.Rectangle(-93.3,-49.1,100,100), new cjs.Rectangle(-94.5,-49.8,101.4,101.4), new cjs.Rectangle(-95.8,-50.4,102.7,102.7), new cjs.Rectangle(-97,-51.1,104,104), new cjs.Rectangle(-98.3,-51.7,105.4,105.4), new cjs.Rectangle(-99.5,-52.4,106.7,106.7), new cjs.Rectangle(-100.7,-53,108,108), new cjs.Rectangle(-102,-53.7,109.4,109.4), new cjs.Rectangle(-103.2,-54.4,110.7,110.7), new cjs.Rectangle(-104.5,-55,112,112), new cjs.Rectangle(-105.7,-55.7,113.4,113.4), new cjs.Rectangle(-107,-56.3,114.7,114.7), new cjs.Rectangle(-108.2,-57,116,116), new cjs.Rectangle(-109.5,-57.6,117.4,117.4), new cjs.Rectangle(-110.7,-58.3,118.7,118.7), new cjs.Rectangle(-112,-59,120,120)];


(lib.indicator_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.indicator_1_mc();
	this.indicator_mc.setTransform(-110,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance = new lib.indicator_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-47,280,87);
p.frameBounds = [rect];


(lib.heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.hero_3 = new lib.mulan_for_dressup();
	this.hero_3.setTransform(558.1,502.8,0.906,0.906,0,0,0,0.1,-8);

	this.hero_1 = new lib.elsa_for_dressup();
	this.hero_1.setTransform(221.6,495.7,0.906,0.906,0,0,0,3.9,-15.8);

	this.hero_2 = new lib.tiana_for_dressup();
	this.hero_2.setTransform(389.1,466.3,0.906,0.906,0,0,0,0.1,-26.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hero_2,p:{regX:0.1,regY:-26.2,scaleX:0.906,scaleY:0.906,x:389.1,y:466.3}},{t:this.hero_1,p:{regX:3.9,regY:-15.8,scaleX:0.906,scaleY:0.906,x:221.6,y:495.7}},{t:this.hero_3,p:{regX:0.1,regY:-8,scaleX:0.906,scaleY:0.906,x:558.1,y:502.8}}]}).to({state:[{t:this.hero_1,p:{regX:3.8,regY:-15.9,scaleX:1,scaleY:1,x:393.8,y:514.1}}]},1).to({state:[{t:this.hero_2,p:{regX:0,regY:-26.3,scaleX:1,scaleY:1,x:390,y:503.7}}]},1).to({state:[{t:this.hero_3,p:{regX:0,regY:-8.1,scaleX:1,scaleY:1,x:390,y:521.9}}]},1).to({state:[{t:this.hero_2,p:{regX:0.1,regY:-26.2,scaleX:0.906,scaleY:0.906,x:389.1,y:466.3}},{t:this.hero_1,p:{regX:3.9,regY:-15.8,scaleX:0.906,scaleY:0.906,x:221.6,y:495.7}},{t:this.hero_3,p:{regX:0.1,regY:-8,scaleX:0.906,scaleY:0.906,x:558.1,y:502.8}}]},1).to({state:[{t:this.hero_1,p:{regX:3.8,regY:-15.9,scaleX:1,scaleY:1,x:393.8,y:514.1}}]},1).to({state:[{t:this.hero_2,p:{regX:0,regY:-26.3,scaleX:1,scaleY:1,x:390,y:503.7}}]},1).to({state:[{t:this.hero_3,p:{regX:0,regY:-8.1,scaleX:1,scaleY:1,x:390,y:521.9}}]},1).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.instance_1 = new lib.background_6_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},4).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,916.7);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,978.7), rect, rect, new cjs.Rectangle(-200,0,1200,916.7), rect=new cjs.Rectangle(-200,0,1200,978.7), rect, rect];


(lib.filters_container_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.exit_mc = new lib.filters_exit_mc();
	this.exit_mc.setTransform(0,-145);

	this.open_mc = new lib.filters_open_mc();
	this.open_mc.setTransform(0,-155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.open_mc},{t:this.exit_mc}]}).wait(1));

	// title
	this.instance = new lib.corner_filters_mc();
	this.instance.setTransform(118,-58,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// filters
	this.filters_mc = new lib.radio_button_1_mc();
	this.filters_mc.setTransform(-120,-65);

	this.timeline.addTween(cjs.Tween.get(this.filters_mc).wait(1));

	// bg
	this.instance_1 = new lib.filters_bg_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-180,390.8,310);
p.frameBounds = [rect];


(lib.filters_animation_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{open:0,exit:9});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(10).call(this.frame_19).wait(1));

	// animation
	this.filters_container_mc = new lib.filters_container_mc();
	this.filters_container_mc.setTransform(400,730);

	this.timeline.addTween(cjs.Tween.get(this.filters_container_mc).to({y:450},9).to({y:730},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(210,550,390.8,310);
p.frameBounds = [rect, new cjs.Rectangle(210,518.9,390.8,310), new cjs.Rectangle(210,487.8,390.8,310), new cjs.Rectangle(210,456.7,390.8,310), new cjs.Rectangle(210,425.6,390.8,310), new cjs.Rectangle(210,394.5,390.8,310), new cjs.Rectangle(210,363.4,390.8,310), new cjs.Rectangle(210,332.2,390.8,310), new cjs.Rectangle(210,301.1,390.8,310), new cjs.Rectangle(210,270,390.8,310), new cjs.Rectangle(210,298,390.8,310), new cjs.Rectangle(210,326,390.8,310), new cjs.Rectangle(210,354,390.8,310), new cjs.Rectangle(210,382,390.8,310), new cjs.Rectangle(210,410,390.8,310), new cjs.Rectangle(210,438,390.8,310), new cjs.Rectangle(210,466,390.8,310), new cjs.Rectangle(210,494,390.8,310), new cjs.Rectangle(210,522,390.8,310), new cjs.Rectangle(210,550,390.8,310)];


(lib.dressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_2_mc_1();
	this.next_mc.setTransform(190,30);

	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-190,30);

	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_1},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-450,460,705);
p.frameBounds = [rect];


(lib.dressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_2_mc_1();
	this.next_mc.setTransform(190,30);

	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-190,30);

	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_1},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-450,460,705);
p.frameBounds = [rect];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_1_mc();

	this.instance_1 = new lib.play_0_mc();
	this.instance_1.setTransform(0,0,1.125,1.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.next_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_1_mc();

	this.instance_1 = new lib.next_0_mc();
	this.instance_1.setTransform(0,0,1.125,1.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-123.8,-90.6,225.8,170.6);
p.frameBounds = [rect, rect, rect, rect];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(520,550,0.727,0.727);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,860);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(640,510);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.play_btn},{t:this.moreGames_btn},{t:this.logo_btn},{t:this.instruction_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.credits_btn}]}).wait(1));

	// free_games
	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(400,980);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.freeGames_mc).wait(1));

	// title
	this.instance = new lib.animation_title_mc();
	this.instance.setTransform(640,270,0.921,0.921);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.lower_shadow_mc();
	this.instance_1.setTransform(-200,400);
	this.instance_1.alpha = 0.398;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// heroes
	this.instance_2 = new lib.heroes_0_mc();
	this.instance_2.setTransform(306.9,476.6,1,1,0,0,0,306.9,476.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bg
	this.instance_3 = new lib.rentgen2();
	this.instance_3.setTransform(305.5,6.4);

	this.instance_4 = new lib.background_7_img();
	this.instance_4.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,1058.7);
p.frameBounds = [rect];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn}]}).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.398;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.background_6_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,780);
p.frameBounds = [rect];


(lib.quest_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(327.2,420.1,1,1,60,0,0,0.1,-0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{regY:-0.1,rotation:60,x:327.2,y:420.1,regX:0.1}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{regY:0,rotation:45.8,x:690.1,y:171.1,regX:0.1}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:0,x:340,y:-80,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:0,x:340,y:-80,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:0,x:340,y:-80,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:45,x:528,y:176,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:0,x:340,y:-80,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:0,x:340,y:-80,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:0,x:700,y:300,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:15,x:570,y:165,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:0,x:340,y:-80,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:0,x:340,y:-80,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:0,x:700,y:300,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:0,x:340,y:-80,regX:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,rotation:0,x:340,y:-80,regX:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_3 = new lib.semicircular_arrow_1_3_mc();
	this.object_3.setTransform(455.1,443.1,0.662,0.662,0,-45,135,0,0.1);

	this.object_4 = new lib.semicircular_arrow_2_3_mc();
	this.object_4.setTransform(372,359,0.662,0.662,0,0,180);

	this.object_5 = new lib.round_arrow_3_3_mc();
	this.object_5.setTransform(140.7,236.7,0.643,0.643,0,0,0,1.1,1.1);

	this.object_7 = new lib.semicircular_arrow_4_3_mc();
	this.object_7.setTransform(288.1,259.1,0.723,0.723,0,-45,135,0,0.2);

	this.object_11 = new lib.semicircular_arrow_5_3_mc();
	this.object_11.setTransform(288.1,270.1,0.662,0.662,0,-45,135,0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_3}]},2).to({state:[{t:this.object_4}]},1).to({state:[{t:this.object_5}]},1).to({state:[]},1).to({state:[{t:this.object_7}]},1).to({state:[]},1).to({state:[{t:this.object_11}]},3).to({state:[]},1).wait(4));

	// indicator
	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(400,-160);

	this.hint_mc = new lib.hint_mc();
	this.hint_mc.setTransform(400,-250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]}).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:0.816,scaleY:0.816,y:100}},{t:this.indicator_mc,p:{y:550}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:0.816,scaleY:0.816,y:100}},{t:this.indicator_mc,p:{y:550}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).to({state:[{t:this.hint_mc,p:{scaleX:1,scaleY:1,y:-250}},{t:this.indicator_mc,p:{y:-160}}]},1).wait(1));

	// tools
	this.dressupPanel_15_mc = new lib.dressupPanel_3_mc();
	this.dressupPanel_15_mc.setTransform(560,300);
	this.dressupPanel_15_mc._off = true;

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_15_mc).wait(14).to({_off:false},0).wait(1));

	// objects
	this.object_1 = new lib.object_1_3_mc();
	this.object_1.setTransform(386,435);

	this.object_2 = new lib.object_2_3_mc();
	this.object_2.setTransform(716,232);

	this.object_6 = new lib.object_6_3_mc();
	this.object_6.setTransform(555,232);

	this.object_8 = new lib.object_8_3_mc();
	this.object_8.setTransform(400,300);

	this.object_9 = new lib.object_9_3_mc();
	this.object_9.setTransform(700,300);

	this.object_10 = new lib.object_10_3_mc();
	this.object_10.setTransform(606,207);

	this.object_12 = new lib.object_12_3_mc();
	this.object_12.setTransform(400,300);

	this.object_13 = new lib.object_13_3_mc();
	this.object_13.setTransform(700,300);

	this.object_14 = new lib.object_14_3_mc();
	this.object_14.setTransform(280,295);

	this.hero_3 = new lib.mulan_for_dressup();
	this.hero_3.setTransform(177,550);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_6}]},3).to({state:[]},1).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[{t:this.object_10}]},1).to({state:[]},1).to({state:[{t:this.object_12}]},1).to({state:[{t:this.object_13}]},1).to({state:[{t:this.object_14}]},1).to({state:[{t:this.hero_3}]},1).wait(1));

	// objects
	this.instance = new lib.hero3_1();
	this.instance.setTransform(400,300);

	this.subject_2 = new lib.subject_2_3_mc();
	this.subject_2.setTransform(400,300);

	this.subject_3 = new lib.subject_3_3_mc();
	this.subject_3.setTransform(400,300);

	this.subject_4 = new lib.subject_4_3_mc();
	this.subject_4.setTransform(400,300);

	this.subject_5 = new lib.subject_5_3_mc();
	this.subject_5.setTransform(400,300);

	this.subject_6 = new lib.subject_6_3_mc();
	this.subject_6.setTransform(400,300);

	this.subject_7 = new lib.subject_7_3_mc();
	this.subject_7.setTransform(400,300);

	this.subject_8 = new lib.hero3_15();
	this.subject_8.setTransform(400,300);

	this.subject_9 = new lib.subject_9_3_mc();
	this.subject_9.setTransform(400,300);

	this.subject_10 = new lib.subject_10_3_mc();
	this.subject_10.setTransform(400,300);

	this.subject_11 = new lib.subject_11_3_mc();
	this.subject_11.setTransform(400,300);

	this.subject_12 = new lib.hero3_21();
	this.subject_12.setTransform(400,300);

	this.subject_13 = new lib.subject_13_2_mc();
	this.subject_13.setTransform(400,300);

	this.instance_1 = new lib.hero3_23();
	this.instance_1.setTransform(400,300);

	this.instance_2 = new lib.background_1_img();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-318.6,1450.9,953.7);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,-318.6,1200,918.7), rect, rect, rect, rect, rect, new cjs.Rectangle(-200,-139,1200,739), rect=new cjs.Rectangle(-200,-318.6,1200,918.7), rect, rect, new cjs.Rectangle(-200,-139,1200,739), rect=new cjs.Rectangle(-200,-318.6,1200,918.7), rect, new cjs.Rectangle(-200,-318.6,1200,1317.4)];


(lib.quest_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(320,455,1,1,15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{rotation:15,skewX:0,skewY:0,x:320,y:455,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:-45,skewY:135,x:353,y:189,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:60.5,skewX:0,skewY:0,x:155.1,y:213,regX:0.1,regY:-0.1,scaleX:0.833,scaleY:0.833}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:15,skewX:0,skewY:0,x:550,y:300,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:-90,skewY:90,x:413,y:461,regX:0,regY:0,scaleX:0.833,scaleY:0.833}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:-90,skewY:90,x:471,y:465.1,regX:0.1,regY:0,scaleX:0.833,scaleY:0.833}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_4 = new lib.semicircular_arrow_1_2_mc();
	this.object_4.setTransform(176,221,0.662,0.662,90);

	this.object_6 = new lib.semicircular_arrow_2_2_mc();
	this.object_6.setTransform(102.1,280,0.662,0.662,0,0,0,0.1,0);

	this.object_7 = new lib.semicircular_arrow_3_2_mc();
	this.object_7.setTransform(360,283,0.662,0.662,45);

	this.object_9 = new lib.round_arrow_4_2_mc();
	this.object_9.setTransform(297.2,315.8,0.786,0.786,0,0,180,1.1,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_4}]},3).to({state:[]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[]},1).to({state:[{t:this.object_9}]},1).to({state:[]},1).wait(2));

	// indicator
	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(400,-160);

	this.hint_mc = new lib.hint_mc();
	this.hint_mc.setTransform(400,-250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).wait(1));

	// tools
	this.dressupPanel_11_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_11_mc.setTransform(560,300);
	this.dressupPanel_11_mc._off = true;

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_11_mc).wait(10).to({_off:false},0).wait(1));

	// objects
	this.object_1 = new lib.object_1_2_mc();
	this.object_1.setTransform(334,452);

	this.object_2 = new lib.object_2_2_mc();
	this.object_2.setTransform(275,220);

	this.object_3 = new lib.object_3_2_mc();
	this.object_3.setTransform(148,232);

	this.object_5 = new lib.object_5_2_mc();
	this.object_5.setTransform(640,290);

	this.object_8 = new lib.object_8_2_mc();
	this.object_8.setTransform(413,475);

	this.object_10 = new lib.object_10_2_mc();
	this.object_10.setTransform(465,491);

	this.hero_2 = new lib.tiana_for_dressup();
	this.hero_2.setTransform(177,550);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[{t:this.object_3}]},1).to({state:[]},1).to({state:[{t:this.object_5}]},1).to({state:[]},1).to({state:[{t:this.object_8}]},2).to({state:[]},1).to({state:[{t:this.object_10}]},1).to({state:[{t:this.hero_2}]},1).wait(1));

	// objects
	this.subject_1 = new lib.subject_1_2_mc();
	this.subject_1.setTransform(400,300);

	this.instance = new lib.hero2_3();
	this.instance.setTransform(400,300);

	this.subject_3 = new lib.subject_3_2_mc();
	this.subject_3.setTransform(400,300);

	this.subject_4 = new lib.subject_4_2_mc();
	this.subject_4.setTransform(400,300);

	this.subject_5 = new lib.subject_5_2_mc();
	this.subject_5.setTransform(400,300);

	this.subject_6 = new lib.subject_6_2_mc();
	this.subject_6.setTransform(400,300);

	this.subject_7 = new lib.subject_7_2_mc();
	this.subject_7.setTransform(400,300);

	this.subject_8 = new lib.subject_8_2_mc();
	this.subject_8.setTransform(400,300);

	this.subject_9 = new lib.subject_9_2_mc();
	this.subject_9.setTransform(400,300);

	this.subject_10 = new lib.subject_10_2_mc();
	this.subject_10.setTransform(400,300);

	this.instance_1 = new lib.background_1_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-318.6,1200,918.7);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,-318.6,1200,1184.6), rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-200,-318.6,1200,1317.4)];


(lib.quest_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]}).to({state:[{t:this.pointer_1,p:{rotation:45,x:700,y:185,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:150,y:210,skewX:-45,skewY:135,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:-45,x:402,y:341,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:-15,x:280.2,y:194.2,skewX:0,skewY:0,regX:0.1,regY:0.2}},{t:this.pointer_2,p:{x:459.6}}]},1).to({state:[{t:this.pointer_1,p:{rotation:15,x:312,y:334,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:15,x:390,y:460,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:50,y:300,skewX:0,skewY:180,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2,p:{x:460}}]},1).wait(1));

	// arrows
	this.object_4 = new lib.semicircular_arrow_1_1_mc();
	this.object_4.setTransform(630,330.1,0.852,0.852,45,0,0,0.1,0.1);

	this.object_8 = new lib.semicircular_arrow_2_1_mc();
	this.object_8.setTransform(380.1,380.1,0.852,0.852,0,-45,135,0,0.1);

	this.object_10 = new lib.semicircular_arrow_12_1_mc();
	this.object_10.setTransform(435,299.9,0.783,0.783,135,0,0,-0.1,0.1);

	this.object_11 = new lib.round_arrow_3_1_mc();
	this.object_11.setTransform(165.8,383.7,0.643,0.643,0,0,0,1.2,1.1);

	this.object_12 = new lib.round_arrow_4_1_mc();
	this.object_12.setTransform(391.8,356.7,0.643,0.643,0,0,0,1.2,1.1);

	this.object_13 = new lib.semicircular_arrow_5_1_mc();
	this.object_13.setTransform(476.1,172,0.681,0.681,0,-90,90,-0.1,0.1);

	this.object_14 = new lib.semicircular_arrow_6_1_mc();
	this.object_14.setTransform(520.1,378.1,0.681,0.681,0,-26.3,153.7,-0.1,0.2);

	this.object_15 = new lib.semicircular_arrow_13_1_mc();
	this.object_15.setTransform(438,285.9,0.783,0.783,135,0,0,-0.1,0.1);

	this.object_16 = new lib.semicircular_arrow_7_1_mc();
	this.object_16.setTransform(298.1,219,0.681,0.681,45,0,0,0.1,-0.1);

	this.object_17 = new lib.semicircular_arrow_8_1_mc();
	this.object_17.setTransform(411.1,131,0.662,0.662,90,0,0,0,-0.1);

	this.object_18 = new lib.semicircular_arrow_9_1_mc();
	this.object_18.setTransform(383.1,324.1,0.662,0.662,0,-90,90,0.1,0.1);

	this.object_19 = new lib.semicircular_arrow_10_1_mc();
	this.object_19.setTransform(457,352,0.662,0.662,0,-90,90);

	this.object_20 = new lib.semicircular_arrow_14_1_mc();
	this.object_20.setTransform(388,309.9,0.783,0.783,135,0,0,-0.1,0.1);

	this.object_21 = new lib.semicircular_arrow_11_1_mc();
	this.object_21.setTransform(370.1,261,0.783,0.783,0,-45,135,-0.1,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_4}]},3).to({state:[]},1).to({state:[{t:this.object_8}]},3).to({state:[]},1).to({state:[{t:this.object_10}]},1).to({state:[{t:this.object_11}]},1).to({state:[{t:this.object_12}]},1).to({state:[{t:this.object_13}]},1).to({state:[{t:this.object_14}]},1).to({state:[{t:this.object_15}]},1).to({state:[{t:this.object_16}]},1).to({state:[{t:this.object_17}]},1).to({state:[{t:this.object_18}]},1).to({state:[{t:this.object_19}]},1).to({state:[{t:this.object_20}]},1).to({state:[{t:this.object_21}]},1).to({state:[]},1).wait(2));

	// indicator
	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(400,-160);

	this.hint_mc = new lib.hint_mc();
	this.hint_mc.setTransform(400,-250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]},1).wait(1));

	// tools
	this.dressupPanel_23_mc = new lib.dressupPanel_1_mc();
	this.dressupPanel_23_mc.setTransform(560,300);
	this.dressupPanel_23_mc._off = true;

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_23_mc).wait(22).to({_off:false},0).wait(1));

	// objects
	this.object_1 = new lib.object_1_1_mc();
	this.object_1.setTransform(370,400);

	this.object_2 = new lib.object_2_1_mc();
	this.object_2.setTransform(750,226);

	this.object_3 = new lib.object_3_1_mc();
	this.object_3.setTransform(140,245);

	this.object_5 = new lib.object_5_1_mc();
	this.object_5.setTransform(410,320);

	this.object_6 = new lib.object_6_1_mc();
	this.object_6.setTransform(380,200);

	this.object_7 = new lib.object_7_1_mc();
	this.object_7.setTransform(390,390);

	this.object_9 = new lib.object_9_1_mc();
	this.object_9.setTransform(405,455);

	this.object_22 = new lib.object_22_1_mc();
	this.object_22.setTransform(15,274);

	this.hero_1 = new lib.elsa_for_dressup();
	this.hero_1.setTransform(177,550);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[{t:this.object_3}]},1).to({state:[]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[]},1).to({state:[{t:this.object_9}]},1).to({state:[]},1).to({state:[{t:this.object_22}]},12).to({state:[{t:this.hero_1}]},1).wait(1));

	// objects
	this.subject_1 = new lib.subject_1_1_mc();
	this.subject_1.setTransform(400,300);

	this.subject_2 = new lib.subject_2_1_mc();
	this.subject_2.setTransform(400,300);

	this.subject_3 = new lib.subject_3_1_mc();
	this.subject_3.setTransform(400,300);

	this.subject_4 = new lib.subject_4_1_mc();
	this.subject_4.setTransform(400,300);

	this.instance = new lib.hero1_9();
	this.instance.setTransform(400,300);

	this.subject_6 = new lib.subject_6_1_mc();
	this.subject_6.setTransform(400,300);

	this.subject_7 = new lib.subject_7_1_mc();
	this.subject_7.setTransform(400,300);

	this.subject_8 = new lib.subject_8_1_mc();
	this.subject_8.setTransform(400,300);

	this.subject_9 = new lib.subject_9_1_mc();
	this.subject_9.setTransform(400,300);

	this.subject_10 = new lib.subject_10_1_mc();
	this.subject_10.setTransform(400,300);

	this.subject_11 = new lib.subject_11_1_mc();
	this.subject_11.setTransform(400,300);

	this.subject_12 = new lib.subject_12_1_mc();
	this.subject_12.setTransform(400,300);

	this.subject_13 = new lib.subject_13_1_mc();
	this.subject_13.setTransform(400,300);

	this.subject_14 = new lib.subject_14_1_mc();
	this.subject_14.setTransform(400,300);

	this.subject_15 = new lib.subject_15_1_mc();
	this.subject_15.setTransform(400,300);

	this.subject_16 = new lib.subject_16_1_mc();
	this.subject_16.setTransform(400,300);

	this.subject_17 = new lib.subject_17_1_mc();
	this.subject_17.setTransform(400,300);

	this.subject_18 = new lib.subject_18_1_mc();
	this.subject_18.setTransform(400,300);

	this.subject_19 = new lib.subject_19_1_mc();
	this.subject_19.setTransform(400,300);

	this.subject_20 = new lib.subject_20_1_mc();
	this.subject_20.setTransform(400,300);

	this.subject_21 = new lib.subject_21_1_mc();
	this.subject_21.setTransform(400,300);

	this.subject_22 = new lib.subject_22_1_mc();
	this.subject_22.setTransform(400,300);

	this.instance_1 = new lib.background_1_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).to({state:[{t:this.subject_18}]},1).to({state:[{t:this.subject_19}]},1).to({state:[{t:this.subject_20}]},1).to({state:[{t:this.subject_21}]},1).to({state:[{t:this.subject_22}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-318.6,1389.1,918.7);
p.frameBounds = [rect, rect=new cjs.Rectangle(-579.9,-318.6,1927.8,1503.7), rect, rect, new cjs.Rectangle(-200,-318.6,1200,1274.3), rect=new cjs.Rectangle(-200,-318.6,1200,1672.1), rect, rect, rect, new cjs.Rectangle(-1398,-318.6,2398,1145.4), rect=new cjs.Rectangle(-200,-318.6,1200,1145.4), rect, rect, rect, new cjs.Rectangle(-1398,-318.6,2398,1145.4), rect=new cjs.Rectangle(-200,-318.6,1200,1145.4), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-200,-318.6,1200,1317.4)];


(lib.photoContainer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_btn = new lib.logo_0_mc();
	this.logo_btn.setTransform(100.1,40,0.29,0.29,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.logo_btn).wait(1));

	// heroes
	this.heroes_mc = new lib.heroes_mc();
	this.heroes_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.heroes_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,916.7);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(560.1,530.1,0.75,0.75,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,700,0.75,0.75);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_3_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-318.6,1450.9,1078.7);
p.frameBounds = [rect];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(560.1,530.1,0.75,0.75,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,700,0.75,0.75);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_2_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-318.6,1200,1078.7);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(560.1,530.1,0.75,0.75,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,700,0.75,0.75);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_1_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-318.6,1389.1,1078.7);
p.frameBounds = [rect];


(lib.ResultScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// filters
	this.filters_animation_mc = new lib.filters_animation_mc();

	this.timeline.addTween(cjs.Tween.get(this.filters_animation_mc).wait(1));

	// btn
	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(530,535);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(270,535);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.facebook_btn = new lib.facebook_btn();
	this.facebook_btn.setTransform(100,700);
	new cjs.ButtonHelper(this.facebook_btn, 0, 1, 2, false, new lib.facebook_btn(), 3);

	this.playAgain_btn = new lib.play_again_btn();
	this.playAgain_btn.setTransform(100,500);
	new cjs.ButtonHelper(this.playAgain_btn, 0, 1, 2, false, new lib.play_again_btn(), 3);

	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(700,500);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.moreGames_btn},{t:this.photo_btn},{t:this.playAgain_btn},{t:this.facebook_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// free_games
	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(580,700);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.freeGames_mc).wait(1));

	// banners
	this.banner_2_mc = new lib.banner_2_mc();
	this.banner_2_mc.setTransform(720,-200,0.923,0.923);

	this.banner_1_mc = new lib.banner_1_mc();
	this.banner_1_mc.setTransform(80,-200,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.banner_1_mc},{t:this.banner_2_mc}]}).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.012;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_mc();
	this.photoContainer_mc.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-319.9,1200,1236.6);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "64px 'Arial'", "#FF0000");
	this.text.lineHeight = 74;
	this.text.lineWidth = 252;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();

	this.instance_1 = new lib.CopyrightScreen();

	this.instance_2 = new lib.WelcomeScreen();
	this.instance_2.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_3 = new lib.SelectionScreen();
	this.instance_3.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_4 = new lib.LocationScreen_1();
	this.instance_4.setTransform(400,213,1,1,0,0,0,400,213);

	this.instance_5 = new lib.LocationScreen_2();
	this.instance_5.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_6 = new lib.LocationScreen_3();
	this.instance_6.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_7 = new lib.ResultScreen();
	this.instance_7.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.instance_8 = new lib.InstructionScreen();

	this.gravity_explosion_comp = new lib.GravityExplosionMC();
	this.gravity_explosion_comp.setTransform(350,50);

	this.instance_9 = new lib.TrackMove();
	this.instance_9.setTransform(275,50);

	this.instance_10 = new lib.Cursor();
	this.instance_10.setTransform(190,50);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(120,50);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(50,50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_10},{t:this.instance_9},{t:this.gravity_explosion_comp}]},1).to({state:[]},1).wait(9));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,256.5,75.5);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,600), rect, new cjs.Rectangle(-200,0,1200,1058.7), new cjs.Rectangle(-200,0,1200,780), new cjs.Rectangle(-200,-318.6,1389.1,1078.7), new cjs.Rectangle(-200,-318.6,1200,1078.7), new cjs.Rectangle(-200,-318.6,1450.9,1078.7), new cjs.Rectangle(-200,-319.9,1200,1236.6), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(15,0,353,100), rect=null, rect, rect, rect, rect, rect, rect, rect, rect];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,256.5,75.5);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;