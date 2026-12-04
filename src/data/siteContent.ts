export const GENERATED_IMAGES = {
  mansion: '/src/assets/images/hero_ghana_mansion_1796405498163.jpg',
  site: '/src/assets/images/hero_ghana_site_1796405497878.jpg',
  office: '/src/assets/images/hero_ghana_office_1796405498337.jpg',
  engineers: '/src/assets/images/ghana_engineers_blueprints_1796405498885.jpg',
  residential: '/src/assets/images/ghana_residential_home_1796405499949.jpg',
  structural: '/src/assets/images/ghana_structural_works_1796405499802.jpg',
} as const;

export interface HeroSlide {
  id: string;
  headline: string;
  supportingText: string;
  image: string;
  alt: string;
  illustrativeLabel: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    headline: 'Strong Foundations. Lasting Structures.',
    supportingText:
      'Take the next step towards building your dream property with Dansco Building Construction Company Ltd.',
    image: GENERATED_IMAGES.mansion,
    alt: 'Contemporary Ghanaian two-storey residential mansion with stone accents and tropical palms in Accra sunlight',
    illustrativeLabel: 'Illustrative Ghanaian residential architecture — concept showcase',
  },
  {
    id: 'slide-2',
    headline: 'Building Homes. Creating Opportunities.',
    supportingText:
      'Explore residential and commercial construction options tailored to your property development requirements.',
    image: GENERATED_IMAGES.site,
    alt: 'Ghanaian construction workers and site supervisor in safety helmets and high-visibility vests inspecting reinforcement bars in Accra',
    illustrativeLabel: 'Illustrative Ghanaian construction site — concept showcase',
  },
  {
    id: 'slide-3',
    headline: 'Your Dream Building Starts Here.',
    supportingText:
      'From initial building concepts to construction enquiries, connect with DANSCO to discuss your next project.',
    image: GENERATED_IMAGES.office,
    alt: 'Modern Ghanaian commercial office building with concrete frame, shading louvers, and paved forecourt in Accra',
    illustrativeLabel: 'Illustrative Ghanaian commercial office building — concept showcase',
  },
];

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  classification: 'Documented Activity' | 'Proposed Enquiry Category';
  summary: string;
  scopeNotes: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    id: 'residential',
    title: 'Residential Building Construction',
    classification: 'Documented Activity',
    summary:
      'Construction of detached family homes, single-storey residences, and multi-bedroom houses suited to Ghanaian plots and climate.',
    scopeNotes: [
      'Substructure foundations suited to site ground conditions',
      'Sandcrete blockwork and reinforced concrete framing',
      'Roof framing, damp-proofing, and external compound preparation',
    ],
  },
  {
    number: '02',
    id: 'luxury-mansions',
    title: 'Luxury Home and Mansion Construction',
    classification: 'Documented Activity',
    summary:
      'Multi-storey residential builds featuring spacious living areas, balconies, compound landscaping, and architectural detailing.',
    scopeNotes: [
      'Two-storey and multi-level reinforced concrete slabs',
      'Custom facade stonework, glazing, and covered terraces',
      'Coordinated finishing stages from plastering to exterior paving',
    ],
  },
  {
    number: '03',
    id: 'commercial-office',
    title: 'Office and Commercial Building Construction',
    classification: 'Documented Activity',
    summary:
      'Functional office blocks and commercial premises designed for organizations, retail operations, and mixed-use urban plots.',
    scopeNotes: [
      'Multi-bay structural frames and open-plan office floors',
      'Sun-shading facades, access ramps, and forecourt paving',
      'Phased construction coordination aligned with client briefs',
    ],
  },
  {
    number: '04',
    id: 'architectural-enquiries',
    title: 'Architectural Design Enquiries',
    classification: 'Proposed Enquiry Category',
    summary:
      'Initial project consultations to review your plot, room requirements, and architectural concept direction before construction.',
    scopeNotes: [
      'Translating family or commercial space needs into a clear brief',
      'Coordinating pre-construction readiness with qualified designers',
      'Aligning building layout concepts with plot orientation',
    ],
  },
  {
    number: '05',
    id: 'civil-structural',
    title: 'Civil and Structural Works Enquiries',
    classification: 'Proposed Enquiry Category',
    summary:
      'Enquiries covering foundations, concrete columns, beams, retaining walls, and drainage preparation on building sites.',
    scopeNotes: [
      'Site clearing, setting out, and foundation trench excavation',
      'Steel reinforcement placement and concrete casting coordination',
      'Boundary walls, driveways, and storm drainage channels',
    ],
  },
  {
    number: '06',
    id: 'renovation-refurbishment',
    title: 'Renovation and Refurbishment Enquiries',
    classification: 'Proposed Enquiry Category',
    summary:
      'Upgrading existing residential or commercial buildings, adding extensions, or modernizing structural finishes.',
    scopeNotes: [
      'Layout modifications, room additions, and storey extensions',
      'Roof replacement, waterproofing, and facade renewal',
      'Interior remodeling and modern utility upgrades',
    ],
  },
  {
    number: '07',
    id: 'building-finishes',
    title: 'Building Finishes Enquiries',
    classification: 'Proposed Enquiry Category',
    summary:
      'Interior and exterior finishing packages including plastering, tiling, ceilings, painting, doors, and compound paving.',
    scopeNotes: [
      'Wall screeding, POP/gypsum ceilings, and ceramic/porcelain tiling',
      'Weather-resistant exterior coatings for tropical rainfall and sun',
      'Security doors, aluminum windows, and interlocked driveways',
    ],
  },
  {
    number: '08',
    id: 'project-planning',
    title: 'Construction Project Planning',
    classification: 'Proposed Enquiry Category',
    summary:
      'Structured pre-build planning for local and diaspora clients seeking clear milestones, material staging, and scope clarity.',
    scopeNotes: [
      'Stage-by-stage construction sequencing overview',
      'Preliminary requirement gathering for quotation discussions',
      'Communication planning for remote or busy property owners',
    ],
  },
];

