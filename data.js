/* ===== VILLA Marché 2027 館内マップ データ =====
   ここを書き換えればアプリの中身が変わります。
   x / y は会場部分(2285x1315)の左上からの位置(%)。マップ画像(img/floor.svg)はその左に130px、下に450px広く、左の道路より外は x がマイナス、下の道路より外は y が100を超える。位置は2026-12-14の配置図(青=飲食、赤=物販)の枠に割り当て。30日だけの店と31日だけの店は同じ枠を共有(本人 2026-12-14)。どの店がどの枠かは今の形で確定(本人 12/28)。
   booth はブース番号(決まったら "A-3" などを入れる。空なら「調整中」と表示)。
   KC08(いもっぺ)はテントの店なので g は food(本人 12/28)。code は紹介画像の名前とお気に入りの保存に使うので変えない。
   day は both(両日) / 30 / 31 / tbd(調整中)。 */
window.VM = {
  event: {
    title: 'VILLA Marché & Flea Market',
    sub: '第5回 ヴィラマルシェ & フリーマーケット',
    venue: 'ヴィラ・エステリオ(甲府市)',
    days: [
      { key: '30', label: '1/30(土)', start: '2027-01-30T10:00:00+09:00', end: '2027-01-30T16:00:00+09:00' },
      { key: '31', label: '1/31(日)', start: '2027-01-31T10:00:00+09:00', end: '2027-01-31T16:00:00+09:00' }
    ],
    hours: '10:00〜16:00',
    hp: 'https://viilamarche-esterio.hp.peraichi.com/top',
    instagram: 'https://www.instagram.com/villaesterio_event/',
    /* トップの「ご来場の前に」(本人 12/26)。ig:true は公式Instagramへのリンクを付ける。駐車場の無料・約80台も本人 12/26。場所も本人 12/26 */
    info: [
      { t: '駐車場', d: '無料駐車場があります(約80台)。場所はマップの「メイン駐車場」「第2駐車場」「第3駐車場」です。' },
      { t: '悪天候時', d: '悪天候などで事故の恐れがある場合は、開催を中止します。中止の場合は、当日の朝にInstagramでお知らせします。', ig: true },
      { t: 'お支払い', d: 'お支払い方法はお店ごとに異なります。各店舗でご確認ください。' }
    ]
  },
  imgBase: 'https://s3-ap-northeast-1.amazonaws.com/s3.peraichi.com/userData/5f982edd-f120-4bea-ba0b-42ad0a000054/img/',
  genres: {
    kc:   { ja: 'キッチンカー', en: 'KITCHEN CAR',  color: '#A84A24', tint: '#F6E3D8' },
    food: { ja: '飲食',         en: 'FOOD & DRINK', color: '#855E0C', tint: '#F7EDD3' },
    shop: { ja: '物販',         en: 'SHOP',         color: '#98495A', tint: '#F5E4E7' },
    ws:   { ja: '体験',         en: 'WORKSHOP',     color: '#38704F', tint: '#E2EFE7' },
    flea: { ja: 'フリマ',       en: 'FREE MARKET',  color: '#1A6A8E', tint: '#DCEBF3' }
  },
  shops: [{"code":"KC01","g":"kc","no":1,"name":"天や和んや 井の吉","kana":"てんやわんやいのきち","item":"天丼・揚げ団子","day":"both","ig":"truck.inokichi","booth":"K12","img":"88a76fa3-4816-4097-bf2e-f5d04e6671a6","x":79.43,"y":101.83},
{"code":"KC02","g":"kc","no":2,"name":"LEMONYADE","kana":"れもにゃーど","item":"レモネード・ホットドッグ・スープ ほか","day":"both","ig":"lemonyade2021","booth":"K7","img":"fae7c70a-cb36-4454-9d75-f08272b577cb","x":61.88,"y":87.76},
{"code":"KC03","g":"kc","no":3,"name":"Fujiドネルケバブ","kana":"ふじどねるけばぶ","item":"ケバブサンド・肉盛り","day":"both","ig":"vjarrahi","booth":"K8","img":"c47cb66b-6b73-4aa9-bceb-08a66b8fbe3f","x":62.01,"y":97.57},
{"code":"KC04","g":"kc","no":4,"name":"月ノ歩キカタ","kana":"つきのあるきかた","item":"ホットサンド・キューバサンド・ドリンク","day":"30","ig":"tsukiaru_food_truck","booth":"K9","img":"58ec5a49-7f84-4ce5-9129-22c3dc664457","x":44.81,"y":89.05},
{"code":"KC05","g":"kc","no":5,"name":"肉処 千代","kana":"にくどころせんよ","item":"メンチカツ・バーガー・スープ ほか","day":"30","ig":"foodtruck_senyo_kuro","igt":84.24,"booth":"K13","img":"daf97651-34c2-4bfe-8d82-2de711ced759","x":79.26,"y":91.33},
{"code":"KC06","g":"kc","no":6,"name":"チキン南蛮キラクニ","kana":"ちきんなんばんきらくに","item":"チキン南蛮・ドリンク","day":"both","ig":"kirakuniikou2024","ig2":"sumisakaba_kirakuni_kofu","booth":"K2","img":"767dec42-bf03-467f-9a45-5c2d32461f4b","x":44.81,"y":97.64},
{"code":"KC07","g":"kc","no":7,"name":"LAMB's TRUCK","kana":"らむずとらっく","item":"ラム料理","day":"both","ig":"lambs_truck0723","igt":84.24,"booth":"K10","img":"aff74c94-ca21-42e0-82fb-b204d853cbc6","x":68.67,"y":109.58},
{"code":"KC08","g":"food","no":13,"name":"いもっぺ","kana":"いもっぺ","item":"つぼ焼き芋","day":"31","ig":"_imoppe","booth":"F9","img":"c8e11bfc-8f66-4a18-b085-34e50b70e184","x":21.73,"y":55.25},
{"code":"KC09","g":"kc","no":9,"name":"甲州たこ焼き 道","kana":"こうしゅうたこやきみち","item":"たこ焼き","day":"both","ig":"koshu_takoyaki_michi","booth":"K5","img":"6dacbad2-b7df-4195-a7aa-ac9b7240b310","x":55.40,"y":98.40},
{"code":"KC10","g":"kc","no":10,"name":"First step","kana":"ふぁーすとすてっぷ","item":"チュロス・揚げパン","day":"30","ig":"first_step70","booth":"K6","img":"e5873987-0d69-49e1-8de0-8dda8c9fb5cf","x":55.58,"y":107.22},
{"code":"KC11","g":"kc","no":11,"name":"ほっこりキッチン","kana":"ほっこりきっちん","item":"わたがし","day":"both","ig":"hokkori_kitchen_yamanashi","booth":"K3","img":"5be7295d-bfcd-48fa-a60c-40fd77310224","x":44.77,"y":106.62},
{"code":"KC12","g":"kc","no":12,"name":"夢まち","kana":"ゆめまち","item":"スイーツ","day":"both","ig":"yumemachi1155","booth":"K1","img":"83c9e834-bc02-466f-8e21-eaf6adb9660c","x":62.28,"y":107.76},
{"code":"KC13","g":"kc","no":13,"name":"フレフルエシカル","kana":"ふれふるえしかる","item":"キーマカレー・わたあめ・チュロス・オニオングラタンスープ","day":"both","ig":"sdgsyamanashi","booth":"K4","img":"4bc6cc1d-14eb-4354-8bd2-36da019cad0d","x":54.66,"y":86.16},
{"code":"KC14","g":"kc","no":14,"name":"ChezBAKU","kana":"しぇばく chez baku","item":"クレープ・ドリンク","day":"both","ig":"chezbaku","booth":"K11","img":"953fc470-76a0-437a-8bcf-505460ccbbfd","x":74.49,"y":109.81},
{"code":"KC15","g":"kc","no":15,"name":"キッチンそら","kana":"きっちんそら 家庭料理 kitchen sora","item":"オムそば・焼きそば","day":"31","ig":"kitchen_sora_kateiryouri","igt":78.47,"booth":"K13","img":"9b23dc3c-cf98-4010-994e-b6a880616e8b","x":79.26,"y":91.33},
{"code":"FOOD01","g":"food","no":1,"name":"えんむすび","kana":"えんむすび","item":"おむすび","day":"31","ig":"enmusubi0828","booth":"F7","img":"30b0d28b-87c1-4226-80f9-d7004cbaf985","x":21.03,"y":38.67},
{"code":"FOOD02","g":"food","no":2,"name":"おむすび屋 坤","kana":"おむすびやこん","item":"おにぎり","day":"both","ig":"omusubi_kon","booth":"F1","img":"a8128fa6-ed9e-4f0b-bb6c-8c28c727456a","x":36.91,"y":62.59},
{"code":"FOOD03","g":"food","no":3,"name":"Haru café","kana":"はるかふぇ","item":"シフォンケーキ・シフォンラスク","day":"both","ig":"harucafe__chiffon","booth":"F3","img":"4e4fb7a2-9151-4b85-8148-9972d157203d","x":37.48,"y":53.31},
{"code":"FOOD04","g":"food","no":4,"name":"菓子処 むらた","kana":"かしどころむらた","item":"和菓子","day":"30","ig":"kashi_murata","booth":"F7","img":"7d2a8f82-357c-4926-a1a9-78635ee2449f","x":19.23,"y":38.67},
{"code":"FOOD05","g":"food","no":5,"name":"コリアンキッチン Mikan","kana":"こりあんきっちんみかん","item":"韓国料理","day":"30","ig":"suminken","booth":"F4","img":"25691a9d-090b-49eb-b41a-3bea78b74f2d","x":36.58,"y":47.68},
{"code":"FOOD11","g":"food","no":11,"name":"Bake stand Mikan","kana":"べいくすたんどみかん べーぐる","item":"ベーグル・チャンククッキー","day":"31","ig":"suminken","booth":"F4","img":"c9735635-24e3-4641-a5f4-bf264b3c345c","x":38.38,"y":47.68},
{"code":"FOOD06","g":"food","no":6,"name":"Shoco","kana":"しょこ","item":"コーヒー・焼き菓子","day":"30","ig":"shoco_coffee_bake","booth":"F6","img":"f0605ab9-881c-47fd-b089-0e627636893e","x":19.17,"y":46.39},
{"code":"FOOD07","g":"food","no":7,"name":"LEGARE","kana":"れがーれ","item":"ワイン・ジュース","day":"both","ig":"original.wine","booth":"F2","img":"829804a2-9035-4d7d-9061-7d810fa4dfda","x":32.1,"y":62.7},
{"code":"FOOD08","g":"food","no":8,"name":"黒坂野営喫茶","kana":"くろさかやえいきっさ","item":"国産小麦のドーナツ","day":"31","ig":"cafe_kurosaka","igt":79.24,"booth":"F6","img":"ff2a0f16-8341-4e8c-b248-e67ae8d78b56","x":20.97,"y":46.39},
{"code":"FOOD10","g":"food","no":10,"name":"ITOMA CHOCOLATE","kana":"いとまちょこれーと","item":"クラフトチョコレート・ホットチョコレート","day":"both","ig":"itomachocolate","booth":"F5","img":"ac4b840d-4277-4c1a-b6aa-dcc71f613097","x":37.48,"y":42.05},
{"code":"SHOP01","g":"shop","no":1,"name":"やぎまる","kana":"やぎまる","item":"似顔絵・イラストグッズ","day":"both","ig":"yagimaru_123","booth":"S6","img":"673db024-0463-4369-ac5d-54b74a9ee564","x":32.3,"y":39.81},
{"code":"SHOP02","g":"shop","no":2,"name":"Ravir","kana":"らびーる","item":"リボンヘアアクセサリー","day":"both","ig":"ravir.megu","booth":"S10","img":"e500d45c-e9d5-4e1e-b616-9f2d683bb4ba","x":25.01,"y":23.73},
{"code":"SHOP03","g":"shop","no":3,"name":"LOHAS","kana":"ろはす","item":"洋服","day":"both","ig":"lohas_select","igt":83.68,"booth":"S9","img":"3e9011df-7191-4f6a-b561-fbd000123c31","x":29.96,"y":23.73},
{"code":"SHOP04","g":"shop","no":4,"name":"MW.","kana":"えむだぶりゅー","item":"アクセサリー","day":"31","ig":"handmade_mw","booth":"S15","img":"581b7117-1f5c-4cca-aeb9-20d6106dbf42","x":16.65,"y":12.78},
{"code":"SHOP05","g":"shop","no":5,"name":"＊Poche de la tarte＊","kana":"ぽしぇどぅらたると","item":"天然石アクセサリー・ブレスレット","day":"30","ig":"pochedelatarte","booth":"S8","img":"b43ce2ab-d24e-4218-9b64-ab39391ecfa9","x":34.0,"y":23.73},
{"code":"SHOP06","g":"shop","no":6,"name":"yukiusagi","kana":"ゆきうさぎ","item":"木製カトラリー・名入れ","day":"both","ig":"yukiusagi_spoon","booth":"S3","img":"10a4b84a-bd3e-488d-ab10-eff3d447fe34","x":40.59,"y":42.05},
{"code":"SHOP07","g":"shop","no":7,"name":"花とアクセサリー Calm","kana":"はなとあくせさりーかーむ","item":"ハンドメイドアクセサリー","day":"31","ig":"flo_calm","booth":"S8","img":"6859802a-f205-44e4-8288-ea7709ad7215","x":35.8,"y":23.73},
{"code":"SHOP08","g":"shop","no":8,"name":"古着屋BlueBee","kana":"ふるぎやぶるーびー","item":"古着（ノースフェイス中心）","day":"both","ig":"bluebee.furugiya","booth":"S5","img":"875af994-7e9a-43df-beb6-f472060e2d9e","x":28.62,"y":45.97},
{"code":"SHOP09","g":"shop","no":9,"name":"mee's accessory","kana":"みーずあくせさりー","item":"イヤリング・ピアス","day":"both","ig":"mees_accessory","booth":"S14","img":"fb375dfb-fde5-4bae-b6a1-8af161fe6b5e","x":19.08,"y":7.15},
{"code":"SHOP10","g":"shop","no":10,"name":"丸幸産業（株）","kana":"まるこうさんぎょう そめものやのよーへー","item":"手ぬぐい・巾着・Tシャツ ほか","day":"both","ig":"marukousangyou","booth":"S2","img":"d8b17581-f821-465e-b8ef-8ac858afba8a","x":40.59,"y":47.68},
{"code":"SHOP11","g":"shop","no":11,"name":"たにく屋nico","kana":"たにくやにこ","item":"多肉植物・関連グッズ","day":"30","ig":"taniku25","booth":"S1","img":"f157137a-cbe3-4a91-b7fe-949de46c72f1","x":40.59,"y":53.31},
{"code":"SHOP12","g":"shop","no":12,"name":"komorebi","kana":"こもれび","item":"天然石の一輪挿し・キーチャーム","day":"30","ig":"komo_re_bi","igt":83.68,"booth":"S15","img":"da343d60-fd98-4608-a0f4-0f00c9d97a00","x":14.85,"y":12.78},
{"code":"SHOP13","g":"shop","no":13,"name":"*ane*","kana":"あね ane gaudeamus","item":"布小物・雑貨・ワークショップ","day":"31","ig":"eriko_ane","igt":85.49,"booth":"S12","img":"5a210bd7-94fe-4056-a16d-ac614e3f60c1","x":28.05,"y":14.98},
{"code":"SHOP14","g":"shop","no":14,"name":"moerito＊","kana":"もえりと moerito","item":"タティングレースのアクセサリー","day":"31","ig":"moerito_","igt":79.24,"booth":"S1","img":"62eb1999-d212-41a5-a882-eec2566e7e73","x":40.59,"y":53.31},
{"code":"SHOP15","g":"shop","no":15,"name":"TSUBU -ひとつぶ-","kana":"つぶ ひとつぶ tsubu 就労継続支援","item":"琥珀糖・菊芋ふりかけ・南蛮味噌・フェルト雑貨・レジン・切り絵雑貨・フェルトボールキーホルダー作りWS","day":"both","ig":"hitotsubu.katasumi_shien","igt":80.97,"booth":"S16","img":"304a4b19-53f4-46e8-b923-ae8d4a7ea5ba","x":46.08,"y":72.02},
{"code":"SHOP16","g":"shop","no":16,"name":"森林マミィ","kana":"しんりんまみぃ もりばやしまみぃ","item":"ハデガチャ布小物・ビンテージボタンの布小物","day":"31","ig":"sinrin.mami","igt":77.85,"booth":"S17","img":"76680bac-4e64-4ace-a9ba-f1653862514c","x":52.08,"y":71.48},
{"code":"SHOP17","g":"shop","no":17,"name":"lovelila＆Linoel","kana":"らぶりら りのえる lovelila linoel","item":"ハンドメイドアクセサリー・天然石","day":"31","ig":"lovelila___","igt":79.93,"booth":"S19","img":"dddf0f0a-0627-47a1-864b-788671226a87","x":52.3,"y":79.7},
{"code":"FOOD12","g":"food","no":12,"name":"Chi-Agri","kana":"ちあぐり","item":"お弁当・お惣菜","day":"31","ig":"comorebibase_cafe","booth":"F8","img":"c10f1e70-83ee-412c-88c4-2f7ee28f2488","x":22.26,"y":31.94},
{"code":"FOOD14","g":"food","no":14,"name":"pontii","kana":"ぽんてぃ","item":"近日公開","day":"31","ig":"","igt":85.49,"booth":"F10","src":"img/shops/vm2027_FOOD14.jpg","x":26.52,"y":54.45},
{"code":"FOOD09","g":"food","no":9,"name":"八ヶ岳いとし野ファーム","kana":"やつがたけいとしのふぁーむ","item":"焼き芋・サツマイモチップス","day":"30","ig":"yatugatake_itoshino","booth":"F8","img":"66674d48-d975-4aa8-be8e-f6ee06af98ee","x":20.46,"y":31.94},
{"code":"WS01","g":"ws","no":1,"name":"ならいごと処LUANA","kana":"ならいごとどころるあな","item":"キーホルダーづくり体験・販売","day":"both","ig":"443_luana","igt":83.68,"booth":"S13","img":"9971ddda-2319-4874-9a4a-6957b24e39e8","x":21.01,"y":14.14},
{"code":"WS02","g":"ws","no":2,"name":"TE to ME／yukomo","kana":"てとめ ゆこも","item":"似顔絵・イラスト・ワークショップ","day":"both","ig":"tetome_illust","ig2":"yukomo_illust","booth":"S4","img":"ddaee667-6eb8-47c9-8aa0-b7820f7ea5ee","x":32.3,"y":45.97},
{"code":"WS03","g":"ws","no":3,"name":"handmade〜凛〜","kana":"はんどめいどりん","item":"押し花アート・フラワーバルーン体験","day":"30","ig":"handmade_rin__","igt":77.08,"booth":"S12","img":"692e99f7-8cde-48be-9a60-f3f8c3dc4f48","x":28.05,"y":14.98},
{"code":"WS04","g":"ws","no":4,"name":"オーサムキャンプ","kana":"おーさむきゃんぷ","item":"レーザー彫刻（名入れ木工）","day":"both","ig":"awesome_camp_inc","igt":83.68,"booth":"S7","img":"cba1af7d-e80f-4d13-bd0b-b0376aea46a8","x":28.62,"y":39.81},
{"code":"WS05","g":"ws","no":5,"name":"orchidée","kana":"おるきで おーきっど orchidee らんこ","item":"ヘアアレンジ","day":"30","ig":"flr0n_","igt":86.18,"booth":"S11","img":"188f2e70-4c89-4e11-9fea-293b41cfb3a1","x":34.57,"y":14.6},
{"code":"WS06","g":"ws","no":6,"name":"名取ありさ","kana":"なとりありさ れがーれ にがおえ","item":"似顔絵（iPadで制作）","day":"30","ig":"arisa.art13","igt":84.93,"booth":"F2","img":"08504dfd-0342-4e4d-9254-5fbc1d36a893","x":32.1,"y":62.7},
{"code":"WS07","g":"ws","no":7,"name":"パルシステム山梨長野","kana":"ぱるしすてむやまなしながの palsystem","item":"ドーナツ・スープの無料試食","day":"30","ig":"","booth":"S20","img":"d40841e0-32b1-4393-a75d-fce4f1a79a2a","x":60.92,"y":73.61}],
  /* 施設(マップ上のアイコン)。kind: wc / info / baby / smoke / gate / tour / flea / hq / parking */
  // 景観写真(本人が場所を指定 12/23)。押すと写真が出る。photo:true はフォトスポット
  /* 景観写真(12/23 本人の指示でマップからは外した。写真は img/spots に残してある) */
  spots: [],
  places: [
    {"kind":"wc","name":"トイレ(ホワイエ横)","x":4,"y":24,"img":"wc-1"},
    {"kind":"wc","name":"トイレ","x":33,"y":10,"img":"wc-2"},
    {"kind":"wc","name":"トイレ","x":69,"y":41,"img":"wc-3"},
    {"kind":"chapel","name":"チャペル","label":"花嫁フェス会場","x":55.5,"y":15,"img":"chapel-in"},
    {"kind":"fc","name":"フードコート(披露宴会場)","label":"フードコート","x":12.8,"y":38.9,"img":"banquet-hall"},
    {"kind":"flea","name":"フリーマーケット会場(アリア組合会館)","x":72,"y":65,"go":"flea"},
    {"kind":"baby","name":"母子室","x":41.4,"y":23.2,"img":"baby"},
    {"kind":"baby","name":"授乳室","x":35.2,"y":15.4,"img":"nursing"},
    {"kind":"smoke","name":"喫煙所","x":46,"y":4,"img":"smoke"},
    {"kind":"parking","name":"メイン駐車場","note":"ご来場の方の無料駐車場です。","x":94.75,"y":81.37},
    {"kind":"parking","name":"第2駐車場","note":"ご来場の方の無料駐車場です。","x":39.6,"y":124.71},
    {"kind":"parking","name":"第3駐車場","note":"ご来場の方の無料駐車場です。","x":6.35,"y":92.02}
  ],
  /* キッチンカーエリア(本人 12/26、垣根をはさんで2か所。車1台ごとの場所 K1〜K13 は本人 12/28)。会場部分 2285x1315 の左上からの位置と大きさ(px) */
  kcAreas: [{ x: 986, y: 1100, w: 320, h: 366 }, { x: 1374, y: 1029, w: 483, h: 456 }],
  /* マップ上の文字(タップできない案内) */
  labels: [],
  /* フリマ区画。出品ジャンルが決まったら cat に入れる(例: '子ども服・おもちゃ') */
  flea: {
    venue: 'アリア組合会館', // 本人 12/28
    note: '区画は横2m×奥行1.7m。番号は 右の壁ぎわ(窓側→奥)→中央右の列(奥→窓側)→中央左の列(窓側→奥)→左の壁ぎわ(奥→窓側)と、列ごとに折り返す順です。',
    layout: [[1,84,115,99,133],[2,84,95,99,113],[3,84,75,99,93],[4,84,55,99,73],[5,51,15,66,33],[6,51,35,66,53],[7,51,55,66,73],[8,51,75,66,93],[9,51,95,66,113],[10,51,115,66,133],[11,51,135,66,153],[12,51,155,66,173],[13,34,155,49,173],[14,34,135,49,153],[15,34,115,49,133],[16,34,95,49,113],[17,34,75,49,93],[18,34,55,49,73],[19,34,35,49,53],[20,34,15,49,33],[21,1,55,16,73],[22,1,75,16,93],[23,1,95,16,113],[24,1,115,16,133],[25,1,135,16,153],[26,1,155,16,173]],
    slots: {},
    /* フリマの出店(出店者一覧・マップに出る)。番号と販売物だけで名前は載せない(本人 12/23)。例: {day:'30', no:1, item:'子ども服'} */
    list: [
      {day:'30', no:1, item:'衣類・雑貨・食器'},
      {day:'30', no:2, item:'衣類・本・CD・DVD・雑貨・食器'}
    ]
  },
  /* Marché × 甲府花嫁フェス 会場(本人 12/28、旧「予約ブース」)。文言はホームページとそろえる。img は img/illust の絵 */
  booking: {
    lead: 'お買い物のついでに、おふたりの結婚式の費用がわかります。',
    title: '結婚式のかんたん見積もり',
    text: '「結婚式って、いくらかかるの?」を、その場で見積もります。',
    tags: ['無料', '事前予約なしでOK', '両日 10:00〜16:00', 'チャペル特設カウンター'],
    perks: [
      { img: 'lottery', t: 'お楽しみ抽選会', d: '特賞はディズニーペアチケット' },
      { img: 'swatch', t: 'パーソナルカラー診断', d: 'プロが無料で診断します' },
      { img: 'dressticket', t: 'ドレス試着チケット', d: '気になるドレスを後日ゆっくり試着' },
      { img: 'camera', t: 'エンゲージフォトチケット', d: 'おふたりの写真を後日撮影' }
    ],
    notes: ['※試着・撮影は後日です。ご予約のうえご利用ください。', '※特典の内容は変わる場合があります。'],
    deal: { t: 'ドレス2着目をプレゼント', d: 'くわしくは花嫁フェス会場でご案内します' },
    about: '結婚式・フォトウエディングの費用を、人数や衣裳、写真だけのプランなど、気になるところを変えながら比べられます。カップル・入籍したご夫婦、どなたでも歓迎です。「まだ何も決まっていない」段階でも大丈夫です。'
  },
  /* マップのチャペルを押すと出る案内。booking:true は花嫁フェス会場のページへ進むもの */
  events: [
    { booking: true, title: 'Marché × 甲府花嫁フェス 会場', time: '両日 10:00〜16:00・無料・事前予約なしでOK', place: 'チャペル特設カウンター', text: '「結婚式って、いくらかかるの?」を、その場で見積もります。かんたん見積もりをした方には、抽選会やパーソナルカラー診断などの特典があります。', href: '#/booking', btn: '特典をくわしく見る' },
    { title: '衣裳展示', badge: '見るだけOK', time: '両日・見るだけOK', place: 'チャペル・エステリオブース', text: 'ウエディングドレス・七五三・和装の衣裳と、実際の撮影写真パネルを展示します。結婚式や記念撮影のイメージづくりに、気軽にのぞいてみてください。' }
  ],
  /* ヴィラ・エステリオのこと(本文は原稿待ち) */
  reads: [],
  /* 結婚式モードの場所ごとの宣材写真(hero、gallery.js の写真のファイル名)と説明。文は案(本人確認待ち 12/28) */
  wedInfo: {
    "ガーデン": { hero: "img/wed/i-C33zFTW", text: "芝生の広がる貸切のガーデン。ゲストとの距離が近いパーティーができ、BBQやアウトドア風、夜はあかりを灯したナイトパーティーも楽しめます。" },
    "チャペル": { hero: "img/wed/i-c8LggM2", text: "自然の光が差しこむ明るいチャペル。昼はやわらかな光の中で、夜はキャンドルのあかりに包まれて、ふたりの誓いを。" },
    "披露宴会場": { hero: "img/wed/i-hxXwT9d", text: "ふたりの好きなものに合わせて、飾りつけや演出を自由に変えられる会場。趣味やテーマを形にした披露宴ができます。" },
    "受付": { hero: "shindan/photos/photo-1", text: "ゲストを最初にお迎えする場所。ウェルカムスペースや写真の展示で、ふたりらしさを伝えられます。" },
    "レンガ前": { hero: "img/wed/i-NhLsHDw", text: "れんがの十字架と水盤のある場所。夕暮れや夜のあかりの中で、記念に残る1枚が撮れます。" },
    "ウッドテラス": { hero: "img/wed/i-6F54bxD", text: "木に囲まれたテラス。受付やウェルカムスペースにして、ゲストを最初にお迎えできます。" },
    "バージンロード": { hero: "img/wed/i-48XPTqZ", text: "チャペルから続く屋外の道。フラワーシャワーやブーケトスで、ゲストみんなでふたりをお祝いできます。" }
  }
};
