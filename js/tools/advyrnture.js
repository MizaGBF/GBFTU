class AdvyrntureOptimizer extends ToolBase
{
	static c_name = Object.freeze("Advyrnture");
	static c_key = Object.freeze("advyrnture");
	static c_storage_key = Object.freeze("gbftu-advyrnture");
	static c_max_result = 8;
	static c_levels = Object.freeze([
		{combat:4,perception:2,endurance:3,affinity:5,luck:5},
		{combat:4,perception:3,endurance:4,affinity:6,luck:6},
		{combat:5,perception:3,endurance:4,affinity:7,luck:6},
		{combat:5,perception:3,endurance:5,affinity:7,luck:6},
		{combat:7,perception:5,endurance:7,affinity:9,luck:7},
		{combat:7,perception:5,endurance:7,affinity:10,luck:7},
		{combat:7,perception:6,endurance:8,affinity:10,luck:7},
		{combat:8,perception:6,endurance:8,affinity:11,luck:8},
		{combat:8,perception:6,endurance:9,affinity:11,luck:8},
		{combat:10,perception:8,endurance:11,affinity:13,luck:9},
		{combat:10,perception:8,endurance:11,affinity:14,luck:9},
		{combat:10,perception:9,endurance:12,affinity:14,luck:9},
		{combat:11,perception:9,endurance:12,affinity:14,luck:10},
		{combat:11,perception:9,endurance:13,affinity:15,luck:10},
		{combat:13,perception:11,endurance:15,affinity:17,luck:11},
		{combat:13,perception:11,endurance:15,affinity:17,luck:12},
		{combat:13,perception:12,endurance:16,affinity:17,luck:12},
		{combat:14,perception:12,endurance:16,affinity:18,luck:12},
		{combat:14,perception:12,endurance:17,affinity:18,luck:12},
		{combat:16,perception:14,endurance:19,affinity:20,luck:13},
		{combat:16,perception:14,endurance:19,affinity:21,luck:13},
		{combat:17,perception:14,endurance:20,affinity:21,luck:14},
		{combat:17,perception:15,endurance:20,affinity:22,luck:14},
		{combat:17,perception:15,endurance:21,affinity:22,luck:14},
		{combat:19,perception:17,endurance:23,affinity:24,luck:15},
		{combat:19,perception:17,endurance:23,affinity:26,luck:15},
		{combat:21,perception:17,endurance:25,affinity:26,luck:16},
		{combat:21,perception:19,endurance:25,affinity:28,luck:16},
		{combat:21,perception:19,endurance:26,affinity:28,luck:16},
		{combat:24,perception:22,endurance:29,affinity:31,luck:17},
		{combat:24,perception:24,endurance:29,affinity:31,luck:17},
		{combat:26,perception:24,endurance:31,affinity:33,luck:17},
		{combat:28,perception:24,endurance:31,affinity:35,luck:17},
		{combat:30,perception:24,endurance:34,affinity:35,luck:18},
		{combat:33,perception:27,endurance:37,affinity:38,luck:19},
		{combat:33,perception:27,endurance:37,affinity:40,luck:20},
		{combat:35,perception:27,endurance:39,affinity:40,luck:20},
		{combat:35,perception:29,endurance:39,affinity:42,luck:20},
		{combat:37,perception:29,endurance:41,affinity:42,luck:20},
		{combat:40,perception:32,endurance:43,affinity:45,luck:21},
		{combat:40,perception:34,endurance:43,affinity:45,luck:21},
		{combat:42,perception:36,endurance:45,affinity:45,luck:21},
		{combat:42,perception:38,endurance:45,affinity:47,luck:21},
		{combat:44,perception:38,endurance:45,affinity:47,luck:21},
		{combat:47,perception:41,endurance:48,affinity:50,luck:22},
		{combat:47,perception:43,endurance:48,affinity:52,luck:22},
		{combat:49,perception:45,endurance:50,affinity:52,luck:22},
		{combat:49,perception:47,endurance:50,affinity:52,luck:23},
		{combat:51,perception:47,endurance:50,affinity:54,luck:23},
		{combat:54,perception:50,endurance:53,affinity:57,luck:24},
		{combat:54,perception:52,endurance:55,affinity:57,luck:25}
	]);
	static c_buddies = Object.freeze({
		"1": {
			name: "Joy",
			stats: [
				{lvl:0},
				{lvl:1,perception:3},
				{lvl:6,perception:6},
				{lvl:10,perception:10}
			]
		},
		"2": {
			name: "Kyuta",
			stats: [
				{lvl:0},
				{lvl:1,endurance:3},
				{lvl:6,endurance:6},
				{lvl:10,endurance:10}
			]
		},
		"3": {
			name: "Young Cat",
			stats: [
				{lvl:0},
				{lvl:1,affinity:3},
				{lvl:6,affinity:6},
				{lvl:10,affinity:10}
			]
		},
		"4": {
			name: "Ursula",
			stats: [
				{lvl:0},
				{lvl:1,combat:3},
				{lvl:6,combat:6},
				{lvl:10,combat:10}
			]
		},
		"5": {
			name: "Malinda",
			stats: [
				{lvl:0},
				{lvl:1,combat:2,affinity:1},
				{lvl:6,combat:3,affinity:3},
				{lvl:10,combat:5,affinity:5}
			]
		},
		"6": {
			name: "Phos",
			stats: [
				{lvl:0},
				{lvl:1,luck:3},
				{lvl:6,luck:6},
				{lvl:10,luck:10}
			]
		}
	});
	static c_buddy_skill = Object.freeze({
		"102":{zone:"3", success:1, stall:2},
		"103":{zone:"9", success:1, stall:2},
		"106":{zone:"7", exp:1},
		"204":{zone:"1", maxdrop:1},
		"305":{zone:"10", exp:1},
		"306":{zone:"5", maxdrop:1},
		"405":{zone:"11", maxdrop:1},
	});
	static c_zones = Object.freeze([
		{name:"Western Phantagrande Skydom",id:"1",combat:4,perception:2,endurance:3,affinity:5,luck:5,unlock:0},
		{name:"Eastern Phantagrande Skydom",id:"2",combat:5,perception:5,endurance:7,affinity:5,luck:2,unlock:5},
		{name:"Alohas Super Resort",id:"7",combat:11,perception:10,endurance:16,affinity:19,luck:10,unlock:15},
		{name:"Micenos Island",id:"9",combat:24,perception:22,endurance:15,affinity:16,luck:12,unlock:20},
		{name:"Medvecia Island",id:"11",combat:25,perception:31,endurance:25,affinity:32,luck:15,unlock:23},
		{name:"Jewel Resort Casino Liner",id:"5",combat:18,perception:16,endurance:29,affinity:42,luck:50,unlock:25},
		{name:"Verona",id:"15",combat:20,perception:35,endurance:37,affinity:22,luck:15,unlock:27},
		{name:"Holy Kingdom of Lumiel",id:"16",combat:33,perception:31,endurance:26,affinity:32,luck:17,unlock:27},
		{name:"Nalhegrande Skydom",id:"3",combat:42,perception:36,endurance:35,affinity:37,luck:16,unlock:30},
		{name:"Mysteria Academy of Magic",id:"12",combat:50,perception:37,endurance:36,affinity:47,luck:17,unlock:33},
		{name:"Feendrache",id:"8",combat:54,perception:37,endurance:57,affinity:47,luck:18,unlock:35},
		{name:"Stardust Town",id:"10",combat:50,perception:47,endurance:36,affinity:58,luck:37,unlock:35},
		{name:"Great Oarlyegrande Skydom",id:"4",combat:62,perception:42,endurance:68,affinity:55,luck:24,unlock:40},
		{name:"Pandemonium",id:"6",combat:89,perception:61,endurance:60,affinity:55,luck:42,unlock:45},
		{name:"Ecksegrande Skydom",id:"14",combat:93,perception:65,endurance:62,affinity:75,luck:45,unlock:51},
		{name:"Estalucia",id:"13",combat:110,perception:105,endurance:107,affinity:100,luck:45,unlock:70},
	]);
	// Equipment skills
	// format: [c_skills id, args...]
	static c_skills = Object.freeze({
		none:0,
		stat:1, // Stat Boost. Params: Zone name, boosted stat str, value
		maxdrop:2, // Max drop boost. Params: Zone name
		success:3, // Huge Success boost when stat requirements are met. Params: Zone name (optional)
		successplus:4, // Higher Huge Success boost. Params: Zone name (optional)
		buddy:5, // Buddy Exp boost. Params: Buddy name
		buddyplus:6, // Buddy Exp boost and Huge Success boost. Params: Buddy name
		stall:7 // Chance to negate stall
	})
	static c_helms = Object.freeze({
		"0":{name:"",combat:0,perception:0,endurance:0,affinity:0,luck:0,skill:[this.c_skills.none]},
		"1":{name:"Straw Hat",combat:0,perception:0,endurance:0,affinity:3,luck:3,skill:[this.c_skills.success]},
		"2":{name:"Cloth Headband",combat:9,perception:0,endurance:5,affinity:0,luck:0,skill:[this.c_skills.stat,"Mysteria Academy of Magic","affinity",8]},
		"3":{name:"Knight's Armet",combat:0,perception:6,endurance:10,affinity:0,luck:0,skill:[this.c_skills.stat,"Feendrache","endurance",10]},
		"5":{name:"Albacore Hood",combat:0,perception:0,endurance:0,affinity:1,luck:0,skill:[this.c_skills.maxdrop,"Western Phantagrande Skydom"]},
		"6":{name:"Luminiera Helm",combat:2,perception:0,endurance:0,affinity:0,luck:0,skill:[this.c_skills.stat,"Western Phantagrande Skydom","endurance",2]},
		"7":{name:"Agastia Gorget",combat:3,perception:0,endurance:1,affinity:0,luck:0,skill:[this.c_skills.stat,"Eastern Phantagrande Skydom","endurance",3]},
		"8":{name:"Orchid's Hat",combat:0,perception:0,endurance:0,affinity:1,luck:1,skill:[this.c_skills.maxdrop,"Eastern Phantagrande Skydom"]},
		"10":{name:"Reinhardtzar's Eye Patch",combat:8,perception:0,endurance:4,affinity:0,luck:0,skill:[this.c_skills.stat,"Nalhegrande Skydom","combat",10]},
		"12":{name:"Headdress of Affection",combat:0,perception:3,endurance:0,affinity:5,luck:0,skill:[this.c_skills.maxdrop,"Nalhegrande Skydom"]},
		"13":{name:"Blue Scarf",combat:0,perception:0,endurance:13,affinity:6,luck:0,skill:[this.c_skills.stat,"Great Oarlyegrande Skydom","endurance",12]},
		"14":{name:"Ripe Apple",combat:0,perception:0,endurance:7,affinity:7,luck:0,skill:[this.c_skills.stall]},
		"15":{name:"Bunny-Ear Headband",combat:0,perception:0,endurance:0,affinity:3,luck:7,skill:[this.c_skills.stat,"Jewel Resort Casino Liner","luck",10]},
		"16":{name:"Curly Demon Horns",combat:0,perception:13,endurance:0,affinity:13,luck:0,skill:[this.c_skills.stat,"Pandemonium","luck",20]},
		"17":{name:"Swimming Goggles",combat:0,perception:3,endurance:4,affinity:0,luck:0,skill:[this.c_skills.stat,"Alohas Super Resort","endurance",4]},
		"19":{name:"MEOW-TRON Mask",combat:6,perception:0,endurance:0,affinity:5,luck:0,skill:[this.c_skills.stat,"Micenos Island","combat",6]},
		"20":{name:"Cute Ribbon",combat:0,perception:8,endurance:0,affinity:0,luck:9,skill:[this.c_skills.stat,"Stardust Town","perception",12]},
		"21":{name:"Alohas Lei",combat:0,perception:0,endurance:0,affinity:3,luck:0,skill:[this.c_skills.buddy,"Joy"]},
		"22":{name:"Bobo Mask",combat:4,perception:0,endurance:0,affinity:4,luck:0,skill:[this.c_skills.buddyplus,"Kyuta"]},
		"23":{name:"Cat-Ear Silk Hat",combat:0,perception:4,endurance:4,affinity:0,luck:0,skill:[this.c_skills.buddyplus,"Young Cat"]},
		"24":{name:"Very Ordinary Sunglasses",combat:0,perception:3,endurance:0,affinity:0,luck:0,skill:[this.c_skills.buddy,"Ursula"]},
		"25":{name:"Dragon Fruit",combat:0,perception:0,endurance:0,affinity:0,luck:3,skill:[this.c_skills.buddy,"Malinda"]},
		"26":{name:"Vampire Headband",combat:0,perception:0,endurance:0,affinity:8,luck:3,skill:[this.c_skills.stat,"Medvecia Island","combat",8]},
		"27":{name:"Sparkly Pendant",combat:4,perception:0,endurance:0,affinity:0,luck:4,skill:[this.c_skills.buddyplus,"Phos"]},
		"28":{name:"Pop's glasses",combat:0,perception:19,endurance:0,affinity:17,luck:0,skill:[this.c_skills.success,"Estalucia"]},
		"29":{name:"Gentleman's Jabot",combat:10,perception:0,endurance:0,affinity:17,luck:0,skill:[this.c_skills.stat,"Ecksegrande Skydom","perception",15]},
		"30":{name:"Matagot Crown",combat:0,perception:0,endurance:12,affinity:0,luck:12,skill:[this.c_skills.maxdrop,"Ecksegrande Skydom"]},
		"31":{name:"Incognito Newsboy Cap",combat:0,perception:7,endurance:3,affinity:0,luck:0,skill:[this.c_skills.stat,"Verona","perception",6]},
		"32":{name:"Holy Knight Captain's Pride",combat:3,perception:0,endurance:0,affinity:9,luck:0,skill:[this.c_skills.stat,"Holy Kingdom of Lumiel","combat",7]},
	});
	static c_arms = Object.freeze({
		"0":{name:"",combat:0,perception:0,endurance:0,affinity:0,luck:0,skill:[this.c_skills.none]},
		"102":{name:"Torch",combat:1,perception:0,endurance:0,affinity:0,luck:1,skill:[this.c_skills.maxdrop,"Eastern Phantagrande Skydom"]},
		"103":{name:"Traveller's Sword",combat:19,perception:0,endurance:11,affinity:0,luck:0,skill:[this.c_skills.successplus]},
		"105":{name:"Albacore Blade",combat:1,perception:0,endurance:1,affinity:0,luck:0,skill:[this.c_skills.maxdrop,"Western Phantagrande Skydom"]},
		"106":{name:"Luminiera Shield",combat:0,perception:0,endurance:2,affinity:0,luck:0,skill:[this.c_skills.stat,"Western Phantagrande Skydom","combat",2]},
		"107":{name:"Agastia Simulacrum",combat:3,perception:0,endurance:0,affinity:1,luck:0,skill:[this.c_skills.stat,"Eastern Phantagrande Skydom","perception",3]},
		"108":{name:"Fun Adventure Map",combat:0,perception:6,endurance:3,affinity:0,luck:0,skill:[this.c_skills.stall]},
		"110":{name:"Merkmal Fig Branch",combat:0,perception:4,endurance:0,affinity:4,luck:0,skill:[this.c_skills.maxdrop,"Nalhegrande Skydom"]},
		"111":{name:"Meditative Sutra",combat:0,perception:7,endurance:0,affinity:0,luck:4,skill:[this.c_skills.stat,"Nalhegrande Skydom","perception",7]},
		"112":{name:"Giant Bone",combat:8,perception:0,endurance:0,affinity:7,luck:0,skill:[this.c_skills.success]},
		"113":{name:"Istavion Sword",combat:10,perception:9,endurance:0,affinity:0,luck:0,skill:[this.c_skills.stat,"Great Oarlyegrande Skydom","combat",12]},
		"115":{name:"Empress's Whip",combat:2,perception:0,endurance:0,affinity:0,luck:8,skill:[this.c_skills.stat,"Jewel Resort Casino Liner","luck",10]},
		"116":{name:"Demon King's Spear",combat:13,perception:0,endurance:13,affinity:0,luck:0,skill:[this.c_skills.stat,"Pandemonium","combat",25]},
		"117":{name:"Alohas Uli Uli",combat:0,perception:0,endurance:0,affinity:5,luck:4,skill:[this.c_skills.stat,"Alohas Super Resort","endurance",4]},
		"118":{name:"Feendrache Pennant",combat:11,perception:0,endurance:0,affinity:5,luck:0,skill:[this.c_skills.stat,"Feendrache","combat",10]},
		"119":{name:"Cat's Tail",combat:0,perception:6,endurance:0,affinity:0,luck:4,skill:[this.c_skills.stat,"Micenos Island","perception",6]},
		"120":{name:"Stick Horse",combat:0,perception:0,endurance:0,affinity:7,luck:9,skill:[this.c_skills.stat,"Stardust Town","affinity",10]},
		"121":{name:"Joy's Rolling Pin",combat:4,perception:0,endurance:4,affinity:0,luck:0,skill:[this.c_skills.buddyplus,"Joy"]},
		"122":{name:"Fresh Cucumber",combat:0,perception:0,endurance:0,affinity:0,luck:3,skill:[this.c_skills.buddy,"Kyuta"]},
		"123":{name:"Cat Teaser",combat:0,perception:0,endurance:0,affinity:3,luck:0,skill:[this.c_skills.buddy,"Young Cat"]},
		"124":{name:"Beach Ball",combat:4,perception:0,endurance:0,affinity:0,luck:4,skill:[this.c_skills.buddyplus,"Ursula"]},
		"125":{name:"Vania's Bloodkin",combat:6,perception:4,endurance:0,affinity:0,luck:0,skill:[this.c_skills.stat,"Medvecia Island","perception",8]},
		"126":{name:"Overflowing Goody Basket",combat:0,perception:4,endurance:0,affinity:0,luck:4,skill:[this.c_skills.buddyplus,"Malinda"]},
		"127":{name:"Codex of Mysteria",combat:5,perception:7,endurance:0,affinity:0,luck:0,skill:[this.c_skills.stat,"Mysteria Academy of Magic","affinity",8]},
		"128":{name:"Phos's Candy Pouch",combat:0,perception:0,endurance:0,affinity:2,luck:1,skill:[this.c_skills.buddy,"Phos"]},
		"129":{name:"Speaker's Staff",combat:20,perception:16,endurance:0,affinity:0,luck:0,skill:[this.c_skills.maxdrop,"Estalucia"]},
		"130":{name:"Whirly Pinwheel",combat:0,perception:12,endurance:0,affinity:16,luck:0,skill:[this.c_skills.stat,"Ecksegrande Skydom","luck",10]},
		"131":{name:"Apple-Crested Oar",combat:0,perception:0,endurance:14,affinity:10,luck:0,skill:[this.c_skills.maxdrop,"Ecksegrande Skydom"]},
		"132":{name:"Lord Montague's Sword",combat:3,perception:0,endurance:8,affinity:0,luck:0,skill:[this.c_skills.stat,"Verona","combat",7]},
		"133":{name:"Beginner Butler's Set",combat:2,perception:9,endurance:0,affinity:0,luck:0,skill:[this.c_skills.maxdrop,"Holy Kingdom of Lumiel"]},
	});
	
	constructor()
	{
		super();
		this.key = AdvyrntureOptimizer.c_key;
		this.tree.push(add_to(null, "div", {
			cls:["tab-content", "container"]
		}));
		this.data = {version:2,lvl:1,buddy:{},helm:{},arm:{}};
		this.elements = {};
		this.tree[0].appendChild(document.createTextNode("Set your level, buddies and equipments and this tool will suggest configurations for each zone."));
		this.tree[0].appendChild(document.createElement("br"));
		this.tree[0].appendChild(document.createTextNode("The top " + AdvyrntureOptimizer.c_max_result + " results are sorted by requirements met and skill bonuses (drop boosts, huge success boosts, etc...)."));
		this.tree[0].appendChild(document.createElement("br"));
		
		this.add_save_button();
		add_to(this.tree[0], "br");
		add_to(
			this.tree[0],
			"label",
			{
				innertext:"Level"
			}
		).htmlFor = "advyrnture-lvl";
		this.level = add_to(
			this.tree[0],
			"select",
			{
				cls:["styled-input"],
				id:"advyrnture-lvl"
			}
		);
		this.level.style.width = "100px";
		this.level.onchange = () => {
			this.data.lvl = parseInt(this.level.value)+1;
			for(const zone of AdvyrntureOptimizer.c_zones)
			{
				this.elements["zone-" + zone.id].img.classList.toggle("effect-dim", zone.unlock > this.data.lvl);
			}
			this.set_save_pending(true);
			this.update();
		};
		for(let i = 0; i < AdvyrntureOptimizer.c_levels.length; ++i)
		{
			let opt = add_to(this.level, "option");
			opt.value = i;
			opt.textContent = "" + (i + 1);
		}
		add_to(this.tree[0],"br");
		add_to(this.tree[0],"hr");
		// buddies
		this.tree[0].appendChild(document.createTextNode("Buddies"));
		add_to(this.tree[0],"br");
		let grid = add_to(this.tree[0], "div");
		grid.style.display = "grid";
		grid.style.gridTemplateColumns = "repeat(auto-fit, min(95%, 140px))";
		grid.style.gridAutoColumns = "min(95%, 140px)";
		for(const [buddy, data] of Object.entries(AdvyrntureOptimizer.c_buddies))
		{
			let block = add_to(
				grid,
				"div",
				{
					cls:["tool-block", "tool-block-hover", "tool-block-active"],
					onclick:() => {
						this.toggle_buddy(buddy);
					}
				}
			);
			const img = add_to(
				block,
				"img",
				{
					cls:["effect-dim"],
					title:data.name,
					br:true
				}
			);
			img.style.minWidth = "140px";
			img.style.maxWidth = "140px";
			img.style.height = "80px";
			img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/vyrnsampo/assets/character/thumb/" + buddy + ".jpg";
			img.loading = "lazy";
			let txt = add_to(
				block,
				"span",
				{
					cls:["tool-block"],
					innertext:"Locked"
				}
			);
			txt.style.width = "100%";
			txt.style.textAlign = "center";
			this.elements["buddy-" + buddy] = {block:block, img:img, txt:txt};
		}
		add_to(this.tree[0],"hr");
		// helmets
		this.tree[0].appendChild(document.createTextNode("Helmets"));
		add_to(this.tree[0],"br");
		grid = add_to(this.tree[0], "div");
		grid.style.display = "grid";
		grid.style.gridTemplateColumns = "repeat(auto-fit, min(95%, 140px))";
		grid.style.gridAutoColumns = "min(95%, 140px)";
		for(const [helm, data] of Object.entries(AdvyrntureOptimizer.c_helms))
		{
			if(helm == "0")
				continue;
			let block = add_to(
				grid,
				"div",
				{
					cls:["tool-block", "tool-block-hover", "tool-block-active"],
					onclick:() => {
						this.toggle_equipment(helm, 0);
					}
				}
			);
			const img = add_to(
				block,
				"img",
				{
					cls:["effect-dim"],
					title:data.name
				}
			);
			img.style.minWidth = "140px";
			img.style.maxWidth = "140px";
			img.style.height = "80px";
			img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/" + helm + ".jpg";
			img.loading = "lazy";
			this.elements["helm-" + helm] = {block:block, img:img};
		}
		add_to(this.tree[0],"hr");
		// arms
		this.tree[0].appendChild(document.createTextNode("Arms"));
		add_to(this.tree[0],"br");
		grid = add_to(this.tree[0], "div");
		grid.style.display = "grid";
		grid.style.gridTemplateColumns = "repeat(auto-fit, min(95%, 140px))";
		grid.style.gridAutoColumns = "min(95%, 140px)";
		for(const [arm, data] of Object.entries(AdvyrntureOptimizer.c_arms))
		{
			if(arm == "0")
				continue;
			let block = add_to(
				grid,
				"div",
				{
					cls:["tool-block", "tool-block-hover", "tool-block-active"],
					onclick:() => {
						this.toggle_equipment(arm, 1);
					}
				}
			);
			const img = add_to(
				block,
				"img",
				{
					cls:["effect-dim"],
					title:data.name
				}
			);
			img.style.minWidth = "140px";
			img.style.maxWidth = "140px";
			img.style.height = "80px";
			img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/" + arm + ".jpg";
			img.loading = "lazy";
			this.elements["arm-" + arm] = {block:block, img:img};
		}
		// save
		add_to(this.tree[0],"hr");
		this.add_save_button();
		add_to(this.tree[0],"br");
		// zones
		for(const zone of AdvyrntureOptimizer.c_zones)
		{
			add_to(this.tree[0],"hr");
			let details = add_to(this.tree[0],"details");
			let summary = add_to(details,"summary");
			const img = add_to(summary, "img");
			img.title = zone.name;
			img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_mid/sp/vyrnsampo/assets/area/thumb/" + zone.id + ".png";
			img.loading = "lazy";
			img.classList.toggle("effect-dim", zone.unlock);
			this.add_zone_stats(details, zone);
			const block = add_to(details, "div");
			this.elements["zone-" + zone.id] = {block:block, img:img};
			
		}
		// save
		add_to(this.tree[0],"hr");
		this.add_save_button();
		add_to(this.tree[0],"br");
		
		this.load();
		this.update();
	}
	
	add_zone_stats(node, zone)
	{
		const div = add_to(node,"div");
		for(const [elem,icon_id] of Object.entries({combat:1,perception:3,endurance:2,affinity:4,luck:5}))
		{
			const icon = document.createElement("img");
			icon.src = "assets/png/ui/advyrnture/" + icon_id + ".png"
			div.appendChild(icon);
			if(zone[elem] >= 0)
			{
				div.appendChild(document.createTextNode(zone[elem] + " "));
			}
			else
			{
				div.appendChild(document.createTextNode("? "));
			}
		}
		if(zone.unlock > 0)
		{
			div.appendChild(document.createTextNode(" - Lvl " + zone.unlock));
		}
	}
	
	static get_tool_save_info()
	{
		return {
			name: AdvyrntureOptimizer.c_name,
			key: AdvyrntureOptimizer.c_key,
			storage_key: AdvyrntureOptimizer.c_storage_key
		};
	}
	
	toggle_buddy(id)
	{
		if(!(id in this.data.buddy))
			this.data.buddy[id] = 0;
		this.data.buddy[id] = (this.data.buddy[id] + 1) % AdvyrntureOptimizer.c_buddies[id].stats.length;
		if(this.data.buddy[id])
		{
			this.elements["buddy-"+id].img.classList.toggle("effect-dim", false);
			this.elements["buddy-"+id].txt.innerText = "Lv" + AdvyrntureOptimizer.c_buddies[id].stats[this.data.buddy[id]].lvl;
		}
		else
		{
			this.elements["buddy-"+id].img.classList.toggle("effect-dim", true);
			this.elements["buddy-"+id].txt.innerText = "Locked";
		}
		this.set_save_pending(true);
		this.update();
	}
	
	toggle_equipment(id, type)
	{
		const key = type == 0 ? "helm" : "arm";
		if(!(id in this.data[key]))
			this.data[key][id] = false;
		this.data[key][id] = !this.data[key][id];
		this.elements[key+"-"+id].img.classList.toggle("effect-dim", !this.data[key][id]);
		this.set_save_pending(true);
		this.update();
	}
	
	update()
	{
		const lvl = this.data.lvl - 1;
		const kbud = Object.keys(AdvyrntureOptimizer.c_buddies);
		// build equipments combos
		const equipments = {};
		for(const [hid, helm] of Object.entries(AdvyrntureOptimizer.c_helms))
		{
			if(hid != "0" && (this.data.helm[hid] ?? false) == false)
				continue;
			for(const [aid, arm] of Object.entries(AdvyrntureOptimizer.c_arms))
			{
				if(aid != "0" && (this.data.arm[aid] ?? false) == false)
					continue;
				for(let a = 0; a < kbud.length - 1; ++a)
				{
					for(let b = a + 1; b < kbud.length; ++b)
					{
						const stats = { ...AdvyrntureOptimizer.c_levels[lvl]};
						const buddy_maxlvl = [false, false];
						// buddy stats
						for(const e of [a, b])
						{
							const bprogress = this.data.buddy[kbud[e]] ?? 0;
							if(bprogress)
							{
								for(const [sk_key, value] of Object.entries(AdvyrntureOptimizer.c_buddies[kbud[e]].stats[bprogress]))
								{
									if(sk_key != "lvl")
									{
										stats[sk_key] += value;
									}
									else
									{
										buddy_maxlvl[e == a ? 0 : 1] = value == 10;
									}
								}
							}
							else // set to true for locked buddies
							{
								buddy_maxlvl[e == a ? 0 : 1] = true;
							}
						}
						const buddies = [];
						if(this.data.buddy[kbud[a]] ?? 0)
							buddies.push(kbud[a]);
						if(this.data.buddy[kbud[b]] ?? 0)
							buddies.push(kbud[b]);
						while(buddies.length < 2)
							buddies.push(null);
						// equipment
						for(const s of ["combat","perception","endurance","affinity","luck"])
						{
							stats[s] += helm[s];
							stats[s] += arm[s];
						}
						// store
						const key = ""+aid+"-"+hid+"-"+buddies[0]+"-"+buddies[1];
						equipments[key] = {hid:hid, aid:aid, bud:buddies, stats:stats, bmax:buddy_maxlvl};
					}
				}
			}
		}
		// check for each zones
		const results = {};
		for(const zone of AdvyrntureOptimizer.c_zones)
		{
			results[zone.id] = [];
			if(lvl + 1 < zone.unlock)
				continue;
			for(const equipment of Object.values(equipments))
			{
				const stats = { ...equipment.stats};
				/*
				- maxdrop: Max drop +1 effects
				- success: Boost to huge success rate
				- req: Boost to huge success rate if stat requirements are met (Straw hat)
				- stall: Chance to not stall
				- exp: Boost to a buddy's exp
				- any: Flag used for when no equipment is used or buddy
				*/
				const boosts = {maxdrop:0,success:0,req:0,stall:0,exp:0,any:0};
				const buddy_names = [
					(equipment.bud[0] == null) ? null : AdvyrntureOptimizer.c_buddies[equipment.bud[0]].name,
					(equipment.bud[1] == null) ? null : AdvyrntureOptimizer.c_buddies[equipment.bud[1]].name
				];
				for(const equip of [AdvyrntureOptimizer.c_helms[equipment.hid], AdvyrntureOptimizer.c_arms[equipment.aid]])
				{
					switch(equip.skill[0])
					{
						case AdvyrntureOptimizer.c_skills.stat:
						{
							if(zone.name == equip.skill[1])
							{
								stats[equip.skill[2]] += equip.skill[3];
							}
							break;
						}
						case AdvyrntureOptimizer.c_skills.maxdrop:
						{
							if(zone.name == equip.skill[1])
							{
								boosts.maxdrop += 1;
							}
							break;
						}
						case AdvyrntureOptimizer.c_skills.success:
						{
							if(equip.skill.length == 1 || zone.name == equip.skill[1])
							{
								boosts.req += 1;
							}
							break;
						}
						case AdvyrntureOptimizer.c_skills.successplus:
						{
							if(equip.skill.length == 1 || zone.name == equip.skill[1])
							{
								boosts.req += 1.5;
							}
							break;
						}
						case AdvyrntureOptimizer.c_skills.buddy:
						{
							if(buddy_names.includes(equip.skill[1]))
							{
								boosts.exp += 1;
							}
							break;
						}
						case AdvyrntureOptimizer.c_skills.buddyplus:
						{
							if(buddy_names.includes(equip.skill[1]))
							{
								boosts.exp += 1;
								boosts.success += 1;
							}
							break;
						}
						case AdvyrntureOptimizer.c_skills.stall:
						{
							boosts.stall += 1;
							break;
						}
					}
				}
				// buddy skills
				if(equipment.bud[0] != null && equipment.bud[1] != null)
				{
					const bsk_id = JSON.stringify(parseInt(equipment.bud[0]) * 100 + parseInt(equipment.bud[1]));
					if(bsk_id in AdvyrntureOptimizer.c_buddy_skill)
					{
						if(AdvyrntureOptimizer.c_buddy_skill[bsk_id].zone == zone.id)
						{
							for(const [skill_key, value] of Object.entries(AdvyrntureOptimizer.c_buddy_skill[bsk_id]))
							{
								if(skill_key != "zone")
								{
									boosts[skill_key] += value;
									if(skill_key == "exp") // bonus for non max level
									{
										boosts.exp += +(!equipment.bmax[0]) + (!equipment.bmax[1]);
									}
								}
							}
						}
					}
				}
				let stat_met = 0;
				for(const s of ["combat","perception","endurance","affinity","luck"])
				{
					if(stats[s] >= zone[s])
						++stat_met;
				}
				// reset req is stat requirements aren't met
				if(stat_met < 5)
					boosts.req = 0;
				// give slight priority to not max-level buddies
				for(let i = 0; i < 2; ++i)
				{
					if(!equipment.bmax[i])
					{
						boosts.exp += 1;
					}
				}
				// any flag, reduce by 1 for non equipped buddy/equipment
				boosts.any -= (
					+(equipment.hid == "0")
					+(equipment.aid == "0")
					+(equipment.bud[0] == null)
					+(equipment.bud[1] == null)
				);
				results[zone.id].push({stat_met:stat_met, equipment:equipment, boosts:boosts, stats:stats});
			}
			results[zone.id] = this.get_top_results(results[zone.id]);
		}
		for(const zone of AdvyrntureOptimizer.c_zones)
		{
			const block = this.elements["zone-"+zone.id].block;
			const zone_results = results[zone.id];
			const children = Array.from(block.children);
			const frag = document.createDocumentFragment();
			for(let i = 0; i < zone_results.length; ++i)
			{
				const ref = zone_results[i];
				if(i >= children.length) // we must create a new node
				{
					const div = add_to(frag, "div", {cls:["tool-block"]});
					div.style.marginBottom = "2px";
					div.style.marginLeft = "2px";
					div.style.marginRight = "2px";
					div.style.marginTop = "2px";
					let img = add_to(div, "img");
					img.loading = "lazy";
					if(ref.equipment.hid == "0")
					{
						img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/empty_1.jpg";
					}
					else
					{
						img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/" + ref.equipment.hid + ".jpg";
					}
					img.style.width = "60px";
					img = add_to(div, "img");
					img.loading = "lazy";
					if(ref.equipment.aid == "0")
					{
						img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/empty_2.jpg";
					}
					else
					{
						img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/" + ref.equipment.aid + ".jpg";
					}
					img.style.width = "60px";
					add_to(div, "br");
					img = add_to(div, "img");
					img.loading = "lazy";
					if(ref.equipment.bud[0] == null)
					{
						img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/vyrnsampo/assets/character/thumb/empty.jpg";
					}
					else
					{
						img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/vyrnsampo/assets/character/thumb/" + ref.equipment.bud[0] + ".jpg";
					}
					img.style.width = "120px";
					add_to(div, "br");
					img = add_to(div, "img");
					img.loading = "lazy";
					if(ref.equipment.bud[1] == null)
					{
						img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/vyrnsampo/assets/character/thumb/empty.jpg";
					}
					else
					{
						img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/vyrnsampo/assets/character/thumb/" + ref.equipment.bud[1] + ".jpg";
					}
					img.style.width = "120px";
					add_to(div, "br");
					let txt = add_to(
						div,
						"span",
						{
							cls:["tool-block"],
							innertext:"" + ref.stat_met + " / 5"
						}
					);
					txt.style.width = "120px";
					txt.style.textAlign = "center";
				}
				else // there is an existing node
				{
					const nodes = children[i].children;
					// children list: img img br img br img br span
					let new_url; // only update src if needed
					if(ref.equipment.hid == "0")
					{
						new_url = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/empty_1.jpg";
					}
					else
					{
						new_url = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/" + ref.equipment.hid + ".jpg";
					}
					if(nodes[0].src != new_url)
						nodes[0].src = new_url;
					if(ref.equipment.aid == "0")
					{
						new_url = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/empty_2.jpg";
					}
					else
					{
						new_url = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/" + ref.equipment.aid + ".jpg";
					}
					if(nodes[1].src != new_url)
						nodes[1].src = new_url;
					if(ref.equipment.bud[0] == null)
					{
						new_url = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/vyrnsampo/assets/character/thumb/empty.jpg";
					}
					else
					{
						new_url = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/vyrnsampo/assets/character/thumb/" + ref.equipment.bud[0] + ".jpg";
					}
					if(nodes[3].src != new_url)
						nodes[3].src = new_url;
					if(ref.equipment.bud[1] == null)
					{
						new_url = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/vyrnsampo/assets/character/thumb/empty.jpg";
					}
					else
					{
						new_url = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/vyrnsampo/assets/character/thumb/" + ref.equipment.bud[1] + ".jpg";
					}
					if(nodes[5].src != new_url)
					{
						nodes[5].src = new_url;
					}
					nodes[7].innerText = "" + ref.stat_met + " / 5";
				}
			}
			update_next_frame(() => {
				let diff = children.length - Math.min(10, zone_results.length);
				if(diff < 0)
				{
					// add new nodes if any
					block.appendChild(frag);
				}
				else
				{
					// remove extra nodes
					while(diff > 0)
					{
						block.lastChild.remove();
						--diff;
					}
				}
			});
		}
	}
	
	compare_result(a, b)
	{
		let diff = b.stat_met - a.stat_met;
		if(diff != 0)
			return diff;
		// inverted, lesser is better
		diff =  +a.equipment.bmax[0] + a.equipment.bmax[1] - (+b.equipment.bmax[0] + b.equipment.bmax[1]);
		if(diff != 0)
			return diff;
		diff = (
			b.boosts.success + b.boosts.req + b.boosts.any + (b.stat_met == 5 ? b.boosts.exp + b.boosts.maxdrop : 0)
			- (a.boosts.success + a.boosts.req + a.boosts.any + (a.stat_met == 5 ? a.boosts.exp + a.boosts.maxdrop : 0))
		);
		return diff;
	}
	
	get_top_results(items)
	{
		const results = [];
		for(let i = 0; i < items.length; i++)
		{
			const item = items[i];
			// if results if full (at length as defined in c_max_result)
			// skip if it's worse than the last result
			if(
				results.length === AdvyrntureOptimizer.c_max_result
				&& this.compare_result(item, results[AdvyrntureOptimizer.c_max_result - 1]) >= 0
			)
			{
				continue;
			}
			
			// find insertion index using binary search
			let low = 0;
			let high = results.length;
			while(low < high)
			{
				const mid = (low + high) >>> 1;
				if(this.compare_result(item, results[mid]) < 0)
				{
					high = mid;
				}
				else
				{
					low = mid + 1;
				}
			}
			results.splice(low, 0, item);
			if(results.length > AdvyrntureOptimizer.c_max_result)
			{
				results.pop();
			}
		}
		return results;
	}
	
	load()
	{
		try
		{
			const data = localStorage.getItem(AdvyrntureOptimizer.c_storage_key);
			if(data != null)
			{
				this.data = JSON.parse(data);
				const version = typeof(this.data.version) == "undefined" ? 1 : this.data.version;
				this.level.value = "" + (this.data.lvl-1);
				for(const zone of AdvyrntureOptimizer.c_zones)
				{
					this.elements["zone-" + zone.id].img.classList.toggle("effect-dim", zone.unlock > this.data.lvl);
				}
				if(version == 1)
				{
					for(const [bid, bstat] of Object.entries(this.data.buddy))
					{
						switch(bstat)
						{
							case 10:
								this.data.buddy[bid] = 3;
								break;
							case 6:
								this.data.buddy[bid] = 2;
								break;
							case 1:
								this.data.buddy[bid] = 1;
								break;
							default:
								this.data.buddy[bid] = 0;
								break;
						}
					}
					this.data.buddy["5"] = 0; // Malinda
				}
				for(const [buddy, bprogress] of Object.entries(this.data.buddy))
				{
					if(bprogress)
					{
						this.elements["buddy-"+buddy].img.classList.toggle("effect-dim", false);
						this.elements["buddy-"+buddy].txt.innerText = "Lv" + AdvyrntureOptimizer.c_buddies[buddy].stats[bprogress].lvl;
					}
					else
					{
						this.elements["buddy-"+buddy].img.classList.toggle("effect-dim", true);
						this.elements["buddy-"+buddy].txt.innerText = "Locked";
					}
				}
				for(const key of ["helm", "arm"])
				{
					for(const [id, has] of Object.entries(this.data[key]))
					{
						this.elements[key+"-"+id].img.classList.toggle("effect-dim", !has);
					}
				}
				this.data.version = 2;
			}
		}
		catch(err)
		{
			console.error("Exception thrown", err.stack);
			this.data = {version:2,lvl:1,buddy:{},helm:{},arm:{}};
		}
		this.set_save_pending(false);
	}
	
	reload()
	{
		this.load();
	}
	
	save()
	{
		localStorage.setItem(AdvyrntureOptimizer.c_storage_key, JSON.stringify(this.data));
		push_popup("Your changes are saved.");
		this.set_save_pending(false);
	}
	
	static export_storage_data(obj)
	{
		try
		{
			const data = localStorage.getItem(AdvyrntureOptimizer.c_storage_key);
			if(data != null)
			{
				obj[AdvyrntureOptimizer.c_storage_key] = data;
			}
		}
		catch(err)
		{
		}
		return obj;
	}
	
	static import_storage_data(obj)
	{
		try
		{
			localStorage.setItem(AdvyrntureOptimizer.c_storage_key, obj[AdvyrntureOptimizer.c_storage_key]);
		}
		catch(err)
		{
		}
	}
}

tool_constructors[AdvyrntureOptimizer.c_key] = AdvyrntureOptimizer;