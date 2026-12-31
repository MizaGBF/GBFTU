class AdvyrntureOptimizer extends ToolBase
{
	static c_name = Object.freeze("Advyrnture");
	static c_key = Object.freeze("advyrnture");
	static c_storage_key = Object.freeze("gbftu-advyrnture");
	static c_max_result = 8;
	static c_stat_icons = Object.freeze({
		// match asset icons
		combat:1,
		perception:3,
		endurance:2,
		affinity:4,
		luck:5
	});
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
		{combat:54,perception:52,endurance:55,affinity:57,luck:25},
		{combat:56,perception:54,endurance:55,affinity:57,luck:25},
		{combat:58,perception:54,endurance:57,affinity:57,luck:25},
		{combat:58,perception:56,endurance:57,affinity:59,luck:25},
		{combat:60,perception:59,endurance:60,affinity:62,luck:26},
		{combat:62,perception:61,endurance:60,affinity:62,luck:26},
	]);
	static c_buddy_maxlevel = 10;
	static c_buddy_ids = Object.freeze({
		joy:1,
		kyuta:2,
		cat:3,
		ursula:4,
		malinda:5,
		phos:6
	});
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
	static c_zone_ids = Object.freeze({
		west_phanta:1,
		east_phanta:2,
		nalhe:3,
		oarlye:4,
		casino:5,
		pandemonium:6,
		alohas:7,
		feendrache:8,
		micenos:9,
		stardust:10,
		medvecia:11,
		mysteria:12,
		estalucia:13,
		eckse:14,
		verona:15,
		lumiel:16,
	});
	static c_buddy_skill = Object.freeze({
		"102":{zone:this.c_zone_ids.nalhe, success:1, stall:2},
		"103":{zone:this.c_zone_ids.micenos, success:1, stall:2},
		"106":{zone:this.c_zone_ids.alohas, exp:1},
		"204":{zone:this.c_zone_ids.west_phanta, maxdrop:1},
		"305":{zone:this.c_zone_ids.stardust, exp:1},
		"306":{zone:this.c_zone_ids.casino, maxdrop:1},
		"405":{zone:this.c_zone_ids.medvecia, maxdrop:1},
	});
	static c_zones = Object.freeze([
		{name:"Western Phantagrande Skydom",id:this.c_zone_ids.west_phanta,combat:4,perception:2,endurance:3,affinity:5,luck:5,unlock:0},
		{name:"Eastern Phantagrande Skydom",id:this.c_zone_ids.east_phanta,combat:5,perception:5,endurance:7,affinity:5,luck:2,unlock:5},
		{name:"Alohas Super Resort",id:this.c_zone_ids.alohas,combat:11,perception:10,endurance:16,affinity:19,luck:10,unlock:15},
		{name:"Micenos Island",id:this.c_zone_ids.micenos,combat:24,perception:22,endurance:15,affinity:16,luck:12,unlock:20},
		{name:"Medvecia Island",id:this.c_zone_ids.medvecia,combat:25,perception:31,endurance:25,affinity:32,luck:15,unlock:23},
		{name:"Jewel Resort Casino Liner",id:this.c_zone_ids.casino,combat:18,perception:16,endurance:29,affinity:42,luck:50,unlock:25},
		{name:"Verona",id:this.c_zone_ids.verona,combat:20,perception:35,endurance:37,affinity:22,luck:15,unlock:27},
		{name:"Holy Kingdom of Lumiel",id:this.c_zone_ids.lumiel,combat:33,perception:31,endurance:26,affinity:32,luck:17,unlock:27},
		{name:"Nalhegrande Skydom",id:this.c_zone_ids.nalhe,combat:42,perception:36,endurance:35,affinity:37,luck:16,unlock:30},
		{name:"Mysteria Academy of Magic",id:this.c_zone_ids.mysteria,combat:50,perception:37,endurance:36,affinity:47,luck:17,unlock:33},
		{name:"Feendrache",id:this.c_zone_ids.feendrache,combat:54,perception:37,endurance:57,affinity:47,luck:18,unlock:35},
		{name:"Stardust Town",id:this.c_zone_ids.stardust,combat:50,perception:47,endurance:36,affinity:58,luck:37,unlock:35},
		{name:"Great Oarlyegrande Skydom",id:this.c_zone_ids.oarlye,combat:62,perception:42,endurance:68,affinity:55,luck:24,unlock:40},
		{name:"Pandemonium",id:this.c_zone_ids.pandemonium,combat:89,perception:61,endurance:60,affinity:55,luck:42,unlock:45},
		{name:"Ecksegrande Skydom",id:this.c_zone_ids.eckse,combat:93,perception:65,endurance:62,affinity:75,luck:45,unlock:51},
		{name:"Estalucia",id:this.c_zone_ids.estalucia,combat:110,perception:105,endurance:107,affinity:100,luck:45,unlock:70},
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
		"2":{name:"Cloth Headband",combat:9,perception:0,endurance:5,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.mysteria,"affinity",8]},
		"3":{name:"Knight's Armet",combat:0,perception:6,endurance:10,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.feendrache,"endurance",10]},
		"5":{name:"Albacore Hood",combat:0,perception:0,endurance:0,affinity:1,luck:0,skill:[this.c_skills.maxdrop,this.c_zone_ids.west_phanta]},
		"6":{name:"Luminiera Helm",combat:2,perception:0,endurance:0,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.west_phanta,"endurance",2]},
		"7":{name:"Agastia Gorget",combat:3,perception:0,endurance:1,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.east_phanta,"endurance",3]},
		"8":{name:"Orchid's Hat",combat:0,perception:0,endurance:0,affinity:1,luck:1,skill:[this.c_skills.maxdrop,this.c_zone_ids.east_phanta]},
		"10":{name:"Reinhardtzar's Eye Patch",combat:8,perception:0,endurance:4,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.nalhe,"combat",10]},
		"12":{name:"Headdress of Affection",combat:0,perception:3,endurance:0,affinity:5,luck:0,skill:[this.c_skills.maxdrop,this.c_zone_ids.nalhe]},
		"13":{name:"Blue Scarf",combat:0,perception:0,endurance:13,affinity:6,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.oarlye,"endurance",12]},
		"14":{name:"Ripe Apple",combat:0,perception:0,endurance:7,affinity:7,luck:0,skill:[this.c_skills.stall]},
		"15":{name:"Bunny-Ear Headband",combat:0,perception:0,endurance:0,affinity:3,luck:7,skill:[this.c_skills.stat,this.c_zone_ids.casino,"luck",10]},
		"16":{name:"Curly Demon Horns",combat:0,perception:13,endurance:0,affinity:13,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.pandemonium,"luck",20]},
		"17":{name:"Swimming Goggles",combat:0,perception:3,endurance:4,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.alohas,"endurance",4]},
		"19":{name:"MEOW-TRON Mask",combat:6,perception:0,endurance:0,affinity:5,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.micenos,"combat",6]},
		"20":{name:"Cute Ribbon",combat:0,perception:8,endurance:0,affinity:0,luck:9,skill:[this.c_skills.stat,this.c_zone_ids.stardust,"perception",12]},
		"21":{name:"Alohas Lei",combat:0,perception:0,endurance:0,affinity:3,luck:0,skill:[this.c_skills.buddy,this.c_buddy_ids.joy]},
		"22":{name:"Bobo Mask",combat:4,perception:0,endurance:0,affinity:4,luck:0,skill:[this.c_skills.buddyplus,this.c_buddy_ids.kyuta]},
		"23":{name:"Cat-Ear Silk Hat",combat:0,perception:4,endurance:4,affinity:0,luck:0,skill:[this.c_skills.buddyplus,this.c_buddy_ids.cat]},
		"24":{name:"Very Ordinary Sunglasses",combat:0,perception:3,endurance:0,affinity:0,luck:0,skill:[this.c_skills.buddy,this.c_buddy_ids.ursula]},
		"25":{name:"Dragon Fruit",combat:0,perception:0,endurance:0,affinity:0,luck:3,skill:[this.c_skills.buddy,this.c_buddy_ids.malinda]},
		"26":{name:"Vampire Headband",combat:0,perception:0,endurance:0,affinity:8,luck:3,skill:[this.c_skills.stat,this.c_zone_ids.medvecia,"combat",8]},
		"27":{name:"Sparkly Pendant",combat:4,perception:0,endurance:0,affinity:0,luck:4,skill:[this.c_skills.buddyplus,this.c_buddy_ids.phos]},
		"28":{name:"Pop's glasses",combat:0,perception:19,endurance:0,affinity:17,luck:0,skill:[this.c_skills.success,this.c_zone_ids.estalucia]},
		"29":{name:"Gentleman's Jabot",combat:10,perception:0,endurance:0,affinity:17,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.eckse,"perception",15]},
		"30":{name:"Matagot Crown",combat:0,perception:0,endurance:12,affinity:0,luck:12,skill:[this.c_skills.maxdrop,this.c_zone_ids.eckse]},
		"31":{name:"Incognito Newsboy Cap",combat:0,perception:7,endurance:3,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.verona,"perception",6]},
		"32":{name:"Holy Knight Captain's Pride",combat:3,perception:0,endurance:0,affinity:9,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.lumiel,"combat",7]},
	});
	static c_arms = Object.freeze({
		"0":{name:"",combat:0,perception:0,endurance:0,affinity:0,luck:0,skill:[this.c_skills.none]},
		"102":{name:"Torch",combat:1,perception:0,endurance:0,affinity:0,luck:1,skill:[this.c_skills.maxdrop,this.c_zone_ids.east_phanta]},
		"103":{name:"Traveller's Sword",combat:19,perception:0,endurance:11,affinity:0,luck:0,skill:[this.c_skills.successplus]},
		"105":{name:"Albacore Blade",combat:1,perception:0,endurance:1,affinity:0,luck:0,skill:[this.c_skills.maxdrop,this.c_zone_ids.west_phanta]},
		"106":{name:"Luminiera Shield",combat:0,perception:0,endurance:2,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.west_phanta,"combat",2]},
		"107":{name:"Agastia Simulacrum",combat:3,perception:0,endurance:0,affinity:1,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.east_phanta,"perception",3]},
		"108":{name:"Fun Adventure Map",combat:0,perception:6,endurance:3,affinity:0,luck:0,skill:[this.c_skills.stall]},
		"110":{name:"Merkmal Fig Branch",combat:0,perception:4,endurance:0,affinity:4,luck:0,skill:[this.c_skills.maxdrop,this.c_zone_ids.nalhe]},
		"111":{name:"Meditative Sutra",combat:0,perception:7,endurance:0,affinity:0,luck:4,skill:[this.c_skills.stat,this.c_zone_ids.nalhe,"perception",7]},
		"112":{name:"Giant Bone",combat:8,perception:0,endurance:0,affinity:7,luck:0,skill:[this.c_skills.success]},
		"113":{name:"Istavion Sword",combat:10,perception:9,endurance:0,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.oarlye,"combat",12]},
		"115":{name:"Empress's Whip",combat:2,perception:0,endurance:0,affinity:0,luck:8,skill:[this.c_skills.stat,this.c_zone_ids.casino,"luck",10]},
		"116":{name:"Demon King's Spear",combat:13,perception:0,endurance:13,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.pandemonium,"combat",25]},
		"117":{name:"Alohas Uli Uli",combat:0,perception:0,endurance:0,affinity:5,luck:4,skill:[this.c_skills.stat,this.c_zone_ids.alohas,"endurance",4]},
		"118":{name:"Feendrache Pennant",combat:11,perception:0,endurance:0,affinity:5,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.feendrache,"combat",10]},
		"119":{name:"Cat's Tail",combat:0,perception:6,endurance:0,affinity:0,luck:4,skill:[this.c_skills.stat,this.c_zone_ids.micenos,"perception",6]},
		"120":{name:"Stick Horse",combat:0,perception:0,endurance:0,affinity:7,luck:9,skill:[this.c_skills.stat,this.c_zone_ids.stardust,"affinity",10]},
		"121":{name:"Joy's Rolling Pin",combat:4,perception:0,endurance:4,affinity:0,luck:0,skill:[this.c_skills.buddyplus,this.c_buddy_ids.joy]},
		"122":{name:"Fresh Cucumber",combat:0,perception:0,endurance:0,affinity:0,luck:3,skill:[this.c_skills.buddy,this.c_buddy_ids.kyuta]},
		"123":{name:"Cat Teaser",combat:0,perception:0,endurance:0,affinity:3,luck:0,skill:[this.c_skills.buddy,this.c_buddy_ids.cat]},
		"124":{name:"Beach Ball",combat:4,perception:0,endurance:0,affinity:0,luck:4,skill:[this.c_skills.buddyplus,this.c_buddy_ids.ursula]},
		"125":{name:"Vania's Bloodkin",combat:6,perception:4,endurance:0,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.medvecia,"perception",8]},
		"126":{name:"Overflowing Goody Basket",combat:0,perception:4,endurance:0,affinity:0,luck:4,skill:[this.c_skills.buddyplus,this.c_buddy_ids.malinda]},
		"127":{name:"Codex of Mysteria",combat:5,perception:7,endurance:0,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.mysteria,"affinity",8]},
		"128":{name:"Phos's Candy Pouch",combat:0,perception:0,endurance:0,affinity:2,luck:1,skill:[this.c_skills.buddy,this.c_buddy_ids.phos]},
		"129":{name:"Speaker's Staff",combat:20,perception:16,endurance:0,affinity:0,luck:0,skill:[this.c_skills.maxdrop,this.c_zone_ids.estalucia]},
		"130":{name:"Whirly Pinwheel",combat:0,perception:12,endurance:0,affinity:16,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.eckse,"luck",10]},
		"131":{name:"Apple-Crested Oar",combat:0,perception:0,endurance:14,affinity:10,luck:0,skill:[this.c_skills.maxdrop,this.c_zone_ids.eckse]},
		"132":{name:"Lord Montague's Sword",combat:3,perception:0,endurance:8,affinity:0,luck:0,skill:[this.c_skills.stat,this.c_zone_ids.verona,"combat",7]},
		"133":{name:"Beginner Butler's Set",combat:2,perception:9,endurance:0,affinity:0,luck:0,skill:[this.c_skills.maxdrop,this.c_zone_ids.lumiel]},
	});
	
	constructor()
	{
		super();
		this.key = AdvyrntureOptimizer.c_key;
		this.tree.push(add_to(null, "div", {
			cls:["tab-content", "container"]
		}));
		this.equipments = [];
		this.precompute_equipments();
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
			this.add_buddy(grid, buddy, data);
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
			{
				continue;
			}
			this.add_equipment(grid, helm, data, false);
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
			{
				continue;
			}
			this.add_equipment(grid, arm, data, true);
		}
		// save
		add_to(this.tree[0],"hr");
		this.add_save_button();
		add_to(this.tree[0],"br");
		// zones
		for(const zone of AdvyrntureOptimizer.c_zones)
		{
			this.add_zone(this.tree[0], zone);
		}
		// save
		add_to(this.tree[0],"hr");
		this.add_save_button();
		add_to(this.tree[0],"br");
		
		this.load();
		this.buddies = [];
		this.precompute_buddy();
		this.update();
	}
	
	add_buddy(node, buddy, data)
	{
		const block = add_to(
			node,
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
		img.referrerPolicy = "no-referrer";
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
	
	add_equipment(node, equip, data, is_arm)
	{
		const equip_index = is_arm ? 1 : 0;
		const block = add_to(
			node,
			"div",
			{
				cls:["tool-block", "tool-block-hover", "tool-block-active"],
				onclick:() => {
					this.toggle_equipment(equip, equip_index);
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
		img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/" + equip + ".jpg";
		img.referrerPolicy = "no-referrer";
		img.loading = "lazy";
		this.elements[(is_arm ? "arm-" : "helm-") + equip] = {block:block, img:img};
	}
	
	add_zone(node, zone)
	{
		add_to(node,"hr");
		let details = add_to(node,"details");
		let summary = add_to(details,"summary");
		const img = add_to(summary, "img");
		img.title = zone.name;
		img.src = "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_mid/sp/vyrnsampo/assets/area/thumb/" + zone.id + ".png";
		img.referrerPolicy = "no-referrer";
		img.loading = "lazy";
		img.classList.toggle("effect-dim", zone.unlock);
		this.add_zone_stats(details, zone);
		const block = add_to(details, "div");
		this.elements["zone-" + zone.id] = {block:block, img:img};
	}
	
	add_zone_stats(node, zone)
	{
		const div = add_to(node,"div");
		for(const [elem,icon_id] of Object.entries(AdvyrntureOptimizer.c_stat_icons))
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
		{
			this.data.buddy[id] = 0;
		}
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
		this.precompute_buddy();
		this.update();
	}
	
	toggle_equipment(id, type)
	{
		const key = type == 0 ? "helm" : "arm";
		if(!(id in this.data[key]))
		{
			this.data[key][id] = false;
		}
		this.data[key][id] = !this.data[key][id];
		this.elements[key+"-"+id].img.classList.toggle("effect-dim", !this.data[key][id]);
		this.set_save_pending(true);
		this.update();
	}
	
	precompute_buddy()
	{
		const buddies = [];
		const kbud = Object.keys(AdvyrntureOptimizer.c_buddies);
		let has_any = false;
		for(let a = 0; a < kbud.length; ++a)
		{
			const alvl = this.data.buddy[kbud[a]] ?? 0;
			if(alvl == 0)
			{
				continue;
			}
			const aid = a + 1;
			const amax = alvl == AdvyrntureOptimizer.c_buddy_maxlevel;
			for(let b = a + 1; b < kbud.length; ++b)
			{
				const blvl = this.data.buddy[kbud[b]] ?? 0;
				if(blvl == 0)
				{
					continue;
				}
				const bid = b + 1;
				const bmax = blvl == AdvyrntureOptimizer.c_buddy_maxlevel;
				// lower id on the left
				// and b is always greater than a
				const skid = JSON.stringify(parseInt(bid) * 100 + parseInt(aid));
				buddies.push(
					{
						ids:[aid, bid],
						names:[
							AdvyrntureOptimizer.c_buddies[kbud[a]].name,
							AdvyrntureOptimizer.c_buddies[kbud[b]].name
						],
						max:[amax, bmax],
						combat:(
							(AdvyrntureOptimizer.c_buddies[kbud[a]].stats[alvl].combat ?? 0)
							+ (AdvyrntureOptimizer.c_buddies[kbud[b]].stats[blvl].combat ?? 0)
						),
						perception:(
							(AdvyrntureOptimizer.c_buddies[kbud[a]].stats[alvl].perception ?? 0)
							+ (AdvyrntureOptimizer.c_buddies[kbud[b]].stats[blvl].perception ?? 0)
						),
						endurance:(
							(AdvyrntureOptimizer.c_buddies[kbud[a]].stats[alvl].endurance ?? 0)
							+ (AdvyrntureOptimizer.c_buddies[kbud[b]].stats[blvl].endurance ?? 0)
						),
						affinity:(
							(AdvyrntureOptimizer.c_buddies[kbud[a]].stats[alvl].affinity ?? 0)
							+ (AdvyrntureOptimizer.c_buddies[kbud[b]].stats[blvl].affinity ?? 0)
						),
						luck:(
							(AdvyrntureOptimizer.c_buddies[kbud[a]].stats[alvl].luck ?? 0)
							+ (AdvyrntureOptimizer.c_buddies[kbud[b]].stats[blvl].luck ?? 0)
						),
						skill:(AdvyrntureOptimizer.c_buddy_skill[skid] ?? null)
					}
				);
			}
			buddies.push(
				{
					ids:[aid, null],
					names:[
						AdvyrntureOptimizer.c_buddies[kbud[a]].name,
						null
					],
					max:[amax, true],
					combat:(AdvyrntureOptimizer.c_buddies[kbud[a]].stats[alvl].combat ?? 0),
					perception:(AdvyrntureOptimizer.c_buddies[kbud[a]].stats[alvl].perception ?? 0),
					endurance:(AdvyrntureOptimizer.c_buddies[kbud[a]].stats[alvl].endurance ?? 0),
					affinity:(AdvyrntureOptimizer.c_buddies[kbud[a]].stats[alvl].affinity ?? 0),
					luck:(AdvyrntureOptimizer.c_buddies[kbud[a]].stats[alvl].luck ?? 0),
					skill:null
				}
			);
		}
		buddies.push(
			{
				ids:[null, null],
				names:[null, null],
				max:[true, true],
				combat:0,
				perception:0,
				endurance:0,
				affinity:0,
				luck:0,
				skill:null
			}
		);
		this.buddies = buddies;
	}
	
	precompute_equipments()
	{
		this.equipments = [];
		for(const [hid, helm] of Object.entries(AdvyrntureOptimizer.c_helms))
		{
			for(const [aid, arm] of Object.entries(AdvyrntureOptimizer.c_arms))
			{
				this.equipments.push(
					{
						helm:hid,
						arm:aid,
						combat:helm.combat + arm.combat,
						perception:helm.perception + arm.perception,
						endurance:helm.endurance + arm.endurance,
						affinity:helm.affinity + arm.affinity,
						luck:helm.luck + arm.luck,
						skills:[helm.skill, arm.skill]
					}
				);
			}
		}
	}
	
	update()
	{
		const lvl = this.data.lvl - 1;
		const kbud = Object.keys(AdvyrntureOptimizer.c_buddies);
		// build equipments combos
		const equipments = {};
		for(const equip of this.equipments)
		{
			// check if equipment combo is available
			if(
				(
					equip.helm != "0"
					&& (this.data.helm[equip.helm] ?? false) == false
				)
				|| (
					equip.arm != "0"
					&& (this.data.arm[equip.arm] ?? false) == false
				)
			)
			{
				continue;
			}
			for(const buddypair of this.buddies)
			{
				const stats = { ...AdvyrntureOptimizer.c_levels[lvl]};
				stats.combat += buddypair.combat + equip.combat;
				stats.perception += buddypair.perception + equip.perception;
				stats.endurance += buddypair.endurance + equip.endurance;
				stats.affinity += buddypair.affinity + equip.affinity;
				stats.luck += buddypair.luck + equip.luck;
				// store
				const key = ""+equip.arm+"-"+equip.helm+"-"+buddypair.ids[0]+"-"+buddypair.ids[1];
				equipments[key] = {
					hid:equip.helm,
					aid:equip.arm,
					buddies:buddypair.ids,
					budskill:buddypair.skill,
					equipskills:equip.skills,
					stats:stats,
					bmax:buddypair.max
				};
			}
		}
		// check for each zones
		const results = {};
		for(const zone of AdvyrntureOptimizer.c_zones)
		{
			results[zone.id] = [];
			if(lvl + 1 < zone.unlock)
			{
				continue;
			}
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
				for(const skill of equipment.equipskills)
				{
					switch(skill[0])
					{
						case AdvyrntureOptimizer.c_skills.stat:
						{
							if(zone.id == skill[1])
							{
								stats[skill[2]] += skill[3];
							}
							break;
						}
						case AdvyrntureOptimizer.c_skills.maxdrop:
						{
							if(zone.id == skill[1])
							{
								boosts.maxdrop += 1;
							}
							break;
						}
						case AdvyrntureOptimizer.c_skills.success:
						{
							if(skill.length == 1 || zone.id == skill[1])
							{
								boosts.req += 1;
							}
							break;
						}
						case AdvyrntureOptimizer.c_skills.successplus:
						{
							if(skill.length == 1 || zone.id == skill[1])
							{
								boosts.req += 1.5;
							}
							break;
						}
						case AdvyrntureOptimizer.c_skills.buddy:
						{
							if(equipment.buddies.includes(skill[1]))
							{
								boosts.exp += 1;
							}
							break;
						}
						case AdvyrntureOptimizer.c_skills.buddyplus:
						{
							if(equipment.buddies.includes(skill[1]))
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
				// apply buddy skill
				if(equipment.budskill != null && equipment.budskill.zone == zone.id)
				{
					for(const [skill_key, value] of Object.entries(equipment.budskill))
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
				let stat_met = 0;
				let stat_str = "";
				for(const [stat_key, icon_id] of Object.entries(AdvyrntureOptimizer.c_stat_icons))
				{
					if(stats[stat_key] >= zone[stat_key])
					{
						++stat_met;
						stat_str += '<img src="assets/png/ui/advyrnture/' + icon_id + '.png">';
					}
				}
				// reset req is stat requirements aren't met
				if(stat_met < 5)
				{
					boosts.req = 0;
				}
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
					+ (equipment.hid == "0")
					+ (equipment.aid == "0")
					+ (equipment.buddies[0] == null)
					+ (equipment.buddies[1] == null)
				);
				this.try_insert_result(
					results[zone.id],
					{stat_met:stat_met, equipment:equipment, boosts:boosts, stats:stats, stat_str:stat_str}
				);
			}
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
					for(const [eid, is_arm] of [[ref.equipment.hid, false], [ref.equipment.aid, true]])
					{
						const img = add_to(div, "img");
						img.referrerPolicy = "no-referrer";
						img.loading = "lazy";
						img.src = this.get_equipment_url(eid, is_arm);
						img.style.width = "60px";
						img.title = (
							is_arm
							? AdvyrntureOptimizer.c_arms[eid].name
							: AdvyrntureOptimizer.c_helms[eid].name
						);
					}
					add_to(div, "br");
					for(let i = 0; i < 2; ++i)
					{
						const img = add_to(div, "img");
						img.referrerPolicy = "no-referrer";
						img.loading = "lazy";
						img.src = this.get_buddy_url(ref.equipment.buddies[i]);
						img.style.width = "120px";
						img.title = (
							ref.equipment.buddies[i] != null
							? AdvyrntureOptimizer.c_buddies[ref.equipment.buddies[i]].name
							: ""
						);
						add_to(div, "br");
					}
					const txt = add_to(
						div,
						"span",
						{
							cls:["tool-block"],
							innerhtml:ref.stat_str
						}
					);
					txt.style.minHeight = "24px";
					txt.style.width = "120px";
					txt.style.textAlign = "center";
				}
				else // there is an existing node
				{
					const nodes = children[i].children;
					// children list: img img br img br img br span
					let new_url;
					let new_title;
					for(let i = 0; i < nodes.length; ++i)
					{
						switch(i)
						{
							case 0:
							{
								new_url = this.get_equipment_url(ref.equipment.hid, false);
								new_title = AdvyrntureOptimizer.c_helms[ref.equipment.hid].name;
								break;
							}
							case 1:
							{
								new_url = this.get_equipment_url(ref.equipment.aid, true);
								new_title = AdvyrntureOptimizer.c_arms[ref.equipment.aid].name;
								break;
							}
							case 3:
							{
								new_url = this.get_buddy_url(ref.equipment.buddies[0]);
								new_title = (
									ref.equipment.buddies[0] != null
									? AdvyrntureOptimizer.c_buddies[ref.equipment.buddies[0]].name
									: ""
								);
								break;
							}
							case 5:
							{
								new_url = this.get_buddy_url(ref.equipment.buddies[1]);
								new_title = (
									ref.equipment.buddies[1] != null
									? AdvyrntureOptimizer.c_buddies[ref.equipment.buddies[1]].name
									: ""
								);
								break;
							}
							default:
							{
								continue;
							}
						}
						// only update src if needed
						if(nodes[i].src != new_url)
						{
							nodes[i].src = new_url;
							nodes[i].title = new_title;
						}
					}
					if(nodes[7].innerHTML != ref.stat_str)
					{
						nodes[7].innerHTML = ref.stat_str;
					}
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
	
	get_equipment_url(equip_id, is_arm)
	{
		if(equip_id == "0")
		{
			return "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/empty_" + (is_arm ? 2 : 1) + ".jpg";
		}
		else
		{
			return "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/assets/item/cosmetic/s/" + equip_id + ".jpg";
		}
	}
	
	get_buddy_url(buddy_id)
	{
		if(buddy_id == null)
		{
			return "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/vyrnsampo/assets/character/thumb/empty.jpg";
		}
		else
		{
			return "https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img_low/sp/vyrnsampo/assets/character/thumb/" + buddy_id + ".jpg";
		}
	}
	
	compare_result(a, b)
	{
		let diff = b.stat_met - a.stat_met;
		if(diff != 0)
		{
			return diff;
		}
		// inverted, lesser is better
		diff =  +a.equipment.bmax[0] + a.equipment.bmax[1] - (+b.equipment.bmax[0] + b.equipment.bmax[1]);
		if(diff != 0)
		{
			return diff;
		}
		diff = (
			b.boosts.success + b.boosts.req + b.boosts.any
			- (a.boosts.success + a.boosts.req + a.boosts.any)
		);
		if(a.stat_met == 5) // a.stat_met == b.stat_met at this point
		{
			// prioritize exp and maxdrop
			diff += (
				b.boosts.exp + b.boosts.maxdrop
				- (a.boosts.exp + a.boosts.maxdrop)
			);
		}
		else
		{
			// prioritize non-stall
			diff += (b.boosts.stall - a.boosts.stall) * 3;
		}
		return diff;
	}
	
	try_insert_result(results, item)
	{
		if(AdvyrntureOptimizer.c_max_result <= 0)
		{
			return;
		}

		// if results if full (at length as defined in c_max_result)
		// skip if it's worse than the last result
		if(
			results.length === AdvyrntureOptimizer.c_max_result
			&& this.compare_result(item, results[AdvyrntureOptimizer.c_max_result - 1]) >= 0
		)
		{
			return;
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

		// if index is at or beyond maxResult, do not add it
		if(low >= AdvyrntureOptimizer.c_max_result)
		{
			return;
		}

		results.splice(low, 0, item);
		if(results.length > AdvyrntureOptimizer.c_max_result)
		{
			results.pop();
		}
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
				// conversion from v1 to v2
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
					// add missing buddies
					for(const id of Object.values(AdvyrntureOptimizer.c_buddy_ids))
					{
						const sid = "" + id;
						if(!(sid in this.data.buddy))
						{
							this.data.buddy[sid] = 0;
						}
					}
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