/* =============================================================================
 * DUMMY DATA — DEMONSTRATION ONLY
 * -----------------------------------------------------------------------------
 * Realistic Indian hospital data used for the HospitalPanel widget on the map.
 * Delete this entire folder ( src/data/dummy/ ) to remove the demo data.
 * The HospitalPanel falls back to an empty state automatically.
 * ===========================================================================*/

// Helper: normalise to match the geojson lookup scheme used in Dashboard.js
const norm = (v) =>
  String(v || '').toLowerCase().replace(/[^a-z0-9]/g, '');

/* -----------------------------------------------------------------------------
 * STATE-LEVEL HOSPITALS
 * --------------------------------------------------------------------------- */
export const dummyHospitalsByState = {
  delhi: [
    { id: 'DL01', name: 'AIIMS New Delhi',                   type: 'Govt',    city: 'New Delhi',     beds: 2478, echs: true,  rating: 4.7, specialty: 'Multi-specialty' },
    { id: 'DL02', name: 'Safdarjung Hospital',               type: 'Govt',    city: 'New Delhi',     beds: 1531, echs: true,  rating: 4.2, specialty: 'Multi-specialty' },
    { id: 'DL03', name: 'Sir Ganga Ram Hospital',            type: 'Trust',   city: 'New Delhi',     beds:  675, echs: true,  rating: 4.5, specialty: 'Multi-specialty' },
    { id: 'DL04', name: 'Max Super Specialty Saket',         type: 'Private', city: 'Saket',         beds:  530, echs: true,  rating: 4.4, specialty: 'Cardiac' },
    { id: 'DL05', name: 'Apollo Hospital Sarita Vihar',      type: 'Private', city: 'New Delhi',     beds:  710, echs: true,  rating: 4.5, specialty: 'Oncology' },
    { id: 'DL06', name: 'Fortis Escorts Heart Institute',    type: 'Private', city: 'Okhla',         beds:  310, echs: true,  rating: 4.4, specialty: 'Cardiac' },
  ],
  maharashtra: [
    { id: 'MH01', name: 'KEM Hospital',                      type: 'Govt',    city: 'Mumbai',        beds: 1800, echs: true,  rating: 4.3, specialty: 'Multi-specialty' },
    { id: 'MH02', name: 'Tata Memorial Hospital',            type: 'Trust',   city: 'Mumbai',        beds:  700, echs: true,  rating: 4.8, specialty: 'Oncology' },
    { id: 'MH03', name: 'Lilavati Hospital',                 type: 'Private', city: 'Mumbai',        beds:  332, echs: true,  rating: 4.4, specialty: 'Multi-specialty' },
    { id: 'MH04', name: 'Ruby Hall Clinic',                  type: 'Private', city: 'Pune',          beds:  750, echs: true,  rating: 4.3, specialty: 'Cardiac' },
    { id: 'MH05', name: 'Sahyadri Super Specialty',          type: 'Private', city: 'Pune',          beds:  450, echs: true,  rating: 4.2, specialty: 'Multi-specialty' },
    { id: 'MH06', name: 'Hinduja Hospital',                  type: 'Trust',   city: 'Mumbai',        beds:  385, echs: true,  rating: 4.5, specialty: 'Multi-specialty' },
  ],
  karnataka: [
    { id: 'KA01', name: 'NIMHANS',                           type: 'Govt',    city: 'Bengaluru',     beds:  970, echs: true,  rating: 4.6, specialty: 'Neuro & Mental Health' },
    { id: 'KA02', name: 'Manipal Hospital',                  type: 'Private', city: 'Bengaluru',     beds:  600, echs: true,  rating: 4.4, specialty: 'Multi-specialty' },
    { id: 'KA03', name: 'Narayana Health City',              type: 'Private', city: 'Bengaluru',     beds: 1500, echs: true,  rating: 4.5, specialty: 'Cardiac' },
    { id: 'KA04', name: 'Apollo Hospitals Bangalore',        type: 'Private', city: 'Bengaluru',     beds:  250, echs: true,  rating: 4.3, specialty: 'Multi-specialty' },
    { id: 'KA05', name: 'Kasturba Medical College',          type: 'Trust',   city: 'Manipal',       beds:  2032,echs: true,  rating: 4.5, specialty: 'Multi-specialty' },
  ],
  tamilnadu: [
    { id: 'TN01', name: 'CMC Vellore',                       type: 'Trust',   city: 'Vellore',       beds: 2632, echs: true,  rating: 4.8, specialty: 'Multi-specialty' },
    { id: 'TN02', name: 'Apollo Hospitals Chennai',          type: 'Private', city: 'Chennai',       beds:  800, echs: true,  rating: 4.6, specialty: 'Multi-specialty' },
    { id: 'TN03', name: 'Stanley Government Hospital',       type: 'Govt',    city: 'Chennai',       beds: 1320, echs: true,  rating: 4.0, specialty: 'Multi-specialty' },
    { id: 'TN04', name: 'Fortis Malar Hospital',             type: 'Private', city: 'Chennai',       beds:  180, echs: true,  rating: 4.2, specialty: 'Cardiac' },
    { id: 'TN05', name: 'MIOT International',                type: 'Private', city: 'Chennai',       beds:  1000,echs: true,  rating: 4.4, specialty: 'Multi-specialty' },
  ],
  westbengal: [
    { id: 'WB01', name: 'SSKM (PG) Hospital',                type: 'Govt',    city: 'Kolkata',       beds: 1750, echs: true,  rating: 4.1, specialty: 'Multi-specialty' },
    { id: 'WB02', name: 'AMRI Hospitals Dhakuria',           type: 'Private', city: 'Kolkata',       beds:  360, echs: true,  rating: 4.3, specialty: 'Multi-specialty' },
    { id: 'WB03', name: 'Ruby General Hospital',             type: 'Private', city: 'Kolkata',       beds:  195, echs: true,  rating: 4.0, specialty: 'Multi-specialty' },
    { id: 'WB04', name: 'CMRI',                              type: 'Private', city: 'Kolkata',       beds:  374, echs: true,  rating: 4.1, specialty: 'Multi-specialty' },
    { id: 'WB05', name: 'Apollo Gleneagles Hospital',        type: 'Private', city: 'Kolkata',       beds:  670, echs: true,  rating: 4.4, specialty: 'Multi-specialty' },
  ],
  uttarpradesh: [
    { id: 'UP01', name: 'KGMU',                              type: 'Govt',    city: 'Lucknow',       beds: 4350, echs: true,  rating: 4.2, specialty: 'Multi-specialty' },
    { id: 'UP02', name: 'SGPGI',                             type: 'Govt',    city: 'Lucknow',       beds: 1100, echs: true,  rating: 4.6, specialty: 'Multi-specialty' },
    { id: 'UP03', name: 'Apollomedics Super Specialty',      type: 'Private', city: 'Lucknow',       beds:  350, echs: true,  rating: 4.3, specialty: 'Multi-specialty' },
    { id: 'UP04', name: 'BHU Sir Sundarlal Hospital',        type: 'Govt',    city: 'Varanasi',      beds: 1600, echs: true,  rating: 4.0, specialty: 'Multi-specialty' },
    { id: 'UP05', name: 'Yashoda Super Specialty',           type: 'Private', city: 'Ghaziabad',     beds:  300, echs: false, rating: 4.1, specialty: 'Multi-specialty' },
  ],
  telangana: [
    { id: 'TG01', name: 'NIMS Hyderabad',                    type: 'Govt',    city: 'Hyderabad',     beds: 1050, echs: true,  rating: 4.4, specialty: 'Multi-specialty' },
    { id: 'TG02', name: 'Apollo Hospitals Jubilee Hills',    type: 'Private', city: 'Hyderabad',     beds:  550, echs: true,  rating: 4.5, specialty: 'Multi-specialty' },
    { id: 'TG03', name: 'KIMS Hospital',                     type: 'Private', city: 'Hyderabad',     beds:  600, echs: true,  rating: 4.3, specialty: 'Cardiac' },
    { id: 'TG04', name: 'Yashoda Hospitals Somajiguda',      type: 'Private', city: 'Hyderabad',     beds:  500, echs: true,  rating: 4.3, specialty: 'Multi-specialty' },
  ],
  kerala: [
    { id: 'KL01', name: 'Sree Chitra Tirunal Institute',     type: 'Govt',    city: 'Thiruvananthapuram', beds: 253, echs: true,  rating: 4.6, specialty: 'Cardiac & Neuro' },
    { id: 'KL02', name: 'Amrita Institute of Medical Sciences', type: 'Trust', city: 'Kochi',        beds: 1300, echs: true,  rating: 4.5, specialty: 'Multi-specialty' },
    { id: 'KL03', name: 'KIMS Hospital',                     type: 'Private', city: 'Thiruvananthapuram', beds: 650, echs: true,  rating: 4.3, specialty: 'Multi-specialty' },
    { id: 'KL04', name: 'Lakeshore Hospital',                type: 'Private', city: 'Kochi',         beds:  300, echs: false, rating: 4.2, specialty: 'Multi-specialty' },
  ],
  gujarat: [
    { id: 'GJ01', name: 'Civil Hospital Ahmedabad',          type: 'Govt',    city: 'Ahmedabad',     beds: 2900, echs: true,  rating: 4.0, specialty: 'Multi-specialty' },
    { id: 'GJ02', name: 'Sterling Hospitals',                type: 'Private', city: 'Ahmedabad',     beds:  175, echs: true,  rating: 4.2, specialty: 'Multi-specialty' },
    { id: 'GJ03', name: 'Zydus Hospitals',                   type: 'Private', city: 'Ahmedabad',     beds:  250, echs: true,  rating: 4.3, specialty: 'Multi-specialty' },
    { id: 'GJ04', name: 'Apollo Hospitals Gandhinagar',      type: 'Private', city: 'Gandhinagar',   beds:  300, echs: true,  rating: 4.2, specialty: 'Multi-specialty' },
  ],
  rajasthan: [
    { id: 'RJ01', name: 'SMS Hospital',                      type: 'Govt',    city: 'Jaipur',        beds: 2400, echs: true,  rating: 4.1, specialty: 'Multi-specialty' },
    { id: 'RJ02', name: 'Fortis Escorts Hospital',           type: 'Private', city: 'Jaipur',        beds:  222, echs: true,  rating: 4.3, specialty: 'Cardiac' },
    { id: 'RJ03', name: 'Manipal Hospital Jaipur',           type: 'Private', city: 'Jaipur',        beds:  225, echs: true,  rating: 4.2, specialty: 'Multi-specialty' },
    { id: 'RJ04', name: 'Eternal Hospital',                  type: 'Private', city: 'Jaipur',        beds:  220, echs: false, rating: 4.1, specialty: 'Cardiac' },
  ],
  punjab: [
    { id: 'PB01', name: 'PGIMER Chandigarh',                 type: 'Govt',    city: 'Chandigarh',    beds: 1948, echs: true,  rating: 4.7, specialty: 'Multi-specialty' },
    { id: 'PB02', name: 'Fortis Hospital Mohali',            type: 'Private', city: 'Mohali',        beds:  355, echs: true,  rating: 4.4, specialty: 'Cardiac' },
    { id: 'PB03', name: 'Christian Medical College Ludhiana',type: 'Trust',   city: 'Ludhiana',      beds:  740, echs: true,  rating: 4.4, specialty: 'Multi-specialty' },
    { id: 'PB04', name: 'DMC Ludhiana',                      type: 'Trust',   city: 'Ludhiana',      beds: 1200, echs: true,  rating: 4.2, specialty: 'Multi-specialty' },
  ],
  haryana: [
    { id: 'HR01', name: 'Medanta — The Medicity',            type: 'Private', city: 'Gurugram',      beds: 1600, echs: true,  rating: 4.6, specialty: 'Multi-specialty' },
    { id: 'HR02', name: 'Fortis Memorial Research Institute',type: 'Private', city: 'Gurugram',      beds:  310, echs: true,  rating: 4.5, specialty: 'Multi-specialty' },
    { id: 'HR03', name: 'PGIMS Rohtak',                      type: 'Govt',    city: 'Rohtak',        beds: 2138, echs: true,  rating: 4.0, specialty: 'Multi-specialty' },
    { id: 'HR04', name: 'Artemis Hospital',                  type: 'Private', city: 'Gurugram',      beds:  400, echs: true,  rating: 4.4, specialty: 'Multi-specialty' },
  ],
  madhyapradesh: [
    { id: 'MP01', name: 'AIIMS Bhopal',                      type: 'Govt',    city: 'Bhopal',        beds:  960, echs: true,  rating: 4.4, specialty: 'Multi-specialty' },
    { id: 'MP02', name: 'Bansal Hospital',                   type: 'Private', city: 'Bhopal',        beds:  280, echs: true,  rating: 4.2, specialty: 'Multi-specialty' },
    { id: 'MP03', name: 'CHL Hospital',                      type: 'Private', city: 'Indore',        beds:  300, echs: true,  rating: 4.1, specialty: 'Multi-specialty' },
  ],
  bihar: [
    { id: 'BR01', name: 'AIIMS Patna',                       type: 'Govt',    city: 'Patna',         beds:  960, echs: true,  rating: 4.3, specialty: 'Multi-specialty' },
    { id: 'BR02', name: 'PMCH Patna',                        type: 'Govt',    city: 'Patna',         beds: 1764, echs: true,  rating: 3.9, specialty: 'Multi-specialty' },
    { id: 'BR03', name: 'Paras HMRI Hospital',               type: 'Private', city: 'Patna',         beds:  350, echs: true,  rating: 4.2, specialty: 'Multi-specialty' },
  ],
};

