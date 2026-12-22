<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Startup;
use App\Models\FundingOpportunity;
use App\Models\ExternalOpportunity;
use App\Models\JobOpening;
use App\Models\Event;
use App\Models\News;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Purge deprecated insecure default test user if present
        User::where('email', 'admin@example.com')->delete();

        // 1. Seed admin user with secure credentials
        $adminEmail = env('ADMIN_DEFAULT_EMAIL', 'admin@bennett.edu.in');
        $adminPassword = env('ADMIN_DEFAULT_PASSWORD', 'BennettAdmin@2026!Secure');

        User::updateOrCreate(
            ['email' => $adminEmail],
            [
                'name' => 'Bennett CIE Administrator',
                'password' => Hash::make($adminPassword),
                'is_admin' => true,
                'email_verified_at' => now(),
            ]
        );

        // 2. Seed Startups from public/startup portfolio
        $startupsJsonPath = base_path('startups_extracted.json');
        if (file_exists($startupsJsonPath)) {
            $startups = json_decode(file_get_contents($startupsJsonPath), true) ?? [];
        } else {
            $startups = [
                [
                    'name' => 'Savart',
                    'sector' => 'Fintech',
                    'founders' => 'Shankarsh Chanda',
                    'description' => 'Savart builds technologies that help make long-term investments & create alpha. Eliminates market questions for thousands of investors globally.',
                    'stage' => 'Active',
                    'funding_stage' => 'Venture Funded, 17.3 Cr.',
                    'logo' => '/startup portfolio/Graduated Startups/Savart.jpg',
                    'website' => 'https://savart.com',
                ]
            ];
        }

        foreach ($startups as $startup) {
            Startup::updateOrCreate(['name' => $startup['name']], [
                'sector' => $startup['sector'] ?? 'Technology',
                'founders' => $startup['founders'] ?? 'Bennett Founder',
                'description' => $startup['description'] ?? '',
                'stage' => $startup['stage'] ?? 'Active',
                'funding_stage' => $startup['funding_stage'] ?? 'Bootstrapped',
                'logo' => $startup['logo'] ?? null,
                'email' => $startup['email'] ?? null,
                'website' => $startup['website'] ?? null,
                'linkedin' => $startup['linkedin'] ?? null,
                'twitter' => $startup['twitter'] ?? null,
            ]);
        }

        // 3. Seed Funding Opportunities (Left empty - to be populated via Admin Dashboard)
        $fundingOpps = [];

        foreach ($fundingOpps as $opp) {
            FundingOpportunity::updateOrCreate(['name' => $opp['name']], $opp);
        }

        // 4. Seed External Opportunities
        $extOpps = [
            [
                'name' => 'Startup Pitching Opportunity | FICCI’s 99th AGM 2026',
                'category' => 'Pitch Competition',
                'amount' => 'VC Investment & Strategic Partnerships',
                'deadline' => '31 October 2026',
                'description' => 'Startup pitching opportunity organised at FICCI’s 99th Annual General Meeting (AGM) in New Delhi. Selected startups pitch directly to leading Venture Capital Funds (VCs), Angel Investors, and Family Offices to explore investment and strategic partnerships. Priority Sectors: Healthtech, Deeptech, Artificial Intelligence (AI), Defence, Drones & Robotics, Agritech and Multisector Innovations.',
                'eligibility' => 'DPIIT-recognised startups with innovative product/technology, working prototype or market traction across AI, Deeptech, Healthtech, Defence, Drones & Robotics, Agritech & Multisector Innovations.',
                'link' => 'https://meet.ficci.in/pitch-app/',
            ],
            [
                'name' => 'National Startup Awards 2026 (NSA 6.0) – DPIIT',
                'category' => 'National Award & Grant',
                'amount' => '₹25 Lakhs Cash Prize per Category',
                'deadline' => '20 November 2026',
                'description' => 'DPIIT, Government of India, has launched the 6th edition of the National Startup Awards (NSA 6.0) to recognise startups demonstrating excellence in innovation, scalability, sustainability, and socio-economic impact across 20 sectoral categories and 3 special categories, along with cash prizes, investor access, and government procurement support.',
                'eligibility' => 'Indian startups demonstrating innovation, scalability, sustainability, and socio-economic impact across 20 sectoral & 3 special categories. Special recognition for Women-Led Startups and Student Innovators/Aspiring Entrepreneurs.',
                'link' => 'https://www.startupindia.gov.in/content/sih/en/nsa2026.html',
            ],
            [
                'name' => 'GENESIS Investor Connect Series – MeitY Startup Hub (MSH) & ASSOCHAM',
                'category' => 'Investor Connect',
                'amount' => 'VC & Angel Investment / Strategic Partnerships',
                'deadline' => 'City-wise (Nov 2026 – Feb 2027)',
                'description' => 'MeitY Startup Hub (MSH), in collaboration with ASSOCHAM, invites applications from DeepTech and innovation-driven startups across India for the GENESIS Investor Connect Series. Facilitates direct engagement with Venture Capital funds, angel investors, family offices, and strategic industry stakeholders across Lucknow, Nagpur, Indore, Patna, and Vizag to strengthen investment readiness and accelerate fundraising.',
                'eligibility' => 'Startups in DeepTech & Emerging Technologies (Electronics & Digital, QuantumTech, DefenceTech, CyberTech, Robotics, EVs, CleanTech, SpaceTech, HealthTech, Advanced Manufacturing) and High-Growth Sectors (FinTech, AgriTech, FoodTech, Mobility, IT/ITeS).',
                'link' => 'https://mshportal.meity.gov.in/ext/survey/18218/apply',
            ],
            [
                'name' => 'Investor Demo Day 2026 | Sharda Launchpad & MeitY GENESIS',
                'category' => 'Investor Demo Day',
                'amount' => 'Raising ₹20 Lakhs to ₹25 Crores',
                'deadline' => '17 November 2026',
                'description' => 'Sharda Launchpad Federation is organising an exclusive Investor Demo Day on 10–11 December 2026 in Delhi for Pre-seed to Pre-Series A startups raising INR 20 lakh to INR 25 crore (including startups seeking matching investment under the MeitY GENESIS Matching Investment Funding Component). Pitch directly to leading investors: FAAD Capital, Indian Angel Network, Transition VC, O2 Angels, Tetris Ventures, Seafund, GVFL, and Alpha Value with 25-minute dedicated pitch slots, pre-pitch mentoring, and zero upfront equity/fees.',
                'eligibility' => 'Pre-seed to Pre-Series A startups. DeepTech startups: TRL 6 or above with patented or patent-filed technology. All sectors (Drones & UAV, HealthTech & Biotech, ClimateTech & Green Energy, DeepTech & AI, FMCG & D2C): Early traction or at least 6 months of revenue.',
                'link' => 'https://slp.accubate.app/SlpPitchDayNov2026',
            ],
            [
                'name' => 'UP AI Samadhan Hackathon – Centre For e-Governance, Govt. of Uttar Pradesh',
                'category' => 'AI Hackathon & Govt. Pilot',
                'amount' => '₹2,00,000 Cash Prize + UP Govt. Pilot',
                'deadline' => '24 November 2026',
                'description' => 'Under the UP AI Mission, the Department of IT & Electronics, Government of Uttar Pradesh, through the Centre for e-Governance (CeG) and in partnership with Paytm, invites startups with innovative AI-based solutions to address real governance challenges across UP Government Departments. Winning startups under each problem statement receive ₹2,00,000 cash prize plus an exclusive opportunity to pilot and deploy their solutions directly with the concerned UP Government department.',
                'eligibility' => 'Startups registered in Uttar Pradesh participating in teams of 2 to 5 members with an AI-based working Proof of Concept (PoC) addressing government challenges across Tourism, Health, and Policing.',
                'link' => 'https://upite.gov.in/ceg/Pages/AI-Samadhan-Hackathon',
            ],
            [
                'name' => 'AI Kaushal Hackathon – Dept of IT & Electronics, Govt. of UP & InMobi',
                'category' => 'AI Hackathon & Govt. Deployment',
                'amount' => '₹5,00,000 Prize Pool (₹1 Lakh each for Top 5 Teams) + UP Govt. Deployment',
                'deadline' => '20 November 2026',
                'description' => 'The Department of IT & Electronics, Government of Uttar Pradesh, and InMobi (with Glance) are organising the AI Kaushal Hackathon, a 24-hour hackathon focused on developing AI solutions for citizens, hosted at academic partner IIIT Lucknow. Problem statements come directly from Uttar Pradesh Government departments: Tourism & Culture, IT & Electronics, Sports & Youth Affairs, Stamps & Revenue, and Labour & Employment. Promising solutions may be deployed directly by the UP Government, reaching millions of citizens, with expert mentoring and an opportunity to present to InMobi senior leadership for potential roles.',
                'eligibility' => 'Students and startups in Uttar Pradesh may apply individually or in teams of up to four members.',
                'link' => 'https://www.inmobi.com/ai-kaushal',
            ],
            [
                'name' => 'BRIT India Ventures — 14-Day UK Immersion Program (MBCIE & BCU)',
                'category' => 'Global Immersion',
                'amount' => '£2,950 Fee + ₹1,999 Reg • 14-Day UK Immersion',
                'deadline' => '20 December 2026',
                'description' => 'Joint initiative by Munjal BCU Centre of Innovation & Entrepreneurship (MBCIE), Ludhiana Angels Network (LAN), and Birmingham City University (BCU). Cohort 1 (29 Jan – 13 Feb 2027) immerses strictly 12 founders across London & Birmingham—featuring visits to STEAMhouse BCU, Cadbury World, Robinson PLC, Cooksongold, NHS Foundation Trust, UK IPO, Edgbaston Cricket Ground, and Buckingham Palace, pitches to UK investors & Indian diaspora, Official BCU Certificate, UK visa invitation letters, pre-departure briefing, and executive welcome kit.',
                'eligibility' => 'Ambitious Indian startups & aspiring entrepreneurs looking to build scalable businesses, pitch to UK investors & Indian diaspora, and explore global growth (Strictly 12 Founders).',
                'link' => 'https://britindiaventures.com/#apply',
            ],
        ];

        ExternalOpportunity::truncate();
        foreach ($extOpps as $opp) {
            ExternalOpportunity::create($opp);
        }

        // 4b. Seed Job Openings & Paid Internships
        $jobOpenings = [
            [
                'title' => 'Paid Internship Opportunity — Marketing, Software Development & Data Science',
                'type' => 'external',
                'company' => 'Tripzy',
                'logo' => '/opportunities/tripzy-logo.png',
                'location' => 'India',
                'duration' => null,
                'stipend' => 'Paid Internship',
                'deadline' => 'Open / Rolling',
                'apply_link' => 'https://tripzy.tech/careers',
                'description' => "Tripzy: India's AI powered travel planning and concierge platform for personalized travel experiences. We’re on a mission to make Indian travel effortless and reimagined for India's next generation of explorers. Available positions: Marketing, Software Development, Data Science.",
            ],
        ];

        foreach ($jobOpenings as $job) {
            JobOpening::updateOrCreate(
                ['company' => $job['company'], 'title' => $job['title']],
                $job
            );
        }

        // 5. Seed Events
        $events = [
            [
                'title' => 'Bennett Hatchery Demo Day 2026',
                'description' => 'Our annual flagship event where top incubated startups pitch to a panel of 20+ angel investors and venture capitalists from across India.',
                'date' => '2026-08-20',
                'time' => '10:00 AM - 04:00 PM',
                'location' => 'Main Auditorium, Bennett University Campus',
                'banner' => 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=600&auto=format&fit=crop',
                'reg_link' => 'https://forms.example.com/demo-day-reg',
                'is_completed' => false,
            ],
            [
                'title' => 'Workshop: Building MVP with Edge AI',
                'description' => 'Hands-on technical workshop covering development of Edge AI models, integration with IoT sensors, and deployment guidelines for medical/industrial hardware.',
                'date' => '2026-07-25',
                'time' => '02:00 PM - 05:00 PM',
                'location' => 'CIE Innovation Lab (C-Block)',
                'banner' => 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop',
                'reg_link' => 'https://forms.example.com/workshop-ai-reg',
                'is_completed' => false,
            ],
            [
                'title' => 'Investor Meetup: FinTech Trends',
                'description' => 'An exclusive networking event for student entrepreneurs and professional investors to discuss emerging business models in lending, blockchain, and micro-insurance.',
                'date' => '2026-06-10',
                'time' => '11:00 AM - 02:00 PM',
                'location' => 'Executive Lounge, Bennett University',
                'banner' => 'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=600&auto=format&fit=crop',
                'reg_link' => '#',
                'is_completed' => true,
            ]
        ];

        foreach ($events as $event) {
            Event::updateOrCreate(['title' => $event['title']], $event);
        }

        // 6. Seed News (Left empty - to be populated via Admin Dashboard)
        $newsList = [];

        foreach ($newsList as $news) {
            News::updateOrCreate(['title' => $news['title']], $news);
        }
        // 7. Seed Mentors
        $mentors = [
            [
                'name' => 'Prof. Sidharth Shankar Tripathy',
                'role' => 'Director & Chief Mentor',
                'organization' => 'Centre for Innovation & Entrepreneurship',
                'category' => 'Leadership',
                'bio' => 'Serial entrepreneur, Harvard alumnus, and Co-founder of Indian School of Entrepreneurship. Leading CIE with a vision to build & scale high-impact student ventures.',
                'expertise' => ['Venture Building', 'Strategy', 'Fundraising', 'Academic Innovation'],
                'image' => '/assets/Team/sidharth shankar.png',
                'email' => 'sidharth.tripathy@bennett.edu.in',
                'linkedin' => 'https://linkedin.com/in/sidharth-tripathy-b10bb61',
                'order' => 1,
            ],
            [
                'name' => 'Mr. Manish Mathur',
                'role' => 'Head Incubation',
                'organization' => 'Bennett Hatchery Foundation',
                'category' => 'Incubation',
                'bio' => 'Decades of executive and incubation experience guiding startups from proof-of-concept to market readiness and investor traction.',
                'expertise' => ['Incubation Management', 'Business Models', 'Go-To-Market', 'Investor Readiness'],
                'image' => '/assets/Team/Manish Mathur.jpg',
                'email' => 'manish.mathur@bennett.edu.in',
                'linkedin' => 'https://linkedin.com/in/manish-mathur-2782b437',
                'order' => 2,
            ],
            [
                'name' => 'Ms. Archana Bharti',
                'role' => 'Assistant Manager',
                'organization' => 'Bennett Hatchery Foundation',
                'category' => 'Incubation',
                'bio' => 'Archana manages social entrepreneurship and CSR initiatives, focusing on institutional partnerships, funding opportunities, programme development and stakeholder engagement. Her work supports inclusive entrepreneurship, impact-driven ventures and sustainable community development through strategic collaborations.',
                'expertise' => ['Social Entrepreneurship', 'CSR Initiatives', 'Institutional Partnerships', 'Stakeholder Engagement'],
                'image' => '/assets/Team/archana-bharti.jpg',
                'email' => 'Archana.bharti@bennett.edu.in',
                'linkedin' => 'https://www.linkedin.com/in/archanabharti/',
                'order' => 3,
            ],
            [
                'name' => 'Mr. Shubham Awasthi',
                'role' => 'Assistant Manager',
                'organization' => 'Bennett Hatchery Foundation',
                'category' => 'Incubation',
                'bio' => 'Organizer of flagship bootcamps and ecosystem outreach, supporting incubates through networking, workshops, and cohort management.',
                'expertise' => ['Cohort Management', 'Ecosystem Outreach', 'Bootcamps', 'Student Mentorship'],
                'image' => '/assets/Team/SHUBHAM AWASTHI.jpg',
                'email' => 'shubham.awasthi@bennett.edu.in',
                'linkedin' => 'https://linkedin.com/in/shubham-awasthi-89434854',
                'order' => 4,
            ],
        ];

        foreach ($mentors as $mentor) {
            \App\Models\Mentor::updateOrCreate(['name' => $mentor['name']], $mentor);
        }

        // 8. Seed Partners
        $partners = [
            [
                'name' => 'StartinUP',
                'category' => 'Government & Incubator Networks',
                'description' => 'Official startup ecosystem initiative by the Government of Uttar Pradesh, supporting Bennett Hatchery with incubation grants and state incentives.',
                'logo' => '/assets/Our Partners/StartinUP-Logo.jpg',
                'badge' => 'State Govt Initiative',
                'website' => 'https://startinup.up.gov.in',
                'order' => 1,
            ],
            [
                'name' => 'Startup India',
                'category' => 'Government & Incubator Networks',
                'description' => 'Flagship initiative by the Department for Promotion of Industry and Internal Trade (DPIIT) to facilitate seed funding, tax exemptions, and fast-track IP filing.',
                'logo' => '/assets/Our Partners/Startup-India.jpg',
                'badge' => 'National Recognition',
                'website' => 'https://www.startupindia.gov.in',
                'order' => 2,
            ],
            [
                'name' => 'UP Government',
                'category' => 'Government & Incubator Networks',
                'description' => 'Government of Uttar Pradesh empowering student entrepreneurship, regional incubator subsidies, and MSME integration at Bennett University.',
                'logo' => '/assets/Our Partners/UP Governmnet.png',
                'badge' => 'Government Partner',
                'website' => 'https://up.gov.in',
                'order' => 3,
            ],
            [
                'name' => 'MSME',
                'category' => 'Government & Incubator Networks',
                'description' => 'Ministry of Micro, Small & Medium Enterprises driving business incubation grants, technology commercialization, and SME cluster support.',
                'logo' => '/assets/Our Partners/MSME_LOGO.png',
                'badge' => 'Ministry Scheme',
                'website' => 'https://msme.gov.in',
                'order' => 4,
            ],
            [
                'name' => 'IIC (Institution\'s Innovation Council)',
                'category' => 'Government & Incubator Networks',
                'description' => 'Ministry of Education (MoE) Innovation Cell initiative driving campus innovation, startup competitions, and IPR generation.',
                'logo' => '/assets/Our Partners/IIC logo.png',
                'badge' => 'MoE Innovation Cell',
                'website' => 'https://mic.gov.in',
                'order' => 5,
            ],
            [
                'name' => 'ISBA',
                'category' => 'Government & Incubator Networks',
                'description' => 'Indian Science and Technology Entrepreneurs Parks and Business Incubators Association connecting Bennett Hatchery with 100+ premier national incubators.',
                'logo' => '/assets/Our Partners/ISBA.jpg',
                'badge' => 'Incubator Network',
                'website' => 'https://isba.in',
                'order' => 6,
            ],
            [
                'name' => 'WASME',
                'category' => 'Government & Incubator Networks',
                'description' => 'World Association for Small and Medium Enterprises providing global trade links, enterprise development frameworks, and international exposure.',
                'logo' => '/assets/Our Partners/wasme.jpg',
                'badge' => 'Global SME Alliance',
                'website' => 'https://wasmeinfo.org',
                'order' => 7,
            ],
            [
                'name' => 'Amazon Web Services (AWS Activate)',
                'category' => 'Cloud & Tech Sponsors',
                'description' => 'Providing up to $100,000 in cloud credits, dedicated 1-on-1 AWS solutions architect support, and infrastructure credits to incubated ventures.',
                'logo' => '/assets/Our Partners/Amazon-AWS.jpg',
                'badge' => 'Tech Sponsor',
                'website' => 'https://aws.amazon.com',
                'order' => 8,
            ],
            [
                'name' => 'MathWorks',
                'category' => 'Cloud & Tech Sponsors',
                'description' => 'Complimentary access to MATLAB & Simulink tools, engineering support, and accelerator credits for deeptech hardware, robotics, and AI startups.',
                'logo' => '/assets/Our Partners/Mathworks.png',
                'badge' => 'Tech Sponsor',
                'website' => 'https://mathworks.com',
                'order' => 9,
            ],
            [
                'name' => 'Notion for Startups',
                'category' => 'Cloud & Tech Sponsors',
                'description' => 'Free Notion Plus workspace access, API credits, and tailored startup templates for product roadmaps, documentation, and founder collaboration.',
                'logo' => '/assets/Our Partners/Notion.jpg',
                'badge' => 'Productivity Partner',
                'website' => 'https://notion.so',
                'order' => 10,
            ],
            [
                'name' => 'NASSCOM',
                'category' => 'Corporate & Advisory',
                'description' => 'Apex body for the Indian technology industry, opening direct mentorship pathways, market access, and ecosystem networking for incubated founders.',
                'logo' => '/assets/Our Partners/nasscom.jpg',
                'badge' => 'Tech Industry Apex',
                'website' => 'https://nasscom.in',
                'order' => 11,
            ],
            [
                'name' => 'Fluid Ventures',
                'category' => 'VC & Angel Networks',
                'description' => 'Direct investment evaluation, syndicate access, and venture capital funding for early-stage B2B, D2C, and consumer tech startups.',
                'logo' => '/assets/Our Partners/Fluid-Venture.jpg',
                'badge' => 'Venture Capital Partner',
                'website' => 'https://fluidventures.in',
                'order' => 12,
            ],
            [
                'name' => 'Soonicorn Ventures',
                'category' => 'VC & Angel Networks',
                'description' => 'Syndicate investor group and hybrid angel network evaluating high-growth tech ventures for seed and pre-Series A funding rounds during Demo Days.',
                'logo' => '/assets/Our Partners/Soonicorn-ventures.jpg',
                'badge' => 'Angel Syndicate',
                'website' => 'https://soonicorn.vc',
                'order' => 13,
            ],
            [
                'name' => 'PayU Money',
                'category' => 'Corporate & Advisory',
                'description' => 'Digital payment gateway integration credits, preferential transaction fee tiers, and fintech advisory for e-commerce and SaaS incubates.',
                'logo' => '/assets/Our Partners/PayU-Money.jpg',
                'badge' => 'FinTech Partner',
                'website' => 'https://payu.in',
                'order' => 14,
            ],
            [
                'name' => 'Paytm',
                'category' => 'Corporate & Advisory',
                'description' => 'Comprehensive merchant solutions, payment infrastructure credits, and fintech advisory supporting consumer transactions at scale.',
                'logo' => '/assets/Our Partners/Paytm-.jpg',
                'badge' => 'FinTech Partner',
                'website' => 'https://paytm.com',
                'order' => 15,
            ],
            [
                'name' => 'Satyaki Legal',
                'category' => 'Corporate & Advisory',
                'description' => 'Dedicated IP, patent drafting, corporate structuring, trademark filings, and shareholder agreement advisory for all student and faculty founders.',
                'logo' => '/assets/Our Partners/Satyaki-Legal.jpg',
                'badge' => 'Legal Partner',
                'website' => 'https://satyakilegal.com',
                'order' => 16,
            ],
            [
                'name' => 'MQDC',
                'category' => 'Corporate & Advisory',
                'description' => 'Corporate innovation partner enabling co-working spaces, real estate innovation pilots, and corporate mentorship collaborations.',
                'logo' => '/assets/Our Partners/MQDC.jpg',
                'badge' => 'Corporate Partner',
                'website' => 'https://mqdc.com',
                'order' => 17,
            ],
            [
                'name' => 'Netedge Technology',
                'category' => 'Cloud & Tech Sponsors',
                'description' => 'Enterprise IT solutions, cloud computing architecture, and software development consultation for growth-stage technology ventures.',
                'logo' => '/assets/Our Partners/netedge-logo.jpg',
                'badge' => 'Technology Partner',
                'website' => 'https://netedgecomputing.com',
                'order' => 18,
            ],
            [
                'name' => 'Bhaskar Foundation',
                'category' => 'Corporate & Advisory',
                'description' => 'Socio-economic enterprise enabler supporting social entrepreneurship, rural technology deployment, and grassroots impact initiatives.',
                'logo' => '/assets/Our Partners/Bhaskar logo.png',
                'badge' => 'Impact Partner',
                'website' => 'https://bhaskarfoundation.org',
                'order' => 19,
            ],
            [
                'name' => 'Mr. Professional',
                'category' => 'Corporate & Advisory',
                'description' => 'Professional accounting, taxation compliance, company incorporation, and financial audit advisory for startup founders.',
                'logo' => '/assets/Our Partners/Mr.-Professional.jpg',
                'badge' => 'Financial Advisory',
                'website' => 'https://mrprofessional.in',
                'order' => 20,
            ],
            [
                'name' => 'RTAF',
                'category' => 'Corporate & Advisory',
                'description' => 'Research and technology advancement foundation fostering industry-academia collaborative innovation and applied research projects.',
                'logo' => '/assets/Our Partners/RTAF.jpg',
                'badge' => 'Research Partner',
                'order' => 21,
            ],
        ];

        foreach ($partners as $partner) {
            \App\Models\Partner::updateOrCreate(['name' => $partner['name']], $partner);
        }

        // 9. Seed Site Contents & Page Banners
        $siteContents = [
            // Welcome Page
            ['key' => 'welcome.hero.badge', 'value' => 'BENNETT HATCHERY FOUNDATION', 'label' => 'Hero Badge Text', 'page' => 'welcome', 'section' => 'hero', 'type' => 'text', 'group' => 'Welcome Page'],
            ['key' => 'welcome.hero.title', 'value' => 'Igniting Student Ventures & DeepTech Innovation', 'label' => 'Hero Main Title', 'page' => 'welcome', 'section' => 'hero', 'type' => 'text', 'group' => 'Welcome Page'],
            ['key' => 'welcome.hero.subtitle', 'value' => 'Bennett Hatchery Foundation bridges academic research, seed capital, and elite mentorship to transform bold student ideas into market-leading companies.', 'label' => 'Hero Subtitle', 'page' => 'welcome', 'section' => 'hero', 'type' => 'textarea', 'group' => 'Welcome Page'],
            ['key' => 'welcome.hero.banner', 'value' => '/spark_banner-1200x441.png', 'label' => 'Hero Background Banner Image', 'page' => 'welcome', 'section' => 'hero', 'type' => 'image', 'group' => 'Welcome Page'],

            // About Page
            ['key' => 'about.banner.badge', 'value' => 'ABOUT BENNETT HATCHERY FOUNDATION', 'label' => 'About Badge Text', 'page' => 'about', 'section' => 'hero', 'type' => 'text', 'group' => 'About Page'],
            ['key' => 'about.banner.title', 'value' => 'Empowering Tomorrow\'s Founders & Innovators', 'label' => 'About Main Title', 'page' => 'about', 'section' => 'hero', 'type' => 'text', 'group' => 'About Page'],
            ['key' => 'about.banner.subtitle', 'value' => 'A premier technology business incubator nurturing research-backed start-ups, IP generation, and venture creation.', 'label' => 'About Subtitle', 'page' => 'about', 'section' => 'hero', 'type' => 'textarea', 'group' => 'About Page'],
            ['key' => 'about.banner.image', 'value' => 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80', 'label' => 'About Hero Banner Image', 'page' => 'about', 'section' => 'hero', 'type' => 'image', 'group' => 'About Page'],

            // Mentors Page
            ['key' => 'mentors.banner.badge', 'value' => 'ADVISORY & ECOSYSTEM', 'label' => 'Mentors Badge Text', 'page' => 'mentors', 'section' => 'hero', 'type' => 'text', 'group' => 'Mentors Page'],
            ['key' => 'mentors.banner.title', 'value' => 'Mentors & Advisors', 'label' => 'Mentors Main Title', 'page' => 'mentors', 'section' => 'hero', 'type' => 'text', 'group' => 'Mentors Page'],
            ['key' => 'mentors.banner.subtitle', 'value' => 'Industry leaders, venture capitalists, technical architects, and experienced founders guiding Bennett Hatchery incubates to scale.', 'label' => 'Mentors Subtitle', 'page' => 'mentors', 'section' => 'hero', 'type' => 'textarea', 'group' => 'Mentors Page'],
            ['key' => 'mentors.banner.image', 'value' => '/assets/Mentors/mentors-banner.jpg', 'label' => 'Mentors Hero Banner Image', 'page' => 'mentors', 'section' => 'hero', 'type' => 'image', 'group' => 'Mentors Page'],

            // HUM Club Page
            ['key' => 'hum_club.banner.badge', 'value' => 'FACULTY INCUBATION & RESEARCH NETWORK', 'label' => 'HUM Club Badge Text', 'page' => 'hum_club', 'section' => 'hero', 'type' => 'text', 'group' => 'HUM Club Page'],
            ['key' => 'hum_club.banner.title', 'value' => 'HUM Club Faculty Mentors', 'label' => 'HUM Club Main Title', 'page' => 'hum_club', 'section' => 'hero', 'type' => 'text', 'group' => 'HUM Club Page'],
            ['key' => 'hum_club.banner.subtitle', 'value' => 'Distinguished faculty researchers, industry practitioners, and academic domain leaders from Bennett University guiding student startups, patent generation, and venture development.', 'label' => 'HUM Club Subtitle', 'page' => 'hum_club', 'section' => 'hero', 'type' => 'textarea', 'group' => 'HUM Club Page'],
            ['key' => 'hum_club.banner.image', 'value' => '/assets/HUM Club/Banner.png', 'label' => 'HUM Club Hero Banner Image', 'page' => 'hum_club', 'section' => 'hero', 'type' => 'image', 'group' => 'HUM Club Page'],

            // Partners Page
            ['key' => 'partners.banner.badge', 'value' => 'CORPORATE & ECOSYSTEM PARTNERS', 'label' => 'Partners Badge Text', 'page' => 'partners', 'section' => 'hero', 'type' => 'text', 'group' => 'Partners Page'],
            ['key' => 'partners.banner.title', 'value' => 'Partners & Collaborators', 'label' => 'Partners Main Title', 'page' => 'partners', 'section' => 'hero', 'type' => 'text', 'group' => 'Partners Page'],
            ['key' => 'partners.banner.subtitle', 'value' => 'Backed by government programs, leading venture capital funds, cloud providers, and corporate innovators to empower early-stage startups.', 'label' => 'Partners Subtitle', 'page' => 'partners', 'section' => 'hero', 'type' => 'textarea', 'group' => 'Partners Page'],
            ['key' => 'partners.banner.image', 'value' => 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80', 'label' => 'Partners Hero Banner Image', 'page' => 'partners', 'section' => 'hero', 'type' => 'image', 'group' => 'Partners Page'],

            // Portfolio Page
            ['key' => 'portfolio.banner.badge', 'value' => 'INCUBATED VENTURES', 'label' => 'Portfolio Badge Text', 'page' => 'portfolio', 'section' => 'hero', 'type' => 'text', 'group' => 'Portfolio Page'],
            ['key' => 'portfolio.banner.title', 'value' => 'Incubated Startups & Alumni', 'label' => 'Portfolio Main Title', 'page' => 'portfolio', 'section' => 'hero', 'type' => 'text', 'group' => 'Portfolio Page'],
            ['key' => 'portfolio.banner.subtitle', 'value' => 'Discover high-impact technology, healthcare, AI, and sustainability startups nurtured by Bennett Hatchery.', 'label' => 'Portfolio Subtitle', 'page' => 'portfolio', 'section' => 'hero', 'type' => 'textarea', 'group' => 'Portfolio Page'],
            ['key' => 'portfolio.banner.image', 'value' => 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80', 'label' => 'Portfolio Banner Image', 'page' => 'portfolio', 'section' => 'hero', 'type' => 'image', 'group' => 'Portfolio Page'],

            // Events Page
            ['key' => 'events.banner.badge', 'value' => 'PROGRAMS & HACKATHONS', 'label' => 'Events Badge Text', 'page' => 'events', 'section' => 'hero', 'type' => 'text', 'group' => 'Events Page'],
            ['key' => 'events.banner.title', 'value' => 'Events & Bootcamps', 'label' => 'Events Main Title', 'page' => 'events', 'section' => 'hero', 'type' => 'text', 'group' => 'Events Page'],
            ['key' => 'events.banner.subtitle', 'value' => 'Connect with founders, investors, and industry experts through bootcamps, demo days, and innovation summits.', 'label' => 'Events Subtitle', 'page' => 'events', 'section' => 'hero', 'type' => 'textarea', 'group' => 'Events Page'],
            ['key' => 'events.banner.image', 'value' => '/Banners/News/BU.png', 'label' => 'Events Hero Banner Image', 'page' => 'events', 'section' => 'hero', 'type' => 'image', 'group' => 'Events Page'],

            // News Page
            ['key' => 'news.banner.badge', 'value' => 'PRESS RELEASES & ECOSYSTEM UPDATES', 'label' => 'News Badge Text', 'page' => 'news', 'section' => 'hero', 'type' => 'text', 'group' => 'News Page'],
            ['key' => 'news.banner.title', 'value' => 'Ecosystem News & Press Coverage', 'label' => 'News Main Title', 'page' => 'news', 'section' => 'hero', 'type' => 'text', 'group' => 'News Page'],
            ['key' => 'news.banner.subtitle', 'value' => 'Read the latest startup milestones, grant victories, corporate MoUs, and national press features from Bennett Hatchery.', 'label' => 'News Subtitle', 'page' => 'news', 'section' => 'hero', 'type' => 'textarea', 'group' => 'News Page'],
            ['key' => 'news.banner.image', 'value' => '/Banners/News/Global.png', 'label' => 'News Hero Banner Image', 'page' => 'news', 'section' => 'hero', 'type' => 'image', 'group' => 'News Page'],

            // Centers Banners
            ['key' => 'sie.banner.title', 'value' => 'School of Innovation & Entrepreneurship (SoIE)', 'label' => 'SIE Title', 'page' => 'sie', 'section' => 'hero', 'type' => 'text', 'group' => 'Centers & Schools'],
            ['key' => 'sie.banner.image', 'value' => '/assets/School/SoIE/Banner.png', 'label' => 'SIE Banner Image', 'page' => 'sie', 'section' => 'hero', 'type' => 'image', 'group' => 'Centers & Schools'],

            ['key' => 'cci.banner.title', 'value' => 'Centre for Creative Industries (CCI)', 'label' => 'CCI Title', 'page' => 'cci', 'section' => 'hero', 'type' => 'text', 'group' => 'Centers & Schools'],
            ['key' => 'cci.banner.image', 'value' => '/assets/Centre/CCI/Banner.png', 'label' => 'CCI Banner Image', 'page' => 'cci', 'section' => 'hero', 'type' => 'image', 'group' => 'Centers & Schools'],

            ['key' => 'cse.banner.title', 'value' => 'Centre for Social Entrepreneurship (CSE)', 'label' => 'CSE Title', 'page' => 'cse', 'section' => 'hero', 'type' => 'text', 'group' => 'Centers & Schools'],
            ['key' => 'cse.banner.image', 'value' => '/assets/Centre/CSE/Banner.png', 'label' => 'CSE Banner Image', 'page' => 'cse', 'section' => 'hero', 'type' => 'image', 'group' => 'Centers & Schools'],

            ['key' => 'aettl.banner.title', 'value' => 'Advanced Entrepreneurship & Tech Transfer Lab (AETTL)', 'label' => 'AETTL Title', 'page' => 'aettl', 'section' => 'hero', 'type' => 'text', 'group' => 'Centers & Schools'],
            ['key' => 'aettl.banner.image', 'value' => '/assets/School/AETTL/Banner.png', 'label' => 'AETTL Banner Image', 'page' => 'aettl', 'section' => 'hero', 'type' => 'image', 'group' => 'Centers & Schools'],

            // Opportunities Banners
            ['key' => 'internal_opportunities.banner.image', 'value' => '/Banners/Opportunities/internal.png', 'label' => 'Internal Opportunities Banner Image', 'page' => 'internal_opportunities', 'section' => 'hero', 'type' => 'image', 'group' => 'Opportunities'],
            ['key' => 'external_opportunities.banner.image', 'value' => '/Banners/Opportunities/external.png', 'label' => 'External Opportunities Banner Image', 'page' => 'external_opportunities', 'section' => 'hero', 'type' => 'image', 'group' => 'Opportunities'],
            ['key' => 'internships.banner.image', 'value' => '/Banners/Opportunities/internships.png', 'label' => 'Internships Banner Image', 'page' => 'internships', 'section' => 'hero', 'type' => 'image', 'group' => 'Opportunities'],
        ];

        foreach ($siteContents as $sc) {
            \App\Models\SiteContent::updateOrCreate(['key' => $sc['key']], $sc);
        }
    }
}

