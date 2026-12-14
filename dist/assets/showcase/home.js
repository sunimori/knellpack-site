(()=>{
'use strict';
const app={"id":"knellpack","name":"Knellpack","frames":["1.webp","2.webp","3.webp","4.webp"],"platforms":["iPhone"],"studio":"https://sunimori.com/","appStore":"https://apps.apple.com/app/id6819732965","folder":"/assets/shots/","localized":true,"shots":["de","en","es","fr","it","ja","ko","pt-BR","ru","zh-Hans","zh-Hant"]};
const labels={"en":{"label":"English","short":"EN","language":"Language","skip":"Skip to content","appStore":"Download on the App Store","support":"Support","privacy":"Privacy","sitePrivacy":"Website privacy","top":"Back to top","scroll":"Scroll to explore","play":"Resume animation","pause":"Pause animation","close":"Close","words":{"Overview":"Overview","Features":"Features","Gameplay":"Gameplay","Watch trailer":"Watch trailer","App preview":"App preview","Screenshots":"Screenshots","Try the basics":"Try the basics","Free download":"Free download","Next image":"Next image","Previous image":"Previous image","Sunlight through leaves":"Sunlight through leaves","The surface of the water":"The surface of the water","Fresh green leaves":"Fresh green leaves","Explore":"Explore"}},"zh-Hans":{"label":"简体中文","short":"简中","language":"语言","skip":"跳至正文","appStore":"在 App Store 下载","support":"支持","privacy":"隐私","sitePrivacy":"网站隐私","top":"回到顶部","scroll":"向下滚动探索","play":"继续动画","pause":"暂停动画","close":"关闭","words":{"Overview":"Overview","Features":"Features","Gameplay":"Gameplay","Watch trailer":"Watch trailer","App preview":"App preview","Screenshots":"Screenshots","Try the basics":"Try the basics","Free download":"Free download","Next image":"Next image","Previous image":"Previous image","Sunlight through leaves":"Sunlight through leaves","The surface of the water":"The surface of the water","Fresh green leaves":"Fresh green leaves","Explore":"Explore"}},"zh-Hant":{"label":"繁體中文","short":"繁中","language":"語言","skip":"跳至正文","appStore":"在 App Store 下載","support":"支援","privacy":"隱私","sitePrivacy":"網站隱私權","top":"回到頂端","scroll":"向下捲動探索","play":"繼續動畫","pause":"暫停動畫","close":"關閉","words":{"Overview":"概覽","Features":"學習體驗","Gameplay":"遊戲玩法","Watch trailer":"實機短片","App preview":"介面預覽","Screenshots":"實機畫面","Try the basics":"可試用","Free download":"免費下載","Next image":"下一張","Previous image":"上一張","Sunlight through leaves":"從樹葉間灑下的陽光","The surface of the water":"水面","Fresh green leaves":"初夏的綠葉","Explore":"探索"}},"ja":{"label":"日本語","short":"JA","language":"言語","skip":"本文へ移動","appStore":"App Store でダウンロード","support":"サポート","privacy":"プライバシー","sitePrivacy":"ウェブサイトのプライバシー","top":"ページ上部へ","scroll":"スクロールして探索","play":"アニメーションを再開","pause":"アニメーションを一時停止","close":"閉じる","words":{"Overview":"概要","Features":"特長","Gameplay":"遊び方","Watch trailer":"動画を見る","App preview":"プレビュー","Screenshots":"画面を見る","Try the basics":"お試し","Free download":"無料ダウンロード","Next image":"次の画像","Previous image":"前の画像","Sunlight through leaves":"木の葉の間から差す光","The surface of the water":"水の表面","Fresh green leaves":"新緑の葉","Explore":"体験する"}},"ko":{"label":"한국어","short":"KO","language":"언어","skip":"본문으로 이동","appStore":"App Store에서 다운로드","support":"지원","privacy":"개인정보","sitePrivacy":"웹사이트 개인정보 처리방침","top":"맨 위로","scroll":"스크롤하여 둘러보기","play":"애니메이션 재개","pause":"애니메이션 일시 정지","close":"닫기","words":{"Overview":"개요","Features":"기능","Gameplay":"게임 방법","Watch trailer":"영상 보기","App preview":"앱 미리보기","Screenshots":"스크린샷","Try the basics":"체험하기","Free download":"무료 다운로드","Next image":"다음 이미지","Previous image":"이전 이미지","Sunlight through leaves":"나뭇잎 사이로 비치는 햇살","The surface of the water":"수면","Fresh green leaves":"푸른 잎","Explore":"체험하기"}},"es":{"label":"Español","short":"ES","language":"Idioma","skip":"Ir al contenido","appStore":"Descárgalo en el App Store","support":"Ayuda","privacy":"Privacidad","sitePrivacy":"Privacidad del sitio web","top":"Volver arriba","scroll":"Desplázate para explorar","play":"Reanudar animación","pause":"Pausar animación","close":"Cerrar","words":{"Overview":"Inicio","Features":"Funciones","Gameplay":"Cómo jugar","Watch trailer":"Ver vídeo","App preview":"Vista previa","Screenshots":"Capturas","Try the basics":"Pruébala","Free download":"Descarga gratuita","Next image":"Siguiente imagen","Previous image":"Imagen anterior","Sunlight through leaves":"Luz entre las hojas","The surface of the water":"Superficie del agua","Fresh green leaves":"Hojas verdes","Explore":"Explorar"}},"fr":{"label":"Français","short":"FR","language":"Langue","skip":"Aller au contenu","appStore":"Télécharger dans l’App Store","support":"Assistance","privacy":"Confidentialité","sitePrivacy":"Confidentialité du site","top":"Retour en haut","scroll":"Défilez pour explorer","play":"Reprendre l’animation","pause":"Mettre l’animation en pause","close":"Fermer","words":{"Overview":"Aperçu","Features":"Fonctions","Gameplay":"Comment jouer","Watch trailer":"Voir la vidéo","App preview":"Aperçu","Screenshots":"Captures","Try the basics":"Essai","Free download":"Gratuit","Next image":"Image suivante","Previous image":"Image précédente","Sunlight through leaves":"Soleil entre les feuilles","The surface of the water":"Surface de l’eau","Fresh green leaves":"Feuilles vertes","Explore":"Découvrir"}},"de":{"label":"Deutsch","short":"DE","language":"Sprache","skip":"Zum Inhalt","appStore":"Laden im App Store","support":"Hilfe","privacy":"Datenschutz","sitePrivacy":"Website-Datenschutz","top":"Nach oben","scroll":"Zum Erkunden scrollen","play":"Animation fortsetzen","pause":"Animation anhalten","close":"Schließen","words":{"Overview":"Übersicht","Features":"Funktionen","Gameplay":"Spielweise","Watch trailer":"Trailer ansehen","App preview":"Vorschau","Screenshots":"Screenshots","Try the basics":"Ausprobieren","Free download":"Kostenlos","Next image":"Nächstes Bild","Previous image":"Vorheriges Bild","Sunlight through leaves":"Licht zwischen Blättern","The surface of the water":"Wasseroberfläche","Fresh green leaves":"Frische Blätter","Explore":"Entdecken"}},"pt-BR":{"label":"Português (Brasil)","short":"PT","language":"Idioma","skip":"Ir para o conteúdo","appStore":"Baixar na App Store","support":"Suporte","privacy":"Privacidade","sitePrivacy":"Privacidade do site","top":"Voltar ao topo","scroll":"Role para explorar","play":"Retomar animação","pause":"Pausar animação","close":"Fechar","words":{"Overview":"Início","Features":"Recursos","Gameplay":"Como jogar","Watch trailer":"Ver vídeo","App preview":"Prévia","Screenshots":"Capturas","Try the basics":"Experimente","Free download":"Download grátis","Next image":"Próxima imagem","Previous image":"Imagem anterior","Sunlight through leaves":"Sol entre as folhas","The surface of the water":"Superfície da água","Fresh green leaves":"Folhas verdes","Explore":"Explorar"}},"it":{"label":"Italiano","short":"IT","language":"Lingua","skip":"Vai al contenuto","appStore":"Scarica su App Store","support":"Assistenza","privacy":"Privacy","sitePrivacy":"Privacy del sito","top":"Torna in alto","scroll":"Scorri per esplorare","play":"Riprendi l’animazione","pause":"Metti in pausa l’animazione","close":"Chiudi","words":{"Overview":"Panoramica","Features":"Funzioni","Gameplay":"Come si gioca","Watch trailer":"Guarda il video","App preview":"Anteprima","Screenshots":"Schermate","Try the basics":"Prova","Free download":"Download gratuito","Next image":"Immagine successiva","Previous image":"Immagine precedente","Sunlight through leaves":"Sole tra le foglie","The surface of the water":"Superficie dell’acqua","Fresh green leaves":"Foglie verdi","Explore":"Esplora"}},"ru":{"label":"Русский","short":"RU","language":"Язык","skip":"Перейти к содержимому","appStore":"Загрузите в App Store","support":"Поддержка","privacy":"Конфиденциальность","sitePrivacy":"Конфиденциальность сайта","top":"Наверх","scroll":"Прокрутите вниз","play":"Возобновить анимацию","pause":"Приостановить анимацию","close":"Закрыть","words":{"Overview":"Обзор","Features":"Возможности","Gameplay":"Как играть","Watch trailer":"Смотреть ролик","App preview":"Обзор","Screenshots":"Скриншоты","Try the basics":"Попробовать","Free download":"Бесплатно","Next image":"Следующее фото","Previous image":"Предыдущее фото","Sunlight through leaves":"Свет сквозь листву","The surface of the water":"Поверхность воды","Fresh green leaves":"Свежая листва","Explore":"Открыть"}},"ar":{"label":"العربية","short":"AR","language":"اللغة","skip":"الانتقال إلى المحتوى","appStore":"تنزيل من App Store","support":"الدعم","privacy":"الخصوصية","sitePrivacy":"خصوصية الموقع","top":"العودة إلى الأعلى","scroll":"مرّر للاستكشاف","play":"استئناف الحركة","pause":"إيقاف الحركة مؤقتًا","close":"إغلاق","words":{"Overview":"نظرة عامة","Features":"المزايا","Gameplay":"طريقة اللعب","Watch trailer":"شاهد الفيديو","App preview":"معاينة","Screenshots":"لقطات الشاشة","Try the basics":"جرّب الأساسيات","Free download":"تنزيل مجاني","Next image":"الصورة التالية","Previous image":"الصورة السابقة","Sunlight through leaves":"ضوء الشمس بين الأوراق","The surface of the water":"سطح الماء","Fresh green leaves":"أوراق خضراء","Explore":"استكشف"}}};
const stories={"en":["Backpack builder · Auto battler","Six columns in your pack. Six beats of a bell.\nPack for the night and let the rhythm play out.","Count six beats","The next round begins in column one.","A duel in your backpack","All twelve nights on the Moor are free. One purchase opens the path to 28 more regions. No ads or subscriptions.",[["Arrange your pack","Each column marks one beat. Move an item to change when it takes its turn."],["Follow the bell","Your items act as the bell reaches their columns. Watch your arrangement play out."],["Choose your bell keeper","Pick who carries the bell and try a new starting rhythm."],["Twelve nights on the road","Cross the moor and find something new for the journey at each stop."]]],"zh-Hans":["钟鸣行囊 · 背包构筑","背包有六列，钟声有六拍。\n摆好行囊里的每件物品，听它们依次登场。","试试六拍","六拍走完，下一轮又从第一列开始。","把一场对决，装进行囊","荒原的十二夜可免费游玩。一次购买开放其余 28 个地域的解锁路线。无广告、无订阅。",[["给物品排个顺序","每列对应一拍。挪动一件物品，就能改变它发挥作用的时机。"],["敲钟，听六拍","当钟声走到对应的列，物品依次发动。对决会自动进行。"],["谁来背这口钟","挑选敲钟人，换一套起手方式，再试一遍熟悉的节奏。"],["穿过十二个夜晚","带着行囊穿过荒原，在下一站为旅程添置新物品。"]]],"zh-Hant":["背包構築 · 自動對決","六列行囊，六拍自動對決","探索","背包構築 · 自動對決","背包構築 · 自動對決","荒原的全部十二夜免費遊玩，任何角色與燭火難度都能玩。一次非消耗型 App 內購買，即可解除其餘28個地域以及當地試煉、本地貨的付費限制；購買後，地域仍須隨著通關進度逐個開啟。沒有廣告，沒有訂閱，不販售數值加成。可以在設定中回復購買。",[["把物品擺進六拍的六列","行囊的每一列都是鐘的一拍。銅鐘走到哪一列，那一列的物品便開始行動，擺放位置決定勝負。"],["對決隨鐘聲節奏自動進行","搭配好裝備組合，對決便自動展開。觀察敵人的節奏，為下一夜重新整理行囊。"],["選擇由誰來敲鐘","出發前選擇角色與燭火難度。天賦、庫房與圖鑑會在一局又一局之間不斷成長。"],["帶著銅鐘走過十二夜","荒原之後還有28個地域，各有當地試煉與本地貨。地域隨著通關進度逐個開啟。"]]],"ja":["バックパック構築 · 自動バトル","荷物を組み、鐘のリズムで戦う","体験する","バックパック構築 · 自動バトル","バックパック構築 · 自動バトル","荒野の十二夜は、すべてのキャラクターと燭火難易度で無料で遊べます。一度きりのアプリ内購入で、その先の28地域と、それぞれの試練やご当地品へのアクセスが開きます。購入後も、地域は前の地域をクリアするたびに順番に開きます。広告・サブスクリプション・能力強化の販売はありません。購入は設定から復元できます。",[["六拍の列に道具を詰める","荷物の列はそれぞれ鐘の一拍。鐘が列に届くと、その列の道具が動きます。どこに置くかが勝負を分けます。"],["鐘のリズムで決闘が進む","装備の組み合わせを工夫したら、あとは決闘を見届けるだけ。敵のリズムを読み、次の夜に向けて荷物を組み直しましょう。"],["誰が鐘を鳴らすか選ぶ","出発前にキャラクターと燭火難易度を選びます。才能、倉庫、図鑑はランをまたいで育っていきます。"],["鐘を運び、十二の夜を越える","荒野の先には28の地域と、それぞれの試練やご当地品が待っています。地域は前の地域をクリアするたびに順番に開きます。"]]],"ko":["배낭 구성 · 자동 전투","배낭을 꾸리고 종을 울리세요","체험하기","배낭 구성 · 자동 전투","배낭 구성 · 자동 전투","황야의 열두 밤은 모든 캐릭터와 촛불 난이도로 무료로 플레이할 수 있습니다. 일회성 비소모성 앱 내 구매로 이후 28개 지역과 각 지역의 시련 및 특산품에 접근할 수 있으며, 구매 후에도 지역은 이전 지역을 클리어하면서 차례로 열립니다. 광고, 구독, 능력치 판매가 없습니다. 설정에서 구매를 복원할 수 있습니다.",[["여섯 박자 열에 아이템 배치","배낭의 각 열은 종의 한 박자입니다. 종이 열에 도달하면 그곳의 아이템이 작동하므로 배치가 승부를 가릅니다."],["종의 리듬에 맞춰 진행되는 결투","장비 조합을 만들고 결투가 펼쳐지는 것을 지켜보세요. 적의 리듬을 읽고 다음 밤을 위해 배낭을 다시 꾸리세요."],["누가 종을 울릴지 선택","출발 전에 캐릭터와 촛불 난이도를 고르세요. 재능, 창고, 도감은 플레이를 거듭할수록 함께 성장합니다."],["종을 들고 열두 밤을 건너세요","황야 너머에는 28개 지역과 각 지역의 시련 및 특산품이 기다립니다. 지역은 이전 지역을 클리어하면서 차례로 열립니다."]]],"es":["Construcción de mochila · combates automáticos","Ordena, planea y toca","Explorar","Construcción de mochila · combates automáticos","Construcción de mochila · combates automáticos","Las doce noches del páramo son gratis, con todos los personajes y dificultades de vela. Una compra integrada no consumible da acceso a otras 28 regiones, sus pruebas y sus mercancías locales; las regiones se siguen abriendo una a una al vencer en la anterior. Sin anuncios, sin suscripciones y sin mejoras de poder de pago. Puedes restaurar tus compras en Ajustes.",[["Coloca objetos en seis columnas de pulso","Cada columna de la mochila es un pulso de la campana. Los objetos actúan cuando la campana llega a su columna, así que el orden importa."],["El duelo avanza al ritmo de la campana","Crea combinaciones y deja que el duelo se resuelva solo. Lee el ritmo del enemigo y ajusta la mochila para la siguiente noche."],["Elige quién lleva la campana","Elige personaje y dificultad de vela antes de partir. Los talentos, el almacén y el códice crecen contigo entre partidas."],["Lleva la campana durante doce noches","Tras el páramo esperan otras 28 regiones, con sus pruebas y sus mercancías locales. Se abren una a una al vencer en la anterior."]]],"fr":["Construction de sac · combats automatiques","Préparez le sac, sonnez","Découvrir","Construction de sac · combats automatiques","Construction de sac · combats automatiques","Les douze nuits de la lande sont gratuites, avec tous les personnages et niveaux de difficulté des bougies. Un achat intégré non consommable donne accès à 28 régions supplémentaires, à leurs épreuves et à leurs marchandises locales ; les régions continuent de s'ouvrir une à une au fil de vos victoires. Sans publicité, sans abonnement et sans bonus de puissance payants. Vous pouvez restaurer vos achats dans les réglages.",[["Rangez vos objets sur six temps","Chaque colonne du sac est un temps de la cloche. Les objets agissent lorsque la cloche atteint leur colonne : leur place compte."],["Le duel se joue au rythme de la cloche","Créez des combinaisons, puis laissez le duel se dérouler. Observez le rythme de l'ennemi et ajustez votre sac pour la nuit suivante."],["Choisissez qui porte la cloche","Choisissez un personnage et un niveau de difficulté des bougies avant de partir. Talents, réserve et codex progressent d'une partie à l'autre."],["Portez la cloche pendant douze nuits","Au-delà de la lande, 28 régions supplémentaires vous attendent, avec leurs épreuves et leurs marchandises locales. Elles s'ouvrent une à une au fil de vos victoires."]]],"de":["Rucksackbau · automatische Kämpfe","Rhythmus trifft Inventar","Entdecken","Rucksackbau · automatische Kämpfe","Rucksackbau · automatische Kämpfe","Alle zwölf Nächte im Moor sind kostenlos – mit jedem Charakter und jeder Kerzen-Schwierigkeit. Ein einmaliger, nicht verbrauchbarer In-App-Kauf öffnet den Weg zu 28 weiteren Regionen samt Prüfungen und regionalen Gegenständen; die Regionen werden weiterhin durch Siege nach und nach freigeschaltet. Keine Werbung, keine Abonnements und keine käuflichen Stärkevorteile. Käufe lassen sich in den Einstellungen wiederherstellen.",[["Gegenstände in sechs Taktspalten packen","Jede Spalte deines Rucksacks ist ein Glockenschlag. Gegenstände werden aktiv, wenn die Glocke ihre Spalte erreicht – die Anordnung entscheidet."],["Das Duell läuft im Takt der Glocke","Stelle deine Ausrüstung zusammen und sieh dem Duell zu. Lies den Rhythmus des Gegners und passe den Rucksack für die nächste Nacht an."],["Wähle, wer die Glocke trägt","Wähle einen Charakter und eine Kerzen-Schwierigkeit, bevor du aufbrichst. Talente, Lager und Kodex wachsen zwischen den Läufen mit."],["Trage die Glocke durch zwölf Nächte","Hinter dem Moor warten 28 weitere Regionen mit Prüfungen und regionalen Gegenständen. Sie werden durch Siege nach und nach freigeschaltet."]]],"pt-BR":["Montagem de mochila · batalhas automáticas","Arrume a mochila, toque o sino","Explorar","Montagem de mochila · batalhas automáticas","Montagem de mochila · batalhas automáticas","As doze noites da charneca são grátis, com todos os personagens e dificuldades de vela. Uma compra não consumível no app dá acesso a mais 28 regiões, suas provas e suas mercadorias locais; as regiões continuam abrindo uma a uma conforme você vence a anterior. Sem anúncios, assinaturas ou bônus de poder pagos. Você pode restaurar compras nas configurações.",[["Arrume itens em seis colunas de batida","Cada coluna da mochila é uma batida do sino. Os itens agem quando o sino chega à sua coluna, então a posição faz diferença."],["O duelo segue o ritmo do sino","Monte combinações e deixe o duelo acontecer sozinho. Observe o ritmo do inimigo e ajuste a mochila para a próxima noite."],["Escolha quem leva o sino","Escolha um personagem e uma dificuldade de vela antes de partir. Talentos, depósito e códice evoluem com você entre as partidas."],["Leve o sino por doze noites","Depois da charneca há mais 28 regiões, com suas provas e mercadorias locais. Elas abrem uma a uma conforme você vence a anterior."]]],"it":["Costruzione dello zaino · battaglie automatiche","Prepara lo zaino e suona","Esplora","Costruzione dello zaino · battaglie automatiche","Costruzione dello zaino · battaglie automatiche","Le dodici notti della brughiera sono gratuite, con ogni personaggio e difficoltà delle candele. Un acquisto in-app non consumabile dà accesso ad altre 28 regioni, alle loro prove e alle loro merci locali; le regioni continuano ad aprirsi una alla volta con le tue vittorie. Niente pubblicità, abbonamenti o potenziamenti a pagamento. Puoi ripristinare gli acquisti dalle impostazioni.",[["Disponi gli oggetti su sei battiti","Ogni colonna dello zaino è un battito della campana. Gli oggetti si attivano quando la campana raggiunge la loro colonna: la posizione conta."],["Il duello segue il ritmo della campana","Crea combinazioni e lascia che il duello si svolga da solo. Osserva il ritmo del nemico e sistema lo zaino per la notte successiva."],["Scegli chi porta la campana","Scegli un personaggio e una difficoltà delle candele prima di partire. Talenti, magazzino e codice crescono con te tra una partita e l'altra."],["Porta la campana per dodici notti","Oltre la brughiera ci sono altre 28 regioni, con le loro prove e le loro merci locali. Si aprono una alla volta con le tue vittorie."]]],"ru":["Сборка рюкзака · автоматические бои","Рюкзак и ритм колокола","Открыть","Сборка рюкзака · автоматические бои","Сборка рюкзака · автоматические бои","Все двенадцать ночей в пустоши бесплатны для любого персонажа и уровня сложности свечей. Одна разовая встроенная покупка полной версии открывает доступ ещё к 28 краям, их испытаниям и местным товарам; края по-прежнему открываются по очереди после победы в предыдущем. Без рекламы, подписок и платного усиления. Покупку можно восстановить в настройках.",[["Раскладывайте предметы по шести долям","Каждый столбец рюкзака — доля колокольного ритма. Предметы действуют, когда колокол доходит до их столбца, поэтому важно, что где лежит."],["Поединок идёт в ритме колокола","Собирайте сочетания, а бой пройдёт сам. Следите за ритмом врага и перекладывайте рюкзак к следующей ночи."],["Выберите, кто понесёт колокол","Перед выходом выберите персонажа и сложность свечей. Таланты, склад и кодекс растут вместе с вами от забега к забегу."],["Пронесите колокол через двенадцать ночей","За пустошью ждут ещё 28 краёв с испытаниями и местными товарами. Они открываются по очереди после победы в предыдущем."]]],"ar":["بناء الحقيبة · معارك تلقائية","رتّب. خطّط. اقرع الجرس.","استكشف","بناء الحقيبة · معارك تلقائية","بناء الحقيبة · معارك تلقائية","ليالي «البرية» الاثنتا عشرة كلها مجانية، مع جميع الشخصيات وكل مستويات صعوبة الشموع. وتفتح عملية شراء واحدة غير استهلاكية داخل التطبيق الوصول إلى 28 منطقة أخرى وتحدياتها وبضائعها المحلية، وتظل المناطق تُفتح واحدة تلو الأخرى كلما انتصرت. لا إعلانات ولا اشتراكات ولا معززات قوة مدفوعة. ويمكنك استعادة المشتريات من الإعدادات.",[["رتّب القطع في ستة أعمدة إيقاعية","كل عمود في حقيبتك دقة من دقات الجرس. تعمل القطع حين يبلغ الجرس عمودها، لذا فإن موضع كل قطعة يصنع الفرق."],["شاهد المبارزة تجري على الإيقاع","كوّن تركيباتك، ثم دع المبارزة تجري من تلقاء نفسها. اقرأ إيقاع العدو وعدّل حقيبتك استعدادًا لليلة التالية."],["اختر من يحمل الجرس","اختر شخصية ومستوى صعوبة الشموع قبل أن تنطلق. وتنمو المواهب والمخزن والسجلّ معك من جولة إلى أخرى."],["احمل الجرس عبر اثنتي عشرة ليلة","وراء «البرية» تمتد 28 منطقة أخرى، لكل منها تحدياتها وبضائعها المحلية. وتُفتح واحدة تلو الأخرى كلما شققت طريقك بالانتصارات."]]]};
const sprite="<svg class=\"symbols\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n<symbol id=\"logo-lockup\" viewBox=\"0 1 247.5 40.5\"><g shape-rendering=\"geometricPrecision\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M18 20.5H0A18 18 0 0 1 18 2.5Z M19.5 22H37.5A18 18 0 0 1 19.5 40Z M0 31.75H18V40H0Z\"/><path class=\"sun-ink\" fill=\"#FFB938\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M19.5 2.5H37.5V10.75H19.5Z\"/><g transform=\"translate(48 0)\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M16.7 16.15C14.88 14.78 12.35 14.04 9.38 14.04C4.1 14.04 0.33 16.98 0.33 21.55C0.33 25.89 3.19 28.1 8.62 29.59C12.19 30.57 13.09 31.46 13.09 32.95C13.09 34.63 11.55 35.67 9.14 35.67C7.5 35.67 6.03 35.08 4.8 34L1.9 38.35C3.72 39.72 6.25 40.46 9.22 40.46C14.5 40.46 18.27 37.52 18.27 32.95C18.27 28.61 15.41 26.4 9.98 24.91C6.41 23.93 5.51 23.04 5.51 21.55C5.51 19.87 7.05 18.83 9.46 18.83C11.1 18.83 12.57 19.42 13.8 20.5L16.7 16.15ZM24 14.5H29.2V29.55C29.2 33.28 31.23 35.56 34.63 35.56C38.34 35.56 40.8 32.83 40.8 28.96V14.5H46V40H40.95V37.02C39.27 39.2 36.7 40.46 33.52 40.46C27.7 40.46 24 36.58 24 30.12ZM52.5 40V14.5H57.55V17.48C59.23 15.3 61.8 14.04 64.98 14.04C70.8 14.04 74.5 17.92 74.5 24.38V40H69.3V24.95C69.3 21.22 67.27 18.94 63.87 18.94C60.16 18.94 57.7 21.67 57.7 25.54V40ZM81 14.5H86.2V40H81ZM93 40V14.5H98.2V15.47C99.57 14.73 101 14.4 102.6 14.4C105.48 14.4 107.93 15.54 109.6 17.43C111.27 15.54 113.72 14.4 116.6 14.4C121.9 14.4 126.2 18.7 126.2 24V40H121V24C121 21.57 119.03 19.6 116.6 19.6C114.17 19.6 112.2 21.57 112.2 24V40H107V24C107 21.57 105.03 19.6 102.6 19.6C100.17 19.6 98.2 21.57 98.2 24V40ZM163.5 40V14.5H168.7V15.75C170.37 14.68 172.39 14.1 174.5 14.1H176.4V19.3H174.5C171.3 19.3 168.7 21.9 168.7 25.1V40Z\"/><circle cx=\"144.8\" cy=\"27.25\" r=\"11.85\" stroke=\"currentColor\" stroke-width=\"2.8\" fill=\"none\"/><g transform=\"translate(144.8 27.25)\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M-11.43 -2.91C-10.9 -6.91 -7.7 -10.24 -3.63 -11.08L-2.12 -8.88L-4.59 -6.23L-4.23 -4.44L-6.88 -3.11L-7.79 -1.07L-5.77 0.83L-4.18 0.48L-1.62 3.31L-2.35 5.78L-4.19 6.97L-4.07 8.76Q-6.49 8.35 -6.17 5.16L-8.04 3.12L-7.79 1.6L-10.19 -0.39ZM3.98 -10.87Q9.64 -9.13 11.49 -3.29L11.69 0.98L8.72 0.38L7.82 2.99L6.47 4.17L5.94 6.41L3.65 8.49L2.56 7.12L2.42 3.09L0.13 1.65L-0.61 -0.8L0.9 -3.76L4 -3.65L5.58 -2.6L7.02 -3.65L5.39 -4.85L2.27 -5.04L1.57 -6.41L4.64 -8.48Z\"/></g><circle cx=\"83.6\" cy=\"6.25\" r=\"3.75\" stroke=\"none\" class=\"sun-ink\" fill=\"#FFB938\"/><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M185.3 40V23.6H190.5V40Z\"/><path class=\"sun-ink\" fill=\"#FFB938\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M187.9 1.55L194.62 11.5H191.15L197.96 20.9H177.84L184.65 11.5H181.18Z\"/></g></g></symbol>\n<symbol id=\"logo-mark\" viewBox=\"8 8 48 48\"><path stroke=\"none\" fill=\"currentColor\" d=\"M31 31H8A23 23 0 0 1 31 8Z\"/><path stroke=\"none\" class=\"sun-ink\" fill=\"#FFB938\" d=\"M33 8H56V18.6H33Z\"/><path stroke=\"none\" fill=\"currentColor\" d=\"M33 33H56A23 23 0 0 1 33 56Z\"/><path stroke=\"none\" fill=\"currentColor\" d=\"M8 45.4H31V56H8Z\"/></symbol>\n\n  <symbol id=\"apple\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" stroke=\"none\" d=\"M17.4 12.8c0-2.1 1.7-3.5 2.5-4-1.4-2-3.5-2.4-4.2-2.4-1.8-.2-3.3 1-4.2 1-.8 0-2.2-.9-3.6-.9-2.4 0-4.7 1.6-5.5 4-1.6 4.8 2 12 4.8 12 1.3 0 2.1-1 4.1-1 2 0 2.6 1 4.2 1 2.4 0 4.4-4 5-5.5-1.4-.6-3.1-2-3.1-4.2ZM15.9 1c-2.4.2-4.8 2.7-4.5 5.1 2.6.2 4.8-2.3 4.5-5.1Z\"/></symbol>\n<symbol id=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M3 12h18m-7-7 7 7-7 7\"/></symbol>\n<symbol id=\"down\" viewBox=\"0 0 24 24\"><path d=\"M12 3v18m-7-7 7 7 7-7\"/></symbol>\n<symbol id=\"out\" viewBox=\"0 0 24 24\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol>\n<symbol id=\"close\" viewBox=\"0 0 24 24\"><path d=\"m5 5 14 14M5 19 19 5\"/></symbol>\n<symbol id=\"globe\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4.5\" ry=\"10\"/><path d=\"M2 12h20\"/></symbol>\n<symbol id=\"pause\" viewBox=\"0 0 24 24\"><path stroke-width=\"3.5\" d=\"M8 6v12M16 6v12\"/></symbol>\n<symbol id=\"play\" viewBox=\"0 0 24 24\"><path d=\"M7 4.5 19.5 12 7 19.5Z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"grid\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.4\"/></symbol>\n<symbol id=\"media\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"m3 16 5.6-5.5 5.6 5.5 3-3 3.8 3.5\"/><circle cx=\"15.5\" cy=\"9\" r=\"1\"/></symbol>\n<symbol id=\"expand\" viewBox=\"0 0 24 24\"><path d=\"M9 4H4v5M4 15v5h5m6 0h5v-5m0-6V4h-5\"/></symbol>\n<symbol id=\"spark\" viewBox=\"0 0 24 24\"><path d=\"M10 4Q10.5 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4Z\" fill=\"currentColor\"/><path d=\"M19 2v6m-3-3h6\"/></symbol>\n</svg>";
const $=s=>document.querySelector(s);
const codes=Object.keys(labels);
const key=(app.id==='countdrop'?'sunimori':app.id)+'.language';
const normalize=value=>{
  const v=value?.toLowerCase().replace('_','-')||'';
  if(v.startsWith('zh'))return /hant|tw|hk|mo/.test(v)?'zh-Hant':'zh-Hans';
  if(v.startsWith('pt'))return 'pt-BR';
  return codes.find(k=>k===v.split('-')[0]);
};
const url=new URL(location.href);
let saved;
if(!app.localized)try{saved=localStorage.getItem(key)}catch{}
const locale=app.localized?document.documentElement.lang:normalize(url.searchParams.get('lang'))||normalize(saved)||'en';
const ui=labels[locale],copy=stories[locale];
const tr=(zh,en)=>locale==='zh-Hans'?zh:ui.words[en]||en;
const rootURL=()=>app.studio+'?lang='+locale;
const route=code=>code==='en'?'/':'/'+code+'/';
const other=path=>app.localized?route(locale)+path:'/'+path+'?lang='+locale;
const shotLink=i=>app.folder+(app.localized?(app.shots.includes(locale)?locale:'en')+'/':'')+app.frames[i];
const brand=()=>`<a class="brand" aria-label="Sunimori" href="${rootURL()}">${icon('logo-lockup')}</a>`;
const page=document.createElement('main'),dialog=document.createElement('dialog');
page.id='main';dialog.id='dialog';
let chapter=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,mode='',cycle=0,timer,turn;
function languageMenu(){
  return `<div class="picker" dir="ltr"><button class="lang" aria-label="${ui.language}" aria-expanded="false" aria-controls="locales">${icon('globe')}${ui.short} ▾</button>
  <div id="locales" hidden>${codes.map(code=>`<a lang="${code}" dir="auto" href="${app.localized?route(code):'?lang='+code}" aria-current="${code===locale}">${labels[code].label}</a>`).join('')}</div></div>`;
}
function bindMenu(){
  const trigger=$('.lang'),menu=$('#locales'),links=[...menu.children];
  function open(show,focus=false){
    menu.hidden=!show;trigger.setAttribute('aria-expanded',show);
    if(focus)(show?links[codes.indexOf(locale)]:trigger).focus();
  }
  trigger.onclick=()=>open(menu.hidden,true);
  document.addEventListener('click',e=>{if(!e.target.closest('.picker'))open(false)});
  document.addEventListener('focusin',e=>{if(!e.target.closest('.picker'))open(false)});
  menu.onkeydown=e=>{
    if(e.key==='Escape')return open(false,true);
    const index=links.indexOf(e.target);
    const target={ArrowDown:index+1,ArrowUp:index-1,ArrowLeft:index-6,ArrowRight:index+6,Home:0,End:11}[e.key];
    if(target!==undefined){e.preventDefault();links[(target+12)%12].focus()}
  };
  if(!app.localized)for(const item of links)item.onclick=()=>{try{localStorage.setItem(key,item.lang)}catch{}};
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const icon=(name,cls='')=>`<svg class="${cls}" aria-hidden="true"><use href="#${name}"/></svg>`;
const num=n=>String(n).padStart(2,'0');
function link(href,content,cls=''){return `<a class="${cls}" target="_blank" rel="noopener" href="${href}">${content}</a>`}
function button(act,content,label,cls=''){
  return `<button type="button" data-act="${act}" class="${cls}" aria-label="${label}" title="${label}">${content}</button>`
}
function store(){
  return link(app.appStore,icon('apple')+'<span>'+ui.appStore+'</span>','download')
}
function scene(id){
  const lumi= `<div class="garden">
     <img class="egg" src="/assets/egg.webp" alt="">
     <img class="friend" src="/assets/pet-xingpao.webp" alt="">
     <img class="pet" src="/assets/pet-bobo.webp" alt="">
     <img class="berry one" src="/assets/tile-0.webp" alt="">
     <img class="berry two" src="/assets/tile-0.webp" alt="">
    </div>`;
  const gold=`<svg class="seams" viewBox="0 0 768 432" preserveAspectRatio="none"><g>
    <path pathLength="1" d="M455 153l6 17 2 12 12 20 13 19 10 9 3 8-1 15-3 5 1 8-7 8 4 15 6 6"/>
    <path pathLength="1" d="M501 237l13-8 3 2 11-4 7-5 9 3 14-11 8-2 6-7 10-3 7 2 6-10 12-1 5-3 11 2 16-14 8-18"/>
  </g></svg>`;
  return `<div class="scene">
    <div class="painting" aria-hidden="true"><img class="cover" src="/assets/showcase/cover.webp" fetchpriority="high" alt="">
      ${id==='lumipom'?lumi:id==='kintsugi'?gold:''}
      <div class="glow"></div><div class="wave"></div>
    </div><div class="shading"></div><canvas aria-hidden="true"></canvas>
    ${id==='kotobaia'?'<button data-act="effect" class="word"></button>':''}
    <div class="action">
      ${button('effect','<i></i><span>'+copy[2]+'</span>',copy[2],'trigger')}
      <div class="response" aria-live="polite"></div>
    </div>
  </div>`;
}
function render(id){

  const language=id==='kotobaia',movie=id==='countdrop';
  const inside=language?tr('学习体验','Features'):tr('游戏玩法','Gameplay');
  const title=tr('实机画面','Screenshots');
  const header=`<header class="wrap">
    ${brand()}
    <nav class="links">
      <a href="#intro" class="here">${tr('概览','Overview')}</a>
      <a href="#inside">${inside}</a>
      ${link(other('support/'),ui.support+icon('out'))}
    </nav>
    <div class="utilities">${languageMenu()}</div>
  </header>`;
  document.body.dataset.id=id;
  document.body.classList.toggle('light',language||id==='lumipom');

  page.innerHTML=`<section id="intro" class="hero" aria-label="${app.name}">
    ${scene(id)}${header}
    <div class="lead wrap"><div class="copy">
      <p class="kicker"><i></i>${copy[0]}</p>
      <h1>${app.name.replace('&','<em>&amp;</em>')}</h1>
      <p class="pitch">${copy[1]}</p>
      <div class="ctas">${store()}${button(movie?'movie':'gallery',icon(movie?'play':'media')+tr(movie?'实机短片':language?'界面预览':'实机画面',movie?'Watch trailer':language?'App preview':'Screenshots'),movie?tr('实机短片','Watch trailer'):title,'secondary')}</div>
      <div class="availability">${app.platforms.join(' &nbsp; · &nbsp; ')}<span></span>${language?tr('可试用','Try the basics'):tr('免费下载','Free download')}</div>
    </div></div>
    <div class="base wrap">
      <a class="scroll" href="#inside">${icon('down')}${ui.scroll}</a>

      <div class="tools">${button('pause','','','round motion')}</div>
    </div>
  </section>
  <section id="inside" class="inside wrap">
    <div class="features">
      <p class="kicker"><i></i>${inside}</p>
      <h2>${copy[4]}</h2>
      <div class="chapters">${copy[6].map(([label,info],i)=>`<div class="part">
        <button data-chapter="${i}" aria-controls="part-${i}"><small>${num(i+1)}</small>${label}${icon('arrow')}</button>
        <p id="part-${i}">${info}</p>
        </div>`).join('')}</div>
    </div>
    <div class="captures"><div class="device-area" data-swipe>
      <div class="orbit"></div>
      <button data-act="gallery" class="device" aria-label="${title}"><img alt="" loading="lazy"></button>
    </div>
    <div class="step-controls">${stepper()}<span class="step-num"></span>${stepper(true)}</div></div>
  </section>
  <section class="release"><div class="wrap">
    <img loading="lazy" src="/assets/showcase/icon.webp" alt="">
    <div><h2>${app.name}</h2><p>${copy[5]}</p></div>
    ${store()}
  </div></section>
  <footer class="wrap">${brand()}
   <div>${link(other('support/'),ui.support)}${link(other('privacy/'),ui.privacy)}
   ${language?link(other('terms/'),ui.terms)+link(other('website-privacy/'),ui.sitePrivacy):''}
   ${link(rootURL(),'Sunimori'+icon('out'))}</div>
   <a href="#intro">${ui.top}${icon('down','flip')}</a></footer>`;
  if(language)word();
  setChapter(0);
  effects();
  updateControls();
}
function updateControls(){
  const set=(s,name)=>{const b=$(s);b.title=name;b.setAttribute('aria-label',name)};
  document.body.classList.toggle('paused',paused);

  $('.motion').innerHTML=icon(paused?'play':'pause');
  set('.motion',paused?ui.play:ui.pause);
}
function stepper(right=false){
  return button(right?'forward':'back',icon('arrow',right?'':'flip'),right?tr('下一张','Next image'):tr('上一张','Previous image'),'round')
}
function setChapter(n){
  const len=app.frames.length;
  chapter=(n+len)%len;
  const [name,info]=copy[6][chapter];
  for(const [i,el] of [...document.querySelectorAll('.part')].entries()){
    el.querySelector('button').setAttribute('aria-expanded',i===chapter);
    el.querySelector('p').hidden=i!==chapter;
  }
  for(const el of document.querySelectorAll('.device img, .large-shot')){
    el.src=shotLink(chapter);el.alt=app.name+' · '+name;
    if(!paused)el.animate([{opacity:.25,transform:'scale(.975)'},{opacity:1,transform:'none'}],{duration:300});
  }
  for(const el of document.querySelectorAll('.step-num'))el.textContent=num(chapter+1)+'  /  '+num(len);
  if(mode==='gallery'){
    $('.caption h2').textContent=name;$('.caption p').textContent=info;
  }
}
function show(kind){
  mode=kind;
  const label=app.name;
  let content='';
  if(kind==='gallery'){
    content=`<div class="lightbox" data-swipe>
      <img class="large-shot" alt="">
      <div class="caption" aria-live="polite"><h2></h2><p></p>
      <div class="step-controls">${stepper()}<span class="step-num"></span>${stepper(true)}</div></div>
    </div>`;
  }else{
    content=`<video controls playsinline autoplay muted src="/assets/video/countdrop-preview.mp4"></video>`
  }
  dialog.className=kind;
  dialog.setAttribute('aria-label',label);
  dialog.innerHTML=`<div class="modal-inner"><div class="modal-top"><strong>${label}</strong>

     ${button('close',icon('close'),ui.close,'round')}</div>${content}</div>`;
  if(kind==='gallery')setChapter(chapter);
  dialog.showModal();
  dialog.querySelector('[data-act="close"]').focus({preventScroll:true});
}
function dismiss(){
  if(dialog.open)dialog.close();
  dialog.replaceChildren();mode='';
}
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
dialog.addEventListener('click',e=>{if(e.target===dialog)dismiss()});
const actions={
  close:dismiss,gallery:()=>show('gallery'),movie:()=>show('movie'),
  back:()=>setChapter(chapter-1),forward:()=>setChapter(chapter+1),
  pause(){paused=!paused;updateControls()},
  effect:activate
};
document.addEventListener('click',e=>{
  const target=e.target.closest('button');if(!target)return;
  const {act,chapter:n}=target.dataset;
  if(act)actions[act]();

  else if(n!==undefined)setChapter(Number(n));
});
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  if(mode!=='gallery'&&!e.target.closest('.inside'))return;
  e.preventDefault();
  const d=e.key==='ArrowLeft'?-1:1;
  setChapter(chapter+d);
});
let touch;
document.addEventListener('touchstart',e=>{
  const box=e.target.closest('[data-swipe]');
  touch=box&&e.touches.length===1?{box,x:e.touches[0].clientX,y:e.touches[0].clientY}:null;
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6){
    const dir=dx<0?1:-1;
    setChapter(chapter+dir);
  }
  touch=null;
},{passive:true});
reduced.addEventListener('change',e=>{paused=e.matches;updateControls()});

