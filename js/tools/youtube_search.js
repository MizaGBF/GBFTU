class YoutubeSearch extends ToolBase
{
	static c_key = Object.freeze("youtube-search");
	static c_content = Object.freeze([
		{group:true, label:"Regalia"},
		{jp:"シヴァhl", value:"Shiva", asset:"sp/quest/assets/lobby/303151.png"},
		{jp:"エウロペhl", value:"Europa", asset:"sp/quest/assets/lobby/303161.png"},
		{jp:"ブローディアhl", value:"Godsworn Alexiel", asset:"sp/quest/assets/lobby/303171.png"},
		{jp:"グリームニルhl", value:"Grimnir", asset:"sp/quest/assets/lobby/303181.png"},
		{jp:"メタトロンhl", value:"Metatron", asset:"sp/quest/assets/lobby/303191.png"},
		{jp:"アバターhl", value:"Avatar", asset:"sp/quest/assets/lobby/303221.png"},
		{group:true, label:"Ennead"},
		{jp:"アトゥムhl", value:"Atum", asset:"sp/quest/assets/lobby/305321.png"},
		{jp:"テフヌトhl", value:"Tefnut", asset:"sp/quest/assets/lobby/305331.png"},
		{jp:"ベンヌhl", value:"Bennu", asset:"sp/quest/assets/lobby/305341.png"},
		{jp:"ラーhl", value:"Ra", asset:"sp/quest/assets/lobby/305351.png"},
		{jp:"ホルスhl", value:"Horus", asset:"sp/quest/assets/lobby/305361.png"},
		{jp:"オシリスhl", value:"Osiris", asset:"sp/quest/assets/lobby/305371.png"},
		{group:true, label:"Malice / Menace"},
		{jp:"ティアマト・マリス", value:"Tiamat Malice", asset:"sp/quest/assets/lobby/303241.png"},
		{jp:"リヴァイアサン・マリス", value:"Leviathan Malice", asset:"sp/quest/assets/lobby/305151.png"},
		{jp:"フロネシス", value:"Phronesis", asset:"sp/quest/assets/lobby/305251.png"},
		{jp:"シュヴァリエ・マリス", value:"Luminiera Malice", asset:"sp/quest/assets/lobby/305271.png"},
		{jp:"アニマ・アニムス・コア", value:"Anima-Animus Core", asset:"sp/quest/assets/lobby/305291.png"},
		{jp:"レギオン・ヴォイド", value:"Legion Void", asset:"sp/quest/assets/lobby/305481.png"},
		{group:true, label:"Omega Rebirth"},
		{jp:"ティアマト・アウラマグナ", value:"Tiamat Aura Omega", asset:"sp/quest/assets/lobby/305601.png"},
		{jp:"コロッサス・イラマグナ", value:"Colossus Ira Omega", asset:"sp/quest/assets/lobby/305611.png"},
		{jp:"リヴァイアサン・マレマグナ", value:"Leviathan Mare Omega", asset:"sp/quest/assets/lobby/305631.png"},
		{jp:"ユグドラシル・アルボスマグナ", value:"Yggdrasil Arbos Omega", asset:"sp/quest/assets/lobby/305641.png"},
		{jp:"シュヴァリエ・クレドマグナ", value:"Luminiera Credo Omega", asset:"sp/quest/assets/lobby/305591.png"},
		{jp:"セレスト・アーテルマグナ", value:"Celeste Ater Omega", asset:"sp/quest/assets/lobby/305621.png"},
		{group:true, label:"Taboo"},
		{jp:"ベルメルヴォルク", value:"Belmervolk", asset:"sp/quest/assets/lobby/305711.png"},
		{jp:"ニフイヴィンテ", value:"Nihuyvintae", asset:"sp/quest/assets/lobby/305721.png"},
		{jp:"ナロフィルミダス", value:"Narophirmidas", asset:"sp/quest/assets/lobby/305731.png"},
		{jp:"マクタンマカル", value:"Macutanmacar", asset:"sp/quest/assets/lobby/305741.png"},
		{jp:"パパルクルヴァ", value:"Papahlukruva", asset:"sp/quest/assets/lobby/305751.png"},
		{jp:"ザマルヴォッチ", value:"Zamalvoch", asset:"sp/quest/assets/lobby/305761.png"},
		{group:true, label:"Taboo (Hard)"},
		{jp:"ベルメルヴォルクHARD 6人", value:"Belmervolk (Hard)", asset:"sp/quest/assets/lobby/305771.png"},
		{jp:"ニフイヴィンテHARD 6人", value:"Nihuyvintae (Hard)", asset:"sp/quest/assets/lobby/305781.png"},
		{jp:"ナロフィルミダスHARD 6人", value:"Narophirmidas (Hard)", asset:"sp/quest/assets/lobby/305791.png"},
		{jp:"マクタンマカルHARD 6人", value:"Macutanmacar (Hard)", asset:"sp/quest/assets/lobby/305801.png"},
		{jp:"パパルクルヴァHARD 6人", value:"Papahlukruva (Hard)", asset:"sp/quest/assets/lobby/305811.png"},
		{jp:"ザマルヴォッチHARD 6人", value:"Zamalvoch (Hard)", asset:"sp/quest/assets/lobby/305821.png"},
		{group:true, label:"Six Dragons"},
		{jp:"ウィルナスhl", value:"Wilnas", asset:"sp/quest/assets/lobby/305191.png"},
		{jp:"ワムデュスhl", value:"Wamdus", asset:"sp/quest/assets/lobby/305201.png"},
		{jp:"ガレヲンhl", value:"Galleon", asset:"sp/quest/assets/lobby/305211.png"},
		{jp:"イーウィヤhl", value:"Ewiyar", asset:"sp/quest/assets/lobby/305221.png"},
		{jp:"ル・オーhl", value:"Lu Woh", asset:"sp/quest/assets/lobby/305231.png"},
		{jp:"フェディエルhl", value:"Fediel", asset:"sp/quest/assets/lobby/305241.png"},
		{group:true, label:"Apocalypse"},
		{jp:"ルシファーhl", value:"Dark Rapture (Hard)", asset:"sp/quest/assets/lobby/303281.png"},
		{jp:"ベルゼバブhl", value:"Beelzebub", asset:"sp/quest/assets/lobby/305181.png"},
		{jp:"ベリアルhl", value:"Belial", asset:"sp/quest/assets/lobby/305281.png"},
		{group:true, label:"Revans"},
		{jp:"ムゲンhl", value:"Mugen", asset:"sp/quest/assets/lobby/305381.png"},
		{jp:"ディアスポラhl", value:"Diaspora (Join)", text:"Join", asset:"sp/quest/assets/lobby/305391.png"},
		{jp:"ディアスポラhl 奥義100", value:"Diaspora (Host)", text:"Host", asset:"sp/quest/assets/lobby/305391.png"},
		{jp:"ジークフリートhl", value:"Siegfried", asset:"sp/quest/assets/lobby/305401.png"},
		{jp:"シエテhl", value:"Seofon", asset:"sp/quest/assets/lobby/305411.png"},
		{jp:"コスモスhl", value:"Cosmos", asset:"sp/quest/assets/lobby/305421.png"},
		{jp:"アガスティアhl", value:"Agastia", asset:"sp/quest/assets/lobby/305431.png"},
		{group:true, label:"Mastery Trials"},
		{jp:"武極の試練", value:"Martial Mastery Trial", asset:"sp/quest/assets/lobby/305661.png"},
		{jp:"魔星の試練", value:"Esoteric Mastery Trial", asset:"sp/quest/assets/lobby/305671.png"},
		{jp:"神匠の試練", value:"Virtuosic Mastery Trial", asset:"sp/quest/assets/lobby/305681.png"},
		{group:true, label:"High Difficulty"},
		{jp:"スパバハ", value:"Super Ultimate Bahamut", asset:"sp/quest/assets/lobby/305311.png"},
		{jp:"スパバハ 10待機", value:"Super Ultimate Bahamut (10% Execute)", text:"Execute", asset:"sp/quest/assets/lobby/305311.png"},
		{jp:"天元", value:"Hexachromatic Hierarch", asset:"sp/quest/assets/lobby/305491.png"},
		{jp:"フリクエ天元", value:"Hexachromatic Hierarch (Free Quest)", text:"Free", asset:"sp/quest/free/assets/stage_thumb/104101.png"},
		{jp:"ルシゼロ", value:"Dark Rapture Zero", asset:"sp/quest/assets/lobby/305581.png"},
		{jp:"フリクエルシゼロ", value:"Dark Rapture Zero (Free Quest)", text:"Free", asset:"sp/quest/free/assets/stage_thumb/104171.png"},
		{group:true, label:"Unlimited"},
		{jp:"ヴェルサシア", value:"Versusia Genesis", asset:"sp/quest/assets/lobby/305701.png"},
		{group:true, label:"Gold Brick Raids"},
		{jp:"つよばは", value:"Proto Bahamut HL", asset:"sp/quest/assets/lobby/301061.png"},
		{jp:"アーカーシャ", value:"Akasha", asset:"sp/quest/assets/lobby/303251.png"},
		{jp:"グランデhl", value:"Grand Order HL", asset:"sp/quest/assets/lobby/305161.png"},
		{jp:"アルバハhl", value:"Ultimate Bahamut HL", asset:"sp/quest/assets/lobby/303141.png"},
		{group:true, label:"Other Raids"},
		{jp:"ルシファー", value:"Lucilius", asset:"sp/quest/assets/lobby/303271.png"},
		{jp:"四大天司", value:"Four Primarchs", asset:"sp/quest/assets/lobby/303291.png"},
		{jp:"リンドヴルム", value:"Lindwurm", asset:"sp/quest/assets/lobby/305171.png"},
		{jp:"ワールドhl", value:"The World", asset:"sp/quest/assets/lobby/305571.png"},
		{group:true, label:"Rise of the Beasts"},
		{jp:"四象降臨 朱雀", value:"Zhuque", asset:"assets/jpg/ui/youtube_search/zhuque.jpg"},
		{jp:"四象降臨 アグニス", value:"Agni", asset:"assets/jpg/ui/youtube_search/agni.jpg"},
		{jp:"四象降臨 玄武", value:"Xuanwu", asset:"assets/jpg/ui/youtube_search/xuanwu.jpg"},
		{jp:"四象降臨 ネプチューン", value:"Neptune", asset:"assets/jpg/ui/youtube_search/neptune.jpg"},
		{jp:"四象降臨 白虎", value:"Baihu", asset:"assets/jpg/ui/youtube_search/baihu.jpg"},
		{jp:"四象降臨 ティターン", value:"Titan", asset:"assets/jpg/ui/youtube_search/titan.jpg"},
		{jp:"四象降臨 青竜", value:"Qinglong", asset:"assets/jpg/ui/youtube_search/qinglong.jpg"},
		{jp:"四象降臨 ゼピュロス", value:"Zephyrus", asset:"assets/jpg/ui/youtube_search/zephyrus.jpg"},
		{jp:"四象降臨 四象瑞神100", value:"Shenxian", asset:"assets/webp/ui/youtube_search/shenxian.webp"},
		{jp:"四象降臨 四象瑞神Lv.100", value:"Shenxian (Lv.100)", asset:"assets/webp/ui/youtube_search/shenxian_100.webp"},
		{jp:"四象降臨 四象瑞神Lv.150", value:"Shenxian (Lv.150)", asset:"assets/webp/ui/youtube_search/shenxian_150.webp"},
		{group:true, label:"Unite and Fight"},
		{jp:"古戦場 3500万", value:"Extreme+", asset:"assets/webp/ui/youtube_search/ex+.webp"},
		{jp:"古戦場 SWARM", value:"Horde", asset:"assets/webp/ui/youtube_search/horde.webp"},
		{jp:"古戦場 90hell", value:"Nightmare Lv.90", asset:"sp/event/teamraid081/assets/thumb/teamraid081_hell90.png"},
		{jp:"古戦場 95hell", value:"Nightmare Lv.95", asset:"sp/event/teamraid081/assets/thumb/teamraid081_hell95.png"},
		{jp:"古戦場 100hell", value:"Nightmare Lv.100", asset:"sp/event/teamraid081/assets/thumb/teamraid081_hell100.png"},
		{jp:"古戦場 150hell", value:"Nightmare Lv.150", asset:"sp/event/teamraid081/assets/thumb/teamraid081_hell150.png"},
		{jp:"古戦場 200hell", value:"Nightmare Lv.200", asset:"sp/event/teamraid081/assets/thumb/teamraid081_hell200.png"},
		{jp:"古戦場 250hell", value:"Nightmare Lv.250", asset:"sp/event/teamraid081/assets/thumb/teamraid081_hell250.png"},
		{group:true, label:"Dread Barrage"},
		{jp:"ドレバラ ★1", value:"Dread Barrage ★", asset:"sp/assets/summon/qm/teamforce13_star1.png"},
		{jp:"ドレバラ ★2", value:"Dread Barrage ★★", asset:"sp/assets/summon/qm/teamforce13_star2.png"},
		{jp:"ドレバラ ★3", value:"Dread Barrage ★★★", asset:"sp/assets/summon/qm/teamforce13_star3.png"},
		{jp:"ドレバラ ★4", value:"Dread Barrage ★★★★", asset:"sp/assets/summon/qm/teamforce13_star4.png"},
		{jp:"ドレバラ ★5", value:"Dread Barrage ★★★★★", asset:"sp/assets/summon/qm/teamforce13_star5.png"},
		{jp:"ドレバラ 強敵95", value:"Unparalleled Foe Lv.95", asset:"sp/assets/summon/qm/teamforce13_strong1.png"},
		{jp:"ドレバラ 強敵135", value:"Unparalleled Foe Lv.135", asset:"sp/assets/summon/qm/teamforce13_strong2.png"},
		{jp:"ドレバラ 強敵175", value:"Unparalleled Foe Lv.175", asset:"sp/assets/summon/qm/teamforce13_strong3.png"},
		{jp:"ドレバラ 強敵215", value:"Unparalleled Foe Lv.215", asset:"sp/assets/summon/qm/teamforce13_strong4.png"},
		{group:true, label:"Records of the Ten"},
		{jp:"十天衆戦記 EX", value:"Extreme", asset:"assets/webp/ui/youtube_search/record_ex.webp"},
		{jp:"十天衆戦記 HL", value:"Impossible", asset:"assets/webp/ui/youtube_search/record_hl.webp"},
		{jp:"十天衆戦記 100hell", value:"Nightmare Lv.100", asset:"sp/event/common/terra/top/assets/quest/terra001_hell100.png"},
		{jp:"十天衆戦記 150hell", value:"Nightmare Lv.150", asset:"sp/event/common/terra/top/assets/quest/terra001_hell150.png"},
		{group:true, label:"Exo Crucibles"},
		{jp:"エクス･イフリート", value:"Exo Ifrit", asset:"assets/webp/ui/youtube_search/exo_ifrit.webp"},
		{jp:"エクス･コキュートス", value:"Exo Cocytus", asset:"assets/webp/ui/youtube_search/exo_cocytus.webp"},
		{jp:"エクス･ウォフマナフ", value:"Exo Vohu Manah", asset:"assets/webp/ui/youtube_search/exo_vohu_manah.webp"},
		{jp:"エクス･サジタリウス", value:"Exo Sagittarius", asset:"assets/webp/ui/youtube_search/exo_sagittarius.webp"},
		{jp:"エクス･コロゥ", value:"Exo Corow", asset:"assets/webp/ui/youtube_search/exo_corow.webp"},
		{jp:"エクス･ディアボロス", value:"Exo Diablo", asset:"assets/webp/ui/youtube_search/exo_diablo.webp"},
		{group:true, label:"Story Event"},
		{jp:"シナリオイベント VH", value:"Very Hard", asset:"sp/assets/summon/qm/treasureraid169_vhard_1.png"},
		{jp:"シナリオイベント EX", value:"Extreme", asset:"sp/assets/summon/qm/treasureraid169_ex_1.png"},
		{jp:"シナリオイベント HL", value:"Impossible", asset:"sp/assets/summon/qm/treasureraid169_high_1.png"},
		{group:true, label:"Other Events"},
		{jp:"ブレイブグラウンド", value:"Proving Grounds", asset:"sp/archive/assets/island_m2/90050.png"},
		{jp:"バブ・イールの塔", value:"Tower of Babyl", asset:"sp/archive/assets/island_m2/75830.png"},
		{jp:"ソロモナスの賢者", value:"Evoking Solomonis", asset:"sp/archive/assets/island_m2/95000.png"},
		{jp:"エイプリルフール", value:"April Fool's Day", text:"April Fools", asset:"sp/archive/assets/island_m2/72760.png"},
		{jp:"コラボイベント", value:"Collaboration", text:"Collab.", asset:"sp/archive/assets/island_m2/72770.png"}
	]);
	static c_elements = Object.freeze([
		{jp:"火", value:"Fire"},
		{jp:"水", value:"Water"},
		{jp:"土", value:"Earth"},
		{jp:"風", value:"Wind"},
		{jp:"光", value:"Light"},
		{jp:"闇", value:"Dark"}
	]);
	static c_classes = Object.freeze([
		{group:true, label:"I Origin"},
		{jp:"ファイター・オリジン", value:"Fighter Origin", asset:"sp/assets/leader/m/100501_01.jpg"},
		{jp:"ウィザード・オリジン", value:"Wizard Origin", asset:"sp/assets/leader/m/130501_01.jpg"},
		{jp:"レンジャー・オリジン", value:"Ranger Origin", asset:"sp/assets/leader/m/170501_01.jpg"},
		{jp:"ランサー・オリジン", value:"Lancer Origin", asset:"sp/assets/leader/m/190501_01.jpg"},
		{group:true, label:"IV"},
		{jp:"ベルセルク", value:"Berserker", asset:"sp/assets/leader/m/100301_01.jpg"},
		{jp:"スパルタ", value:"Spartan", asset:"sp/assets/leader/m/110301_01.jpg"},
		{jp:"セージ", value:"Sage", asset:"sp/assets/leader/m/120301_01.jpg"},
		{jp:"ウォーロック", value:"Warlock", asset:"sp/assets/leader/m/130301_01.jpg"},
		{jp:"義賊", value:"Bandit Tycoon", asset:"sp/assets/leader/m/140301_01.jpg"},
		{jp:"カオスルーダー", value:"Chaos Ruler", asset:"sp/assets/leader/m/150301_01.jpg"},
		{jp:"レスラー", value:"Luchador", asset:"sp/assets/leader/m/160301_01.jpg"},
		{jp:"ハウンドドッグ", value:"Nighthound", asset:"sp/assets/leader/m/170301_01.jpg"},
		{jp:"エリュシオン", value:"Elysian", asset:"sp/assets/leader/m/180301_01.jpg"},
		{jp:"アプサラス", value:"Apsaras", asset:"sp/assets/leader/m/190301_01.jpg"},
		{jp:"クリュサオル", value:"Chrysaor", asset:"sp/assets/leader/m/300301_01.jpg"},
		{jp:"ランバージャック", value:"Lumberjack", asset:"sp/assets/leader/m/410301_01.jpg"},
		{jp:"キャバルリー", value:"Cavalier", asset:"sp/assets/leader/m/420301_01.jpg"},
		{jp:"モンク", value:"Monk", asset:"sp/assets/leader/m/430301_01.jpg"},
		{jp:"ロビンフッド", value:"Robin Hood", asset:"sp/assets/leader/m/440301_01.jpg"},
		{jp:"レリックバスター", value:"Relic Buster", asset:"sp/assets/leader/m/450301_01.jpg"},
		{jp:"ヤマト", value:"Yamato", asset:"sp/assets/leader/m/460301_01.jpg"},
		{jp:"シールドスウォーン", value:"Shieldsworn", asset:"sp/assets/leader/m/470301_01.jpg"},
		{group:true, label:"V"},
		{jp:"ヴァイキング", value:"Viking", asset:"sp/assets/leader/m/100401_01.jpg"},
		{jp:"パラディン", value:"Paladin", asset:"sp/assets/leader/m/110401_01.jpg"},
		{jp:"パナケイア", value:"Iatromantis", asset:"sp/assets/leader/m/120401_01.jpg"},
		{jp:"マナダイバー", value:"Manadiver", asset:"sp/assets/leader/m/130401_01.jpg"},
		{jp:"キング", value:"Street King", asset:"sp/assets/leader/m/140401_01.jpg"},
		{jp:"陰陽師", value:"Onmyoji", asset:"sp/assets/leader/m/150401_01.jpg"},
		{jp:"スマヒヒト", value:"Sumaibito", asset:"sp/assets/leader/m/160401_01.jpg"},
		{jp:"ブギーマン", value:"Boogeyman", asset:"sp/assets/leader/m/170401_01.jpg"},
		{jp:"マリアッチ", value:"Mariachi", asset:"sp/assets/leader/m/180401_01.jpg"},
		{group:true, label:"EX II"},
		{jp:"ドクター", value:"Doctor", asset:"sp/assets/leader/m/200301_01.jpg"},
		{jp:"魔法戦士", value:"Runeslayer", asset:"sp/assets/leader/m/210301_01.jpg"},
		{jp:"剣豪", value:"Kengo", asset:"sp/assets/leader/m/220301_01.jpg"},
		{jp:"ザ・グローリー", value:"Glorybringer", asset:"sp/assets/leader/m/230301_01.jpg"},
		{jp:"ソルジャー", value:"Soldier", asset:"sp/assets/leader/m/240301_01.jpg"},
		{jp:"黒猫道士", value:"Nekomancer", asset:"sp/assets/leader/m/250301_01.jpg"},
		{jp:"トーメンター", value:"Tormentor", asset:"sp/assets/leader/m/260301_01.jpg"},
		{jp:"ライジングフォース", value:"Rising Force", asset:"sp/assets/leader/m/270301_01.jpg"},
		{jp:"マスカレード", value:"Masquerade", asset:"sp/assets/leader/m/280301_01.jpg"}
	]);
	static c_output = Object.freeze([
		{label:"Copy the Text", mode:"copy"},
		{group:true, label:"Youtube", icon:"yt_icon.webp"},
		{label:"Relevant", mode:"youtube-relevant"},
		{label:"Popular", mode:"youtube-popular"},
		{group:true, label:"Twitter", icon:"x_icon.webp"},
		{label:"Relevant", mode:"twitter-relevant"},
		{label:"Popular", mode:"twitter-popular"},
	])
	
	constructor()
	{
		super();
		this.key = YoutubeSearch.c_key;
		this.tree.push(add_to(null, "div", {
			cls:["tab-content", "container"]
		}));
		this.tab_buttons = [];
		this.raid = null;
		this.job = null;
		this.elements = {};
		this.selecteds = {
			element:null,
			raid:null,
			job:null
		};
		this.shared_toggles = [];
		this.output = "";
		this.generate_tabs();
		
		add_to(this.tree[0], "br");
		add_to(
			this.tree[0],
			"span",
			{
				cls:["small-text"],
				innerhtml:'Based on: <a href="https://gbf.wiki/Template:YoutubeTitleGenerator" target="_blank" rel="noopener noreferrer">Original</a> / <a href="https://gbf.wiki/Widget:YoutubeTitleGenerator" target="_blank" rel="noopener noreferrer">Source</a>'
			}
		);
		this.update();
	}
	
	generate_tabs()
	{
		const tabs = add_to(this.tree[0], "div", {
			cls:["tool-tabs"]
		});
		let count = 0;
		for(const tname of ["Main", "Raid select", "Class select"])
		{
			const tab_button = add_to(tabs, "input", {
				cls:["tool-tab-radio"]
			});
			tab_button.type = "radio";
			tab_button.name = "tool-tab-group";
			tab_button.id = "tool-tab-" + count;
			if(count == 0)
			{
				tab_button.checked = true;
			}
			const label = add_to(tabs, "label", {
				cls:["tab-button", "tool-tab-label"]
			});
			label.htmlFor = tab_button.id;
			label.innerText = tname;
			++count;
			this.tab_buttons.push(tab_button);
		}
		for(count = 0; count < 3; ++count)
		{
			const content = add_to(tabs, "div",{
				cls:["tool-tab-content"]
			});
			content.id = "tool-content-" + count;
			add_to(content, "br");
			switch(count)
			{
				case 0: // main part
				{
					let d = this.add_context_container(content, false);
					add_to(d, "div").innerText = "Selected";
					this.raid = add_to(d, "img", {
						cls:[
							"mini-btn", "mini-btn-icon",
							"tool-img-background", "tool-big-img-btn", "tool-img-btn-active"
						],
						onclick:() => {
							this.tab_buttons[1].click();
						}
					});
					this.raid.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/quest/assist/assets/thumb/empty.png";
					this.raid.loading = "lazy";
					this.raid.referrerPolicy = "no-referrer";
					
					d.appendChild(document.createTextNode(" "));
					this.job = add_to(d, "img", {
						cls:[
							"mini-btn", "mini-btn-icon",
							"tool-img-background", "tool-big-img-btn", "tool-img-btn-active"
						],
						onclick:() => {
							this.tab_buttons[2].click();
						}
					});
					this.job.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/quest/assist/assets/thumb/empty.png";
					this.job.loading = "lazy";
					this.job.referrerPolicy = "no-referrer";
					
					d = this.add_context_container(content);
					add_to(d, "div").innerText = "Element";
					const element_container = add_to(d, "span");
					for(const elem of YoutubeSearch.c_elements)
					{
						this.add_element_button(element_container, elem);
					}
					
					d = this.add_context_container(content);
					add_to(d, "div").innerText = "Context";
					this.add_toggle(d, '"Granblue"', "gbf.webp", true);
					this.add_toggle(d, '"Full Auto"', "fa.webp");
					this.add_toggle(d, '"Blue Chest"', "blue.webp");
					this.add_toggle(d, '"Solo"', "solo.webp");
					
					d = this.add_context_container(content);
					add_to(d, "div").innerText = "Party Type";
					this.add_shared_toggle(d, '"Primal"', "primal.webp");
					this.add_shared_toggle(d, '"Omega/Magna"', "magna.webp");
					this.add_shared_toggle(d, '"Odious"', "odious.webp");
					
					d = this.add_context_container(content, false);
					add_to(d, "div").innerText = "Others";
					this.add_input(d, 'Honor', "eg 400k, 4m");
					this.add_input(d, 'Turn', "eg 1, 2, 3...");
					
					d = this.add_context_container(content, false);
					add_to(d, "div").innerText = "Result";
					this.elements.string_output = add_to(d, "div", {
						cls:["tool-btn-container"]
					});
					
					d = this.add_context_container(content, false);
					this.add_controls(d);
					break;
				}
				case 1:
				{
					this.add_button_grid(content, YoutubeSearch.c_content, "raid");
					break;
				}
				case 2:
				{
					this.add_button_grid(content, YoutubeSearch.c_classes, "job");
					break;
				}
			}
		}
	}
	
	add_context_container(node, inline=true)
	{
		const div = add_to(node, "div");
		if(inline)
		{
			div.style.display = "inline-block";
			div.style.marginRight = "3px";
		}
		else
		{
			div.style.display = "block";
			div.style.maxWidth = "500px";
			div.style.marginLeft = "auto";
			div.style.marginRight = "auto";
		}
		div.style.border = "solid 1px #444444";
		div.style.marginBottom = "3px";
		return div;
	}
	
	add_element_button(node, data)
	{
		let img = add_to(node, "img", {
			cls:["mini-btn", "mini-btn-icon", "tool-img-btn"]
		});
		img.src = "assets/webp/ui/youtube_search/" + data.value.toLowerCase() + ".webp";
		img.jp = data.jp;
		img.onclick = () => {
			if(this.selecteds.element == img)
			{
				this.selecteds.element.classList.toggle("tool-img-btn-active", false);
				this.selecteds.element = null;
			}
			else if(this.selecteds.element != null)
			{
				this.selecteds.element.classList.toggle("tool-img-btn-active", false);
				this.selecteds.element = img;
				img.classList.toggle("tool-img-btn-active", true);
			}
			else
			{
				this.selecteds.element = img;
				img.classList.toggle("tool-img-btn-active", true);
			}
			this.update();
			beep();
		}
	}
	
	add_button_grid(node, list, target)
	{
		const grid = add_to(node, "div", {
			cls:["tool-img-btn-container"]
		});
		let cell = null;
		for(const category of list)
		{
			if((category.group ?? false) == true)
			{
				cell = add_to(grid, "div");
				cell.innerText = category.label;
				add_to(cell, "br");
			}
			else
			{
				if(cell == null)
					cell = add_to(node, "div");
				this.add_generic_button(cell, category, target);
			}
		}
		add_to(cell, "br");
		// go to top button
		add_to(
			node,
			"button",
			{
				cls:["std-button"],
				innertext:"▲",
				onclick:(() => {
					this.tree[0].scrollIntoView();
				})
			}
		).style.width = "40px";
	}
	
	add_generic_button(node, data, target)
	{
		let img;
		if((data.text ?? null) != null)
		{
			img = add_to(node, "div", {
				cls:[
					"mini-btn", "mini-btn-icon",
					"tool-img-background", "tool-big-img-btn", "tool-img-btn"
				]
			});
			img.loading = "lazy";
			if(data.asset && data.asset.startsWith("sp"))
			{
				img.style.backgroundImage = (
					"url('https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/"
					+ data.asset
					+ "')"
				);
				img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/" + data.asset;
				img.referrerPolicy = "no-referrer";
			}
			else
			{
				img.style.backgroundImage = (
					"url('"
					+ data.asset
					+ "')"
				);
				img.src = data.asset;
			}
			img.innerText = data.text;
		}
		else
		{
			img = add_to(node, "img", {
				cls:["mini-btn", "mini-btn-icon", "tool-big-img-btn", "tool-img-btn"]
			});
			img.loading = "lazy";
			if(data.asset && data.asset.startsWith("sp"))
			{
				img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/" + data.asset;
				img.referrerPolicy = "no-referrer";
			}
			else
			{
				img.src = data.asset;
			}
		}
		img.jp = data.jp;
		img.title = data.value;
		img.onclick = () => {
			const main_target = (
				img.src.includes("leader")
				? this.job
				: this.raid
			);
			if(this.selecteds[target] == img)
			{
				this.selecteds[target].classList.toggle("tool-img-btn-active", false);
				this.selecteds[target] = null;
				main_target.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/quest/assist/assets/thumb/empty.png";
				main_target.loading = "lazy";
				main_target.referrerPolicy = "no-referrer";
			}
			else if(this.selecteds[target] != null)
			{
				this.selecteds[target].classList.toggle("tool-img-btn-active", false);
				this.selecteds[target] = img;
				img.classList.toggle("tool-img-btn-active", true);
				main_target.src = img.src;
			}
			else
			{
				this.selecteds[target] = img;
				img.classList.toggle("tool-img-btn-active", true);
				main_target.src = img.src;
			}
			this.update();
			beep();
			this.tab_buttons[0].click();
		}
	}
	
	add_toggle(node, name, icon_file_name, default_state=false)
	{
		const img = add_to(node, "img", {
			cls:["mini-btn", "mini-btn-icon", "tool-img-btn"]
		});
		img.src = "assets/webp/ui/youtube_search/" + icon_file_name;
		img.title = name;
		img.onclick = () => {
			img.classList.toggle("tool-img-btn-active");
			this.update();
			beep();
		}
		img.classList.toggle("tool-img-btn-active", default_state);
		this.elements[this.format_name(name)] = img;
		return img;
	}
	
	add_shared_toggle(node, name, icon_file_name)
	{
		const img = this.add_toggle(node, name, icon_file_name);
		this.shared_toggles.push(img);
		img.onclick = () => {
			if(img.classList.contains("tool-img-btn-active"))
			{
				img.classList.toggle("tool-img-btn-active", false);
			}
			else
			{
				for(const t of this.shared_toggles)
				{
					if(t !== img)
					{
						t.classList.toggle("tool-img-btn-active", false);
					}
					img.classList.toggle("tool-img-btn-active", true);
				}
			}
			this.update();
			beep();
		}
	}
	
	add_input(node, name, placeholder)
	{
		let container = add_to(node, "div", {
			cls:["tool-btn-container"]
		});
		let label = add_to(container, "label", {cls:["tool-btn-label"]});
		label.htmlFor = "youtube-search-" + this.format_name(name);
		label.innerText = name;
		let input = add_to(container, "input", {
			cls:["tool-btn-select"],
			id:"youtube-search-" + this.format_name(name)
		});
		input.placeholder = placeholder;
		input.onkeyup = () => {
			this.update();
		};
		this.elements[this.format_name(name)] = input;
	}
	
	add_controls(node)
	{
		let container = add_to(node, "div", {
			cls:["tool-btn-container"]
		});
		for(const elem of YoutubeSearch.c_output)
		{
			if(elem.group ?? false)
			{
				container = add_to(node, "div", {
					cls:["tool-btn-container"]
				});
				if(elem.icon)
				{
					add_to(
						container,
						"img",
						{
							cls:["tab-button-icon"]
						}
					).src = "assets/webp/ui/youtube_search/" + elem.icon;
				}
				container.appendChild(document.createTextNode(elem.label));
				container = add_to(node, "div", {
					cls:["tool-btn-container"]
				});
			}
			else
			{
				add_to(container, "button", {
					cls:["tool-btn", "tool-btn-maxwidth"],
					innertext:elem.label,
					onclick:() => {
						this.button_action(elem.mode);
					}
				});
			}
		}
	}
	
	format_name(str)
	{
		return str.toLowerCase().replaceAll(" ", "").replaceAll('"', "").replaceAll("/", "");
	}
	
	update()
	{
		let words = [];
		if(this.elements.granblue.classList.contains("tool-img-btn-active"))
			words.push("グラブル");
		if(this.selecteds.raid != null)
			words.push(this.selecteds.raid.jp);
		if(this.selecteds.element != null)
			words.push(this.selecteds.element.jp);
		if(this.selecteds.job != null)
			words.push(this.selecteds.job.jp);
		if(this.elements.primal.classList.contains("tool-img-btn-active"))
			words.push("神石");
		if(this.elements.omegamagna.classList.contains("tool-img-btn-active"))
			words.push("マグナ");
		if(this.elements.odious.classList.contains("tool-img-btn-active"))
			words.push("禁禍");
		if(this.elements.fullauto.classList.contains("tool-img-btn-active"))
			words.push("フルオート");
		if(this.elements.bluechest.classList.contains("tool-img-btn-active"))
			words.push("青箱");
		if(this.elements.solo.classList.contains("tool-img-btn-active"))
			words.push("ソロ");
		let honor = this.elements.honor.value.toLowerCase().trim();
		if(honor != "")
		{
			let multiplier = 1;
			if(honor.endsWith("k"))
			{
				multiplier = 1000;
				honor = honor.slice(0, honor.length - 1);
			}
			else if(honor.endsWith("m"))
			{
				multiplier = 1000000;
				honor = honor.slice(0, honor.length - 1);
			}
			else if(honor.endsWith("b"))
			{
				multiplier = 1000000000;
				honor = honor.slice(0, honor.length - 1);
			}
			else if(honor.endsWith("t"))
			{
				multiplier = 1000000000000;
				honor = honor.slice(0, honor.length - 1);
			}
			if(/^[0-9.]+$/.test(honor))
			{
				honor = parseFloat(honor) * multiplier;
				if(!isNaN(honor))
				{
					if(honor >= 1000000000000)
					{
						honor = "" + Math.floor(honor / 1000000000000) + "兆";
					}
					else if(honor >= 100000000)
					{
						honor = "" + Math.floor(honor / 100000000) + "億";
					}
					else if(honor >= 10000)
					{
						honor = "" + Math.floor(honor / 10000) + "万";
					}
					else
					{
						honor = "" + Math.floor(honor);
					}
					words.push(honor);
				}
			}
		}
		let turn = this.elements.turn.value.toLowerCase().trim();
		if(turn != "")
		{
			if(/^[0-9]+$/.test(turn))
			{
				turn = parseInt(turn)
				if(!isNaN(turn))
				{
					words.push("" + turn + "ターン");
				}
			}
		}
		this.output = words.join(" ");
		this.elements.string_output.textContent = this.output;
	}
	
	button_action(mode)
	{
		switch(mode)
		{
			case "copy":
			{
				this.copy_clipboard();
				break;
			}
			case "youtube-relevant":
			case "youtube-popular":
			case "youtube-recent":
			{
				this.open_youtube(mode);
				break;
			}
			case "twitter-relevant":
			case "twitter-popular":
			{
				this.open_twitter(mode);
				break;
			}
		}
		beep();
	}
	
	copy_clipboard()
	{
		try
		{
			if(this.output == "")
			{
				push_popup("Select a raid or an option first.");
			}
			else
			{
				navigator.clipboard.writeText(this.output);
				push_popup("Copied.");
			}
		}
		catch(err)
		{
			push_popup("The clipboard is unaccessible.");
		}
	}
	
	open_youtube(mode)
	{
		if(this.output == "")
		{
			push_popup("Select some options first.");
		}
		else
		{
			let extra = "";
			switch(mode)
			{
				case "youtube-relevant":
				{
					extra = "";
					break;
				}
				case "youtube-popular":
				{
					extra = "&sp=CAMSAhAB";
					break;
				}
			}
			const a = document.createElement("a");
			a.href = "https://www.youtube.com/results?search_query=" + this.output + extra;
			a.target = "_blank";
			a.rel = "noopener noreferrer";
			a.click();
		}
	}
	
	open_twitter(mode)
	{
		if(this.output == "")
		{
			push_popup("Select some options first.");
		}
		else
		{
			let extra = "";
			switch(mode)
			{
				case "twitter-relevant":
				{
					extra = "";
					break;
				}
				case "twitter-popular":
				{
					extra = "&f=live";
					break;
				}
			}
			const a = document.createElement("a");
			a.href = "https://x.com/search?q=" + this.output + extra;
			a.target = "_blank";
			a.rel = "noopener noreferrer";
			a.click();
		}
	}
}

tool_constructors[YoutubeSearch.c_key] = YoutubeSearch;