export type DesignCategory =
  | 'Single-Storey Houses'
  | 'Two-Storey Houses'
  | 'Luxury Homes'
  | 'Apartments'
  | 'Office Buildings'
  | 'Commercial Properties'
  | 'Exterior Design Concepts'
  | 'Interior Design Inspiration';

export interface BuildingDesignItem {
  id: string;
  title: string;
  category: DesignCategory;
  featuredOnHome?: boolean;
  homeFilterGroup?: 'Single-Storey' | 'Two-Storey' | 'Luxury Mansions' | 'Office & Commercial';
  visualType: 'photo' | 'schematic';
  image?: string;
  imageFocus?: string;
  schematicVariant?: 'apartment' | 'commercial' | 'interior' | 'four-bed';
  alt: string;
  summary: string;
  highlights: string[];
}

export const DESIGN_CATEGORIES: DesignCategory[] = [
  'Single-Storey Houses',
  'Two-Storey Houses',
  'Luxury Homes',
  'Apartments',
  'Office Buildings',
  'Commercial Properties',
  'Exterior Design Concepts',
  'Interior Design Inspiration',
];

export const BUILDING_DESIGNS: BuildingDesignItem[] = [
  {
    id: 'design-3bed-single',
    title: 'Contemporary Three-Bedroom Detached Home',
    category: 'Single-Storey Houses',
    featuredOnHome: true,
    homeFilterGroup: 'Single-Storey',
    visualType: 'photo',
    image: GENERATED_IMAGES.residential,
    alt: 'Illustrative Ghanaian single-storey three-bedroom house with hipped slate roof and stone veranda pillars',
    summary:
      'Practical single-level layout featuring a sheltered entrance porch, cross-ventilated living spaces, and paved compound.',
    highlights: ['Single-level accessibility', 'Hipped tropical roof', 'Paved driveway'],
  },
  {
    id: 'design-4bed-courtyard',
    title: 'Four-Bedroom Family Residence Concept',
    category: 'Single-Storey Houses',
    featuredOnHome: true,
    homeFilterGroup: 'Single-Storey',
    visualType: 'schematic',
    schematicVariant: 'four-bed',
    alt: 'Illustrative architectural floor plan schematic for a four-bedroom Ghanaian family house',
    summary:
      'Spacious single-storey family footprint separating social living and dining zones from private bedroom quarters.',
    highlights: ['Front & rear verandas', 'En-suite primary suite', 'Ventilated kitchen yard'],
  },
  {
    id: 'design-2storey-contemporary',
    title: 'Modern Two-Storey Urban Residence',
    category: 'Two-Storey Houses',
    featuredOnHome: true,
    homeFilterGroup: 'Two-Storey',
    visualType: 'photo',
    image: GENERATED_IMAGES.mansion,
    imageFocus: 'object-left',
    alt: 'Illustrative Ghanaian two-storey residential building with balcony railing and natural stone facade',
    summary:
      'Elevated two-floor living maximizing urban plot space in Accra corridors with upper-floor terraces and natural lighting.',
    highlights: ['Double-level zoning', 'Cantilevered balcony', 'Reinforced frame'],
  },
  {
    id: 'design-luxury-mansion',
    title: 'Executive Ghanaian Luxury Mansion Concept',
    category: 'Luxury Homes',
    featuredOnHome: true,
    homeFilterGroup: 'Luxury Mansions',
    visualType: 'photo',
    image: GENERATED_IMAGES.mansion,
    alt: 'Illustrative luxury two-storey mansion in Accra with stone pillars, glass terrace, and tropical palms',
    summary:
      'Statement multi-storey private residence combining natural stone cladding, wrap-around glass balconies, and manicured grounds.',
    highlights: ['Expansive glass terrace', 'Integrated garage bay', 'Tropical landscaping'],
  },
  {
    id: 'design-apartments-block',
    title: 'Multi-Unit Residential Apartment Block',
    category: 'Apartments',
    visualType: 'schematic',
    schematicVariant: 'apartment',
    alt: 'Illustrative architectural elevation schematic for a multi-unit residential apartment block in Ghana',
    summary:
      'Stacked residential unit layout engineered for urban rental developments with shared stairwell core and ground parking.',
    highlights: ['Repeatable unit bays', 'Central stairwell core', 'Shaded balconies'],
  },
  {
    id: 'design-office-building',
    title: 'Corporate Office Building Concept',
    category: 'Office Buildings',
    featuredOnHome: true,
    homeFilterGroup: 'Office & Commercial',
    visualType: 'photo',
    image: GENERATED_IMAGES.office,
    alt: 'Illustrative four-storey corporate office building in Accra with concrete frame and sun-shading louvers',
    summary:
      'Multi-storey administrative headquarters featuring solar-control vertical louvers, glazed reception frontage, and forecourt parking.',
    highlights: ['Solar louver facade', 'Open-plan floor plates', 'Paved visitor forecourt'],
  },
  {
    id: 'design-commercial-plaza',
    title: 'Mixed-Use Commercial & Retail Frontage',
    category: 'Commercial Properties',
    featuredOnHome: true,
    homeFilterGroup: 'Office & Commercial',
    visualType: 'schematic',
    schematicVariant: 'commercial',
    alt: 'Illustrative architectural schematic of a two-level commercial and retail building',
    summary:
      'Street-facing ground retail bays paired with upper-floor offices or studios suited to high-visibility road corridors.',
    highlights: ['Ground retail bays', 'Upper office suites', 'Customer parking apron'],
  },
  {
    id: 'design-exterior-facade',
    title: 'Tropical Concrete & Stone Exterior Concept',
    category: 'Exterior Design Concepts',
    visualType: 'photo',
    image: GENERATED_IMAGES.residential,
    imageFocus: 'object-center',
    alt: 'Illustrative Ghanaian house exterior combining smooth cream plaster, charcoal window frames, and natural stone columns',
    summary:
      'Durable exterior material palette using natural stone columns, deep roof overhangs, and weather-resistant render.',
    highlights: ['Deep rain overhangs', 'Stone pillar accents', 'Interlocked paving'],
  },
  {
    id: 'design-interior-living',
    title: 'Bright Open-Plan Living & Ceiling Concept',
    category: 'Interior Design Inspiration',
    visualType: 'schematic',
    schematicVariant: 'interior',
    alt: 'Illustrative interior architectural section showing high ceilings, recessed lighting, and cross-ventilation',
    summary:
      'Airy interior spatial concept focused on high ceiling clearance, natural daylighting, and durable porcelain finishes.',
    highlights: ['Recessed ceiling coves', 'Cross-breeze openings', 'Porcelain floor finish'],
  },
];

