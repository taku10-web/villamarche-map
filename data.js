/* ===== VILLA Marché 2027 館内マップ データ =====
   ここを書き換えればアプリの中身が変わります。
   x / y はマップ画像(img/floor.svg 2285x1315)の左上からの位置(%)。位置は2026-12-14の配置図(青=飲食、赤=物販)の枠に割り当て。30日だけの店と31日だけの店は同じ枠を共有(本人 2026-12-14)。どの店がどの枠かは仮。
   booth はブース番号(決まったら "A-3" などを入れる。空なら「調整中」と表示)。
   day は both(両日) / 30 / 31 / tbd(調整中)。 */
window.VM = {
  event: {
    title: 'VILLA Marché & FreeMarket',
    sub: '第5回 ヴィラマルシェ & フリーマーケット',
    venue: 'ヴィラ・エステリオ(甲府市)',
    days: [
      { key: '30', label: '1/30(土)', start: '2027-01-30T10:00:00+09:00', end: '2027-01-30T16:00:00+09:00' },
      { key: '31', label: '1/31(日)', start: '2027-01-31T10:00:00+09:00', end: '2027-01-31T16:00:00+09:00' }
    ],
    hours: '10:00〜16:00',
    hp: 'https://viilamarche-esterio.hp.peraichi.com/top',
    instagram: 'https://www.instagram.com/villaesterio_event/'
  },
  imgBase: 'https://s3-ap-northeast-1.amazonaws.com/s3.peraichi.com/userData/5f982edd-f120-4bea-ba0b-42ad0a000054/img/',
  genres: {
    kc:   { ja: 'キッチンカー', en: 'KITCHEN CAR',  color: '#A84A24', tint: '#F6E3D8' },
    food: { ja: '飲食',         en: 'FOOD & DRINK', color: '#855E0C', tint: '#F7EDD3' },
    shop: { ja: '物販',         en: 'SHOP',         color: '#98495A', tint: '#F5E4E7' },
    ws:   { ja: '体験',         en: 'WORKSHOP',     color: '#38704F', tint: '#E2EFE7' },
    flea: { ja: 'フリマ',       en: 'FREE MARKET',  color: '#1A6A8E', tint: '#DCEBF3' }
  },
  shops: [{"code":"KC01","g":"kc","no":1,"name":"天や和んや 井の吉","kana":"てんやわんやいのきち","item":"天丼・揚げ団子","day":"both","ig":"truck.inokichi","booth":"キッチンカーエリア","img":"c050535e-c250-4928-8dd6-9d1d2837f06d","x":82.54,"y":20.23},
{"code":"KC02","g":"kc","no":2,"name":"LEMONYADE","kana":"れもにゃーど","item":"レモネード・ホットドッグ・スープ ほか","day":"both","ig":"lemonyade2021","booth":"キッチンカーエリア","img":"782394e1-5b8c-4ed0-bd1b-686371c48a2e","x":82.54,"y":26.11},
{"code":"KC03","g":"kc","no":3,"name":"Fujiドネルケバブ","kana":"ふじどねるけばぶ","item":"ケバブサンド・肉盛り","day":"both","ig":"vjarrahi","booth":"キッチンカーエリア","img":"2cd6217d-e8d5-431b-aef5-ae4c9c706157","x":82.54,"y":32},
{"code":"KC04","g":"kc","no":4,"name":"月ノ歩キカタ","kana":"つきのあるきかた","item":"ホットサンド・キューバサンド・ドリンク","day":"30","ig":"tsukiaru_food_truck","booth":"キッチンカーエリア","img":"5f3a2cc8-e81a-4ed5-9930-84b286092745","x":81.64,"y":37.89},
{"code":"KC05","g":"kc","no":5,"name":"肉処 千代","kana":"にくどころせんよ","item":"メンチカツ・バーガー・スープ ほか","day":"30","ig":"foodtruck_senyo_kuro","igt":84.24,"booth":"キッチンカーエリア","img":"306663aa-30ef-44fb-b8bc-465da369b431","x":82.54,"y":73.2},
{"code":"KC06","g":"kc","no":6,"name":"チキン南蛮キラクニ","kana":"ちきんなんばんきらくに","item":"チキン南蛮・ドリンク","day":"both","ig":"kirakuniikou2024","ig2":"sumisakaba_kirakuni_kofu","booth":"キッチンカーエリア","img":"f1b23e49-dd69-4c72-a05f-b0ebb78da163","x":82.54,"y":43.77},
{"code":"KC07","g":"kc","no":7,"name":"LAMB's TRUCK","kana":"らむずとらっく","item":"ラム料理","day":"both","ig":"lambs_truck0723","igt":84.24,"booth":"キッチンカーエリア","img":"4d040d89-3992-414e-abad-ae1eddadc3d2","x":82.54,"y":49.66},
{"code":"KC08","g":"kc","no":8,"name":"いもっぺ","kana":"いもっぺ","item":"つぼ焼き芋","day":"31","ig":"_imoppe","booth":"キッチンカーエリア","img":"3f0fafc7-2e46-486e-a5d3-2612e44e0848","x":83.44,"y":37.89},
{"code":"KC09","g":"kc","no":9,"name":"甲州たこ焼き 道","kana":"こうしゅうたこやきみち","item":"たこ焼き","day":"both","ig":"koshu_takoyaki_michi","booth":"キッチンカーエリア","img":"747bcec9-ffaa-49e9-abad-2c53ddf501c7","x":82.54,"y":55.54},
{"code":"KC10","g":"kc","no":10,"name":"First step","kana":"ふぁーすとすてっぷ","item":"チュロス・揚げパン","day":"30","ig":"first_step70","booth":"キッチンカーエリア","img":"5fd62ab6-60fd-4159-8ce0-2cf4882a8831","x":82.54,"y":79.09},
{"code":"KC11","g":"kc","no":11,"name":"ほっこりキッチン","kana":"ほっこりきっちん","item":"わたがし","day":"both","ig":"hokkori_kitchen_yamanashi","booth":"キッチンカーエリア","img":"e5db2f99-c2dc-46d5-a2c6-4899cd6b59c7","x":82.54,"y":61.43},
{"code":"KC12","g":"kc","no":12,"name":"夢まち","kana":"ゆめまち","item":"スイーツ","day":"both","ig":"yumemachi1155","booth":"キッチンカーエリア","img":"c37050ed-c054-4d50-9036-23df7820231b","x":82.54,"y":67.32},
{"code":"KC13","g":"kc","no":13,"name":"フレフルエシカル","kana":"ふれふるえしかる","item":"キーマカレー・わたあめ・チュロス・オニオングラタンスープ","day":"both","ig":"sdgsyamanashi","booth":"キッチンカーエリア","img":"4296260a-f311-43f7-863a-9ef2e302ce35","x":82.54,"y":67.32},
{"code":"KC14","g":"kc","no":14,"name":"ChezBAKU","kana":"しぇばく chez baku","item":"クレープ・ドリンク","day":"both","ig":"chezbaku","booth":"キッチンカーエリア","img":"9fcb933f-f486-49ec-9a6a-e52f0f6c3817","x":82.54,"y":67.32},
{"code":"FOOD01","g":"food","no":1,"name":"えんむすび","kana":"えんむすび","item":"おむすび","day":"31","ig":"enmusubi0828","booth":"F7","img":"d49d7287-71f0-41fb-9e89-d2b8e0a73145","x":21.03,"y":38.67},
{"code":"FOOD02","g":"food","no":2,"name":"おむすび屋 坤","kana":"おむすびやこん","item":"おにぎり","day":"both","ig":"omusubi_kon","booth":"F1","img":"48325f2c-f8c9-41b1-9482-074e90eba6bd","x":36.91,"y":62.59},
{"code":"FOOD03","g":"food","no":3,"name":"Haru café","kana":"はるかふぇ","item":"シフォンケーキ・シフォンラスク","day":"both","ig":"harucafe__chiffon","booth":"F3","img":"a2790e05-ef40-4a65-a51f-310de4d2a7dd","x":37.48,"y":53.31},
{"code":"FOOD04","g":"food","no":4,"name":"菓子処 むらた","kana":"かしどころむらた","item":"和菓子","day":"30","ig":"kashi_murata","booth":"F7","img":"165f398d-1d03-489e-9378-d4f9b423214b","x":19.23,"y":38.67},
{"code":"FOOD05","g":"food","no":5,"name":"コリアンキッチン Mikan","kana":"こりあんきっちんみかん","item":"韓国料理","day":"30","ig":"suminken","booth":"F4","img":"6fdda5aa-9759-4412-b81f-d031a3bef7cd","x":36.58,"y":47.68},
{"code":"FOOD11","g":"food","no":11,"name":"Bake stand Mikan","kana":"べいくすたんどみかん べーぐる","item":"ベーグル・チャンククッキー","day":"31","ig":"suminken","booth":"F4","img":"c62b666a-b122-4d15-ad9e-31b06afb0643","x":38.38,"y":47.68},
{"code":"FOOD06","g":"food","no":6,"name":"Shoco","kana":"しょこ","item":"コーヒー・焼き菓子","day":"30","ig":"shoco_coffee_bake","booth":"F6","img":"7b782507-ab7d-40d3-9659-325fb818825a","x":19.17,"y":46.39},
{"code":"FOOD07","g":"food","no":7,"name":"LEGARE","kana":"れがーれ","item":"ワイン・ジュース","day":"both","ig":"original.wine","booth":"F2","img":"d740c198-b8a1-4372-aeda-36fcd5cd3e88","x":32.1,"y":62.7},
{"code":"FOOD08","g":"food","no":8,"name":"黒坂野営喫茶","kana":"くろさかやえいきっさ","item":"国産小麦のドーナツ","day":"31","ig":"cafe_kurosaka","igt":79.24,"booth":"F6","img":"11dd0bca-dfba-4145-a210-6a3b1471f76a","x":20.97,"y":46.39},
{"code":"FOOD10","g":"food","no":10,"name":"ITOMA CHOCOLATE","kana":"いとまちょこれーと","item":"クラフトチョコレート・ホットチョコレート","day":"both","ig":"itomachocolate","booth":"F5","img":"8e8c4c16-6b02-43e2-bc6f-cb5de953ddfa","x":37.48,"y":42.05},
{"code":"SHOP01","g":"shop","no":1,"name":"やぎまる","kana":"やぎまる","item":"似顔絵・イラストグッズ","day":"both","ig":"yagimaru_123","booth":"S6","img":"d9a286e2-66eb-49d5-b070-355e0a883f78","x":32.3,"y":39.81},
{"code":"SHOP02","g":"shop","no":2,"name":"Ravir","kana":"らびーる","item":"リボンヘアアクセサリー","day":"both","ig":"ravir.megu","booth":"S10","img":"4b648aee-882f-4533-95de-bac378fd9677","x":25.01,"y":23.73},
{"code":"SHOP03","g":"shop","no":3,"name":"LOHAS","kana":"ろはす","item":"洋服","day":"both","ig":"lohas_select","igt":83.68,"booth":"S9","img":"34ca3650-1db7-4308-a1c8-25ab9807f430","x":29.96,"y":23.73},
{"code":"SHOP04","g":"shop","no":4,"name":"MW.","kana":"えむだぶりゅー","item":"アクセサリー","day":"31","ig":"handmade_mw","booth":"S15","img":"a8ca61c2-b6d7-4953-a199-5e74ec2e0905","x":16.65,"y":12.78},
{"code":"SHOP05","g":"shop","no":5,"name":"＊Poche de la tarte＊","kana":"ぽしぇどぅらたると","item":"天然石アクセサリー・ブレスレット","day":"30","ig":"pochedelatarte","booth":"S8","img":"851dd3d1-63c5-495e-a650-e721eeb318f1","x":34.0,"y":23.73},
{"code":"SHOP06","g":"shop","no":6,"name":"yukiusagi","kana":"ゆきうさぎ","item":"木製カトラリー・名入れ","day":"both","ig":"yukiusagi_spoon","booth":"S3","img":"058b658e-06a7-4d3b-a45f-2eb1f942bb0b","x":40.59,"y":42.05},
{"code":"SHOP07","g":"shop","no":7,"name":"花とアクセサリー Calm","kana":"はなとあくせさりーかーむ","item":"ハンドメイドアクセサリー","day":"31","ig":"flo_calm","booth":"S8","img":"8676f52f-a9e8-4dfa-93c1-969043a0ca9e","x":35.8,"y":23.73},
{"code":"SHOP08","g":"shop","no":8,"name":"古着屋BlueBee","kana":"ふるぎやぶるーびー","item":"古着（ノースフェイス中心）","day":"both","ig":"bluebee.furugiya","booth":"S5","src":"img/shops/vm2027_SHOP08.jpg","img":"350853b2-e1be-4235-93ab-6dcea0af1eaa","x":28.62,"y":45.97},
{"code":"SHOP09","g":"shop","no":9,"name":"mee's accessory","kana":"みーずあくせさりー","item":"イヤリング・ピアス","day":"both","ig":"mees_accessory","booth":"S14","img":"333bd068-3a5b-4ca6-9b7f-708a38df9519","x":19.08,"y":7.15},
{"code":"SHOP10","g":"shop","no":10,"name":"丸幸産業（株）","kana":"まるこうさんぎょう そめものやのよーへー","item":"手ぬぐい・巾着・Tシャツ ほか","day":"both","ig":"marukousangyou","booth":"S2","img":"a8a82650-1e02-43bb-b6da-52f9b123e9f4","x":40.59,"y":47.68},
{"code":"SHOP11","g":"shop","no":11,"name":"たにく屋nico","kana":"たにくやにこ","item":"多肉植物・関連グッズ","day":"30","ig":"taniku25","booth":"S1","img":"d3073e80-c6b4-4cb9-97be-fa67511b49b5","x":40.59,"y":53.31},
{"code":"SHOP12","g":"shop","no":12,"name":"komorebi","kana":"こもれび","item":"天然石の一輪挿し・キーチャーム","day":"30","ig":"komo_re_bi","igt":83.68,"booth":"S15","img":"3988c121-55da-4409-a19f-20793578a795","x":14.85,"y":12.78},
{"code":"FOOD12","g":"food","no":12,"name":"Chi-Agri","kana":"ちあぐり","item":"お弁当・お惣菜","day":"31","ig":"comorebibase_cafe","booth":"F8","img":"96d95b60-644d-452d-8767-14e66b0a28da","x":22.26,"y":31.94},
{"code":"FOOD09","g":"food","no":9,"name":"八ヶ岳いとし野ファーム","kana":"やつがたけいとしのふぁーむ","item":"焼き芋・サツマイモチップス","day":"30","ig":"yatugatake_itoshino","booth":"F8","img":"a84a8924-08e0-456b-8d6e-d49e37b62410","x":20.46,"y":31.94},
{"code":"WS01","g":"ws","no":1,"name":"ならいごと処LUANA","kana":"ならいごとどころるあな","item":"キーホルダーづくり体験・販売","day":"both","ig":"443_luana","igt":83.68,"booth":"S13","img":"2c0573e1-3df0-46d1-a42a-843d0d6f4598","x":21.01,"y":14.14},
{"code":"WS02","g":"ws","no":2,"name":"TE to ME／yukomo","kana":"てとめ ゆこも","item":"似顔絵・イラスト・ワークショップ","day":"both","ig":"tetome_illust","ig2":"yukomo_illust","booth":"S4","img":"046c5bac-97eb-4d75-9cf7-fc742d1f00ab","x":32.3,"y":45.97},
{"code":"WS03","g":"ws","no":3,"name":"handmade〜凛〜","kana":"はんどめいどりん","item":"押し花アート・フラワーバルーン体験","day":"30","ig":"handmade_rin__","igt":77.08,"booth":"S12","img":"f09fd428-6020-4f18-8ae3-469055a33515","x":28.05,"y":14.98},
{"code":"WS04","g":"ws","no":4,"name":"オーサムキャンプ","kana":"おーさむきゃんぷ","item":"レーザー彫刻（名入れ木工）","day":"both","ig":"awesome_camp_inc","igt":83.68,"booth":"S7","img":"b1eab7c7-a885-4323-ad41-50a973ce4e84","x":28.62,"y":39.81},
{"code":"WS05","g":"ws","no":5,"name":"orchidée","kana":"おるきで おーきっど orchidee らんこ","item":"ヘアアレンジ","day":"30","ig":"flr0n_","igt":86.18,"booth":"S11","img":"3525127f-8e2d-4d55-9197-3490a2b075db","x":34.57,"y":14.6},
{"code":"WS06","g":"ws","no":6,"name":"名取ありさ","kana":"なとりありさ れがーれ にがおえ","item":"似顔絵（iPadで制作）","day":"30","ig":"arisa.art13","igt":84.93,"booth":"F2","img":"33855560-02c8-49cf-89a8-a7a631c09de0","x":32.1,"y":62.7}],
  /* 施設(マップ上のアイコン)。kind: wc / info / baby / smoke / gate / tour / flea / hq */
  // 景観写真(本人が場所を指定 12/23)。押すと写真が出る。photo:true はフォトスポット
  /* 景観写真(12/23 本人の指示でマップからは外した。写真は img/spots に残してある) */
  spots: [],
  places: [
    {"kind":"wc","name":"トイレ(ホワイエ横)","x":4,"y":24},
    {"kind":"wc","name":"トイレ","x":33,"y":10},
    {"kind":"wc","name":"トイレ","x":69,"y":41},
    {"kind":"fc","name":"フードコート(披露宴会場)","label":"フードコート","x":10.6,"y":38.9,"img":"banquet-hall"},
    {"kind":"flea","name":"フリーマーケット会場","x":72,"y":65,"go":"flea"},
    {"kind":"baby","name":"授乳室(場所は確認中)","x":41.4,"y":23.2},
    {"kind":"smoke","name":"喫煙所","x":46,"y":4}
  ],
  /* マップ上の文字(タップできない案内) */
  labels: [{"t":"ドレス展示場","x":49,"y":21}],
  /* フリマ区画。出品ジャンルが決まったら cat に入れる(例: '子ども服・おもちゃ') */
  flea: {
    note: '区画は横2m×奥行1.7m。番号は 右の壁ぎわ(窓側→奥)→中央右の列(奥→窓側)→中央左の列(窓側→奥)→左の壁ぎわ(奥→窓側)と、列ごとに折り返す順です。',
    layout: [[1,84,115,99,133],[2,84,95,99,113],[3,84,75,99,93],[4,84,55,99,73],[5,51,15,66,33],[6,51,35,66,53],[7,51,55,66,73],[8,51,75,66,93],[9,51,95,66,113],[10,51,115,66,133],[11,51,135,66,153],[12,51,155,66,173],[13,34,155,49,173],[14,34,135,49,153],[15,34,115,49,133],[16,34,95,49,113],[17,34,75,49,93],[18,34,55,49,73],[19,34,35,49,53],[20,34,15,49,33],[21,1,55,16,73],[22,1,75,16,93],[23,1,95,16,113],[24,1,115,16,133],[25,1,135,16,153],[26,1,155,16,173]],
    slots: {},
    /* フリマの出店(出展者一覧・マップに出る)。番号と販売物だけで名前は載せない(本人 12/23)。例: {day:'30', no:1, item:'子ども服'} */
    list: []
  },
  /* 館内イベント(決まったら追加。time・place は空でもよい) */
  events: [
    { title: '甲府花嫁フェス in ヴィラマルシェ', time: '両日 10:00〜16:00・参加無料・予約不要', place: 'チャペル特設カウンター', text: '「結婚式って、いくらかかるの？」を、その場で。見積アプリで結婚式・フォトウエディングの費用をシミュレーション。体験したおふたりには抽選会・カラー診断・ドレス試着チケットのプレゼントも。', href: '#/mitsumori', btn: '見積もり体験をくわしく見る' },
    { title: 'チャペル・館内の見学', time: '随時', place: '館内', text: '普段は入れない式場の中を見学できます。' },
    { title: '衣裳展示', time: '両日', place: 'チャペル・エステリオブース', text: 'ドレス・和装・七五三の衣裳と写真パネルを展示します。' }
  ],
  /* ヴィラ・エステリオのこと(本文は原稿待ち) */
  reads: []
};
