import type { ServiceCategory, ServiceItem, VehicleType } from '@/types/marketplace'

export const VEHICLE_TYPES: readonly VehicleType[] = ['Bike', 'Scooter', 'Car', 'EV']

export const DEMO_LOCATIONS: readonly string[] = [
  'Bengaluru — Indiranagar',
  'Bengaluru — Koramangala',
  'Mumbai — Bandra West',
  'Delhi NCR — Gurugram',
  'Hyderabad — HITEC City',
  'Pune — Koregaon Park',
]

export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  {
    id: 'emergency-roadside-assistance',
    title: 'Emergency Roadside Assistance',
    shortTitle: 'Roadside SOS',
    description:
      'Urgent on-spot mechanic dispatch, jumpstarts, puncture care, fuel delivery, and vehicle recovery.',
    badge: '9 Services',
    accentTone: 'orange',
  },
  {
    id: 'vehicle-repair-and-maintenance',
    title: 'Vehicle Repair & Maintenance',
    shortTitle: 'Repair & Service',
    description:
      'Mechanical diagnostics, engine and brake repair, AC servicing, wheel alignment, and periodic care.',
    badge: '10 Services',
    accentTone: 'navy',
  },
  {
    id: 'vehicle-cleaning-and-detailing',
    title: 'Vehicle Cleaning & Detailing',
    shortTitle: 'Cleaning & Wash',
    description:
      'Doorstep car and bike washes, foam and waterless cleaning, interior deep care, and full detailing.',
    badge: '9 Services',
    accentTone: 'navy',
  },
  {
    id: 'smart-and-ai-vehicle-services',
    title: 'Smart & AI Vehicle Services',
    shortTitle: 'Smart & AI',
    description:
      'AI-assisted symptom triage, predictive maintenance alerts, pre-purchase inspections, and digital history.',
    badge: '6 Services',
    accentTone: 'emerald',
  },
  {
    id: 'electric-vehicle-services',
    title: 'Electric Vehicle Services',
    shortTitle: 'EV Care',
    description:
      'Specialized high-voltage diagnostics, battery health evaluation, charging help, and EV roadside aid.',
    badge: '4 Services',
    accentTone: 'emerald',
  },
  {
    id: 'vehicle-convenience-services',
    title: 'Vehicle Convenience Services',
    shortTitle: 'Convenience',
    description:
      'Doorstep servicing, pickup & drop, genuine spare parts sourcing, pre-trip checks, and AMC plans.',
    badge: '6 Services',
    accentTone: 'navy',
  },
]

const ALL_VEHICLES: readonly VehicleType[] = ['Bike', 'Scooter', 'Car', 'EV']
const FOUR_WHEEL_AND_EV: readonly VehicleType[] = ['Car', 'EV']
const TWO_WHEELERS: readonly VehicleType[] = ['Bike', 'Scooter']
const ICE_VEHICLES: readonly VehicleType[] = ['Bike', 'Scooter', 'Car']

