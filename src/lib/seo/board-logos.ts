/**
 * Verified external board & state education authority logo URLs (Wikimedia Commons / Wikipedia).
 * All URLs are served over HTTPS from upload.wikimedia.org and verified HTTP 200 image/*.
 * Keep CSP img-src in public/_headers synced with https://upload.wikimedia.org.
 */

const WIKI_LOGOS = {
  cbse: 'https://upload.wikimedia.org/wikipedia/en/9/95/CBSE_new_logo.svg',
  cisce: 'https://upload.wikimedia.org/wikipedia/en/a/a6/CISCE_logo.png',
  nios: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Logo_of_National_Institute_of_Open_Schooling.svg',
  ib: 'https://upload.wikimedia.org/wikipedia/commons/8/88/International_Baccalaureate_Logo.svg',
  cambridge: 'https://upload.wikimedia.org/wikipedia/en/6/6e/Cambridge_International_Education_logo.png',
  andhraPradesh: 'https://upload.wikimedia.org/wikipedia/en/b/b1/Boardofintermediateeducationlogo.png',
  arunachalPradesh: 'https://upload.wikimedia.org/wikipedia/en/d/d4/Arunachal_Pradesh_Seal.svg',
  assam: 'https://upload.wikimedia.org/wikipedia/en/e/e1/Assam_higher_secondary_education_council_logo.png',
  bihar: 'https://upload.wikimedia.org/wikipedia/en/c/c3/BSEB_LOGO.svg',
  chhattisgarh: 'https://upload.wikimedia.org/wikipedia/en/4/48/CGBSE_logo.png',
  goa: 'https://upload.wikimedia.org/wikipedia/en/6/67/Goa_Board.jpg',
  gujarat: 'https://upload.wikimedia.org/wikipedia/en/0/03/Gujarat_Secondary_and_Higher_Secondary_Education_Board_logo.png',
  haryana: 'https://upload.wikimedia.org/wikipedia/commons/3/36/Emblem_of_Haryana.svg',
  himachalPradesh: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/HPBOSE_Logo.png',
  jharkhand: 'https://upload.wikimedia.org/wikipedia/commons/b/be/JAC_Ranchi.png',
  karnataka: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/Seal_of_Karnataka.svg',
  kerala: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Government_of_Kerala_Logo.svg',
  madhyaPradesh:
    'https://upload.wikimedia.org/wikipedia/commons/b/b6/%E0%A4%AE%E0%A4%BE%E0%A4%A7%E0%A5%8D%E0%A4%AF%E0%A4%AE%E0%A4%BF%E0%A4%95_%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%BE_%E0%A4%AE%E0%A4%82%E0%A4%A1%E0%A4%B2%2C_%E0%A4%AE%E0%A4%A7%E0%A5%8D%E0%A4%AF_%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A6%E0%A5%87%E0%A4%B6.png',
  maharashtra: 'https://upload.wikimedia.org/wikipedia/en/7/79/MSBSHSE_logo.png',
  manipur: 'https://upload.wikimedia.org/wikipedia/en/3/3e/Manipur_emblem.svg',
  meghalaya: 'https://upload.wikimedia.org/wikipedia/en/d/df/Emblem_of_Meghalaya.svg',
  mizoram: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Seal_of_Mizoram.svg',
  nagaland: 'https://upload.wikimedia.org/wikipedia/en/1/1e/Seal_of_Nagaland.svg',
  odishaBse: 'https://upload.wikimedia.org/wikipedia/en/0/03/Bse.odisha.logo.jpg',
  odishaSeal: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Seal_of_Odisha.svg',
  punjab: 'https://upload.wikimedia.org/wikipedia/en/2/21/Punjab_School_Education_Board_%28logo%29.jpg',
  rajasthan: 'https://upload.wikimedia.org/wikipedia/en/a/a4/BSER-Logo.png',
  sikkim: 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Seal_of_Sikkim.svg',
  tamilNadu: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Seal_of_Tamil_Nadu.svg',
  telangana: 'https://upload.wikimedia.org/wikipedia/en/1/12/TSBIE_Logo.jpg',
  tripura: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/Tripura_Board_of_Secondary_Education.jpg',
  uttarPradesh: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/UPMSP_Logo.png',
  uttarakhand: 'https://upload.wikimedia.org/wikipedia/en/d/dc/Uttarakhand_Board_of_School_Education_Logo.jpg',
  westBengal: 'https://upload.wikimedia.org/wikipedia/en/d/d9/West_Bengal_Board_of_Secondary_Education_Logo.png',
  westBengalHs: 'https://upload.wikimedia.org/wikipedia/en/b/b7/West_Bengal_Council_of_Higher_Secondary_Education_Logo.png',
  jammuKashmir: 'https://upload.wikimedia.org/wikipedia/en/6/6e/JKBOSE_Logo.png',
  indiaEmblem: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg',
  puducherry: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Seal_of_Puducherry.svg',
} as const;

