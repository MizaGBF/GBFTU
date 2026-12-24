class LatencyTester extends ToolBase
{
	static c_key = Object.freeze("latency-tester");
	// ring icon url
	static target_url = "https://game.granbluefantasy.jp/assets_en/img_low/sp/ui/icon/augment2/icon_augment2_l.png";

	constructor()
	{
		super();
		this.key = LatencyTester.c_key;
		this.tree.push(add_to(null, "div", {
			cls: ["tab-content", "container"]
		}));
		this.start_button = null;
		this.output_area = null;
		this.running = false;
		this.init();
	}

	init()
	{
		this.start_button = add_to(
			this.tree[0],
			"button",
			{
				cls: ["std-button"],
				innertext: "Start Test",
				onclick: () => {
					this.start();
				},
				br: true
			}
		);
		this.start_button.style.margin = "auto";
		this.start_button.style.display = "block";
		this.start_button.style.width = "150px";

		this.output_area = add_to(
			this.tree[0],
			"div",
			{
				cls: ["latency-test-result"],
				br: true
			}
		);

		const explanations = add_to(this.tree[0], "div");
		explanations.innerHTML = '<details>\
			<summary class="detail sub-detail">&nbsp;&nbsp;&nbsp;&nbsp;Explanations</summary>\
			<h3>What is measured?</h3>\
			<p>It measures the <a href="https://en.wikipedia.org/wiki/Time_to_first_byte">TTFB</a>, the time between the start of a request and the reception of the response headers.<br/>The requests are performed on the Perpetuity Ring icon, requested from the game server instead of the asset CDN. The icon itself isn\'t downloaded, we only care about receiving a response.<br/>This tool first performs a warmup request to establish the connection (which doesn\'t count in the final result) and then 10 more. Everything takes place over a few seconds, slowly, to be nice to the server.</p>\
			<h3>Does it give me my real game ping?</h3>\
			<p>Not exactly. TTFB and Ping are two slightly different metrics and there are various mechanisms we are not privy for that are likely affecting how long the server takes to reply.</p>\
			<h3>It gives me a really low result, which seems inaccurate.</h3>\
			<p>If it happens, Cygames might have started to cache elements on the game CDN, making this tool inaccurate. Hit me up and I\'ll investigate to (try to) update it.</p>\
		</details>';
	}
	
	sleep(ms)
	{
		return new Promise((resolve) => setTimeout(resolve, ms));
	}

	async start()
	{
		if(this.running)
		{
			return;
		}
		this.running = true;

		const runs = 10;
		const method = "HEAD";

		this.start_button.disabled = true;
		this.start_button.innerHTML = '<svg style="display:block;margin:auto;" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><style>.spinner_0XTQ{transform-origin:center;animation:spinner_y6GP .75s linear infinite}@keyframes spinner_y6GP{100%{transform:rotate(360deg)}}</style><path class="spinner_0XTQ" d="M12,23a9.63,9.63,0,0,1-8-9.5,9.51,9.51,0,0,1,6.79-9.1A1.66,1.66,0,0,0,12,2.81h0a1.67,1.67,0,0,0-1.94-1.64A11,11,0,0,0,12,23Z" fill="#62c1e5"/></svg>';
		this.output_area.innerHTML = "";

		const samples = [];
		let err_count = 0;
		// Warm up DNS/TCP/TLS once before sampling
		for(let i = 0; i < runs; i++)
		{
			await this.sleep(500);
			const warmup = await this.ping();
			if(warmup.error != true) // Make sure it worked
			{
				break;
			}
		}

		for(let i = 0; i < runs; i++)
		{
			await this.sleep(500);
			const sample = await this.ping();
			if(sample.error == true)
			{
				++err_count;
			}
			else
			{
				samples.push(sample.result);
			}
		}
		this.start_button.textContent = "Start Test";
		this.start_button.disabled = false;
		this.running = false;

		this.render_results(samples, runs, err_count);
	}

	async ping()
	{
		try
		{
			const start = performance.now();
			const res = await fetch(
				LatencyTester.target_url,
				{
					method:"HEAD",
					mode:"no-cors",
					cache: "no-store",
					credentials: "omit"
				}
			);
			const ttfb = performance.now() - start;
			return {result: ttfb};
		} catch(err) {
			console.error("Exception in LatencyTester.request():", err.stack);
			return {error: true};
		}
	}

	percentile(sorted, p)
	{
		if(!sorted.length)
		{
			return 0;
		}
		const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil(p * sorted.length) - 1));
		return sorted[idx];
	}

	render_results(samples, runs, err_count)
	{
		if(samples.length == 0)
		{
			this.output_area.innerHTML = "Failed to connect to game.granbluefantasy.jp<br/>Check that the game is available, or your internet connection.";
			return;
		}
		this.output_area.innerHTML = "";
		const ttfbs = samples.map((s) => s).sort((a, b) => a - b);
		const p50 = this.percentile(ttfbs, 0.5);
		const p90 = this.percentile(ttfbs, 0.9);
		const min = ttfbs[0];
		const max = ttfbs[ttfbs.length - 1];
		const avg = ttfbs.reduce((acc, v) => acc + v, 0) / ttfbs.length;
		const color50 = this.get_color(p50);
		const color90 = this.get_color(p90);
		
		const rows = [
			["Samples", (err_count > 0 ? `${samples.length} (${err_count} errors)` : `${samples.length}`), ""],
			["Median", `${this.format_num(p50, 2)} ms`, color50],
			["10% Worst", `${this.format_num(p90, 2)} ms`, color90],
			["Min / Avg / Max", `${this.format_num(min, 2)} / ${this.format_num(avg, 2)} / ${this.format_num(max, 2)} ms`, ""]
		];
		for(const [k, v, color] of rows)
		{
			const [label, span] = this.create_section(color);
			label.textContent = `${k}:`;
			span.textContent = v;
		}
	}
	
	get_color(delay)
	{
		if(delay < 20)
		{
			// sky blue
			return "#87ceeb";
		}
		else if(delay < 80)
		{
			// green
			return "#00ff00";
		}
		else if(delay < 150)
		{
			// yellow
			return "#ffff00";
		}
		else if(delay < 300)
		{
			// orange
			return "#ff7f00";
		}
		else
		{
			// red
			return "#ff0000";
		}
	}

	create_section(color)
	{
		const label = add_to(this.output_area, "label");
		label.style.marginRight = "10px";
		const span = add_to(this.output_area, "span", { br: true });
		if (color) span.style.color = color;
		return [label, span];
	}

	format_num(num, decimal = 0)
	{
		return ~~(num * Math.pow(10, decimal)) / Math.pow(10, decimal);
	}
}

tool_constructors[LatencyTester.c_key] = LatencyTester;