/* -----------------------------------------------------------------------------
 * DISTRICT-LEVEL HOSPITALS (subset of state lists, plus extras)
 * --------------------------------------------------------------------------- */
export const dummyHospitalsByDistrict = {
  // Delhi
  newdelhi:        ['DL01', 'DL02', 'DL03', 'DL05'],
  southdelhi:      ['DL04'],
  southwestdelhi:  ['DL06'],

  // Maharashtra
  mumbai:          ['MH01', 'MH02', 'MH03', 'MH06'],
  mumbaisuburban:  ['MH03', 'MH06'],
  pune:            ['MH04', 'MH05'],

  // Karnataka
  bengaluruurban:  ['KA01', 'KA02', 'KA03', 'KA04'],
  udupi:           ['KA05'],

  // Tamil Nadu
  chennai:         ['TN02', 'TN03', 'TN04', 'TN05'],
  vellore:         ['TN01'],

  // West Bengal
  kolkata:         ['WB01', 'WB02', 'WB03', 'WB04', 'WB05'],

  // UP
  lucknow:         ['UP01', 'UP02', 'UP03'],
  varanasi:        ['UP04'],
  ghaziabad:       ['UP05'],

  // Telangana
  hyderabad:       ['TG01', 'TG02', 'TG03', 'TG04'],

  // Kerala
  thiruvananthapuram: ['KL01', 'KL03'],
  ernakulam:       ['KL02', 'KL04'],

  // Gujarat
  ahmedabad:       ['GJ01', 'GJ02', 'GJ03'],
  gandhinagar:     ['GJ04'],

  // Rajasthan
  jaipur:          ['RJ01', 'RJ02', 'RJ03', 'RJ04'],

  // Punjab
  sasnagar:        ['PB02'],          // SAS Nagar (Mohali)
  ludhiana:        ['PB03', 'PB04'],
  chandigarh:      ['PB01'],

  // Haryana
  gurugram:        ['HR01', 'HR02', 'HR04'],
  rohtak:          ['HR03'],

  // MP
  bhopal:          ['MP01', 'MP02'],
  indore:          ['MP03'],

  // Bihar
  patna:           ['BR01', 'BR02', 'BR03'],
};

/* -----------------------------------------------------------------------------
 * Lookup helper
 *   level — 'india' | 'state' | 'district'
 *   name  — display name (e.g. 'Maharashtra', 'New Delhi')
 *   returns: { hospitals: [...], total: n, byType: {Govt, Private, Trust}, echsCount }
 * --------------------------------------------------------------------------- */
function flatAll() {
  return Object.values(dummyHospitalsByState).flat();
}

function byIds(ids) {
  const all = flatAll();
  return ids.map((id) => all.find((h) => h.id === id)).filter(Boolean);
}

export function lookupDummyHospitals(level, name) {
  let list = [];
  if (level === 'state') {
    list = dummyHospitalsByState[norm(name)] || [];
  } else if (level === 'district') {
    const ids = dummyHospitalsByDistrict[norm(name)];
    list = ids ? byIds(ids) : [];
  } else {
    list = flatAll();
  }

  const byType = list.reduce((acc, h) => {
    acc[h.type] = (acc[h.type] || 0) + 1;
    return acc;
  }, {});
  const echsCount = list.filter((h) => h.echs).length;
  const beds = list.reduce((s, h) => s + (h.beds || 0), 0);

  return { hospitals: list, total: list.length, byType, echsCount, beds };
}
