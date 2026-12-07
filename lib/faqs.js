// Visible FAQs, one list per page. Each list is rendered on its page by
// <FAQSection> AND emitted as FAQPage JSON-LD from the same array, and the
// lists are also published in /llms-full.txt.
//
// Writing rules (answer engines quote these word for word):
//   - Answer in the first sentence, then add the detail.
//   - Each answer must make sense on its own, out of context.
//   - Business facts only from lib/site.js and existing site copy. No prices,
//     ratings or promises the business has not confirmed.

import { business, EXPERIENCE, FOUNDING_YEAR, serviceAreas } from './site'

const N = business.name
const PHONE = business.phone.display
const HOURS = `${business.hours.label} (${business.hours.closedLabel.toLowerCase()})`
const towns = serviceAreas.join(', ')
const FURNACE_CC = business.season.furnace
const AC_CC = business.season.ac

export const faqs = {
  home: [
    {
      q: 'What HVAC services does Tom Torrance Heating & Cooling offer in Erie, PA?',
      a: `${N} installs, repairs and maintains furnaces, central air conditioners, ductwork, REME HALO in-duct air purifiers, and tank and tankless water heaters for homes and businesses in Erie and across Erie County, PA.`,
    },
    {
      q: 'Where is Tom Torrance Heating & Cooling located and what areas do you serve?',
      a: `${N} is based at ${business.address.street}, ${business.address.city}, PA ${business.address.zip}, and serves Erie County, including ${towns}.`,
    },
    {
      q: 'What are your hours?',
      a: `${N} is open ${HOURS}. ${business.hours.afterHoursNote}`,
    },
    {
      q: 'Do you offer emergency HVAC service in Erie?',
      a: `Yes. ${N} handles emergency heating, cooling and water heater calls during business hours, ${business.hours.label}. ${business.hours.afterHoursNote} Call ${PHONE}.`,
    },
    {
      q: 'How much does HVAC repair cost in Erie, PA?',
      a: `The cost depends on the problem and the equipment. ${N} offers free estimates and upfront pricing, so you know the price before work begins. Call ${PHONE} to describe the problem and book a visit.`,
    },
    {
      q: 'When should I schedule a furnace or AC tune-up?',
      a: `${N} runs a seasonal Clean & Check for each system: the Furnace Clean & Check from ${FURNACE_CC}, before heating season, and the AC Clean & Check from ${AC_CC}, before the summer heat.`,
    },
    {
      q: 'Why choose Tom Torrance Heating & Cooling?',
      a: `${N} has ${EXPERIENCE} of experience, is family and veteran owned, holds Pennsylvania license ${business.license}, is licensed and insured, and offers free estimates with upfront pricing.`,
    },
  ],

  hvac: [
    {
      q: 'What does an HVAC company do?',
      a: `An HVAC company installs, repairs and maintains heating, ventilation and air conditioning equipment. ${N} covers furnaces, central air conditioners, ductwork and whole-home air purification across Erie County, PA, plus tank and tankless water heaters.`,
    },
    {
      q: 'How often should an HVAC system be serviced?',
      a: `Have each system checked once a year before the season it works hardest: the furnace in the fall and the air conditioner in the spring. ${N}'s Furnace Clean & Check runs ${FURNACE_CC} and the AC Clean & Check runs ${AC_CC}.`,
    },
    {
      q: 'Do you work on both homes and businesses?',
      a: `Yes. ${N} services heating, cooling and water heating equipment for homes and businesses throughout Erie County, PA.`,
    },
    {
      q: 'Do you give free estimates?',
      a: `Yes. ${N} offers free estimates and upfront pricing. Call ${PHONE} or use the request form on the contact page.`,
    },
  ],

  airConditioning: [
    {
      q: 'How do I know my air conditioner needs repair?',
      a: 'Call for AC repair if you notice weak airflow, warm air from the vents, high humidity indoors, loud or unusual noises, or strange odors. Acting quickly reduces wear on the system and usually makes the repair simpler.',
    },
    {
      q: 'What are the most common AC problems?',
      a: 'Common air conditioner problems include refrigerant leaks, dirty or frozen coils, clogged condensate drains, dirty filters, failing motors or compressors, damaged fan blades, tripped breakers, loose electrical connections and faulty thermostats.',
    },
    {
      q: 'When should I replace my air conditioner instead of repairing it?',
      a: 'Consider replacing your AC if it is more than 10 years old, keeps breaking down, cools rooms unevenly, no longer keeps the house cool, or your cooling costs keep rising. A new system also controls humidity better, which improves comfort and indoor air quality.',
    },
    {
      q: 'When is the best time to service my AC in Erie?',
      a: `In the spring, before the first hot spell. ${N}'s AC Clean & Check runs from ${AC_CC}.`,
    },
  ],

  furnace: [
    {
      q: 'How do I know my furnace needs repair?',
      a: `Call for furnace repair if the furnace will not turn on, the house does not get as warm as it should, the pilot light is discolored, air quality gets worse, or the system makes strange noises. ${N} repairs furnaces across Erie County; call ${PHONE}.`,
    },
    {
      q: 'When should I replace my furnace instead of repairing it?',
      a: 'Consider replacing a furnace that is more than 20 to 25 years old, breaks down often, needs a repair costing half the price of a new unit or more, heats rooms unevenly, creates excess dust or soot, makes loud unusual noises, shows rust or cracks, or keeps raising your heating bills.',
    },
    {
      q: 'What should I consider when choosing a new furnace?',
      a: 'Weigh five things: the right size for your home, the fuel source (electricity, natural gas, heating oil or propane), the blower type (variable-speed blowers heat more evenly and efficiently), the efficiency rating (AFUE), and both the installation cost and the cost to run it.',
    },
    {
      q: 'What happens during furnace maintenance?',
      a: 'The technician inspects every component, cleans or changes the filter, cleans the system, lubricates moving parts, tests essential components, checks electrical connections, makes minor adjustments and flags any problem that is hurting performance. Skipped maintenance is one of the most common causes of furnace breakdowns.',
    },
    {
      q: 'When is the best time for a furnace tune-up in Erie?',
      a: `In the fall, before heating season. ${N}'s Furnace Clean & Check runs from ${FURNACE_CC}.`,
    },
  ],

  ductwork: [
    {
      q: 'What are the signs of ductwork problems?',
      a: 'Signs include rooms that heat or cool unevenly, weak airflow, higher energy bills without a change in use, noisy ducts, dusty vents, musty or foul smells, moisture or mold near vents, visible holes or cracks, and allergy flare-ups.',
    },
    {
      q: 'Can leaky or damaged ducts raise my energy bills?',
      a: 'Yes. When ducts leak or are damaged, the heating and cooling system has to work harder to get each room to the set temperature, which raises energy bills and adds wear to the equipment.',
    },
    {
      q: 'How often should ductwork be inspected?',
      a: 'Once a year is the usual recommendation, and the inspection is when to decide whether any repair is needed.',
    },
  ],

  airPurification: [
    {
      q: 'What is a REME HALO air purifier?',
      a: `REME HALO is a whole-home air purifier that is installed inside your ductwork, so it treats the air as your heating and cooling system moves it through the house. It is designed to reduce airborne pollutants such as bacteria, viruses, odors and mold spores. ${N} installs REME HALO units across Erie County.`,
    },
    {
      q: 'What types of air purification are there?',
      a: 'The main types are HEPA filters, which trap particles; activated carbon filters, which capture odors and gases; UV light, which kills bacteria and viruses but does not remove other pollutants; and ionizers, which make particles like dust and pollen drop out of the air.',
    },
    {
      q: 'Can indoor air be more polluted than outdoor air?',
      a: 'Yes. Indoor air is recirculated, so pollutants have nowhere to go. That matters most for people with allergies, asthma or other breathing problems.',
    },
  ],

  waterHeaters: [
    {
      q: 'How long does a water heater last?',
      a: 'A properly installed, well-maintained tank water heater lasts about 10 to 15 years. A tankless water heater can last up to 20 years.',
    },
    {
      q: 'What are the signs a water heater is failing?',
      a: 'Watch for banging or rumbling noises, running out of hot water, swings in water temperature, rusty or odd-smelling water, a sweating tank, lower water pressure, leaks and visible rust.',
    },
    {
      q: 'What temperature should a water heater be set to?',
      a: 'Set the thermostat to 120 degrees Fahrenheit. Also flush the tank at least once a year, insulate exposed pipes in winter, and use the vacation setting when you are away.',
    },
    {
      q: 'Do you service all water heater brands?',
      a: `Yes. ${N}'s technicians work on all makes and models of tank and tankless water heaters, gas and electric.`,
    },
  ],

  waterHeaterInstallation: [
    {
      q: 'Should I choose a tank or a tankless water heater?',
      a: 'A tank water heater costs less up front and is simple to run and maintain. A tankless water heater heats water on demand, uses less energy, takes up less space and lasts longer, but costs more to install. The right choice depends on your household’s hot water use and budget.',
    },
    {
      q: 'What size water heater do I need?',
      a: `It depends on how many people live in the home and how much hot water you use at once. Tank models commonly run from 40 to 80 gallons. ${N} sizes every installation; call ${PHONE} for a free estimate.`,
    },
    {
      q: 'Do you install gas and electric water heaters?',
      a: `Yes. ${N} installs both gas and electric water heaters, tank and tankless, to code.`,
    },
  ],

  waterHeaterRepair: [
    {
      q: 'Why does my water heater have no hot water?',
      a: `Common causes are a failed heating element or thermostat on an electric unit, a pilot or burner problem on a gas unit, a tripped breaker, or a tank too small for the demand. ${N} diagnoses and repairs the cause; call ${PHONE}.`,
    },
    {
      q: 'Is a leaking water heater an emergency?',
      a: 'A leak can damage floors and walls and often means the tank is failing, so have it checked promptly. If the leak is from the tank itself rather than a fitting, replacement is usually the answer.',
    },
    {
      q: 'Should I repair or replace my water heater?',
      a: 'Repair makes sense for a newer unit with a single failed part. Replacement makes sense when a tank is near or past 10 to 15 years, leaks from the tank, has rust, or needs frequent repairs.',
    },
  ],

  tankless: [
    {
      q: 'What are the benefits of a tankless water heater?',
      a: 'A tankless water heater provides hot water on demand without running out, is highly energy efficient, takes up little space, runs quietly, needs little maintenance and can last more than 20 years.',
    },
    {
      q: 'What are the signs a tankless water heater needs repair?',
      a: 'Call for service if there is no hot water, the temperature fluctuates, the unit shuts off by itself, the water tastes or looks unusual, the unit makes loud noises, or water is leaking.',
    },
    {
      q: 'How long does a tankless water heater last?',
      a: 'A properly installed, well-maintained tankless water heater can last up to 20 years or more, longer than a typical tank heater.',
    },
  ],

  traditional: [
    {
      q: 'What sizes do tank water heaters come in?',
      a: 'Residential tank water heaters commonly range from 40 to 80 gallons, in gas and electric models.',
    },
    {
      q: 'Why choose a traditional tank water heater?',
      a: 'Tank water heaters cost less up front, are simple to operate and maintain, and parts are widely available. High-efficiency models with insulated tanks and digital controls lower running costs.',
    },
    {
      q: 'How do I make my tank water heater last longer?',
      a: 'Flush it at least once a year, keep the thermostat at 120 degrees Fahrenheit, have the anode rod checked and replaced when worn, and schedule repairs as soon as problems appear.',
    },
  ],

  serviceAreas: [
    {
      q: 'What areas does Tom Torrance Heating & Cooling serve?',
      a: `${N} serves Erie County, Pennsylvania, including ${towns}.`,
    },
    {
      q: 'Do you serve towns that are not on the list?',
      a: `Possibly. ${N} serves Erie County and surrounding areas, so call ${PHONE} to confirm service at your address.`,
    },
    {
      q: 'Where is Tom Torrance Heating & Cooling based?',
      a: `${N} is based at ${business.address.street}, ${business.address.city}, PA ${business.address.zip}, in southern Erie County.`,
    },
  ],

  about: [
    {
      q: 'Who owns Tom Torrance Heating & Cooling?',
      a: `${N} is a family and veteran owned company run by ${business.owner} and based in ${business.address.city}, PA.`,
    },
    {
      q: 'How long has Tom Torrance Heating & Cooling been in business?',
      a: `${N} has served Erie County since ${FOUNDING_YEAR}, ${EXPERIENCE} of heating, cooling and water heater work.`,
    },
    {
      q: 'Is Tom Torrance Heating & Cooling licensed and insured?',
      a: `Yes. ${N} holds Pennsylvania license ${business.license} and is licensed and insured.`,
    },
  ],

  contact: [
    {
      q: 'How do I schedule service with Tom Torrance Heating & Cooling?',
      a: `Call ${PHONE} during business hours, ${business.hours.label}, or send the request form on this page and the team will get back to you.`,
    },
    {
      q: 'Do you charge extra for evening calls?',
      a: business.hours.afterHoursNote,
    },
    {
      q: 'Are estimates free?',
      a: `Yes. ${N} offers free estimates and upfront pricing, so you know the price before work begins.`,
    },
  ],
}