export interface ConstructionStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  keyActivities: string[];
  image: string;
  alt: string;
  illustrativeNote: string;
}

export const CONSTRUCTION_STAGES: ConstructionStage[] = [
  {
    step: '01',
    title: 'Site Preparation',
    subtitle: 'Clearing, soil check & setting out',
    description:
      'Before any excavation begins, the plot is cleared, boundary beacons are verified, temporary water and storage are arranged, and building corners are accurately pegged out from drawings.',
    keyActivities: [
      'Vegetation clearing and level verification',
      'Setting out building lines with profile boards',
      'Site access and material staging setup',
    ],
    image: GENERATED_IMAGES.engineers,
    alt: 'Ghanaian engineers and site supervisor reviewing architectural plans on site',
    illustrativeNote: 'Educational illustration — typical Ghanaian pre-excavation briefing',
  },
  {
    step: '02',
    title: 'Foundation Construction',
    subtitle: 'Trenches, blinding, footings & sub-base',
    description:
      'Foundation trenches are excavated to stable bearing depth, concrete blinding is poured, reinforcement cages and starter columns are positioned, and foundation concrete is cast.',
    keyActivities: [
      'Trench excavation and hardcore compaction',
      'Reinforced concrete strip or pad footings',
      'Foundation blockwork and damp-proof membrane',
    ],
    image: GENERATED_IMAGES.structural,
    alt: 'Reinforced concrete column bases and foundation blockwork on red Ghanaian laterite soil',
    illustrativeNote: 'Educational illustration — typical substructure foundation stage',
  },
  {
    step: '03',
    title: 'Structural Works',
    subtitle: 'Columns, lintels, beams & suspended slabs',
    description:
      'Vertical steel reinforcement is tied, timber or steel formwork is braced, and concrete columns, ring beams, staircases, and upper-floor decking are cast and cured.',
    keyActivities: [
      'Rebar cutting, bending, and column tying',
      'Formwork shoring and concrete vibration',
      'Curing structural slabs before prop removal',
    ],
    image: GENERATED_IMAGES.site,
    alt: 'Ghanaian builders inspecting steel reinforcement bars and timber formwork on an upper slab',
    illustrativeNote: 'Educational illustration — typical reinforced concrete frame stage',
  },
  {
    step: '04',
    title: 'Blockwork',
    subtitle: 'Sandcrete masonry walls & room partitions',
    description:
      'External perimeter walls and internal room partitions are built using cured sandcrete blocks laid plumb and level with mortar joints and window/door openings framed.',
    keyActivities: [
      '5-inch and 6-inch cured sandcrete block laying',
      'Window sill and lintel beam casting',
      'Plumbing and electrical wall chasing preparation',
    ],
    image: GENERATED_IMAGES.structural,
    alt: 'Ghanaian mason laying neat cement blockwork beside reinforced concrete columns',
    illustrativeNote: 'Educational illustration — typical sandcrete masonry stage',
  },
  {
    step: '05',
    title: 'Roofing',
    subtitle: 'Trusses, fascia, waterproofing & roof cover',
    description:
      'Treated hardwood or light-gauge steel roof trusses are erected over the wall plate, followed by felt/underlay, ridge caps, rainwater gutters, and stone-coated or aluminum roofing sheets.',
    keyActivities: [
      'Treated timber or steel truss assembly',
      'Weatherproofing flashing and gutter installation',
      'Aluzinc or stone-coated roof tile fixing',
    ],
    image: GENERATED_IMAGES.residential,
    alt: 'Completed dark tiled hipped roof on a contemporary Ghanaian house',
    illustrativeNote: 'Educational illustration — typical tropical pitched roof assembly',
  },
  {
    step: '06',
    title: 'Building Finishes',
    subtitle: 'Plastering, MEP first/second fix, tiling & paint',
    description:
      'Electrical conduits and plumbing lines are tested, walls are rendered and screeded, ceilings and tiles are installed, windows and security doors are fitted, and paintwork is completed.',
    keyActivities: [
      'Internal/external cement plastering and screeding',
      'Electrical wiring, sanitary fittings, and tiling',
      'Glazing, doors, ceiling boards, and exterior paint',
    ],
    image: GENERATED_IMAGES.office,
    alt: 'Finished concrete, louver, and glass facade on a modern Ghanaian commercial building',
    illustrativeNote: 'Educational illustration — typical architectural finishing stage',
  },
  {
    step: '07',
    title: 'Completion & Handover',
    subtitle: 'Compound paving, snag inspection & keys',
    description:
      'External paving, drainage covers, gates, and landscaping are finished. A structured walkthrough checks doors, plumbing pressure, electrical circuits, and surface quality before handover.',
    keyActivities: [
      'Compound interlocking pavement and perimeter gate',
      'Joint snagging inspection and testing',
      'Final site clean-up and property handover',
    ],
    image: GENERATED_IMAGES.mansion,
    alt: 'Completed modern Ghanaian mansion with paved driveway and landscaping',
    illustrativeNote: 'Educational illustration — typical completed residential handover',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Residential Architecture'
  | 'Commercial Construction'
  | 'Foundation Works'
  | 'Construction in Progress'
  | 'Structural Works'
  | 'Building Finishes'
  | 'Completed Building Inspiration';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  alt: string;
  caption: string;
  aspectClass: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Residential Architecture',
  'Commercial Construction',
  'Foundation Works',
  'Construction in Progress',
  'Structural Works',
  'Building Finishes',
  'Completed Building Inspiration',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Contemporary Two-Storey Ghanaian Mansion',
    category: 'Residential Architecture',
    image: GENERATED_IMAGES.mansion,
    alt: 'Modern two-storey Ghanaian residential mansion with glass terrace and stone cladding',
    caption: 'Illustrative residential concept showing tropical concrete overhangs and natural stone.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    title: 'Reinforced Rebar & Formwork Inspection',
    category: 'Structural Works',
    image: GENERATED_IMAGES.site,
    alt: 'Ghanaian construction crew inspecting steel reinforcement bars on an elevated slab',
    caption: 'Illustrative site scene highlighting PPE compliance and steel reinforcement checks.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    title: 'Accra Commercial Office Block Concept',
    category: 'Commercial Construction',
    image: GENERATED_IMAGES.office,
    alt: 'Modern Ghanaian commercial office building with solar shading louvers',
    caption: 'Illustrative commercial office facade designed for natural shade and clear access.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-4',
    title: 'Substructure Columns & Sandcrete Masonry',
    category: 'Foundation Works',
    image: GENERATED_IMAGES.structural,
    alt: 'Foundation starter columns and sandcrete block walls on laterite soil in Ghana',
    caption: 'Illustrative foundation and blockwork preparation on Ghanaian laterite ground.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'On-Site Architectural Drawing Review',
    category: 'Construction in Progress',
    image: GENERATED_IMAGES.engineers,
    alt: 'Ghanaian civil engineers and supervisor checking architectural plans on site',
    caption: 'Illustrative engineering coordination meeting on an active concrete frame site.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: 'Single-Storey Three-Bedroom Finish Inspiration',
    category: 'Completed Building Inspiration',
    image: GENERATED_IMAGES.residential,
    alt: 'Finished contemporary Ghanaian single-storey three-bedroom home with paved compound',
    caption: 'Illustrative completed residential finish with hipped roof tiles and interlocked yard.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-7',
    title: 'Exterior Rendering, Louvers & Glazing',
    category: 'Building Finishes',
    image: GENERATED_IMAGES.office,
    alt: 'Detailed view of concrete slab edges, aluminum louvers, and curtain glazing',
    caption: 'Illustrative commercial exterior finishes suited to warm coastal and urban climates.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-8',
    title: 'Veranda Pillars & Compound Paving',
    category: 'Building Finishes',
    image: GENERATED_IMAGES.residential,
    alt: 'Stone veranda columns and interlocked driveway paving on a Ghanaian home',
    caption: 'Illustrative residential entrance detailing combining stone masonry and paving.',
    aspectClass: 'aspect-[16/10]',
  },
];

