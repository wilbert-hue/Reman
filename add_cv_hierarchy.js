/**
 * Add Light Commercial Vehicles / Medium and Heavy Commercial Vehicles
 * as children of "Commercial Vehicle" in By Vehicle Type
 * Commercial Vehicle total stays as parent year data.
 * LCV = 55%, M&HCV = 45% split
 */
const fs = require('fs');

const LCV_SHARE = 0.55;
const MHCV_SHARE = 0.45;

function addCVHierarchy(segTypeData) {
  const cv = segTypeData['Commercial Vehicle'];
  if (!cv || typeof cv !== 'object') return segTypeData;

  // Check if already has children (avoid double-applying)
  const hasChildren = Object.keys(cv).some(k => isNaN(parseFloat(k)));
  if (hasChildren) return segTypeData;

  // Build new CV node: keep year totals at parent level, add children
  const newCV = {};
  for (const [year, val] of Object.entries(cv)) {
    newCV[year] = val; // parent total
  }
  // Add children
  newCV['Light Commercial Vehicles'] = {};
  newCV['Medium and Heavy Commercial Vehicles'] = {};
  for (const [year, val] of Object.entries(cv)) {
    newCV['Light Commercial Vehicles'][year] = Math.round(val * LCV_SHARE * 10) / 10;
    newCV['Medium and Heavy Commercial Vehicles'][year] = Math.round(val * MHCV_SHARE * 10) / 10;
  }

  return { ...segTypeData, 'Commercial Vehicle': newCV };
}

function processFile(path) {
  const data = JSON.parse(fs.readFileSync(path, 'utf8'));
  for (const geo of Object.keys(data)) {
    if (data[geo]['By Vehicle Type']) {
      data[geo]['By Vehicle Type'] = addCVHierarchy(data[geo]['By Vehicle Type']);
    }
  }
  fs.writeFileSync(path, JSON.stringify(data, null, 2));
  console.log(`Updated ${path}`);
}

processFile('./public/data/value.json');
processFile('./public/data/volume.json');

// Verify
const v = JSON.parse(fs.readFileSync('./public/data/value.json', 'utf8'));
const cv = v['North America']['By Vehicle Type']['Commercial Vehicle'];
console.log('NA Commercial Vehicle keys:', Object.keys(cv));
console.log('LCV 2021:', cv['Light Commercial Vehicles']['2021']);
console.log('MHCV 2021:', cv['Medium and Heavy Commercial Vehicles']['2021']);
console.log('Parent 2021:', cv['2021']);
