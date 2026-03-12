---
title: "Buyer Rodmap"
slug: "buyer-roadmap"
---

<h1>
																SMART MOVES START HERE													</h1>
					<h3>Experience The Confidence That Comes From Having An Expert Guide On Your Buyer Journey</h3>					<h1>Step-by-Step Home Buying Roadmap</h1>		<p>Buying a home involves more than just finding the right property — it’s a series of important steps that happen in the right order. From getting pre-approved and touring homes to making offers, inspections, and closing, this roadmap breaks down the entire home buying process so you always know what comes next and can move forward with confidence.</p>			<!-- EPR Home Buying Journey Widget - Vanilla JS -->
<!-- Paste this entire block into an Elementor HTML widget -->
    <link href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;600;700;800;900&display=swap" rel="stylesheet">
    <style>
        #epr-buyer-journey {
            --epr-blue: #0091e1;
            --epr-dark: #021824;
            --epr-glass: rgba(5, 44, 66, 0.6);
            font-family: 'League Spartan', sans-serif;
            color: white;
            box-sizing: border-box;
        }
        #epr-buyer-journey * { box-sizing: border-box; font-family: inherit; }
        /* Step Navigation */
        #epr-buyer-journey .epr-steps-nav {
            background: var(--epr-glass);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 1rem;
            padding: 0.5rem;
            display: flex;
            gap: 0.25rem;
            overflow-x: auto;
            margin-bottom: 1rem;
        }
        #epr-buyer-journey .epr-steps-nav::-webkit-scrollbar { height: 4px; }
        #epr-buyer-journey .epr-steps-nav::-webkit-scrollbar-track { background: rgba(2, 24, 36, 0.5); }
        #epr-buyer-journey .epr-steps-nav::-webkit-scrollbar-thumb { background: var(--epr-blue); border-radius: 10px; }
        #epr-buyer-journey .epr-step-btn {
            flex: 1;
            min-width: 90px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.25rem;
            padding: 0.5rem;
            border-radius: 0.75rem;
            background: transparent;
            border: 1px solid transparent;
            cursor: pointer;
            opacity: 0.4;
            transition: all 0.2s;
        }
        #epr-buyer-journey .epr-step-btn:hover { opacity: 1; }
        #epr-buyer-journey .epr-step-btn.active {
            opacity: 1;
            background: rgba(0, 145, 225, 0.2);
            border-color: rgba(0, 145, 225, 0.4);
        }
        #epr-buyer-journey .epr-step-num {
            width: 2rem;
            height: 2rem;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            background: #334155;
            color: #94a3b8;
            font-size: 0.875rem;
            font-weight: 900;
            transition: all 0.2s;
        }
        #epr-buyer-journey .epr-step-btn.active .epr-step-num {
            background: var(--epr-blue);
            color: white;
        }
        #epr-buyer-journey .epr-step-label {
            font-size: 0.6rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: white;
            text-align: center;
            white-space: nowrap;
        }
        /* Main Content Grid */
        #epr-buyer-journey .epr-main-grid {
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: 1rem;
            align-items: stretch;
        }
        @media (max-width: 900px) {
            #epr-buyer-journey .epr-main-grid { grid-template-columns: 1fr; }
        }
        /* Main Panel */
        #epr-buyer-journey .epr-main-panel {
            background: var(--epr-glass);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 1rem;
            padding: 1.5rem;
            position: relative;
            display: flex;
            flex-direction: column;
        }
        #epr-buyer-journey .epr-progress {
            position: absolute;
            top: 0;
            left: 0;
            height: 4px;
            background: var(--epr-blue);
            border-radius: 1rem 0 0 0;
            transition: width 0.5s ease;
        }
        /* Header */
        #epr-buyer-journey .epr-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1rem;
        }
        #epr-buyer-journey .epr-icon { font-size: 3rem; }
        #epr-buyer-journey .epr-stage-label {
            font-size: 0.65rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.15em;
            color: var(--epr-blue);
            margin-bottom: 0.125rem;
        }
        #epr-buyer-journey .epr-title {
            font-size: 1.75rem;
            font-weight: 900;
            text-transform: uppercase;
            line-height: 1.1;
            margin: 0;
            color: white;
        }
        /* Lead Quote */
        #epr-buyer-journey .epr-lead {
            font-size: 1.125rem;
            font-style: italic;
            color: #cbd5e1;
            border-left: 4px solid var(--epr-blue);
            padding-left: 1rem;
            margin-bottom: 1.25rem;
            line-height: 1.4;
        }
        /* Two Column Content */
        #epr-buyer-journey .epr-columns {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-bottom: 1rem;
        }
        @media (max-width: 600px) {
            #epr-buyer-journey .epr-columns { grid-template-columns: 1fr; }
        }
        #epr-buyer-journey .epr-col-title {
            font-size: 0.7rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 0.75rem;
        }
        #epr-buyer-journey .epr-col-title.priorities { color: var(--epr-blue); }
        #epr-buyer-journey .epr-col-title.expertise { color: #4ade80; }
        #epr-buyer-journey .epr-dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
        }
        #epr-buyer-journey .epr-dot.blue { background: var(--epr-blue); }
        #epr-buyer-journey .epr-dot.green { background: #4ade80; }
        #epr-buyer-journey .epr-item {
            background: var(--epr-glass);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 0.5rem;
            padding: 0.75rem;
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
            margin-bottom: 0.5rem;
        }
        #epr-buyer-journey .epr-item.expertise-item {
            background: rgba(0, 145, 225, 0.05);
            border-color: rgba(0, 145, 225, 0.2);
        }
        #epr-buyer-journey .epr-item-num {
            font-size: 0.875rem;
            font-weight: 900;
            color: var(--epr-blue);
            opacity: 0.5;
        }
        #epr-buyer-journey .epr-item-text {
            font-size: 0.875rem;
            font-weight: 700;
            line-height: 1.3;
        }
        #epr-buyer-journey .epr-check {
            width: 16px;
            height: 16px;
            color: var(--epr-blue);
            flex-shrink: 0;
            margin-top: 2px;
        }
        /* Navigation Footer */
        #epr-buyer-journey .epr-nav-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            padding-top: 1rem;
            margin-top: auto;
        }
        #epr-buyer-journey .epr-nav-btn {
            background: transparent;
            border: none;
            color: #94a3b8;
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            cursor: pointer;
            transition: color 0.2s;
        }
        #epr-buyer-journey .epr-nav-btn:hover { color: white; }
        #epr-buyer-journey .epr-nav-btn:disabled { opacity: 0.3; cursor: not-allowed; }
        #epr-buyer-journey .epr-nav-btn.primary {
            background: var(--epr-blue);
            color: white;
            padding: 0.875rem 1.5rem;
            border-radius: 0.5rem;
            font-weight: 900;
        }
        #epr-buyer-journey .epr-nav-btn.primary:hover { background: #0081c9; }
        /* Sidebar */
        #epr-buyer-journey .epr-sidebar {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        #epr-buyer-journey .epr-insight-box {
            background: #004f7b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 1rem;
            padding: 1.25rem;
            flex: 1;
        }
        #epr-buyer-journey .epr-insight-title {
            font-size: 1.25rem;
            font-weight: 900;
            text-transform: uppercase;
            font-style: italic;
            margin: 0 0 0.75rem 0;
        }
        #epr-buyer-journey .epr-insight-text {
            font-size: 0.875rem;
            font-weight: 500;
            line-height: 1.5;
            color: rgba(255, 255, 255, 0.9);
            margin-bottom: 1rem;
        }
        #epr-buyer-journey .epr-cta-btn {
            display: block;
            width: 100%;
            background: white;
            color: var(--epr-dark);
            text-align: center;
            font-size: 0.8rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            padding: 0.875rem;
            border-radius: 0.5rem;
            text-decoration: none;
            cursor: pointer;
            border: none;
            transition: background 0.2s;
        }
        /* Sidebar Panels */
        #epr-buyer-journey .epr-side-box {
            background: var(--epr-glass);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-radius: 1rem;
            padding: 1.25rem;
        }
        #epr-buyer-journey .epr-side-title {
            font-size: 1rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            margin: 0 0 0.75rem 0;
            color: white;
        }
        #epr-buyer-journey .epr-side-kv {
            display: grid;
            gap: 0.5rem;
            margin: 0;
        }
        #epr-buyer-journey .epr-kv {
            display: grid;
            grid-template-columns: 86px 1fr;
            gap: 0.75rem;
            align-items: start;
            padding: 0.5rem 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        #epr-buyer-journey .epr-kv:last-child { border-bottom: none; }
        #epr-buyer-journey .epr-k {
            font-size: 0.6rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.12em;
            color: var(--epr-blue);
            opacity: 0.95;
        }
        #epr-buyer-journey .epr-v {
            font-size: 0.8rem;
            font-weight: 600;
            line-height: 1.35;
            color: rgba(255, 255, 255, 0.92);
        }
        /* Animation */
        @keyframes eprFadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
        }
        #epr-buyer-journey .epr-animate { animation: eprFadeIn 0.3s ease-out; }
    </style>
    <!-- Step Navigation -->
    <!-- Main Grid -->
        <!-- Main Panel -->
                <button id="epr-bj-prev">← Prev</button>
                <button id="epr-bj-next">Next Stage →</button>
        <!-- Sidebar -->
                <h3>Timeline & Reality</h3>
                        Timeline
                        Money
                        Watchout
                <h3>Insight</h3>
                <p id="epr-bj-insight"></p>
                <a
                   href="#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjM0MTgiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D"
                   role="button"
                   aria-label="Schedule your free strategy call">
                        Schedule Your Free Strategy Call
                </a>
		<p>Every buyer’s situation is different, but following a clear plan reduces stress and prevents costly surprises. Use this roadmap alongside our home buying calculators and loan explainer to understand your budget, compare financing options, and make smarter decisions at every stage of your purchase.</p>			<h3>EXPLORE OUR OTHER BUYER TOOLS</h3>		<p><b>Understand your loan options so you can choose the smartest financing strategy with confidence.</b></p>								<a href="https://evanspremierrealty.com/buyer-resources/mortgage-types">
									Check Out OUR Mortgage Types Explainer
					</a>
						<p><b>Understand your budget, payments, and cash to close before you ever make an offer.</b></p>								<a href="https://evanspremierrealty.com/seller-resources/buyer-roadmap">
									Check Out OUR Buyer Roadmap
					</a>
									<h2>Frequently Asked Questions About<br>
