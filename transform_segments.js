/**
 * Transform NMP market segments to Automotive Parts Remanufacturing segments
 */
const fs = require('fs');

const COMPONENT_TYPES = {
  'Engine Core Components': 0.22,
  'Transmission and Drivetrain Components': 0.18,
  'Rotating Electrical Components': 0.12,
  'Brake and Hydraulic Components': 0.10,
  'Steering Components': 0.08,
  'Suspension Components': 0.08,
  'Fuel Injection Systems': 0.07,
  'Air Management and Turbocharging Components': 0.07,
  'Vehicle Electronic Control Units and Mechatronics': 0.05,
  'Climate Control Components': 0.02,
  'Other Remanufactured Automotive Parts': 0.01
};

const VEHICLE_TYPES = {
  'Passenger Cars': 0.46,
  'Commercial Vehicle': 0.25,
  'Buses and Coaches': 0.11,
  'Two-Wheelers': 0.09,
  'Three-Wheelers': 0.05,
  'Others (Off-Highway Vehicles, Motorsport Vehicles, Defense Vehicles and Emergency Vehicles, etc.)': 0.04
};

const PROPULSION_TYPES = {
  'ICE Vehicles': 0.68,
  'Hybrid Vehicles': 0.20,
  'Electric Vehicles': 0.12
};

const SALES_CHANNELS = {
  'OEM': 0.40,
  'Aftermarket': 0.60
};

const CUSTOMER_TYPES = {
  'Individual Vehicle Owners': 0.22,
  'Independent Repair Workshops': 0.30,
  'Authorized Service Centers': 0.20,
  'Fleet Operators': 0.18,
  'Insurance and Collision Repair Networks': 0.10
};

function getYearlyTotal(segmentData) {
  const totals = {};
  for (const [subSeg, yearData] of Object.entries(segmentData)) {
    if (typeof yearData === 'object' && yearData !== null) {
      for (const [year, val] of Object.entries(yearData)) {
        if (!isNaN(parseFloat(year)) && typeof val === 'number') {
          totals[year] = (totals[year] || 0) + val;
        }
      }
    }
  }
  return totals;
}

function distributeYearly(totals, distribution) {
  const result = {};
  for (const [segName, fraction] of Object.entries(distribution)) {
    result[segName] = {};
    for (const [year, total] of Object.entries(totals)) {
      result[segName][year] = Math.round(total * fraction * 10) / 10;
    }
  }
  return result;
}

function transformGeoData(geoData) {
  const result = {};

  // By Type → By Component Type
  if (geoData['By Type']) {
    const totals = getYearlyTotal(geoData['By Type']);
    result['By Component Type'] = distributeYearly(totals, COMPONENT_TYPES);
  }

  // By Organ Type → By Vehicle Type
  if (geoData['By Organ Type']) {
    const totals = getYearlyTotal(geoData['By Organ Type']);
    result['By Vehicle Type'] = distributeYearly(totals, VEHICLE_TYPES);
  }

  // Application / Use Case → By Propulsion Type
  if (geoData['Application / Use Case']) {
    const totals = getYearlyTotal(geoData['Application / Use Case']);
    result['By Propulsion Type'] = distributeYearly(totals, PROPULSION_TYPES);
  }

  // By End User → By Sales Channel + By Customer Type
  if (geoData['By End User']) {
    const totals = getYearlyTotal(geoData['By End User']);
    result['By Sales Channel'] = distributeYearly(totals, SALES_CHANNELS);
    result['By Customer Type'] = distributeYearly(totals, CUSTOMER_TYPES);
  }

  // Keep By Country as-is
  if (geoData['By Country']) {
    result['By Country'] = geoData['By Country'];
  }

  return result;
}

// Transform value.json
console.log('Transforming value.json...');
const valueData = JSON.parse(fs.readFileSync('./public/data/value.json', 'utf8'));
const newValueData = {};
for (const [geo, geoData] of Object.entries(valueData)) {
  newValueData[geo] = transformGeoData(geoData);
}
fs.writeFileSync('./public/data/value.json', JSON.stringify(newValueData, null, 2));
console.log('  Done - geographies:', Object.keys(newValueData).length);

// Transform volume.json
console.log('Transforming volume.json...');
const volumeData = JSON.parse(fs.readFileSync('./public/data/volume.json', 'utf8'));
const newVolumeData = {};
for (const [geo, geoData] of Object.entries(volumeData)) {
  newVolumeData[geo] = transformGeoData(geoData);
}
fs.writeFileSync('./public/data/volume.json', JSON.stringify(newVolumeData, null, 2));
console.log('  Done - geographies:', Object.keys(newVolumeData).length);

// Transform segmentation_analysis.json
console.log('Transforming segmentation_analysis.json...');
const segData = JSON.parse(fs.readFileSync('./public/data/segmentation_analysis.json', 'utf8'));
const newSegData = {};
for (const [geo, geoData] of Object.entries(segData)) {
  newSegData[geo] = {
    'By Component Type': Object.fromEntries(Object.keys(COMPONENT_TYPES).map(k => [k, {}])),
    'By Vehicle Type': Object.fromEntries(Object.keys(VEHICLE_TYPES).map(k => [k, {}])),
    'By Propulsion Type': Object.fromEntries(Object.keys(PROPULSION_TYPES).map(k => [k, {}])),
    'By Sales Channel': Object.fromEntries(Object.keys(SALES_CHANNELS).map(k => [k, {}])),
    'By Customer Type': Object.fromEntries(Object.keys(CUSTOMER_TYPES).map(k => [k, {}]))
  };
  if (geoData['By Region']) {
    newSegData[geo]['By Region'] = geoData['By Region'];
  }
}
fs.writeFileSync('./public/data/segmentation_analysis.json', JSON.stringify(newSegData, null, 2));
console.log('  Done');

// Verify
const v = JSON.parse(fs.readFileSync('./public/data/value.json', 'utf8'));
console.log('\nVerification - North America segment types:', Object.keys(v['North America']));
console.log('By Component Type sub-segs:', Object.keys(v['North America']['By Component Type']));
console.log('By Vehicle Type sub-segs:', Object.keys(v['North America']['By Vehicle Type']));
console.log('By Propulsion Type sub-segs:', Object.keys(v['North America']['By Propulsion Type']));
console.log('By Sales Channel sub-segs:', Object.keys(v['North America']['By Sales Channel']));
console.log('By Customer Type sub-segs:', Object.keys(v['North America']['By Customer Type']));