function word(){
  const words=[['木漏れ日','こもれび','从树叶间洒下的阳光','Sunlight through leaves'],['水面','みなも','水面','The surface of the water'],['青葉','あおば','初夏的绿叶','Fresh green leaves']];
  const [jp,kana,zh,en]=words[cycle%words.length];
  $('.word').innerHTML='<span lang="ja">'+jp+'</span><small>'+kana+'</small><i></i>'+tr(zh,en);
  $('.word').title=copy[2];
}
function activate(){
  const hero=$('.hero'),id=app.id,notice=$('.response');
  clearTimeout(timer);hero.classList.remove('engaged');void hero.offsetWidth;
  ++cycle;
  if(id==='kotobaia')word();
  if(id==='lumipom'){
    const name=['bobo','bobo-evolved','mimi','chacha'][cycle%4];
    $('.pet').src='/assets/pet-'+name+'.webp';
  }
  notice.textContent=copy[3];
  if(id==='knellpack'){
    notice.innerHTML=Array.from({length:6},(_,i)=>'<b>'+(i+1)+'</b>').join('');
    notice.setAttribute('aria-label',copy[3]);
  }
  hero.classList.add('engaged');
  if(!paused)turn();
  timer=setTimeout(()=>hero.classList.remove('engaged'),id==='knellpack'?3400:4300);
}
// One frame loop per active scene. The text and the source illustration stay sharp.
function effects(){
  const hero=$('.hero'),canvas=$('canvas'),ctx=canvas.getContext('2d'),plane=$('.painting');
  const id=app.id,wind=id==='nightround';
  const ink=getComputedStyle(hero).getPropertyValue('--fleck').trim();
  let w,h,raf,active=true,prev=0,t=0,x=0,y=0,tx=0,ty=0;
  const dots=Array.from({length:wind?98:63},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
  const burst=[];
  function size(){
    const r=Math.min(devicePixelRatio||1,1.8);
    w=canvas.clientWidth;h=canvas.clientHeight;
    canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r);
  }
  function pointer(e){
    if(e.pointerType!=='mouse'||paused)return;
    tx=e.clientX/hero.clientWidth-.5;ty=e.clientY/hero.clientHeight-.5;
  }
  function run(){
    if(active&&!paused&&!document.hidden&&!dialog.open&&!raf)raf=requestAnimationFrame(draw);
  }
  function draw(time){
    raf=null;
    if(!active||paused||document.hidden||dialog.open)return;
    const dt=Math.max(0,Math.min(.05,(time-prev)/1000));prev=time;t+=dt;
    const a=1-Math.exp(-dt*4);
    x+=(tx-x)*a;y+=(ty-y)*a;
    plane.style.transform='translate3d('+(-14*x)+'px,'+(-10*y)+'px,0)';
    const spotlight=id==='lamplatch'&&hero.classList.contains('engaged');
    if(spotlight){
      hero.style.setProperty('--lx',(x+.5)*100+'%');
      hero.style.setProperty('--ly',(y+.5)*100+'%');
    }
    ctx.clearRect(0,0,w,h);ctx.fillStyle=ink;
    for(const [u,v,r,p] of dots){
      const rx=(u+(wind ? .044 : .005)*t*(.4+r))%1;
      const rx2=(rx*w+Math.sin(t*.48+p)*14)-x*22*r;
      const ry=h*((v-t*.017*(r+.22))%1+1)%h+Math.sin(p+t*.68)*10;
      const q=(.36+.3*Math.sin(p+t*(.8+r)))*(.42+r*.58);
      ctx.globalAlpha=q*(rx<.4 ? .26 : 1);
      ctx.beginPath();ctx.ellipse(rx2,ry,(wind?3.5:1.5)*r+.45,r+.35,-.27,0,Math.PI*2);ctx.fill();
      if(r>.78){ctx.globalAlpha*=.12;ctx.beginPath();ctx.arc(rx2,ry,5*r,0,Math.PI*2);ctx.fill()}
    }
    for(let i=burst.length-1;i>=0;i--){
      const b=burst[i];b.life-=dt*.82;
      if(b.life<=0){burst.splice(i,1);continue}
      b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=110*dt;
      ctx.globalAlpha=b.life;ctx.fillStyle=b.color;
      ctx.beginPath();ctx.arc(b.x,b.y,b.sz*b.life,0,Math.PI*2);ctx.fill();
    }
    run();
  }
  turn=()=>{
    const node=$('.glow').getBoundingClientRect(),c=canvas.getBoundingClientRect();
    const origin=[node.x+node.width/2-c.x,node.y+node.height/2-c.y];
    for(let i=0;i<68;i++){
      const a=Math.random()*Math.PI*2,v=30+Math.random()*Math.min(w,h)*.42;
      burst.push({x:origin[0],y:origin[1],vx:v*Math.cos(a),vy:v*Math.sin(a)-60,life:.48+Math.random()*.62,sz:Math.random()*3+.6,color:id==='countdrop'?['#ffcf42','#ff65db','#83ffff'][i%3]:ink})
    }
  };
  const io=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;run()});
  io.observe(hero);
  const resize=new ResizeObserver(()=>{size();run()});resize.observe(canvas);
  const observe=new MutationObserver(run);
  observe.observe(document.body,{attributeFilter:['class']});
  observe.observe(dialog,{attributeFilter:['open']});
  hero.addEventListener('pointermove',pointer);
  document.addEventListener('visibilitychange',run);
  size();run();
  return ()=>{active=false;cancelAnimationFrame(raf);io.disconnect();observe.disconnect();resize.disconnect();
    hero.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',run)};
}