The Home Buying Process</h2>				
										<svg viewBox="0 0 256 512" xmlns="http://www.w3.org/2000/svg"><path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path></svg>
										<svg viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg"><path d="M177 159.7l136 136c9.4 9.4 9.4 24.6 0 33.9l-22.6 22.6c-9.4 9.4-24.6 9.4-33.9 0L160 255.9l-96.4 96.4c-9.4 9.4-24.6 9.4-33.9 0L7 329.7c-9.4-9.4-9.4-24.6 0-33.9l136-136c9.4-9.5 24.6-9.5 34-.1z"></path></svg>
									<h4 tabindex="0" id="uael-faq-1-6981083f49ebc">What are the steps to buying a house?</h4>
									<p>Most purchases follow a clear order: get pre-approved, define your budget, tour homes, make an offer, complete inspections and appraisal, finalize financing, and close. Following a structured plan helps you avoid delays and make confident decisions along the way.</p>									
										<svg viewBox="0 0 256 512" xmlns="http://www.w3.org/2000/svg"><path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path></svg>
										<svg viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg"><path d="M177 159.7l136 136c9.4 9.4 9.4 24.6 0 33.9l-22.6 22.6c-9.4 9.4-24.6 9.4-33.9 0L160 255.9l-96.4 96.4c-9.4 9.4-24.6 9.4-33.9 0L7 329.7c-9.4-9.4-9.4-24.6 0-33.9l136-136c9.4-9.5 24.6-9.5 34-.1z"></path></svg>
									<h4 tabindex="0" id="uael-faq-2-6981083f4a0cb">When should I get pre-approved?</h4>
									<p>Pre-approval should be your first step. It clarifies your budget, strengthens your offers, and prevents you from looking at homes outside your comfortable price range.</p>									
										<svg viewBox="0 0 256 512" xmlns="http://www.w3.org/2000/svg"><path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path></svg>
										<svg viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg"><path d="M177 159.7l136 136c9.4 9.4 9.4 24.6 0 33.9l-22.6 22.6c-9.4 9.4-24.6 9.4-33.9 0L160 255.9l-96.4 96.4c-9.4 9.4-24.6 9.4-33.9 0L7 329.7c-9.4-9.4-9.4-24.6 0-33.9l136-136c9.4-9.5 24.6-9.5 34-.1z"></path></svg>
									<h4 tabindex="0" id="uael-faq-3-6981083f4a129">How long does the home buying process take?</h4>
									<p>Every transaction is different. Timing depends on market conditions, financing, inspections, and negotiations. Staying organized and working through each step proactively typically keeps things moving smoothly.</p>									
										<svg viewBox="0 0 256 512" xmlns="http://www.w3.org/2000/svg"><path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path></svg>
										<svg viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg"><path d="M177 159.7l136 136c9.4 9.4 9.4 24.6 0 33.9l-22.6 22.6c-9.4 9.4-24.6 9.4-33.9 0L160 255.9l-96.4 96.4c-9.4 9.4-24.6 9.4-33.9 0L7 329.7c-9.4-9.4-9.4-24.6 0-33.9l136-136c9.4-9.5 24.6-9.5 34-.1z"></path></svg>
									<h4 tabindex="0" id="uael-faq-4-6981083f4a183">What happens after my offer is accepted?</h4>
									<p>Once under contract, inspections and an appraisal are completed, financing is finalized, and the title company prepares everything for closing. This stage is about verifying the home’s condition and making sure all details are handled before ownership transfers.</p>									
										<svg viewBox="0 0 256 512" xmlns="http://www.w3.org/2000/svg"><path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path></svg>
										<svg viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg"><path d="M177 159.7l136 136c9.4 9.4 9.4 24.6 0 33.9l-22.6 22.6c-9.4 9.4-24.6 9.4-33.9 0L160 255.9l-96.4 96.4c-9.4 9.4-24.6 9.4-33.9 0L7 329.7c-9.4-9.4-9.4-24.6 0-33.9l136-136c9.4-9.5 24.6-9.5 34-.1z"></path></svg>
									<h4 tabindex="0" id="uael-faq-5-6981083f4a1d1">Do I need inspections when buying a home?</h4>
									<p>Yes. Inspections help you understand the property’s condition and identify potential repairs before closing. They give you clarity and negotiating power rather than surprises later.</p>									
										<svg viewBox="0 0 256 512" xmlns="http://www.w3.org/2000/svg"><path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path></svg>
										<svg viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg"><path d="M177 159.7l136 136c9.4 9.4 9.4 24.6 0 33.9l-22.6 22.6c-9.4 9.4-24.6 9.4-33.9 0L160 255.9l-96.4 96.4c-9.4 9.4-24.6 9.4-33.9 0L7 329.7c-9.4-9.4-9.4-24.6 0-33.9l136-136c9.4-9.5 24.6-9.5 34-.1z"></path></svg>
									<h4 tabindex="0" id="uael-faq-6-6981083f4a21e">How much money do I need besides the down payment?</h4>
									<p>Buyers should plan for closing costs, prepaid taxes and insurance, and moving expenses. Understanding your total cash to close upfront helps you avoid last-minute stress.</p>									
										<svg viewBox="0 0 256 512" xmlns="http://www.w3.org/2000/svg"><path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path></svg>
										<svg viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg"><path d="M177 159.7l136 136c9.4 9.4 9.4 24.6 0 33.9l-22.6 22.6c-9.4 9.4-24.6 9.4-33.9 0L160 255.9l-96.4 96.4c-9.4 9.4-24.6 9.4-33.9 0L7 329.7c-9.4-9.4-9.4-24.6 0-33.9l136-136c9.4-9.5 24.6-9.5 34-.1z"></path></svg>
									<h4 tabindex="0" id="uael-faq-7-6981083f4a27a">What mistakes do first-time buyers make?</h4>
									Every buyer’s situation is unique. If you’d like help mapping out your timeline, budget, and strategy, you can 