export const BOARD_LOGO_URLS: Record<string, string> = {
  // National & International
  cbse: WIKI_LOGOS.cbse,
  cisce: WIKI_LOGOS.cisce,
  icse: WIKI_LOGOS.cisce,
  isc: WIKI_LOGOS.cisce,
  nios: WIKI_LOGOS.nios,
  ib: WIKI_LOGOS.ib,
  cambridge: WIKI_LOGOS.cambridge,

  // 28 States + profile aliases
  'andhra-pradesh': WIKI_LOGOS.andhraPradesh,
  'arunachal-pradesh': WIKI_LOGOS.arunachalPradesh,
  assam: WIKI_LOGOS.assam,
  bihar: WIKI_LOGOS.bihar,
  chhattisgarh: WIKI_LOGOS.chhattisgarh,
  goa: WIKI_LOGOS.goa,
  gujarat: WIKI_LOGOS.gujarat,
  haryana: WIKI_LOGOS.haryana,
  'himachal-pradesh': WIKI_LOGOS.himachalPradesh,
  jharkhand: WIKI_LOGOS.jharkhand,
  karnataka: WIKI_LOGOS.karnataka,
  kerala: WIKI_LOGOS.kerala,
  'madhya-pradesh': WIKI_LOGOS.madhyaPradesh,
  maharashtra: WIKI_LOGOS.maharashtra,
  manipur: WIKI_LOGOS.manipur,
  meghalaya: WIKI_LOGOS.meghalaya,
  mizoram: WIKI_LOGOS.mizoram,
  nagaland: WIKI_LOGOS.nagaland,
  odisha: WIKI_LOGOS.odishaBse,
  'odisha-bse': WIKI_LOGOS.odishaBse,
  'odisha-chse': WIKI_LOGOS.odishaSeal,
  bse: WIKI_LOGOS.odishaBse,
  chse: WIKI_LOGOS.odishaSeal,
  punjab: WIKI_LOGOS.punjab,
  rajasthan: WIKI_LOGOS.rajasthan,
  sikkim: WIKI_LOGOS.sikkim,
  'tamil-nadu': WIKI_LOGOS.tamilNadu,
  telangana: WIKI_LOGOS.telangana,
  tripura: WIKI_LOGOS.tripura,
  'uttar-pradesh': WIKI_LOGOS.uttarPradesh,
  up: WIKI_LOGOS.uttarPradesh,
  uttarakhand: WIKI_LOGOS.uttarakhand,
  'west-bengal': WIKI_LOGOS.westBengal,
  'west-bengal-hs': WIKI_LOGOS.westBengalHs,

  // 8 Union Territories
  'andaman-nicobar': WIKI_LOGOS.cbse,
  chandigarh: WIKI_LOGOS.cbse,
  dnhdd: WIKI_LOGOS.cbse,
  delhi: WIKI_LOGOS.indiaEmblem,
  'jammu-kashmir': WIKI_LOGOS.jammuKashmir,
  ladakh: WIKI_LOGOS.jammuKashmir,
  lakshadweep: WIKI_LOGOS.cbse,
  puducherry: WIKI_LOGOS.puducherry,
};

export function getBoardLogoUrl(idOrSlug: string): string | null {
  return BOARD_LOGO_URLS[idOrSlug.toLowerCase()] ?? null;
}