const sheet=$('link[data-showcase]');
function mount(){
  if(!sheet.sheet)return;
  const oldStyles=[...document.querySelectorAll('link[rel=stylesheet]')].filter(el=>el!==sheet);
  const previous=document.body;
  const fresh=document.createElement('body');
  fresh.className='solo';
  fresh.innerHTML=sprite+'<a class="jump" href="#inside">'+ui.skip+'</a>';
  fresh.append(page,dialog);
  const root=document.documentElement;
  root.lang=locale;root.dir=locale==='ar'?'rtl':'ltr';
  try{
    sheet.media='all';
    oldStyles.forEach(el=>el.disabled=true);
    previous.replaceWith(fresh);
    render(app.id);
    bindMenu();
    const theme=$('meta[name=theme-color]');
    if(theme)theme.content=getComputedStyle(fresh).getPropertyValue('--base').trim();
    if(ui.title)document.title=ui.title;
    if(ui.description&&$('meta[name=description]'))$('meta[name=description]').content=ui.description;
    if(['#play','#worlds','#modes','#experience','#craft','#world','#game','#features','#screens','#inside'].includes(location.hash))$('#inside').scrollIntoView({behavior:'instant'});
  }catch(error){
    fresh.replaceWith(previous);
    sheet.media='not all';
    oldStyles.forEach(el=>el.disabled=false);
    throw error;
  }
}
if(sheet.sheet)mount();else sheet.addEventListener('load',mount,{once:true});

})();