<a href="#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjM0MTgiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D" style="color:#0091e1;font-weight:800;text-decoration:underline;">
schedule a free strategy call
</a> 
and we’ll build a step-by-step plan tailored specifically to your goals.									
					<h2>Become A Confident Buyer</h2><p>Your all-in buyer’s guide for San Antonio and the Hill Country—financing essentials, neighborhood insights, and winning offer strategies tailored to help you find, secure, and close on the right home with confidence.</p>										<a role="button">
									Get YOUR FREE BUYER's PlayBOOK
					</a>
																			<img width="791" height="1024" src="https://evanspremierrealty.com/wp-content/uploads/2025/12/Buyers-Guide-791x1024.jpg" alt="buyer&#039;s guide" srcset="https://evanspremierrealty.com/wp-content/uploads/2025/12/Buyers-Guide-791x1024.jpg 791w, https://evanspremierrealty.com/wp-content/uploads/2025/12/Buyers-Guide-232x300.jpg 232w, https://evanspremierrealty.com/wp-content/uploads/2025/12/Buyers-Guide-768x994.jpg 768w, https://evanspremierrealty.com/wp-content/uploads/2025/12/Buyers-Guide-1186x1536.jpg 1186w, https://evanspremierrealty.com/wp-content/uploads/2025/12/Buyers-Guide.jpg 1483w" sizes="(max-width: 791px) 100vw, 791px" />
