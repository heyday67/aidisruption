import type { DisruptionAnalysis } from "./types";
import { classify } from "./types";

type RawEntry = Omit<DisruptionAnalysis, "totalScore" | "classification" | "source">;

const RAW: RawEntry[] = [
  // ============== HIGH RISK ==============
  {
    ticker: "CHGG",
    companyName: "Chegg, Inc.",
    axes: {
      informationAsymmetry: {
        score: 18,
        rationale:
          "Chegg's core product was arbitraging access to homework solutions and tutor explanations—exactly the information asymmetry that ChatGPT collapsed overnight. Subscriber attrition since late 2022 is the empirical evidence that the moat is mostly gone.",
      },
      cognitiveLabor: {
        score: 16,
        rationale:
          "Chegg's expert-answer service is human cognitive labor performing tasks that frontier LLMs now do for free at higher quality and speed. The cost structure of paying contributors per answered question cannot compete with marginal-zero AI inference.",
      },
      networkDefense: {
        score: 17,
        rationale:
          "There are no meaningful switching costs for a student to cancel Chegg and use ChatGPT, and there is no network effect requiring other students to be on the platform. The Q&A archive is the only retention mechanism, and it is rapidly depreciating.",
      },
      dataMoat: {
        score: 15,
        rationale:
          "The historical Q&A corpus has some training value but is largely scrapable and increasingly redundant once general-purpose LLMs can derive solutions from textbooks directly. Their licensing deal with Scale AI signals the data is monetizable but not defensible at the user-facing layer.",
      },
      incumbentDilemma: {
        score: 16,
        rationale:
          "Chegg's $15+/month subscription is the legacy cash flow that constrains them from offering a free AI-native tutor; doing so cannibalizes the core. Public-market pressure after the 2023 stock collapse compounds the trap.",
      },
    },
    investorImplications: [
      "The narrative thesis (subscription edtech moat) has already broken; ongoing valuation reflects optionality on AI services pivot, not the legacy business.",
      "Watch for either a private-equity take-out at distressed multiples or a transformation into a B2B AI-tutoring infrastructure provider; standalone consumer survival is unlikely.",
      "Useful as a textbook case study for class discussion of how fast new-market disruption can move when the substitute is free.",
    ],
  },
  {
    ticker: "FVRR",
    companyName: "Fiverr International Ltd.",
    axes: {
      informationAsymmetry: {
        score: 14,
        rationale:
          "Many Fiverr gigs—translation, copywriting, basic graphic design, voiceover—are pure information-arbitrage tasks. Buyers used Fiverr because they did not know how to do these tasks themselves; AI now collapses that ignorance gap.",
      },
      cognitiveLabor: {
        score: 18,
        rationale:
          "The bulk of Fiverr's GMV is exactly the kind of bounded cognitive task LLMs and image models perform competently. As buyer willingness-to-pay for a 'good enough' result drops, both volume and take rate face structural pressure.",
      },
      networkDefense: {
        score: 12,
        rationale:
          "Two-sided marketplace liquidity is real, but reputation and review portability are weak, and buyers can defect to AI tools or competing platforms with low friction. Fiverr Neo and AI integrations show awareness, but they cannibalize the seller-side that pays the fees.",
      },
      dataMoat: {
        score: 14,
        rationale:
          "Reviews and brief-to-deliverable matching data is interesting but not deeply proprietary. Most content produced on the platform is also produced everywhere else, so the dataset is not uniquely useful for training.",
      },
      incumbentDilemma: {
        score: 14,
        rationale:
          "Fiverr's revenue model is a take-rate on human gig labor; pivoting to 'AI-as-a-service' undercuts the seller community whose listings are the inventory. Public-market quarterly cadence makes a clean pivot painful.",
      },
    },
    investorImplications: [
      "The structural question is not whether AI takes share but how much of Fiverr's marketplace becomes a thin distribution layer over commodity AI output.",
      "Premium and Pro tiers (vetted experts, complex jobs) are the defensible niche; the long tail is the most exposed.",
      "Track active-buyer growth and take-rate sustainability rather than headline revenue—those metrics expose the disruption first.",
    ],
  },
  {
    ticker: "WIX",
    companyName: "Wix.com Ltd.",
    axes: {
      informationAsymmetry: {
        score: 12,
        rationale:
          "Wix monetized the gap between 'I want a website' and 'I can build one,' a gap AI site generators (and Wix's own AI builder) are now closing. The remaining moat is hosting and domain operations, not design knowledge.",
      },
      cognitiveLabor: {
        score: 14,
        rationale:
          "The labor of templating, layout, and content drafting is now done by generative models in seconds. Wix's own product roadmap acknowledges this; the question is whether they capture the value or are flattened into commodity hosting.",
      },
      networkDefense: {
        score: 14,
        rationale:
          "Switching costs exist (DNS, content migration, e-commerce integrations) but no network effect compels other users to be on Wix. AI-native challengers like Framer or v0 can match feature parity quickly.",
      },
      dataMoat: {
        score: 14,
        rationale:
          "Aggregate site-performance and conversion data could fuel a real AI advantage, but Wix has not visibly leveraged it as a defensible asset versus model providers.",
      },
      incumbentDilemma: {
        score: 13,
        rationale:
          "Wix has integrated AI but its template-and-editor revenue paradigm is what AI replaces; cannibalization is gradual but unavoidable. The CEO's pivot rhetoric is encouraging relative to peers but the legacy business is large.",
      },
    },
    investorImplications: [
      "Wix is a test case for whether an incumbent SaaS can ride generative AI as a sustaining innovation; the next 4 quarters of self-built-with-AI conversion data are the key signal.",
      "E-commerce and Studio (agency tier) are the defensible upmarket segments; consumer DIY is the most disrupted.",
      "Not a binary disruption story—more likely margin compression and slower growth than collapse.",
    ],
  },
  {
    ticker: "IAC",
    companyName: "IAC Inc. (Dotdash Meredith)",
    axes: {
      informationAsymmetry: {
        score: 17,
        rationale:
          "Dotdash Meredith's portfolio (People, Investopedia, Verywell, Allrecipes) sells exactly the kind of how-to and reference content that LLMs synthesize on demand. Google's AI Overviews already siphon the upper-funnel traffic that monetized these properties.",
      },
      cognitiveLabor: {
        score: 13,
        rationale:
          "Editorial production, fact-checking, and SEO optimization are partially automatable. IAC has been candid about AI cost-savings on the production side, but the demand side is the larger problem.",
      },
      networkDefense: {
        score: 15,
        rationale:
          "Most properties are search-dependent destinations with weak direct-traffic moats. Brand recognition (People, Investopedia) provides some cushion but not enough to offset declining referral volumes.",
      },
      dataMoat: {
        score: 15,
        rationale:
          "First-party reader engagement data and licensed content for AI training (the OpenAI deal) provides a small offset, but the underlying content is broadly substitutable.",
      },
      incumbentDilemma: {
        score: 13,
        rationale:
          "IAC's holding-company structure gives it more pivot flexibility than a single-property publisher, but Dotdash Meredith specifically is exposed to a structural traffic decline that no internal pivot can offset cleanly.",
      },
    },
    investorImplications: [
      "Watch the OpenAI/Apple licensing deals as the new revenue line—they are real but unlikely to fully replace search-driven advertising at scale.",
      "Spin-off optionality (Angi, Care.com history) could unlock value if Dotdash Meredith is structurally impaired.",
      "Useful as a portfolio bellwether for the broader trade-press and reference-content sector.",
    ],
  },
  {
    ticker: "GOOGL",
    companyName: "Alphabet Inc.",
    axes: {
      informationAsymmetry: {
        score: 14,
        rationale:
          "The 10-blue-links search experience monetized information arbitrage, and chat-style answers (ChatGPT, Perplexity, even Google's own AI Overviews) directly substitute for that. The high-intent commercial query—Google's most lucrative inventory—is also the most exposed.",
      },
      cognitiveLabor: {
        score: 8,
        rationale:
          "Google's cost base is heavily infrastructure and engineering, not the kind of replaceable cognitive labor LLMs target. They are a beneficiary of AI on the cost side via internal automation.",
      },
      networkDefense: {
        score: 9,
        rationale:
          "Android, Chrome, YouTube, and default-search distribution deals create real lock-in. Antitrust pressure on the Apple search default is the bigger structural risk than churn.",
      },
      dataMoat: {
        score: 6,
        rationale:
          "Two decades of search query, click, and behavioral data is among the deepest proprietary data moats in the world, and it is increasingly being used to fine-tune Gemini. This is the strongest line of defense.",
      },
      incumbentDilemma: {
        score: 16,
        rationale:
          "This is the canonical Christensen case study: search advertising is a high-margin, quarterly-reported business that AI chat threatens to disintermediate. Cannibalization risk is severe and visible to the market.",
      },
    },
    investorImplications: [
      "The disruption thesis hinges on whether AI Overviews and Gemini retain ad-load economics; early data on AI search monetization is the single most important signal.",
      "The non-search businesses (Cloud, YouTube, Waymo) are increasingly important to the bull case and dilute the search-disruption tail risk.",
      "Antitrust outcomes (search default, ad tech) compound or relieve the disruption pressure depending on remedy structure.",
    ],
  },
  {
    ticker: "GTLB",
    companyName: "GitLab Inc.",
    axes: {
      informationAsymmetry: {
        score: 11,
        rationale:
          "DevOps best practices and CI/CD knowledge are not gatekept; the value is in the integrated platform, not the information.",
      },
      cognitiveLabor: {
        score: 14,
        rationale:
          "Software engineering itself is the labor most directly targeted by code-generation AI. GitLab Duo competes with GitHub Copilot, Cursor, and Anthropic's Claude Code—and the agentic-coding category is moving fast.",
      },
      networkDefense: {
        score: 12,
        rationale:
          "Repository hosting has moderate switching costs (CI configs, integrations, access controls), and the developer ecosystem creates some lock-in. But unlike GitHub, GitLab does not have the social graph of public open-source.",
      },
      dataMoat: {
        score: 12,
        rationale:
          "Customer code in private instances has training-data value but is gated by enterprise privacy contracts, limiting how aggressively GitLab can leverage it. The single-tenant deployment model is a moat against competitors but a constraint on data-flywheel benefits.",
      },
      incumbentDilemma: {
        score: 12,
        rationale:
          "GitLab has shipped AI features quickly, but its seat-based pricing and enterprise sales motion are slow to adapt to autonomous-agent usage patterns. The pricing-model question is the dilemma.",
      },
    },
    investorImplications: [
      "GitLab's defensibility depends on enterprise security/compliance preferences for self-hosted deployment more than on the AI feature competition itself.",
      "Watch Duo Pro attach rates and net retention—the leading indicator of whether AI is a sustaining tailwind or a competitive squeeze.",
      "Public-sector and regulated-industry exposure is the most defensible revenue base; SMB developer tooling is the most contestable.",
    ],
  },
  {
    ticker: "NYT",
    companyName: "The New York Times Company",
    axes: {
      informationAsymmetry: {
        score: 12,
        rationale:
          "Original investigative reporting is hard to replicate, but commodity news, summaries, and opinion are exactly what LLMs serve up. The lawsuit against OpenAI is itself an admission that information arbitrage is the core asset.",
      },
      cognitiveLabor: {
        score: 11,
        rationale:
          "Copy editing, headline testing, summarization, and audience analytics are partially automatable. Journalism's irreducible core—original reporting and editorial judgment—remains human, which limits the substitution.",
      },
      networkDefense: {
        score: 11,
        rationale:
          "The Times has built unusually strong direct-subscriber economics, with bundled products (Cooking, Wirecutter, Games, Athletic) that increase switching costs. This is the strongest defensive moat in legacy publishing.",
      },
      dataMoat: {
        score: 9,
        rationale:
          "First-party subscriber data and editorial archives are valuable. The litigation posture against AI training also creates leverage to extract licensing payments from model providers.",
      },
      incumbentDilemma: {
        score: 12,
        rationale:
          "NYT has been more willing than peers to experiment, but a 170-year institutional culture and unionized newsroom slow the pace of native-AI product innovation. Subscription cannibalization risk if news becomes a commodity bundled into AI assistants.",
      },
    },
    investorImplications: [
      "NYT is the best-positioned legacy news brand because of bundle economics; the bear case is structural, not company-specific.",
      "Watch the OpenAI lawsuit and downstream licensing precedent—a favorable outcome turns disruption risk into a recurring revenue stream.",
      "Wirecutter and Games are the subscriber-bundle cushions that matter; pure-news outlets without those have a weaker setup.",
    ],
  },

  // ============== MEDIUM RISK ==============
  {
    ticker: "ADBE",
    companyName: "Adobe Inc.",
    axes: {
      informationAsymmetry: {
        score: 10,
        rationale:
          "Design knowledge gatekeeping eroded a decade ago with YouTube tutorials. AI changes the substrate of creation but not Adobe's information moat, which was already low.",
      },
      cognitiveLabor: {
        score: 11,
        rationale:
          "Many production-design tasks (background removal, retouching, video editing) are now one-prompt operations. This is a real headwind for the high-end Creative Cloud user base, though offset by professional workflow integration.",
      },
      networkDefense: {
        score: 9,
        rationale:
          "PSD/AI/PDF file format dominance, professional standardization, and educational install base are deep moats. The agency and enterprise creative-ops integrations are sticky.",
      },
      dataMoat: {
        score: 8,
        rationale:
          "Adobe Stock-trained Firefly is one of the few defensible commercial-safe generative image models; their licensing posture is a genuine asset versus competitors trained on scraped data.",
      },
      incumbentDilemma: {
        score: 11,
        rationale:
          "Creative Cloud's high-margin subscription is at risk from AI-native creative tools (Figma, Canva, Runway, Midjourney) that price aggressively. The Figma deal collapse and Firefly pricing controversy show the tension.",
      },
    },
    investorImplications: [
      "Adobe is the strongest 'AI as sustaining innovation' candidate among creative-tools incumbents because of file-format lock-in and enterprise distribution.",
      "Watch the Express + Firefly bundle ARPU and SMB defection rates to Canva—the leading edge of low-end disruption.",
      "Pricing power on the Creative Cloud bundle is the single most-watched indicator; any structural discount cycle would signal the moat is loosening.",
    ],
  },
  {
    ticker: "CRM",
    companyName: "Salesforce, Inc.",
    axes: {
      informationAsymmetry: {
        score: 8,
        rationale:
          "CRM workflow knowledge is widely available; Salesforce monetized integration and ecosystem rather than gatekept information.",
      },
      cognitiveLabor: {
        score: 13,
        rationale:
          "Sales operations, lead research, account planning, and pipeline forecasting are exactly the white-collar tasks autonomous agents target. Salesforce's own Agentforce pitch acknowledges this directly.",
      },
      networkDefense: {
        score: 7,
        rationale:
          "Decades of customizations, integrations, and AppExchange dependencies create extreme switching costs. The professional services ecosystem (Accenture, Deloitte) reinforces the lock-in.",
      },
      dataMoat: {
        score: 7,
        rationale:
          "Customer-of-customer relationship data living inside Salesforce instances is genuinely proprietary and increasingly valuable as AI training context. Data Cloud is the explicit monetization of that asset.",
      },
      incumbentDilemma: {
        score: 14,
        rationale:
          "The classic dilemma: per-seat licensing is the cash cow, but autonomous agents replace seats with consumption. The pricing model transition is messy and visible to the market in retention metrics.",
      },
    },
    investorImplications: [
      "Salesforce's defensibility is high but the per-seat-to-per-outcome pricing transition is a multi-year revenue model risk.",
      "Agentforce attach rates and Data Cloud growth are the two metrics that translate AI hype into actual incremental revenue.",
      "Mid-market and SMB segments are the most disruption-exposed; the largest enterprise accounts are the most defensible.",
    ],
  },
  {
    ticker: "META",
    companyName: "Meta Platforms, Inc.",
    axes: {
      informationAsymmetry: {
        score: 9,
        rationale:
          "Meta's value is the social graph itself, not information arbitrage. AI-generated content (slop) flooding feeds is the more immediate quality risk.",
      },
      cognitiveLabor: {
        score: 8,
        rationale:
          "Meta's cost base is heavily infrastructure and engineering. They are net beneficiaries of AI on the operations side (ad targeting, content moderation, recommendations).",
      },
      networkDefense: {
        score: 5,
        rationale:
          "3 billion daily users across Facebook, Instagram, and WhatsApp constitute one of the strongest network-effects moats in any industry. AI-native social challengers face a near-impossible cold-start problem.",
      },
      dataMoat: {
        score: 6,
        rationale:
          "The social graph and behavioral data are uniquely proprietary, and Meta's open-source Llama strategy turns the data moat into a model moat as well.",
      },
      incumbentDilemma: {
        score: 10,
        rationale:
          "Meta has invested aggressively in AI and Reality Labs; its capital allocation flexibility (founder control, dual-class stock) is structurally advantageous. The dilemma is more about VR/AR ROI than AI cannibalization.",
      },
    },
    investorImplications: [
      "Meta is the most clearly positioned AI beneficiary in big-cap consumer internet; ad targeting alpha from AI is already showing in revenue per user.",
      "AI-generated content quality and engagement decay are the principal long-tail risks worth tracking.",
      "Llama's open-source strategy doubles as competitive moat erosion against closed-model competitors—an underappreciated lever.",
    ],
  },
  {
    ticker: "NFLX",
    companyName: "Netflix, Inc.",
    axes: {
      informationAsymmetry: {
        score: 9,
        rationale:
          "Recommendations were a moat in 2010; today the value is the content library and brand. AI does not disrupt the discovery layer in the way it disrupts text-based information products.",
      },
      cognitiveLabor: {
        score: 10,
        rationale:
          "Production labor (editing, VFX, dubbing, localization) is the most automatable layer. Generative video changes content cost structures, but the creative direction layer remains human.",
      },
      networkDefense: {
        score: 11,
        rationale:
          "Subscriber base and content-library scale are real but switching costs are low; viewers churn between services routinely. The advertising tier is a new monetization moat in formation.",
      },
      dataMoat: {
        score: 9,
        rationale:
          "Viewing data informs commissioning decisions, a genuine moat in original-content economics. Less unique than 5 years ago as competitors have built their own data flywheels.",
      },
      incumbentDilemma: {
        score: 11,
        rationale:
          "The medium-term risk is generative video flooding the market with cheap, personalized, AI-native content that Netflix's prestige-TV cost structure cannot match. Cannibalizing your own premium content with AI-shorts is a hard sell to talent and Wall Street.",
      },
    },
    investorImplications: [
      "Netflix is more AI-resilient than text-content businesses but more exposed than physical-asset peers; the 5-year story is content-cost compression.",
      "Generative video tooling for production efficiency is the near-term tailwind; AI-native content competitors are the long-term threat.",
      "Live sports, prestige TV, and global localization remain the defensible niches.",
    ],
  },
  {
    ticker: "MSFT",
    companyName: "Microsoft Corporation",
    axes: {
      informationAsymmetry: {
        score: 7,
        rationale:
          "Office workflow proficiency was a soft moat; Copilot is now the offensive weapon turning that proficiency into a paid AI feature. Microsoft is on the right side of this axis.",
      },
      cognitiveLabor: {
        score: 8,
        rationale:
          "Microsoft sells AI-as-cognitive-labor (Copilot, Azure OpenAI) to other companies; they are the supplier in this disruption, not the supplied.",
      },
      networkDefense: {
        score: 5,
        rationale:
          "Active Directory, Office, Teams, Azure, and the enterprise sales relationship constitute one of the deepest distribution moats in software. Switching costs are extreme.",
      },
      dataMoat: {
        score: 7,
        rationale:
          "Microsoft Graph data (email, calendar, documents) inside enterprise tenants gives Copilot privileged context that pure model competitors cannot access.",
      },
      incumbentDilemma: {
        score: 8,
        rationale:
          "Satya's tenure has demonstrated unusual willingness to cannibalize legacy products (Windows-first to cloud-first, on-prem to SaaS). The OpenAI partnership institutionalized aggressive AI adoption ahead of peers.",
      },
    },
    investorImplications: [
      "Microsoft is the cleanest 'AI is a sustaining innovation' large-cap position; the question is monetization pace, not exposure.",
      "Copilot ARPU expansion and Azure AI consumption are the leading revenue indicators.",
      "Antitrust risk on Activision and the OpenAI relationship is the principal non-fundamental tail risk.",
    ],
  },
  {
    ticker: "INTU",
    companyName: "Intuit Inc.",
    axes: {
      informationAsymmetry: {
        score: 12,
        rationale:
          "TurboTax and QuickBooks built moats around the complexity of tax code and accounting standards—exactly the kind of structured-knowledge gatekeeping LLMs flatten. The 'why am I paying $200 to file taxes' question becomes louder each year.",
      },
      cognitiveLabor: {
        score: 13,
        rationale:
          "Tax preparation, bookkeeping, and small-business accounting are textbook cognitive-labor automation targets. Intuit Assist and embedded AI are necessary defenses, not differentiators.",
      },
      networkDefense: {
        score: 10,
        rationale:
          "Customer financial data history, bank-feed integrations, and tax-return continuity create real switching friction. Mailchimp and Credit Karma cross-sell add additional stickiness.",
      },
      dataMoat: {
        score: 8,
        rationale:
          "Aggregated small-business financial data and a decade of consumer tax returns are unusually rich training data, and Intuit has been explicit about leveraging it for AI features.",
      },
      incumbentDilemma: {
        score: 13,
        rationale:
          "TurboTax's high-margin paid tiers are exactly what a free or near-free AI tax product erodes. Pricing-power compression risk is the principal disruption mechanism, not outright displacement.",
      },
    },
    investorImplications: [
      "The disruption thesis is margin compression on TurboTax, not collapse; QuickBooks SMB is the more defensible asset.",
      "Watch IRS Direct File expansion and free-tier competitive pressure as the regulatory wildcard.",
      "Intuit Assist effectiveness is a leading indicator of whether AI is offensive or defensive in the next 3 years.",
    ],
  },

  // ============== LOW RISK ==============
  {
    ticker: "V",
    companyName: "Visa Inc.",
    axes: {
      informationAsymmetry: {
        score: 4,
        rationale:
          "Visa runs payment rails, not information arbitrage. The value flows through the network are not a knowledge moat AI can flatten.",
      },
      cognitiveLabor: {
        score: 3,
        rationale:
          "Visa's cost base is technology infrastructure and security operations, not white-collar cognitive labor. AI is a margin tailwind on internal operations.",
      },
      networkDefense: {
        score: 3,
        rationale:
          "Two-sided network effects across merchants, banks, and cardholders create one of the strongest moats in financial infrastructure. AI-native challengers cannot bootstrap this acceptance network.",
      },
      dataMoat: {
        score: 4,
        rationale:
          "Decades of transaction data, fraud signals, and merchant-category coding are deeply proprietary and increasingly leveraged for value-added services (Visa Direct, fraud APIs).",
      },
      incumbentDilemma: {
        score: 6,
        rationale:
          "Stablecoin rails, agentic-commerce protocols, and instant-payment networks (FedNow, UPI) are the structural threats. Visa has been buying its way into these (Tink, Pismo, Earthport), reducing dilemma risk.",
      },
    },
    investorImplications: [
      "Visa is among the most AI-resilient large caps because the disruption vectors are payments-architecture changes, not generative AI specifically.",
      "Stablecoin regulation and CBDC pilots are more important to monitor than any AI development.",
      "Value-added services and B2B payment expansion are the offensive growth drivers worth tracking.",
    ],
  },
  {
    ticker: "BRK.B",
    companyName: "Berkshire Hathaway Inc. Class B",
    axes: {
      informationAsymmetry: {
        score: 5,
        rationale:
          "Berkshire's holding-company structure spans insurance, energy, rail, retail, and manufacturing—none of which are information-arbitrage businesses.",
      },
      cognitiveLabor: {
        score: 6,
        rationale:
          "Insurance underwriting (GEICO) has meaningful cognitive-labor exposure; the rest of the portfolio is largely physical operations.",
      },
      networkDefense: {
        score: 7,
        rationale:
          "BNSF, BHE, and the regulated/permitted asset base create durable moats unrelated to network effects in the software sense. Insurance float is a structural funding advantage.",
      },
      dataMoat: {
        score: 8,
        rationale:
          "GEICO has telematic data and decades of underwriting history; outside insurance, data moats are not the operating logic.",
      },
      incumbentDilemma: {
        score: 6,
        rationale:
          "Capital-allocation flexibility is the entire Berkshire model; constraints are succession-related, not innovation-related.",
      },
    },
    investorImplications: [
      "Berkshire is a portfolio bet on physical-economy resilience to AI disruption—structurally sound but limited upside from AI tailwinds.",
      "GEICO's competitive position versus AI-native insurance underwriting (Lemonade, Hippo) is the only meaningful single-business AI risk.",
      "Succession (post-Buffett capital allocation) is a far larger investment risk than any AI vector.",
    ],
  },
  {
    ticker: "DE",
    companyName: "Deere & Company",
    axes: {
      informationAsymmetry: {
        score: 4,
        rationale:
          "Deere sells industrial equipment; its moat is not informational. Precision-agriculture data is increasingly part of the offering but is sustaining, not under threat.",
      },
      cognitiveLabor: {
        score: 4,
        rationale:
          "Manufacturing and equipment-service labor is physical and skilled-trades, not the white-collar cognitive layer LLMs replace.",
      },
      networkDefense: {
        score: 7,
        rationale:
          "Dealer network density, parts logistics, and the See & Spray / autonomous-tractor data flywheel are real moats. Right-to-repair regulation is the principal moat-eroding force.",
      },
      dataMoat: {
        score: 5,
        rationale:
          "Field-yield, soil, and equipment-telemetry data is genuinely proprietary and valuable, and Deere's Operations Center platform monetizes that asset.",
      },
      incumbentDilemma: {
        score: 8,
        rationale:
          "Connected-farm and autonomy initiatives are sustaining innovations; Deere's challenge is execution and farmer-retention through equipment-as-a-service models, not cannibalization.",
      },
    },
    investorImplications: [
      "Deere is positioned as an AI-beneficiary, with autonomy and precision agriculture as sustaining tailwinds for the core franchise.",
      "Right-to-repair and farmer-data ownership regulation is a meaningful moat risk worth tracking.",
      "Cyclicality of the ag-equipment cycle dwarfs AI-related risk in 1-3 year stock performance.",
    ],
  },
  {
    ticker: "LMT",
    companyName: "Lockheed Martin Corporation",
    axes: {
      informationAsymmetry: {
        score: 3,
        rationale:
          "Defense work is classified and program-bound; the moat is clearance, security, and trust, not public information arbitrage.",
      },
      cognitiveLabor: {
        score: 6,
        rationale:
          "Engineering and program-management labor have some automation exposure, but cleared workforces and ITAR constraints limit how aggressively AI can be deployed against the cost base.",
      },
      networkDefense: {
        score: 4,
        rationale:
          "Multi-decade program contracts, sustainment relationships, and platform incumbency create switching costs no AI-native challenger can match.",
      },
      dataMoat: {
        score: 5,
        rationale:
          "Program data and platform-integration knowledge is highly proprietary; the more salient asset is human capital with security clearances.",
      },
      incumbentDilemma: {
        score: 7,
        rationale:
          "Slow procurement cycles and program-of-record entrenchment make Lockheed both protected from and slow to adopt AI-native systems. Anduril and Palantir are the credible new-entrant threats.",
      },
    },
    investorImplications: [
      "Defense primes are structurally insulated from AI disruption but face real share-loss risk to AI-native defense companies on next-generation programs.",
      "Watch DoD CDAO contracts and any significant program-of-record displacement as the leading indicator.",
      "Geopolitical demand cycles dominate the investment thesis far more than AI exposure.",
    ],
  },
  {
    ticker: "COST",
    companyName: "Costco Wholesale Corporation",
    axes: {
      informationAsymmetry: {
        score: 3,
        rationale:
          "Costco's value is procurement scale and treasure-hunt merchandising, not information gatekeeping.",
      },
      cognitiveLabor: {
        score: 4,
        rationale:
          "Physical retail operations dominate the cost base; corporate functions have AI exposure but are a small share.",
      },
      networkDefense: {
        score: 5,
        rationale:
          "The membership model creates direct subscriber economics, and warehouse density plus member-loyalty are durable moats. Limited SKU strategy is structurally hard for AI-native commerce to disrupt.",
      },
      dataMoat: {
        score: 9,
        rationale:
          "Costco famously underinvests in personalization and data-driven marketing; this is an asset they could but do not deeply leverage.",
      },
      incumbentDilemma: {
        score: 6,
        rationale:
          "Costco's slow, deliberate culture is both its strength and its constraint; they will adopt AI on operations slowly but the model does not require pivoting.",
      },
    },
    investorImplications: [
      "Costco is among the most AI-immune business models in retail; physical experience and membership economics are insulating.",
      "AI exposure is mostly upside via supply-chain optimization, not downside.",
      "Membership renewal rates and same-warehouse traffic are the operating metrics that matter regardless of AI cycle.",
    ],
  },
  {
    ticker: "NEE",
    companyName: "NextEra Energy, Inc.",
    axes: {
      informationAsymmetry: {
        score: 2,
        rationale:
          "Regulated utility plus renewables developer—neither business depends on information gatekeeping.",
      },
      cognitiveLabor: {
        score: 3,
        rationale:
          "Operations are heavily physical (transmission, generation, construction); white-collar cognitive labor is a small share of cost.",
      },
      networkDefense: {
        score: 3,
        rationale:
          "Regulated monopoly service territory and long-term PPA contracts are deep structural moats unrelated to AI dynamics.",
      },
      dataMoat: {
        score: 8,
        rationale:
          "Grid-operations and weather/yield data are valuable but not differentiated against peers or AI-native entrants.",
      },
      incumbentDilemma: {
        score: 5,
        rationale:
          "AI-driven data center demand is a structural tailwind, not a threat. Regulatory and interconnection-queue execution are the real constraints.",
      },
    },
    investorImplications: [
      "NextEra is positioned as an AI-demand beneficiary via data-center power contracts, not a disruption candidate.",
      "Interest-rate sensitivity and federal renewable-energy policy are the dominant investment variables.",
      "Watch hyperscaler PPA announcements and Florida regulatory ROE outcomes.",
    ],
  },
  {
    ticker: "WM",
    companyName: "Waste Management, Inc.",
    axes: {
      informationAsymmetry: {
        score: 2,
        rationale:
          "Waste collection and landfill operations are physical, not informational businesses.",
      },
      cognitiveLabor: {
        score: 3,
        rationale:
          "Drivers, equipment operators, and route logistics are physical labor; AI improves routing as a sustaining innovation.",
      },
      networkDefense: {
        score: 4,
        rationale:
          "Route density, transfer-station and landfill permits, and long-term municipal contracts create deep regulatory and operational moats.",
      },
      dataMoat: {
        score: 9,
        rationale:
          "Route and customer data is operationally useful but not a competitive differentiator against peers.",
      },
      incumbentDilemma: {
        score: 4,
        rationale:
          "WM has aggressively adopted AI and computer vision for recycling-stream sorting; AI is straightforwardly accretive to operations and capacity.",
      },
    },
    investorImplications: [
      "WM is a textbook AI-resilient business: physical infrastructure with regulatory moats and AI-as-tailwind operationally.",
      "Fuel-cost cycles and CPI-linked pricing dominate the operating thesis.",
      "Renewable natural gas and recycling-tech investments are the modest growth optionality layers.",
    ],
  },
];

export const PRE_SCORED: DisruptionAnalysis[] = RAW.map((entry) => {
  const totalScore =
    entry.axes.informationAsymmetry.score +
    entry.axes.cognitiveLabor.score +
    entry.axes.networkDefense.score +
    entry.axes.dataMoat.score +
    entry.axes.incumbentDilemma.score;
  return {
    ...entry,
    totalScore,
    classification: classify(totalScore),
    source: "preScored",
  };
});

export const PRE_SCORED_MAP: Record<string, DisruptionAnalysis> = Object.fromEntries(
  PRE_SCORED.map((entry) => [entry.ticker.toUpperCase(), entry]),
);

export function getPreScored(ticker: string): DisruptionAnalysis | undefined {
  return PRE_SCORED_MAP[ticker.trim().toUpperCase()];
}
