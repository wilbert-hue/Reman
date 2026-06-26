'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface CustomerData {
  // Customer Information
  sNo: number
  customerPlantOrganizationName: string
  parentGroupHoldingCompany: string
  country: string
  cityIndustrialCluster: string
  endUseIndustry: string
  vehicleSegmentServed: string
  // Product/Component Information
  primaryComponentType: string
  propulsionTypeFocus: string
  salesChannelType: string
  remanCapacityUnitsPerYear: string
  // Contact Details
  keyContactPerson: string
  designation: string
  emailAddress: string
  phoneNumber: string
  linkedInProfile: string
  websiteUrl: string
  // Needs & Pain Points
  primaryNeedFocus: string
  keyProductNeeds: string
  keyServiceNeeds: string
  // Purchasing Behaviour (for Proposition 3)
  decisionMakers: string
  currentSupplierSetup: string
  currentProcurementModel: string
  // Opportunity & Project Status (for Proposition 3)
  priorityLevel: string
  expectedOpportunitySize: string
  plannedProjects: string
  // CMI Insights (for Proposition 3)
  customerBenchmarkingSummary: string
}

const sampleCustomerData: CustomerData[] = [
  {
    sNo: 1,
    customerPlantOrganizationName: 'LKQ Corporation – Remanufacturing Division',
    parentGroupHoldingCompany: 'LKQ Corporation',
    country: 'United States',
    cityIndustrialCluster: 'Nashville, TN – Automotive Aftermarket Hub',
    endUseIndustry: 'Automotive Parts Remanufacturing',
    vehicleSegmentServed: 'Passenger Cars, Light Commercial Vehicles',
    primaryComponentType: 'Engine Core Components, Transmission and Drivetrain Components',
    propulsionTypeFocus: 'ICE Vehicles',
    salesChannelType: 'Aftermarket',
    remanCapacityUnitsPerYear: '1.2M units/year',
    keyContactPerson: 'Mark Patterson',
    designation: 'VP – Remanufacturing Operations',
    emailAddress: 'm.patterson@lkqcorp.com',
    phoneNumber: '+1 615-234-5678',
    linkedInProfile: 'linkedin.com/in/markpatterson-lkq',
    websiteUrl: 'www.lkqcorp.com',
    primaryNeedFocus: 'Products',
    keyProductNeeds: 'Engine cores, transmission cores, remanufactured alternators, starters',
    keyServiceNeeds: 'Core return logistics, quality certification, OEM compatibility testing',
    decisionMakers: 'VP Operations, Chief Procurement Officer, Plant Manager',
    currentSupplierSetup: 'Multi-vendor / OEM core suppliers',
    currentProcurementModel: 'Mixed (in-house + outsourced)',
    priorityLevel: 'High',
    expectedOpportunitySize: 'Large ($5M+)',
    plannedProjects: 'EV component reman pilot, Capacity expansion – Southeast US',
    customerBenchmarkingSummary: 'Tier-1 remanufacturer – Strategic account, high volume'
  },
  {
    sNo: 2,
    customerPlantOrganizationName: 'Mahindra MSTC Recycling Pvt. Ltd.',
    parentGroupHoldingCompany: 'Mahindra Group',
    country: 'India',
    cityIndustrialCluster: 'Pune Automotive Cluster',
    endUseIndustry: 'Automotive Parts Remanufacturing',
    vehicleSegmentServed: 'Passenger Cars, Three-Wheelers, Two-Wheelers',
    primaryComponentType: 'Rotating Electrical Components, Fuel Injection Systems',
    propulsionTypeFocus: 'ICE Vehicles, Hybrid Vehicles',
    salesChannelType: 'OEM, Aftermarket',
    remanCapacityUnitsPerYear: '350K units/year',
    keyContactPerson: 'Suresh Rajagopalan',
    designation: 'Head – Circular Economy & Remanufacturing',
    emailAddress: 's.rajagopalan@mahindra.com',
    phoneNumber: '+91 20-4567-8901',
    linkedInProfile: 'linkedin.com/in/sureshrajagopalan-mahindra',
    websiteUrl: 'www.mahindra.com',
    primaryNeedFocus: 'Both',
    keyProductNeeds: 'Alternators, starters, fuel injectors, diesel pump units',
    keyServiceNeeds: 'End-of-life vehicle dismantling, core collection, remanufacturing audit',
    decisionMakers: 'Business Head, Technical Director, Procurement Manager',
    currentSupplierSetup: 'OEM partnerships + authorized remanufacturers',
    currentProcurementModel: 'In-house with OEM tie-ups',
    priorityLevel: 'High',
    expectedOpportunitySize: 'Large (₹8Cr+)',
    plannedProjects: 'ELV regulation compliance, Hybrid component reman program',
    customerBenchmarkingSummary: 'Growing reman program – OEM-backed, policy-driven expansion'
  },
  {
    sNo: 3,
    customerPlantOrganizationName: 'Bosch Remanufacturing – Europe',
    parentGroupHoldingCompany: 'Robert Bosch GmbH',
    country: 'Germany',
    cityIndustrialCluster: 'Stuttgart Automotive Hub',
    endUseIndustry: 'Automotive Parts Remanufacturing',
    vehicleSegmentServed: 'Passenger Cars, Commercial Vehicles',
    primaryComponentType: 'Vehicle Electronic Control Units and Mechatronics, Air Management and Turbocharging Components',
    propulsionTypeFocus: 'ICE Vehicles, Hybrid Vehicles, Electric Vehicles',
    salesChannelType: 'OEM, Aftermarket',
    remanCapacityUnitsPerYear: '5M units/year',
    keyContactPerson: 'Hans-Jürgen Weber',
    designation: 'Director – Aftermarket & Remanufacturing EMEA',
    emailAddress: 'h.weber@bosch.com',
    phoneNumber: '+49 711-800-5432',
    linkedInProfile: 'linkedin.com/in/hjweber-bosch',
    websiteUrl: 'www.bosch-reman.com',
    primaryNeedFocus: 'Products',
    keyProductNeeds: 'ECUs, turbochargers, diesel injectors, ABS modules, EV power electronics',
    keyServiceNeeds: 'Exchange program management, warranty support, technical training',
    decisionMakers: 'VP Aftermarket, Regional Sales Director, R&D Head',
    currentSupplierSetup: 'OEM-authorized remanufacturing network',
    currentProcurementModel: 'Centralized OEM-managed',
    priorityLevel: 'High',
    expectedOpportunitySize: 'Large (€20M+)',
    plannedProjects: 'EV e-motor reman launch, EURO 7 compliance components',
    customerBenchmarkingSummary: 'Global leader – OEM benchmark account, EV reman pioneer'
  },
  {
    sNo: 4,
    customerPlantOrganizationName: 'TruckPro LLC – Fleet Services',
    parentGroupHoldingCompany: 'The Tempur-Pedic (Private)',
    country: 'United States',
    cityIndustrialCluster: 'Memphis, TN – Logistics Corridor',
    endUseIndustry: 'Commercial Vehicle Fleet Maintenance',
    vehicleSegmentServed: 'Medium and Heavy Commercial Vehicles, Buses and Coaches',
    primaryComponentType: 'Brake and Hydraulic Components, Steering Components, Suspension Components',
    propulsionTypeFocus: 'ICE Vehicles',
    salesChannelType: 'Aftermarket',
    remanCapacityUnitsPerYear: '200K units/year (procurement)',
    keyContactPerson: 'David Crenshaw',
    designation: 'Director – Fleet Parts Procurement',
    emailAddress: 'd.crenshaw@truckpro.com',
    phoneNumber: '+1 901-345-6789',
    linkedInProfile: 'linkedin.com/in/davidcrenshaw-truckpro',
    websiteUrl: 'www.truckpro.com',
    primaryNeedFocus: 'Services',
    keyProductNeeds: 'Remanufactured brake calipers, power steering pumps, suspension arms',
    keyServiceNeeds: 'Fleet maintenance contracts, on-site service, rapid delivery',
    decisionMakers: 'Fleet Manager, Parts Director, Operations VP',
    currentSupplierSetup: 'Multi-vendor aftermarket distributors',
    currentProcurementModel: 'Outsourced – catalog-based',
    priorityLevel: 'Medium',
    expectedOpportunitySize: 'Medium ($1–3M)',
    plannedProjects: 'Fleet electrification study, Supplier consolidation',
    customerBenchmarkingSummary: 'Fleet operator – High repeat volume, price-sensitive'
  },
  {
    sNo: 5,
    customerPlantOrganizationName: 'Guangzhou DAQI Auto Parts Co. Ltd.',
    parentGroupHoldingCompany: 'Independent',
    country: 'China',
    cityIndustrialCluster: 'Guangzhou – Pearl River Delta Auto Zone',
    endUseIndustry: 'Automotive Parts Remanufacturing',
    vehicleSegmentServed: 'Passenger Cars, Two-Wheelers, Three-Wheelers',
    primaryComponentType: 'Climate Control Components, Rotating Electrical Components',
    propulsionTypeFocus: 'ICE Vehicles, Electric Vehicles',
    salesChannelType: 'Aftermarket',
    remanCapacityUnitsPerYear: '600K units/year',
    keyContactPerson: 'Li Wei',
    designation: 'General Manager',
    emailAddress: 'liwei@daqiparts.cn',
    phoneNumber: '+86 20-8876-5432',
    linkedInProfile: 'linkedin.com/in/liwei-daqi',
    websiteUrl: 'www.daqiparts.cn',
    primaryNeedFocus: 'Both',
    keyProductNeeds: 'AC compressors, alternators, starters, EV motors',
    keyServiceNeeds: 'Core sourcing, export certification, technical partnership',
    decisionMakers: 'GM, Sales Manager, Technical Head',
    currentSupplierSetup: 'In-house + domestic core suppliers',
    currentProcurementModel: 'In-house with export focus',
    priorityLevel: 'Medium',
    expectedOpportunitySize: 'Large (¥15M+)',
    plannedProjects: 'NEV (New Energy Vehicle) reman expansion, Export market entry',
    customerBenchmarkingSummary: 'Emerging EV reman player – High growth potential'
  },
  {
    sNo: 6,
    customerPlantOrganizationName: 'ZF Aftermarket GmbH – Reman Division',
    parentGroupHoldingCompany: 'ZF Friedrichshafen AG',
    country: 'Germany',
    cityIndustrialCluster: 'Friedrichshafen – Drive Technology Hub',
    endUseIndustry: 'Automotive Parts Remanufacturing',
    vehicleSegmentServed: 'Passenger Cars, Commercial Vehicles, Buses and Coaches',
    primaryComponentType: 'Transmission and Drivetrain Components, Steering Components',
    propulsionTypeFocus: 'ICE Vehicles, Hybrid Vehicles, Electric Vehicles',
    salesChannelType: 'OEM, Aftermarket',
    remanCapacityUnitsPerYear: '3M units/year',
    keyContactPerson: 'Michael Hartmann',
    designation: 'Head – Remanufacturing & Circular Economy',
    emailAddress: 'm.hartmann@zf.com',
    phoneNumber: '+49 7541-77-5678',
    linkedInProfile: 'linkedin.com/in/michaelhartmann-zf',
    websiteUrl: 'www.zf.com/aftermarket',
    primaryNeedFocus: 'Products',
    keyProductNeeds: 'Automatic transmissions, electric drive units, power steering systems',
    keyServiceNeeds: 'Technical training, warranty programs, exchange logistics',
    decisionMakers: 'Division President, Chief Technology Officer, Sales Director',
    currentSupplierSetup: 'OEM internal reman + certified partner network',
    currentProcurementModel: 'Centralized – OEM-managed',
    priorityLevel: 'High',
    expectedOpportunitySize: 'Large (€15M+)',
    plannedProjects: '8-speed EV gearbox reman, Commercial vehicle electrification reman',
    customerBenchmarkingSummary: 'Tier-1 supplier reman arm – Global strategic partner'
  },
  {
    sNo: 7,
    customerPlantOrganizationName: 'O\'Reilly Auto Parts – Reman Procurement',
    parentGroupHoldingCompany: 'O\'Reilly Automotive Inc.',
    country: 'United States',
    cityIndustrialCluster: 'Springfield, MO – Retail Auto Parts Hub',
    endUseIndustry: 'Automotive Aftermarket Retail',
    vehicleSegmentServed: 'Passenger Cars, Light Commercial Vehicles',
    primaryComponentType: 'Brake and Hydraulic Components, Engine Core Components, Rotating Electrical Components',
    propulsionTypeFocus: 'ICE Vehicles, Hybrid Vehicles',
    salesChannelType: 'Aftermarket',
    remanCapacityUnitsPerYear: '10M units/year (retail distribution)',
    keyContactPerson: 'Jennifer Mills',
    designation: 'Category Manager – Remanufactured Parts',
    emailAddress: 'j.mills@oreillyauto.com',
    phoneNumber: '+1 417-862-3333',
    linkedInProfile: 'linkedin.com/in/jennifermills-oreilly',
    websiteUrl: 'www.oreillyauto.com',
    primaryNeedFocus: 'Products',
    keyProductNeeds: 'Reman calipers, alternators, starters, power steering pumps, water pumps',
    keyServiceNeeds: 'Core deposit management, private label sourcing, SKU rationalization',
    decisionMakers: 'Category Manager, VP Merchandising, Chief Buying Officer',
    currentSupplierSetup: 'Multi-vendor reman suppliers (domestic + import)',
    currentProcurementModel: 'Centralized buying – catalog-based',
    priorityLevel: 'High',
    expectedOpportunitySize: 'Large ($25M+)',
    plannedProjects: 'Hybrid/EV parts expansion, Private label remanufacturing',
    customerBenchmarkingSummary: 'Top-3 aftermarket retailer – High volume, national reach'
  }
]