export interface ResourceArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const CONSTRUCTION_RESOURCES: ResourceArticle[] = [
  {
    id: 'res-1',
    slug: 'plan-building-project-ghana',
    title: 'How to Plan a Building Project in Ghana',
    category: 'Planning',
    readTime: '5 min read',
    summary:
      'Essential steps from verifying land documentation and site access to defining your building brief and engaging professionals.',
    sections: [
      {
        heading: '1. Verify Land Status and Site Conditions',
        paragraphs: [
          'Every sound building project begins with confirmed land ownership documentation, clear site boundaries, and an assessment of access roads, drainage patterns, and soil conditions.',
          'Before committing to a layout, inspect whether the plot lies in a low-lying area, sloped terrain, or firm laterite ground, as these factors shape foundation design.',
        ],
      },
      {
        heading: '2. Define Your Functional Brief Early',
        paragraphs: [
          'Clarify how the property will be used now and over the next decade: number of bedrooms, home office space, parking capacity, compound space, or rental potential.',
          'Documenting must-have spaces before architectural drafting reduces costly mid-construction alterations.',
        ],
      },
      {
        heading: '3. Align Drawings, Approvals, and Phased Execution',
        paragraphs: [
          'Ensure architectural and structural drawings match your intended budget and plot dimensions. Confirm relevant local assembly permitting steps before breaking ground.',
          'Organize your project in clear phases—substructure, superstructure, roofing, and finishes—so procurement and supervision stay structured.',
        ],
      },
    ],
  },
  {
    id: 'res-2',
    slug: 'stages-of-house-construction',
    title: 'Understanding the Stages of House Construction',
    category: 'Construction Process',
    readTime: '6 min read',
    summary:
      'A practical breakdown of how residential structures progress from setting out and substructure to roofing and finishes.',
    sections: [
      {
        heading: 'Substructure: Setting Out to Oversite Concrete',
        paragraphs: [
          'Substructure covers clearing, trench excavation, foundation footings, foundation blockwork, backfilling, hardcore, damp-proof membrane, and the ground floor slab.',
          'Because ground conditions vary across Greater Accra and the Central Region, proper foundation depth and concrete curing are critical.',
        ],
      },
      {
        heading: 'Superstructure: Blockwork, Columns, and Roofing',
        paragraphs: [
          'Above floor slab level, reinforced concrete columns, blockwork walls, lintels, and ring beams form the structural shell. For multi-storey homes, intermediate decking slabs require careful formwork support.',
          'Once the ring beam cures, roof trusses and roofing sheets protect the interior shell from rain ahead of finishing works.',
        ],
      },
      {
        heading: 'MEP First Fix and Architectural Finishes',
        paragraphs: [
          'Conduit piping for electricity and water supply/drainage lines are embedded and pressure-checked prior to plastering, screeding, tiling, ceiling work, and painting.',
        ],
      },
    ],
  },
  {
    id: 'res-3',
    slug: 'factors-affecting-construction-costs',
    title: 'Factors Affecting Construction Costs',
    category: 'Budgeting',
    readTime: '5 min read',
    summary:
      'Key variables that influence residential and commercial building expenditure in Ghana without relying on generic price guesses.',
    sections: [
      {
        heading: 'Site Topography and Foundation Requirements',
        paragraphs: [
          'Sloped, waterlogged, or clay-heavy plots often require deeper foundations, retaining walls, or additional filling compared to level, firm ground.',
        ],
      },
      {
        heading: 'Building Footprint, Height, and Structural Complexity',
        paragraphs: [
          'Single-storey homes generally require less structural steel and formwork than two-storey houses or multi-level offices with wide cantilevers and suspended slabs.',
        ],
      },
      {
        heading: 'Material Specifications and Finish Choices',
        paragraphs: [
          'Choices across roofing profiles, window glazing systems, floor tiles, sanitary ware, and compound paving significantly affect total material outlay. Separating structural shell costs from finishing allowances keeps planning realistic.',
        ],
      },
    ],
  },
  {
    id: 'res-4',
    slug: 'choosing-suitable-house-design',
    title: 'Choosing a Suitable House Design',
    category: 'Architecture',
    readTime: '4 min read',
    summary:
      'How to match plot dimensions, sun orientation, ventilation, and family lifestyle to the right residential layout.',
    sections: [
      {
        heading: 'Design for Ghanaian Sunlight and Airflow',
        paragraphs: [
          'Generous roof overhangs, shaded verandas, and well-placed windows for cross-ventilation keep living rooms comfortable and reduce reliance on daytime cooling.',
        ],
      },
      {
        heading: 'Balance Footprint Against Compound Space',
        paragraphs: [
          'Standard urban plots benefit from thoughtful placement of the building footprint so parking, water storage, waste systems, and outdoor utility areas remain practical.',
        ],
      },
    ],
  },
  {
    id: 'res-5',
    slug: 'building-in-ghana-living-abroad',
    title: 'Building a House in Ghana While Living Abroad',
    category: 'Diaspora Guide',
    readTime: '6 min read',
    summary:
      'Practical governance principles for Ghanaians in the diaspora: written scopes, milestone stages, and independent verification.',
    sections: [
      {
        heading: 'Establish Clear Written Scope Before Sending Funds',
        paragraphs: [
          'Avoid informal verbal agreements. Every phase—from foundation to blockwork or roofing—should have a written scope outlining materials, responsibilities, and expected outputs.',
        ],
      },
      {
        heading: 'Tie Payments to Verified Physical Milestones',
        paragraphs: [
          'Structure project funding around observable site milestones supported by dated progress photographs, videos, and, where appropriate, independent third-party site inspections.',
        ],
      },
    ],
  },
  {
    id: 'res-6',
    slug: 'preparing-construction-budget',
    title: 'Preparing a Construction Budget',
    category: 'Budgeting',
    readTime: '5 min read',
    summary:
      'Structuring phased budgets, contingency allowances, and material vs. workmanship allocations.',
    sections: [
      {
        heading: 'Plan in Distinct Construction Phases',
        paragraphs: [
          'Breaking a build into substructure, walling and frame, roofing, services, and finishes allows you to pace expenditure according to cashflow without leaving structural concrete exposed.',
        ],
      },
      {
        heading: 'Include a Contingency Reserve',
        paragraphs: [
          'Material price movements and unforeseen ground conditions are common in construction. Maintaining a dedicated contingency buffer protects build continuity.',
        ],
      },
    ],
  },
  {
    id: 'res-7',
    slug: 'questions-before-hiring-contractor',
    title: 'Questions to Ask Before Hiring a Construction Company',
    category: 'Due Diligence',
    readTime: '5 min read',
    summary:
      'A checklist of practical questions covering experience, site supervision, material sourcing, and communication.',
    sections: [
      {
        heading: 'Project Scope & Site Supervision',
        paragraphs: [
          'Ask who supervises daily site works, how quality checks on concrete mixing and steel tying are handled, and how progress updates are communicated to the client.',
        ],
      },
      {
        heading: 'Transparency on Materials and Changes',
        paragraphs: [
          'Clarify whether materials are supplied by the contractor or client, how substitutions are approved, and how any design variations are documented prior to execution.',
        ],
      },
    ],
  },
];