export const SERVICES_CATALOG: readonly ServiceItem[] = [
  // CATEGORY 1 — EMERGENCY ROADSIDE ASSISTANCE (1–9)
  {
    id: 1,
    slug: 'find-a-nearby-mechanic',
    name: 'Find a Nearby Mechanic',
    categoryId: 'emergency-roadside-assistance',
    shortDescription:
      'Locate verified technicians near your breakdown spot with structured issue intake.',
    fullDescription:
      'Request nearby mechanic discovery matched to your vehicle type and reported symptoms. Prepared for live GPS matching via Google Maps and Firebase dispatch.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'map-pin',
    popular: true,
    integrationDependency: 'maps',
    checklist: [
      'Share vehicle type and breakdown location',
      'Symptom capture for right-tool dispatch',
      'Transparent scope confirmation before repair',
    ],
  },
  {
    id: 2,
    slug: 'emergency-puncture-repair',
    name: 'Emergency Puncture Repair',
    categoryId: 'emergency-roadside-assistance',
    shortDescription:
      'On-spot tubeless or tube tire puncture repair and inflation support wherever you stop.',
    fullDescription:
      'Roadside tire inspection, safe plugging or tube repair, valve check, and calibrated air pressure restoration for bikes, scooters, cars, and EVs.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'disc',
    popular: true,
    integrationDependency: 'maps',
    checklist: [
      'Sidewall & tread safety check',
      'Tubeless plug or tube repair procedure',
      'Tire pressure top-up to OEM spec',
    ],
  },
  {
    id: 3,
    slug: 'vehicle-breakdown-assistance',
    name: 'Vehicle Breakdown Assistance',
    categoryId: 'emergency-roadside-assistance',
    shortDescription:
      'Rapid first-response troubleshooting for unexpected stalls, starting failures, or warning lights.',
    fullDescription:
      'Structured roadside mechanical and electrical assessment to get your vehicle safely moving again or coordinate recovery to a verified workshop.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'alert-triangle',
    popular: true,
    integrationDependency: 'maps',
    checklist: [
      'On-spot starter, ignition & fuse check',
      'Safety hazard & immobilization triage',
      'Workshop escalation option if major repair needed',
    ],
  },
  {
    id: 4,
    slug: 'emergency-fuel-delivery',
    name: 'Emergency Fuel Delivery',
    categoryId: 'emergency-roadside-assistance',
    shortDescription:
      'Safe doorstep or roadside petrol/diesel emergency delivery when your tank runs dry.',
    fullDescription:
      'Certified container fuel delivery to get your two-wheeler or car safely to the nearest fuel station, handled under strict safety protocols.',
    vehicleTypes: ICE_VEHICLES,
    iconKey: 'fuel',
    integrationDependency: 'maps',
    checklist: [
      'Verified fuel grade selection (Petrol / Diesel)',
      'Spill-safe refueling & air-lock check',
      'Restart verification before departure',
    ],
  },
  {
    id: 5,
    slug: 'battery-jumpstart',
    name: 'Battery Jumpstart',
    categoryId: 'emergency-roadside-assistance',
    shortDescription:
      'Surge-protected jumpstart service for drained 12V starter and auxiliary batteries.',
    fullDescription:
      'Controlled jumpstart using voltage-regulated equipment to protect sensitive vehicle ECUs, along with a quick charging-system check.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'zap',
    popular: true,
    integrationDependency: 'maps',
    checklist: [
      'Surge-protected jump pack connection',
      'Alternator / charging voltage spot check',
      'Terminal corrosion visual inspection',
    ],
  },
  {
    id: 6,
    slug: 'battery-replacement',
    name: 'Battery Replacement',
    categoryId: 'emergency-roadside-assistance',
    shortDescription:
      'On-site battery testing and OEM-spec replacement when a battery fails load tests.',
    fullDescription:
      'Complete 12V battery health verification and doorstep or roadside swap with warranty-backed compatible battery options.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'battery-charging',
    checklist: [
      'Cold-cranking & load health check',
      'Safe removal & terminal cleaning',
      'New battery fitment & charging verification',
    ],
  },
  {
    id: 7,
    slug: 'towing-and-vehicle-recovery',
    name: 'Towing and Vehicle Recovery',
    categoryId: 'emergency-roadside-assistance',
    shortDescription:
      'Flatbed or wheel-lift towing and safe vehicle recovery to your preferred service bay.',
    fullDescription:
      'Careful recovery dispatch matched to your vehicle drivetrain (including AWD and EV flatbed requirements) for damage-free transport.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'truck',
    integrationDependency: 'maps',
    checklist: [
      'Drivetrain-safe towing method selection',
      'Pre-tow condition photo log structure',
      'Direct drop-off coordination at destination',
    ],
  },
  {
    id: 8,
    slug: 'emergency-lockout-assistance',
    name: 'Emergency Lockout Assistance',
    categoryId: 'emergency-roadside-assistance',
    shortDescription:
      'Non-destructive vehicle unlock assistance when keys are locked inside or misplaced.',
    fullDescription:
      'Verified ownership-checked lockout support using specialist non-marring tools to regain cabin or seat-storage access safely.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'key-round',
    checklist: [
      'Owner identity & RC verification protocol',
      'Non-destructive door / storage unlock',
      'Lock cylinder & weatherstrip check',
    ],
  },
  {
    id: 9,
    slug: 'accident-assistance-and-recovery',
    name: 'Accident Assistance and Recovery',
    categoryId: 'emergency-roadside-assistance',
    shortDescription:
      'Coordinated post-incident recovery, safety triage, and workshop transport support.',
    fullDescription:
      'End-to-end roadside coordination after a collision, prioritizing occupant safety, structured documentation, and secure recovery transport.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'shield-alert',
    integrationDependency: 'maps',
    checklist: [
      'Immediate recovery dispatch coordination',
      'Structured damage photo checklist',
      'Safe transfer to authorized body/mechanical bay',
    ],
  },

  // CATEGORY 2 — VEHICLE REPAIR AND MAINTENANCE (10–19)
  {
    id: 10,
    slug: 'general-vehicle-repair',
    name: 'General Vehicle Repair',
    categoryId: 'vehicle-repair-and-maintenance',
    shortDescription:
      'All-around mechanical inspection and repair for everyday drivability concerns.',
    fullDescription:
      'Comprehensive troubleshooting for noises, leaks, starting issues, or wear-and-tear components with itemized partner estimates before work starts.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'wrench',
    checklist: [
      'Multi-point mechanical fault inspection',
      'Itemized approval workflow before repair',
      'Post-repair road test checklist',
    ],
  },
  {
    id: 11,
    slug: 'engine-repair',
    name: 'Engine Repair',
    categoryId: 'vehicle-repair-and-maintenance',
    shortDescription:
      'Targeted diagnostics and mechanical repair for misfires, overheating, and oil leaks.',
    fullDescription:
      'Specialized engine bay inspection covering gaskets, timing components, compression, cooling pathways, and fuel/air delivery systems.',
    vehicleTypes: ICE_VEHICLES,
    iconKey: 'cog',
    checklist: [
      'Compression, cooling & leak inspection',
      'Fault-code & sensor correlation review',
      'OEM-grade replacement part sourcing',
    ],
  },
  {
    id: 12,
    slug: 'brake-repair-and-inspection',
    name: 'Brake Repair and Inspection',
    categoryId: 'vehicle-repair-and-maintenance',
    shortDescription:
      'Brake pad/shoe replacement, rotor resurfacing checks, and hydraulic fluid inspection.',
    fullDescription:
      'Safety-critical braking inspection measuring pad thickness, disc runout, caliper movement, and brake fluid moisture levels.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'gauge',
    popular: true,
    checklist: [
      'Front & rear pad/shoe wear measurement',
      'Disc/drum, caliper & line leak check',
      'Brake fluid condition & pedal feel test',
    ],
  },
  {
    id: 13,
    slug: 'clutch-and-gearbox-service',
    name: 'Clutch and Gearbox Service',
    categoryId: 'vehicle-repair-and-maintenance',
    shortDescription:
      'Clutch plate adjustment/replacement and transmission fluid or gear-shift servicing.',
    fullDescription:
      'Restore smooth power delivery by addressing slipping clutches, hard gear shifts, cable/hydraulic actuation, and transmission lubrication.',
    vehicleTypes: ICE_VEHICLES,
    iconKey: 'settings-2',
    checklist: [
      'Clutch bite-point & free-play evaluation',
      'Gear linkage & transmission fluid inspection',
      'Post-service smooth shift verification',
    ],
  },
  {
    id: 14,
    slug: 'ac-repair-and-maintenance',
    name: 'AC Repair and Maintenance',
    categoryId: 'vehicle-repair-and-maintenance',
    shortDescription:
      'Cabin cooling inspection, refrigerant recharge, compressor check, and filter sanitization.',
    fullDescription:
      'Complete climate-control service diagnosing weak cooling, blower noise, evaporator leaks, and cabin air filter blockage.',
    vehicleTypes: FOUR_WHEEL_AND_EV,
    iconKey: 'wind',
    popular: true,
    checklist: [
      'Vent temperature & pressure gauge test',
      'Condenser, hose & compressor leak check',
      'Cabin air filter inspection & AC coil clean',
    ],
  },
  {
    id: 15,
    slug: 'oil-change-and-filter-replacement',
    name: 'Oil Change and Filter Replacement',
    categoryId: 'vehicle-repair-and-maintenance',
    shortDescription:
      'Manufacturer-grade engine oil drain and refill paired with genuine oil filter replacement.',
    fullDescription:
      'Precision lubrication maintenance using OEM-recommended viscosity grades, fresh drain-plug washers, and filter replacement.',
    vehicleTypes: ICE_VEHICLES,
    iconKey: 'droplets',
    popular: true,
    checklist: [
      'OEM-grade engine oil drain & refill',
      'Oil filter replacement & seal check',
      'Coolant & washer fluid top-up check',
    ],
  },
  {
    id: 16,
    slug: 'periodic-vehicle-servicing',
    name: 'Periodic Vehicle Servicing',
    categoryId: 'vehicle-repair-and-maintenance',
    shortDescription:
      'Scheduled mileage-based maintenance covering fluids, filters, brakes, and safety checks.',
    fullDescription:
      'Structured interval servicing aligned to your odometer milestone to keep warranty compliance, fuel efficiency, and reliability high.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'calendar-check',
    popular: true,
    checklist: [
      'Full scheduled filter & fluid checklist',
      'Brake, tire, suspension & battery inspection',
      'Digital service record update',
    ],
  },
  {
    id: 17,
    slug: 'wheel-alignment-and-balancing',
    name: 'Wheel Alignment and Balancing',
    categoryId: 'vehicle-repair-and-maintenance',
    shortDescription:
      'Precision camber, caster, toe alignment and wheel weight balancing for steady steering.',
    fullDescription:
      'Eliminate steering pull, highway vibration, and uneven tire wear using calibrated alignment and spin-balancing equipment.',
    vehicleTypes: FOUR_WHEEL_AND_EV,
    iconKey: 'compass',
    checklist: [
      '4-wheel alignment angle measurement',
      'Dynamic wheel balancing & weight setup',
      'Tire tread wear pattern report',
    ],
  },
  {
    id: 18,
    slug: 'suspension-and-steering-repair',
    name: 'Suspension and Steering Repair',
    categoryId: 'vehicle-repair-and-maintenance',
    shortDescription:
      'Shock absorber, strut, bush, tie-rod, and steering rack inspection and repair.',
    fullDescription:
      'Diagnose clunks, body roll, or imprecise steering through thorough underbody suspension and steering linkage inspection.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'activity',
    checklist: [
      'Shocks, forks/struts & bushing inspection',
      'Steering rack, ball-joint & tie-rod check',
      'Ride stability & noise verification',
    ],
  },
  {
    id: 19,
    slug: 'electrical-and-wiring-repair',
    name: 'Electrical and Wiring Repair',
    categoryId: 'vehicle-repair-and-maintenance',
    shortDescription:
      'Short-circuit tracing, lighting repair, alternator checks, and harness restoration.',
    fullDescription:
      'Methodical electrical troubleshooting across fuses, relays, charging circuits, headlamps, sensors, and wiring harnesses.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'cpu',
    checklist: [
      'Circuit load & continuity diagnostics',
      'Fuse box, relay & grounding inspection',
      'Lighting, horn & accessory function test',
    ],
  },

  // CATEGORY 3 — VEHICLE CLEANING AND DETAILING (20–28)
  {
    id: 20,
    slug: 'doorstep-car-wash',
    name: 'Doorstep Car Wash',
    categoryId: 'vehicle-cleaning-and-detailing',
    shortDescription:
      'Convenient exterior wash, wheel care, and cabin vacuuming right at your parking spot.',
    fullDescription:
      'Self-contained doorstep wash service using pH-neutral shampoos and microfiber mitts to keep paintwork swirl-free.',
    vehicleTypes: FOUR_WHEEL_AND_EV,
    iconKey: 'car',
    popular: true,
    checklist: [
      'Two-bucket / microfiber exterior wash',
      'Wheel arch, alloy & tire dressing',
      'Interior vacuum & glass wipe-down',
    ],
  },
  {
    id: 21,
    slug: 'doorstep-bike-wash',
    name: 'Doorstep Bike Wash',
    categoryId: 'vehicle-cleaning-and-detailing',
    shortDescription:
      'Gentle two-wheeler wash, degreasing, and chain-safe finishing at your doorstep.',
    fullDescription:
      'Detailed cleaning tailored for motorcycles and scooters, protecting exposed electronics, bearings, and matte or gloss finishes.',
    vehicleTypes: [...TWO_WHEELERS, 'EV'],
    iconKey: 'bike',
    checklist: [
      'Electronics-safe gentle rinse & wash',
      'Engine fins & swingarm degreasing',
      'Microfiber dry & trim protectant',
    ],
  },
  {
    id: 22,
    slug: 'interior-deep-cleaning',
    name: 'Interior Deep Cleaning',
    categoryId: 'vehicle-cleaning-and-detailing',
    shortDescription:
      'Thorough cabin extraction, dashboard sanitization, and odor removal treatment.',
    fullDescription:
      'Deep restoration of seats, carpets, headliner, vents, and door panels using fabric-safe cleaners and steam/extraction tools.',
    vehicleTypes: FOUR_WHEEL_AND_EV,
    iconKey: 'sparkles',
    checklist: [
      'High-power vacuum & crevice detailing',
      'Dashboard, console & vent sanitization',
      'Carpet & mat stain agitation',
    ],
  },
  {
    id: 23,
    slug: 'exterior-polishing',
    name: 'Exterior Polishing',
    categoryId: 'vehicle-cleaning-and-detailing',
    shortDescription:
      'Machine paint correction and protective wax/sealant layer for deep gloss.',
    fullDescription:
      'Remove light oxidation and swirl marks with calibrated dual-action polishing followed by UV-protective paint sealing.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'spray-can',
    checklist: [
      'Paint decontamination & clay prep',
      'Single or multi-stage gloss polish',
      'Protective wax / ceramic sealant coat',
    ],
  },
  {
    id: 24,
    slug: 'complete-car-detailing',
    name: 'Complete Car Detailing',
    categoryId: 'vehicle-cleaning-and-detailing',
    shortDescription:
      'Full inside-out showroom restoration combining deep interior care and paint detailing.',
    fullDescription:
      'Our flagship cosmetic package restoring exterior paint clarity, trim richness, wheel barrels, and fresh cabin surfaces.',
    vehicleTypes: FOUR_WHEEL_AND_EV,
    iconKey: 'award',
    checklist: [
      'Full exterior wash, decon & gloss polish',
      'Complete interior deep clean & conditioning',
      'Glass, trim & alloy wheel finishing',
    ],
  },
  {
    id: 25,
    slug: 'seat-and-upholstery-cleaning',
    name: 'Seat and Upholstery Cleaning',
    categoryId: 'vehicle-cleaning-and-detailing',
    shortDescription:
      'Targeted fabric stain extraction and leather seat cleaning with pH-balanced conditioning.',
    fullDescription:
      'Material-specific care for cloth, leatherette, or genuine leather seats to lift grime while keeping stitching and bolsters supple.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'armchair',
    checklist: [
      'Material identification (Fabric / Leather)',
      'Deep foam lift or leather conditioning',
      'Quick-dry moisture extraction',
    ],
  },
  {
    id: 26,
    slug: 'foam-wash',
    name: 'Foam Wash',
    categoryId: 'vehicle-cleaning-and-detailing',
    shortDescription:
      'Thick snow-foam pre-soak that lifts road grit safely before contact washing.',
    fullDescription:
      'High-lubricity snow-foam wash that encapsulates dust and mud to minimize micro-scratches on clearcoats and dark finishes.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'cloud-rain',
    checklist: [
      'Snow-foam pre-wash dwell cycle',
      'Pressure rinse & plush mitt wash',
      'Spot-free blower & towel dry',
    ],
  },
  {
    id: 27,
    slug: 'waterless-car-wash',
    name: 'Waterless Car Wash',
    categoryId: 'vehicle-cleaning-and-detailing',
    shortDescription:
      'Eco-conscious polymer mist cleaning designed for apartments and low-water zones.',
    fullDescription:
      'High-lubricity eco-polymer solution that safely encapsulates light dust without runoff, leaving a slick hydrophobic finish.',
    vehicleTypes: FOUR_WHEEL_AND_EV,
    iconKey: 'leaf',
    checklist: [
      'Zero-runoff polymer encapsulation spray',
      'Fresh-fold microfiber panel wiping',
      'Exterior glass & trim buffing',
    ],
  },
  {
    id: 28,
    slug: 'engine-bay-cleaning',
    name: 'Engine Bay Cleaning',
    categoryId: 'vehicle-cleaning-and-detailing',
    shortDescription:
      'Safe degreasing and non-greasy dressing for engine bay plastics and hoses.',
    fullDescription:
      'Careful masking of sensitive alternators, sensors, and intakes followed by low-moisture degreasing and satin bay dressing.',
    vehicleTypes: FOUR_WHEEL_AND_EV,
    iconKey: 'flame',
    checklist: [
      'Sensitive electrical connector masking',
      'Low-pressure citrus degreasing',
      'Non-sticky satin plastic & hose dressing',
    ],
  },

  // CATEGORY 4 — SMART AND AI VEHICLE SERVICES (29–34)
  {
    id: 29,
    slug: 'ai-vehicle-diagnosis',
    name: 'AI Vehicle Diagnosis',
    categoryId: 'smart-and-ai-vehicle-services',
    shortDescription:
      'Intelligent symptom triage and fault-code explanation architecture powered by Gemini AI.',
    fullDescription:
      'Describe dashboard warnings, sounds, or vibrations to receive structured diagnostic hypotheses and recommended inspection steps. Prepared for Gemini AI integration.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'brain-circuit',
    popular: true,
    integrationDependency: 'gemini',
    checklist: [
      'Structured symptom & OBD code intake',
      'Severity & drive-safety triage framework',
      'Recommended service match before mechanic dispatch',
    ],
  },
  {
    id: 30,
    slug: 'vehicle-health-check',
    name: 'Vehicle Health Check',
    categoryId: 'smart-and-ai-vehicle-services',
    shortDescription:
      'Standardized multi-point digital health scorecard covering safety and wear systems.',
    fullDescription:
      'A clear green/amber/red inspection summary across tires, brakes, fluids, battery, lights, and underbody components.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'heart-pulse',
    integrationDependency: 'firebase',
    checklist: [
      'Multi-system safety & wear inspection',
      'Color-coded digital condition scorecard',
      'Priority-ranked maintenance summary',
    ],
  },
  {
    id: 31,
    slug: 'predictive-maintenance-assistance',
    name: 'Predictive Maintenance Assistance',
    categoryId: 'smart-and-ai-vehicle-services',
    shortDescription:
      'Proactive service reminders based on mileage, driving conditions, and part wear trends.',
    fullDescription:
      'Anticipate upcoming brake, battery, tire, and fluid milestones before wear turns into unexpected downtime.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'radar',
    integrationDependency: 'gemini',
    checklist: [
      'Usage & mileage-driven wear tracking',
      'Early alert structure for critical parts',
      'Seasonal readiness check prompts',
    ],
  },
  {
    id: 32,
    slug: 'vehicle-inspection-before-purchase',
    name: 'Vehicle Inspection Before Purchase',
    categoryId: 'smart-and-ai-vehicle-services',
    shortDescription:
      'Unbiased pre-owned vehicle inspection covering chassis, engine/battery, and road test.',
    fullDescription:
      'Make confident used-vehicle decisions with a documented physical, OBD/diagnostic, and test-drive evaluation before you buy.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'clipboard-check',
    checklist: [
      'Paint thickness & accident-repair indicators',
      'Engine/EV drivetrain & OBD scan check',
      'Road-test & pending-repair summary report',
    ],
  },
  {
    id: 33,
    slug: 'vehicle-service-history',
    name: 'Vehicle Service History',
    categoryId: 'smart-and-ai-vehicle-services',
    shortDescription:
      'Centralized digital maintenance timeline storing inspections, parts, and invoices.',
    fullDescription:
      'Keep a verifiable, portable digital logbook of every service visit and replacement part to maximize resale confidence. Built for Firebase storage.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'history',
    integrationDependency: 'firebase',
    checklist: [
      'Chronological service & odometer log',
      'Parts & inspection record vault',
      'Owner-controlled sharing readiness',
    ],
  },
  {
    id: 34,
    slug: 'ai-powered-maintenance-recommendations',
    name: 'AI-Powered Maintenance Recommendations',
    categoryId: 'smart-and-ai-vehicle-services',
    shortDescription:
      'Tailored care plans combining OEM schedules, vehicle age, and past inspection notes.',
    fullDescription:
      'Receive prioritized maintenance recommendations explaining what needs immediate attention versus what can safely wait for your next interval.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'lightbulb',
    integrationDependency: 'gemini',
    checklist: [
      'OEM interval + inspection data synthesis',
      'Immediate vs. upcoming priority split',
      'Plain-language explanation for every item',
    ],
  },

  // CATEGORY 5 — ELECTRIC VEHICLE SERVICES (35–38)
  {
    id: 35,
    slug: 'ev-breakdown-assistance',
    name: 'EV Breakdown Assistance',
    categoryId: 'electric-vehicle-services',
    shortDescription:
      'EV-trained roadside assistance for low-voltage lockouts, drive faults, and flatbed recovery.',
    fullDescription:
      'Specialized electric vehicle response covering 12V auxiliary system resets, immobilizer issues, and EV-safe flatbed recovery.',
    vehicleTypes: ['EV'],
    iconKey: 'zap',
    integrationDependency: 'maps',
    checklist: [
      'EV-certified technician dispatch',
      '12V auxiliary & contactor safety check',
      'Drivetrain-safe flatbed towing coordination',
    ],
  },
  {
    id: 36,
    slug: 'ev-battery-health-check',
    name: 'EV Battery Health Check',
    categoryId: 'electric-vehicle-services',
    shortDescription:
      'State-of-Health (SoH) diagnostics, cell balance check, and thermal cooling review.',
    fullDescription:
      'Evaluate high-voltage pack degradation, BMS fault history, and battery thermal management health with a clear diagnostic report.',
    vehicleTypes: ['EV'],
    iconKey: 'battery-medium',
    popular: true,
    integrationDependency: 'gemini',
    checklist: [
      'BMS & State-of-Health (SoH) readout',
      'Thermal cooling loop & coolant inspection',
      'Range & charging behavior review',
    ],
  },
  {
    id: 37,
    slug: 'ev-charging-assistance',
    name: 'EV Charging Assistance',
    categoryId: 'electric-vehicle-services',
    shortDescription:
      'Emergency range boost or safe transport to the nearest operational fast charger.',
    fullDescription:
      'When your EV runs critically low on range, request portable emergency charging assistance or recovery to a verified charging hub.',
    vehicleTypes: ['EV'],
    iconKey: 'plug-zap',
    integrationDependency: 'maps',
    checklist: [
      'Connector compatibility verification',
      'Portable boost or charger-hub recovery',
      'Charge-port & onboard charger fault check',
    ],
  },
  {
    id: 38,
    slug: 'ev-maintenance-and-inspection',
    name: 'EV Maintenance and Inspection',
    categoryId: 'electric-vehicle-services',
    shortDescription:
      'Dedicated EV servicing for regenerative brakes, reduction gear oil, cooling, and tires.',
    fullDescription:
      'Purpose-built preventive care for electric cars, scooters, and bikes—focusing on high-torque tire wear, brake fluid, and thermal systems.',
    vehicleTypes: ['EV'],
    iconKey: 'shield-check',
    checklist: [
      'Regenerative brake & caliper slide check',
      'HV harness visual & thermal fluid check',
      'Suspension, tire & cabin filter servicing',
    ],
  },

  // CATEGORY 6 — VEHICLE CONVENIENCE SERVICES (39–44)
  {
    id: 39,
    slug: 'doorstep-vehicle-servicing',
    name: 'Doorstep Vehicle Servicing',
    categoryId: 'vehicle-convenience-services',
    shortDescription:
      'Certified mobile mechanics performing routine servicing right at your home or office.',
    fullDescription:
      'Skip workshop queues with equipped mobile service vans bringing OEM-grade consumables and digital inspection checklists to your driveway.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'home',
    popular: true,
    checklist: [
      'Equipped mobile technician arrival',
      'Clean spill-contained service mat setup',
      'Digital inspection report at handover',
    ],
  },
  {
    id: 40,
    slug: 'vehicle-pickup-and-drop',
    name: 'Vehicle Pickup and Drop',
    categoryId: 'vehicle-convenience-services',
    shortDescription:
      'Insured, verified driver pickup and doorstep return with condition photo logs.',
    fullDescription:
      'Door-to-door workshop logistics handled by background-verified delivery partners with walkaround condition checks at pickup and delivery.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'repeat',
    integrationDependency: 'maps',
    checklist: [
      'Verified partner identity & OTP handover',
      '360-degree pickup & drop condition log',
      'Scheduled return time window',
    ],
  },
  {
    id: 41,
    slug: 'spare-parts-assistance',
    name: 'Spare Parts Assistance',
    categoryId: 'vehicle-convenience-services',
    shortDescription:
      'Guided sourcing of OEM and verified aftermarket spare parts matched to your VIN/model.',
    fullDescription:
      'Avoid counterfeit parts with compatibility-checked OEM and trusted aftermarket component sourcing and doorstep delivery.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'package-search',
    checklist: [
      'Model / VIN part-number compatibility check',
      'OEM vs. OES option transparency',
      'Direct workshop or doorstep delivery',
    ],
  },
  {
    id: 42,
    slug: 'vehicle-accessories-installation',
    name: 'Vehicle Accessories Installation',
    categoryId: 'vehicle-convenience-services',
    shortDescription:
      'Clean, warranty-safe fitment for dashcams, GPS trackers, lights, and riding gear mounts.',
    fullDescription:
      'Professional wire-tucked installation without splicing factory harnesses—covering dashcams, reverse cameras, chargers, and holders.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'sliders-horizontal',
    checklist: [
      'Fuse-tap / non-destructive wiring method',
      'Concealed cable routing & trim refit',
      'Full functional & battery-drain check',
    ],
  },
  {
    id: 43,
    slug: 'pre-trip-vehicle-inspection',
    name: 'Pre-Trip Vehicle Inspection',
    categoryId: 'vehicle-convenience-services',
    shortDescription:
      'Road-trip readiness audit of tires, brakes, battery, fluids, AC, and lights.',
    fullDescription:
      'Travel with peace of mind after a targeted highway-readiness check covering spare tires, wipers, coolant, brakes, and charging ports.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'route',
    checklist: [
      'Tire tread, spare wheel & jack check',
      'Fluids, wipers, lights & horn inspection',
      'Highway safety readiness sign-off',
    ],
  },
  {
    id: 44,
    slug: 'annual-maintenance-packages',
    name: 'Annual Maintenance Packages',
    categoryId: 'vehicle-convenience-services',
    shortDescription:
      'Structured yearly care plans bundling periodic services, washes, and priority roadside aid.',
    fullDescription:
      'Predictable annual vehicle care templates designed for daily commuters and multi-vehicle households—ready for Razorpay subscription billing later.',
    vehicleTypes: ALL_VEHICLES,
    iconKey: 'award',
    integrationDependency: 'razorpay',
    checklist: [
      'Scheduled periodic service coverage',
      'Included inspection & wash credits structure',
      'Priority emergency roadside dispatch tier',
    ],
  },
]