interface PrepositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Preposition({ title, isOpen, onToggle, children }: PrepositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openPreposition, setOpenPreposition] = useState<number | null>(1)

  const togglePreposition = (num: number) => {
    setOpenPreposition(openPreposition === num ? null : num)
  }

  // Proposition 1 – Customer Information + Contact Details
  const renderProposition1Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          <tr>
            {/* Customer Information */}
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[50px]">S.No.</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Customer / Plant / Organization Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Parent Group / Holding Company</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[100px]">Country</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">City / Industrial Cluster</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">End-use Industry</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Vehicle Segment Served</th>
            {/* Contact Details */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Designation / Department</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Phone / WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Website URL</th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerPlantOrganizationName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.parentGroupHoldingCompany}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.country}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.cityIndustrialCluster}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.endUseIndustry}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.vehicleSegmentServed}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designation}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 2 – Customer Info + Contact + Component/Product Details + Needs & Pain Points
  const renderProposition2Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={4} className="bg-[#98D8C8] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Component / Product Profile
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#FFD580] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Needs &amp; Pain Points
            </th>
          </tr>
          <tr>
            {/* Customer Information */}
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[50px]">S.No.</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Customer / Plant / Organization Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Parent Group / Holding Company</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[100px]">Country</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">City / Industrial Cluster</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">End-use Industry</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Vehicle Segment Served</th>
            {/* Component / Product Profile */}
            <th className="bg-[#C8EDE4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Primary Component Type</th>
            <th className="bg-[#C8EDE4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Propulsion Type Focus</th>
            <th className="bg-[#C8EDE4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Sales Channel Type</th>
            <th className="bg-[#C8EDE4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Reman Capacity (Units/Year)</th>
            {/* Contact Details */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Designation / Department</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Phone / WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Website URL</th>
            {/* Needs & Pain Points */}
            <th className="bg-[#FFE8A0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Primary Need Focus</div>
              <div className="font-normal text-[10px] text-gray-600">(Products / Services / Both)</div>
            </th>
            <th className="bg-[#FFE8A0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Product Needs</div>
              <div className="font-normal text-[10px] text-gray-600">(components, cores, assemblies, etc.)</div>
            </th>
            <th className="bg-[#FFE8A0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Service Needs</div>
              <div className="font-normal text-[10px] text-gray-600">(core return, certification, logistics, warranty)</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerPlantOrganizationName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.parentGroupHoldingCompany}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.country}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.cityIndustrialCluster}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.endUseIndustry}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.vehicleSegmentServed}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryComponentType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.propulsionTypeFocus}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.salesChannelType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.remanCapacityUnitsPerYear}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designation}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryNeedFocus}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyProductNeeds}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyServiceNeeds}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 3 – Full Premium: Customer Info + Component Profile + Contact + Needs + Purchasing Behaviour + Opportunity + CMI Insights
  const renderProposition3Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={4} className="bg-[#98D8C8] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Component / Product Profile
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#FFD580] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Needs &amp; Pain Points
            </th>
            <th colSpan={3} className="bg-[#9370DB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Purchasing Behaviour
            </th>
            <th colSpan={3} className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Opportunity &amp; Project Status
            </th>
            <th colSpan={1} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          <tr>
            {/* Customer Information */}
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[50px]">S.No.</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Customer / Plant / Organization Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Parent Group / Holding Company</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[100px]">Country</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">City / Industrial Cluster</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">End-use Industry</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Vehicle Segment Served</th>
            {/* Component / Product Profile */}
            <th className="bg-[#C8EDE4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Primary Component Type</th>
            <th className="bg-[#C8EDE4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Propulsion Type Focus</th>
            <th className="bg-[#C8EDE4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Sales Channel Type</th>
            <th className="bg-[#C8EDE4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Reman Capacity (Units/Year)</th>
            {/* Contact Details */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Designation / Department</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Phone / WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Website URL</th>
            {/* Needs & Pain Points */}
            <th className="bg-[#FFE8A0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Primary Need Focus</div>
              <div className="font-normal text-[10px] text-gray-600">(Products / Services / Both)</div>
            </th>
            <th className="bg-[#FFE8A0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Product Needs</div>
              <div className="font-normal text-[10px] text-gray-600">(components, cores, assemblies, etc.)</div>
            </th>
            <th className="bg-[#FFE8A0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Service Needs</div>
              <div className="font-normal text-[10px] text-gray-600">(core return, certification, logistics, warranty)</div>
            </th>
            {/* Purchasing Behaviour */}
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[210px]">
              <div>Decision Makers</div>
              <div className="font-normal text-[10px] text-gray-600">(plant manager, VP procurement, technical head, etc.)</div>
            </th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[210px]">
              <div>Current Supplier Setup</div>
              <div className="font-normal text-[10px] text-gray-600">(OEM / dealers / multi-vendor / in-house)</div>
            </th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[210px]">
              <div>Current Procurement Model</div>
              <div className="font-normal text-[10px] text-gray-600">(in-house / outsourced / mixed)</div>
            </th>
            {/* Opportunity & Project Status */}
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Priority Level</div>
              <div className="font-normal text-[10px] text-gray-600">(Low / Medium / High)</div>
            </th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Expected Opportunity Size</div>
              <div className="font-normal text-[10px] text-gray-600">(small / medium / large; or spend range)</div>
            </th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Planned Projects / Triggers</div>
              <div className="font-normal text-[10px] text-gray-600">(expansion, EV reman, compliance, capacity)</div>
            </th>
            {/* CMI Insights */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[210px]">
              <div>Customer Benchmarking Summary</div>
              <div className="font-normal text-[10px] text-gray-600">(Potential / Peer Group / Strategic)</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerPlantOrganizationName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.parentGroupHoldingCompany}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.country}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.cityIndustrialCluster}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.endUseIndustry}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.vehicleSegmentServed}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryComponentType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.propulsionTypeFocus}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.salesChannelType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.remanCapacityUnitsPerYear}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designation}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryNeedFocus}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyProductNeeds}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyServiceNeeds}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.decisionMakers}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.currentSupplierSetup}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.currentProcurementModel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.priorityLevel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.expectedOpportunitySize}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.plannedProjects}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerBenchmarkingSummary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Intelligence Database</h2>

      <Preposition
        title="Proposition 1 – Basic (Customer Information + Contact Details)"
        isOpen={openPreposition === 1}
        onToggle={() => togglePreposition(1)}
      >
        {renderProposition1Table()}
      </Preposition>

      <Preposition
        title="Proposition 2 – Advanced (+ Component Profile + Needs & Pain Points)"
        isOpen={openPreposition === 2}
        onToggle={() => togglePreposition(2)}
      >
        {renderProposition2Table()}
      </Preposition>

      <Preposition
        title="Proposition 3 – Premium (+ Purchasing Behaviour + Opportunity & Project Status + CMI Insights)"
        isOpen={openPreposition === 3}
        onToggle={() => togglePreposition(3)}
      >
        {renderProposition3Table()}
      </Preposition>
    </div>
  )
}