export interface FaqItem {
  id: string;
  category: 'Company & Verification' | 'Project Enquiries' | 'Diaspora & Planning' | 'Scope & Pricing';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Company & Verification',
    question: 'What types of construction projects does DANSCO handle?',
    answer:
      'According to its public business directory profile, Dansco Building Construction Company Ltd handles residential houses, luxury mansions, and office buildings. Additional enquiry categories on this website—such as renovations, civil works, and finishes—are proposed enquiry channels subject to direct confirmation with the company.',
  },
  {
    id: 'faq-2',
    category: 'Company & Verification',
    question: 'Where is Dansco Building Construction Company Ltd located?',
    answer:
      'Public directory records list Dansco Building Construction Company Ltd in Madina, Adenta, Accra, Ghana, with previous project areas noted in Accra, Winneba, and Agona Swedru.',
  },
  {
    id: 'faq-3',
    category: 'Company & Verification',
    question: 'Are the photographs and building designs on this website completed DANSCO projects?',
    answer:
      'No. All architectural concepts and construction scenes currently shown in this demonstration are clearly labeled illustrative photographs and design inspiration. Genuine DANSCO project portfolios will only be published once supplied and confirmed by the company owner.',
  },
  {
    id: 'faq-4',
    category: 'Project Enquiries',
    question: 'How can I request a quotation for my building project?',
    answer:
      'Use the Request a Quotation / Building Project Planner page to enter your location, property type, land status, drawing availability, and requirements. You can also call +233 54 711 6026 or message +233 55 261 9507 via WhatsApp.',
  },
  {
    id: 'faq-5',
    category: 'Project Enquiries',
    question: 'Can I enquire if I do not yet have architectural drawings?',
    answer:
      'Yes. In the Project Planner and Quotation form, you can indicate that architectural drawings are not yet available and describe your intended property size and location so your initial enquiry reflects your planning stage.',
  },
  {
    id: 'faq-6',
    category: 'Diaspora & Planning',
    question: 'Can Ghanaians living abroad initiate project enquiries through this site?',
    answer:
      'Yes. The Diaspora Enquiries page lets overseas property owners outline their country of residence, international WhatsApp number, target Ghanaian location, and project brief as a structured enquiry channel.',
  },
  {
    id: 'faq-7',
    category: 'Scope & Pricing',
    question: 'Does the website calculate instant construction prices?',
    answer:
      'No. Building costs in Ghana depend on plot soil conditions, structural specifications, drawing details, and chosen finishes. Rather than displaying unverified automated prices, our planner organizes your project requirements for an informed discussion.',
  },
];
