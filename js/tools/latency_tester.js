class LatencyTester extends ToolBase
{
	static c_key = Object.freeze("latency-tester");
	// ring icon url
	static c_target_url = "https://game.granbluefantasy.jp/assets_en/img_low/sp/ui/icon/augment2/icon_augment2_l.png";
	static c_sample_count = 15;
	static c_time_between_requests = 800; // in ms
	static c_svg_width = 480;
	static c_svg_height = 270;
	static c_render_scale = 3;

	constructor()
	{
		super();
		this.key = LatencyTester.c_key;
		this.tree.push(add_to(null, "div", {
			cls: ["tab-content", "container"]
		}));
		this.start_button = null;
		this.output_area = null;
		this.chart_area = null;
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
				cls: ["latency-test-result"]
			}
		);

		this.chart_area = add_to(
			this.tree[0],
			"div",
			{
				cls: ["latency-test-chart"],
				br: true
			}
		);
		
		// chart placeholder
		const wrapper = add_to(this.chart_area, "div", {
			cls: ["latency-chart"]
		});

		const svg = this.create_svg("svg", {
			viewBox: `0 0 ${LatencyTester.c_svg_width} ${LatencyTester.c_svg_height}`,
			width: "100%",
			style: "display:block;max-width:100%;height:auto;background:rgba(20,20,20,1);border-radius:6px;"
		});
		
		const label = this.create_svg("text", {
			x: 20,
			y: 40,
			"text-anchor": "left",
			"font-size": 20,
			fill: "rgba(165,165,165,1)"
		});
		label.textContent = "No data";
		svg.appendChild(label);
		wrapper.appendChild(svg);

		// add explanation text
		const explanations = add_to(this.tree[0], "div");
		explanations.innerHTML = '<details>\
			<summary class="detail sub-detail">&nbsp;&nbsp;&nbsp;&nbsp;Explanations</summary>\
			<h3>What is measured?</h3>\
			<p>It measures the <a href="https://en.wikipedia.org/wiki/Time_to_first_byte">TTFB</a>, the time between the start of a request and the reception of the response headers.<br/>The requests are performed on the Perpetuity Ring icon, requested from the game server instead of the asset CDN. The icon itself isn\'t downloaded, we only care about receiving a response.<br/>This tool first performs a warmup request to establish the connection (which doesn\'t count in the final result) and then ' + LatencyTester.c_sample_count + ' more. Everything takes place over a few seconds, slowly, to be nice to the server.</p>\
			<h3>Does it give me my real game ping?</h3>\
			<p>Not exactly. TTFB and Ping are two slightly different metrics and there are various mechanisms we are not privy to that are likely affecting how long the server takes to reply.</p>\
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
		const method = "HEAD";

		this.start_button.disabled = true;
		this.start_button.innerHTML = '<svg style="display:inline-block;margin:auto;" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><style>.spinner_0XTQ{transform-origin:center;animation:spinner_y6GP .75s linear infinite}@keyframes spinner_y6GP{100%{transform:rotate(360deg)}}</style><path class="spinner_0XTQ" d="M12,23a9.63,9.63,0,0,1-8-9.5,9.51,9.51,0,0,1,6.79-9.1A1.66,1.66,0,0,0,12,2.81h0a1.67,1.67,0,0,0-1.94-1.64A11,11,0,0,0,12,23Z" fill="#62c1e5"/></svg><span id="latency-button-text" style="display:inline-block">Warming</span>';
		this.output_area.innerHTML = "";

		const samples = [];
		let err_count = 0;
		// Warm up DNS/TCP/TLS once before sampling
		await this.sleep(100); // Small wait in case user spammed
		for(let i = 0; i < LatencyTester.c_sample_count; i++)
		{
			const warmup = await this.ping();
			if(warmup.error != true) // Make sure it worked
			{
				break;
			}
			await this.sleep(LatencyTester.c_time_between_requests);
		}
		const btn_text = document.getElementById("latency-button-text");
		let max = 1;
		for(let i = 0; i < LatencyTester.c_sample_count; i++)
		{
			btn_text.textContent = `${i + 1} / ${LatencyTester.c_sample_count}`;
			await this.sleep(LatencyTester.c_time_between_requests);
			const sample = await this.ping();
			if(sample.error == true)
			{
				++err_count;
				samples.push(null);
			}
			else
			{
				if(sample.result > max)
				{
					max = sample.result;
				}
				samples.push(sample.result);
			}
			/* don't put the chart on the last result
			(as render_results() will do it anyway)
			unless max == 1 (i.e. we probably got only errors) */
			if(i < LatencyTester.c_sample_count || max == 1)
			{
				this.add_chart(samples, null, 0, max);
			}
		}
		this.start_button.textContent = "Start Test";
		this.start_button.disabled = false;
		this.running = false;
		this.render_results(samples, err_count);
	}

	async ping()
	{
		try
		{
			const start = performance.now();
			const res = await fetch(
				LatencyTester.c_target_url,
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
			console.error("Exception in LatencyTester.ping():", err.stack);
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

	render_results(samples, err_count)
	{
		if(err_count == LatencyTester.c_sample_count)
		{
			this.output_area.innerHTML = "Failed to connect to game.granbluefantasy.jp<br/>Check that the game is available, or your internet connection.";
			return;
		}
		this.output_area.innerHTML = "";
		const ttfbs = (
			samples
			.filter((s) => s !== null)
			.sort((a, b) => a - b)
		);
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
		this.add_chart(samples, p50, min, max);
		add_to(
			this.output_area,
			"button",
			{
				cls: ["std-button"],
				innertext: "Download",
				onclick: () => {
					this.download_chart();
				}
			}
		);
	}
	
	create_svg(tag, attrs = {})
	{
		const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
		for(const [k, v] of Object.entries(attrs))
		{
			el.setAttribute(k, String(v));
		}
		return el;
	}

	add_chart(samples, p50, min, max)
	{
		// plot details
		const width = LatencyTester.c_svg_width;
		const height = LatencyTester.c_svg_height;
		const pad = { top: 28, right: 14, bottom: 28, left: 46 };
		const plot_w = width - pad.left - pad.right;
		const plot_h = height - pad.top - pad.bottom;

		const span = Math.max(1, max - min);
		// y_max is padded with span so that points don't clip
		const y_min = 0;
		// Forcing y_max to the above multiple of 100
		const y_max = Math.max(100, Math.ceil((max + span * 0.1) / 100) * 100);
		/* Note to self, alternatively:
			y_min = Math.max(0, min - span * 0.1);
			y_max = max + span * 0.1;
		*/
		const y_span = Math.max(1, y_max - y_min);

		const x_for = (i) => {
			if(samples.length === 1)
			{
				return pad.left + plot_w / 2;
			}
			return pad.left + (i / (samples.length - 1)) * plot_w;
		};
		const y_for = (v) => pad.top + plot_h - ((v - y_min) / y_span) * plot_h;

		this.chart_area.innerHTML = "";
		const wrapper = add_to(this.chart_area, "div", {
			cls: ["latency-chart"]
		});

		const svg = this.create_svg("svg", {
			viewBox: `0 0 ${width} ${height}`,
			width: "100%",
			style: "display:block;max-width:100%;height:auto;background:rgba(20,20,20,1);border-radius:6px;font-family:sans-serif;"
			// note to self: to change the font, it's on the line above
		});

		// gridlines & Y-axis labels
		const y_min_max_sum = (y_max + y_min);
		const ticks = [y_max, y_min_max_sum * 0.75, y_min_max_sum * 0.5, y_min_max_sum * 0.25, y_min];
		for(const t of ticks)
		{
			const y = y_for(t);
			svg.appendChild(this.create_svg("line", {
				x1: pad.left,
				y1: y,
				x2: width - pad.right,
				y2: y,
				stroke: "rgba(30,30,30,1)",
				"stroke-width": 1
			}));

			const label = this.create_svg("text", {
				x: pad.left - 6,
				y: y + 3.5,
				"text-anchor": "end",
				"font-size": 8,
				fill: "rgba(165,165,165,1)"
			});
			label.textContent = `${this.format_num(t, 0)} ms`;
			svg.appendChild(label);
		}

		// Median (p50) line
		if(p50 != null)
		{
			const p50_y = y_for(p50);
			svg.appendChild(this.create_svg("line", {
				x1: pad.left,
				y1: p50_y,
				x2: width - pad.right,
				y2: p50_y,
				stroke: "rgba(255,255,255,0.45)",
				"stroke-width": 1,
				"stroke-dasharray": "4,3"
			}));
		}

		// connecting points (skipping null samples)
		const valid_points = (
			samples
			.map((v, i) => (v === null ? null : `${x_for(i)},${y_for(v)}`))
			.filter((pt) => pt !== null)
		);
		if(valid_points.length > 1)
		{
			svg.appendChild(this.create_svg("polyline", {
				fill: "none",
				stroke: "rgba(90,90,90,1)",
				"stroke-width": 1.5,
				points: valid_points.join(" ")
			}));
		}

		// sample points & X-axis labels
		const cross_radius = 4.5;
		samples.forEach((v, i) => {
			const x = x_for(i);
			// error points
			if(v === null)
			{
				const cross = this.create_svg("g");
				cross.appendChild(this.create_svg("line", {
					x1: x - cross_radius,
					y1: y_for(0) - cross_radius,
					x2: x + cross_radius,
					y2: y_for(0) + cross_radius,
					stroke: "#ff0000",
					"stroke-width": 2,
					"stroke-linecap": "round"
				}));
				cross.appendChild(this.create_svg("line", {
					x1: x - cross_radius,
					y1: y_for(0) + cross_radius,
					x2: x + cross_radius,
					y2: y_for(0) - cross_radius,
					stroke: "#ff0000",
					"stroke-width": 2,
					"stroke-linecap": "round"
				}));
				const title = this.create_svg("title");
				title.textContent = "Error";
				cross.appendChild(title);
				svg.appendChild(cross);
			}
			// valid points
			else
			{
				const y = y_for(v);
				const color = this.get_color(v);

				const dot = this.create_svg("circle", {
					cx: x,
					cy: y,
					r: 4,
					fill: color,
					stroke: "#111",
					"stroke-width": 1.2
				});
				const title = this.create_svg("title");
				title.textContent = `${this.format_num(v, 2)} ms`;
				dot.appendChild(title);
				svg.appendChild(dot);
			}

			const x_label = this.create_svg("text", {
				x,
				y: height - 8,
				"text-anchor": "middle",
				"font-size": 10,
				fill: "rgba(165,165,165,1)"
			});
			x_label.textContent = `${i + 1}`;
			svg.appendChild(x_label);
		});

		const chart_title = this.create_svg("text", {
			x: 6,
			y: 16,
			"text-anchor": "left",
			"font-size": 12,
			fill: "rgba(190,190,190,1)"
		});
		chart_title.textContent = `GBF Latency Test - ${new Date().toUTCString()}`;
		svg.appendChild(chart_title);

		wrapper.appendChild(svg);
	}
	
	download_chart()
	{
		const svg = this.chart_area.querySelector("svg");
		if(!svg)
		{
			return;
		}
		push_popup("Creating the image...");
		const scale = 3;
		const viewBox = svg.viewBox.baseVal;
		const rect = svg.getBoundingClientRect();
		const width = LatencyTester.c_svg_width * LatencyTester.c_render_scale;
		const height = LatencyTester.c_svg_height * LatencyTester.c_render_scale;

		const serializer = new XMLSerializer();
		const svg_string = serializer.serializeToString(svg);
		const svg_blob = new Blob([svg_string], { type: "image/svg+xml;charset=utf-8" });
		const url = URL.createObjectURL(svg_blob);

		const img = new Image();
		img.onload = () => {
			const canvas = document.createElement("canvas");
			canvas.width = width;
			canvas.height = height;

			const ctx = canvas.getContext("2d");
			ctx.drawImage(img, 0, 0, width, height);
			URL.revokeObjectURL(url);

			canvas.toBlob((png_blob) => {
				if(!png_blob)
				{
					return;
				}
				const png_url = URL.createObjectURL(png_blob);
				const link = document.createElement("a");
				link.href = png_url;
				link.download = "gbf_latency_" + Date.now() + ".png";
				document.body.appendChild(link);
				link.click();
				link.remove();
				// revoke after a while for Safari/Firefox
				setTimeout(() => URL.revokeObjectURL(png_url), 1000);
				push_popup("Saved as " + link.download);
			}, "image/png");
		};
		img.onerror = (err) => {
			URL.revokeObjectURL(url);
			console.error("Failed to render SVG chart for export:", err);
			push_popup("An error occured");
		};
		img.src = url;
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
		if(color)
		{
			span.style.color = color;
		}
		return [label, span];
	}

	format_num(num, decimal = 0)
	{
		return ~~(num * Math.pow(10, decimal)) / Math.pow(10, decimal);
	}
}

tool_constructors[LatencyTester.c_key] = LatencyTester;