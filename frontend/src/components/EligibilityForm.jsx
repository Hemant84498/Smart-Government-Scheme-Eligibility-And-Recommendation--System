import { useState, useEffect } from "react";
import { EligibilityExplainer } from "./EligibilityExplainer";
import { RoadmapModal } from "./RoadmapModal";
import { ConfidenceScore } from "./ConfidenceScore";
import { ComparisonView } from "./ComparisonView";
import { ConfidenceModal } from "./ConfidenceModal";
import { aiService } from "../utils/aiService";
import { splitMark } from "../utils/reasonMark";
import "./EligibilityForm.css";

const INDIAN_STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Meghalaya", "Odisha",
  "Punjab", "Rajasthan", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

const Schemes = [
  { id: 1, schemeName: "PM Kisan Samman Nidhi", category: "Farmer Support", minAge: 18, maxAge: 70, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 200000, bplRequired: "No", purpose: "Farmer Support", employmentStatus: "Farmer", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Rs.6000/year direct income support to farmer families" },
  { id: 2, schemeName: "PM Fasal Bima Yojana", category: "Farmer Support", minAge: 18, maxAge: 70, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 500000, bplRequired: "No", purpose: "Farmer Support", employmentStatus: "Farmer", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Crop insurance scheme for farmers against natural calamities" },
  { id: 3, schemeName: "Kisan Credit Card", category: "Farmer Support", minAge: 18, maxAge: 75, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Farmer Support", employmentStatus: "Farmer", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Credit card for farmers to meet agricultural expenses" },
  { id: 4, schemeName: "PM Ujjwala Yojana", category: "Women Welfare", minAge: 18, maxAge: 60, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Women Welfare", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Free LPG connection to BPL women households" },
  { id: 5, schemeName: "Beti Bachao Beti Padhao", category: "Education", minAge: 0, maxAge: 10, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Scheme for girl child welfare and education" },
  { id: 6, schemeName: "PM Matru Vandana Yojana", category: "Women Welfare", minAge: 19, maxAge: 40, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 200000, bplRequired: "No", purpose: "Women Welfare", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Rs.5000 maternity benefit for pregnant and lactating mothers" },
  { id: 7, schemeName: "Sukanya Samriddhi Yojana", category: "Education", minAge: 0, maxAge: 10, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 1000000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Savings scheme for girl child education and marriage" },
  { id: 8, schemeName: "Janani Suraksha Yojana", category: "Health", minAge: 14, maxAge: 45, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Cash assistance to poor pregnant women for institutional delivery" },
  { id: 9, schemeName: "PM Surakshit Matritva Abhiyan", category: "Health", minAge: 14, maxAge: 45, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 200000, bplRequired: "No", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Free antenatal care on 9th of every month at govt health facilities" },
  { id: 10, schemeName: "Ayushman Bharat PM-JAY", category: "Health", minAge: 0, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Rs.5 lakh health insurance cover per family per year" },
  { id: 11, schemeName: "Rashtriya Swasthya Bima Yojana", category: "Health", minAge: 5, maxAge: 65, gender: "Any", casteEligible: "SC|ST|OBC|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Health insurance for BPL families up to Rs.30000" },
  { id: 12, schemeName: "National Scholarship Portal Pre-Matric", category: "Education", minAge: 0, maxAge: 18, gender: "Any", casteEligible: "SC|ST|OBC|EWS", incomeLimit: 250000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Scholarship for pre-matric students from minority/SC/ST communities" },
  { id: 13, schemeName: "National Scholarship Portal Post-Matric", category: "Education", minAge: 14, maxAge: 30, gender: "Any", casteEligible: "SC|ST|OBC|EWS", incomeLimit: 250000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Scholarship for post-matric students from minority/SC/ST communities" },
  { id: 14, schemeName: "Central Sector Scholarship", category: "Education", minAge: 17, maxAge: 25, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 450000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Merit-based scholarship for college students" },
  { id: 15, schemeName: "PM Scholarship Scheme for WARB", category: "Education", minAge: 18, maxAge: 25, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 600000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Scholarship for children of ex-servicemen and coast guard" },
  { id: 16, schemeName: "Dr. Ambedkar Post Matric Scholarship", category: "Education", minAge: 14, maxAge: 30, gender: "Any", casteEligible: "OBC|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Post-matric scholarship for OBC and EWS students" },
  { id: 17, schemeName: "Scholarship for SC Students", category: "Education", minAge: 14, maxAge: 30, gender: "Any", casteEligible: "SC", incomeLimit: 250000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Post-matric scholarship for SC students" },
  { id: 18, schemeName: "Scholarship for ST Students", category: "Education", minAge: 14, maxAge: 30, gender: "Any", casteEligible: "ST", incomeLimit: 250000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Post-matric scholarship for ST students" },
  { id: 19, schemeName: "PMEGP", category: "Employment", minAge: 18, maxAge: 35, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 500000, bplRequired: "No", purpose: "Employment", employmentStatus: "Unemployed|Self Employed", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Subsidy for setting up new micro enterprises" },
  { id: 20, schemeName: "Stand Up India", category: "Employment", minAge: 18, maxAge: 50, gender: "Female", casteEligible: "SC|ST", incomeLimit: 1000000, bplRequired: "No", purpose: "Employment", employmentStatus: "Unemployed|Self Employed", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Loans from Rs.10 lakh to Rs.1 crore for SC/ST and women entrepreneurs" },
  { id: 21, schemeName: "MUDRA Yojana Shishu", category: "Employment", minAge: 18, maxAge: 60, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 500000, bplRequired: "No", purpose: "Employment", employmentStatus: "Self Employed|Unemployed", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Loans up to Rs.50000 for small businesses" },
  { id: 22, schemeName: "MUDRA Yojana Kishor", category: "Employment", minAge: 18, maxAge: 60, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 1000000, bplRequired: "No", purpose: "Employment", employmentStatus: "Self Employed", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Loans Rs.50000 to Rs.5 lakh for small businesses" },
  { id: 23, schemeName: "MUDRA Yojana Tarun", category: "Employment", minAge: 18, maxAge: 60, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 2000000, bplRequired: "No", purpose: "Employment", employmentStatus: "Self Employed", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Loans Rs.5 lakh to Rs.10 lakh for small businesses" },
  { id: 24, schemeName: "PMSBY Suraksha Bima Yojana", category: "Health", minAge: 18, maxAge: 70, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Rs.2 lakh accidental death/disability insurance at Rs.20/year premium" },
  { id: 25, schemeName: "PMJJBY Jeevan Jyoti Bima", category: "Health", minAge: 18, maxAge: 50, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Rs.2 lakh life insurance cover at Rs.436/year premium" },
  { id: 26, schemeName: "Atal Pension Yojana", category: "Pension", minAge: 18, maxAge: 40, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 500000, bplRequired: "No", purpose: "Pension", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Guaranteed pension of Rs.1000-5000/month after age 60" },
  { id: 27, schemeName: "National Old Age Pension Scheme", category: "Pension", minAge: 60, maxAge: 100, gender: "Any", casteEligible: "SC|ST|OBC|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Pension", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Monthly pension for destitute elderly persons" },
  { id: 28, schemeName: "Indira Gandhi National Widow Pension", category: "Pension", minAge: 40, maxAge: 79, gender: "Female", casteEligible: "SC|ST|OBC|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Pension", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Monthly pension for BPL widows aged 40-79" },
  { id: 29, schemeName: "Indira Gandhi National Disability Pension", category: "Pension", minAge: 18, maxAge: 79, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Pension", employmentStatus: "Any", disabilityRequired: "Yes", schemeType: "Central", state: "All", description: "Monthly pension for severely disabled BPL persons" },
  { id: 30, schemeName: "Skill India PMKVY", category: "Employment", minAge: 15, maxAge: 45, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Employment", employmentStatus: "Unemployed|Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Free skill training and certification with stipend" },
  { id: 31, schemeName: "NRLM Deen Dayal Upadhyaya", category: "Employment", minAge: 18, maxAge: 60, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 150000, bplRequired: "Yes", purpose: "Employment", employmentStatus: "Unemployed", disabilityRequired: "No", schemeType: "Central", state: "All", description: "SHG-based livelihood support for rural poor" },
  { id: 32, schemeName: "PM Awas Yojana Gramin", category: "Housing", minAge: 18, maxAge: 70, gender: "Any", casteEligible: "SC|ST|OBC|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Employment", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Housing assistance for rural BPL families" },
  { id: 33, schemeName: "PM Awas Yojana Urban", category: "Housing", minAge: 21, maxAge: 70, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Employment", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Subsidized housing loan for urban poor" },
  { id: 34, schemeName: "MGNREGA", category: "Employment", minAge: 18, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 150000, bplRequired: "No", purpose: "Employment", employmentStatus: "Unemployed", disabilityRequired: "No", schemeType: "Central", state: "All", description: "100 days guaranteed wage employment in rural areas" },
  { id: 35, schemeName: "National Food Security Act PDS", category: "Health", minAge: 0, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Subsidized food grains through ration card" },
  { id: 36, schemeName: "PM Garib Kalyan Anna Yojana", category: "Health", minAge: 0, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Free 5 kg food grain per person per month" },
  { id: 37, schemeName: "Annapurna Scheme", category: "Health", minAge: 65, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "10 kg free food grain per month for destitute senior citizens" },
  { id: 38, schemeName: "National Disability Scholarship", category: "Education", minAge: 5, maxAge: 25, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 250000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "Yes", schemeType: "Central", state: "All", description: "Scholarship for differently abled students at all levels" },
  { id: 39, schemeName: "ADIP Scheme Assistive Devices", category: "Health", minAge: 0, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 150000, bplRequired: "No", purpose: "Health", employmentStatus: "Any", disabilityRequired: "Yes", schemeType: "Central", state: "All", description: "Free assistive devices for persons with disabilities" },
  { id: 40, schemeName: "Divyangjan Sports Scholarships", category: "Employment", minAge: 10, maxAge: 25, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 600000, bplRequired: "No", purpose: "Employment", employmentStatus: "Student", disabilityRequired: "Yes", schemeType: "Central", state: "All", description: "Sports scholarship for differently abled athletes" },
  { id: 41, schemeName: "Senior Citizen Savings Scheme", category: "Pension", minAge: 60, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 5000000, bplRequired: "No", purpose: "Pension", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "High interest savings scheme for senior citizens above 60" },
  { id: 42, schemeName: "Varishtha Pension Bima Yojana", category: "Pension", minAge: 60, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 5000000, bplRequired: "No", purpose: "Pension", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Guaranteed pension of 8 percent per annum for senior citizens" },
  { id: 43, schemeName: "NMMS Scholarship", category: "Education", minAge: 13, maxAge: 18, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 350000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Rs.12000/year scholarship to prevent school dropout" },
  { id: 44, schemeName: "Startup India Seed Fund", category: "Employment", minAge: 21, maxAge: 45, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 5000000, bplRequired: "No", purpose: "Employment", employmentStatus: "Self Employed", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Financial assistance for startups at ideation stage" },
  { id: 45, schemeName: "PM Jan Dhan Yojana", category: "Health", minAge: 10, maxAge: 65, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 200000, bplRequired: "No", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Zero balance bank account with Rs.2 lakh accident insurance" },
  { id: 46, schemeName: "E-Shram Card Benefits", category: "Employment", minAge: 16, maxAge: 59, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Employment", employmentStatus: "Unemployed|Self Employed|Farmer", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Rs.2 lakh insurance for unorganized sector workers" },
  { id: 47, schemeName: "National Apprenticeship Promotion", category: "Employment", minAge: 14, maxAge: 25, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 400000, bplRequired: "No", purpose: "Employment", employmentStatus: "Student|Unemployed", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Stipend support for apprentices in industry" },
  { id: 48, schemeName: "MSME Technology Upgradation", category: "Employment", minAge: 21, maxAge: 60, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 2000000, bplRequired: "No", purpose: "Employment", employmentStatus: "Self Employed", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Subsidy for technology upgradation of MSME units" },
  { id: 49, schemeName: "PM Scholarship for OBC Students", category: "Education", minAge: 11, maxAge: 20, gender: "Any", casteEligible: "OBC", incomeLimit: 150000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Pre and post matric scholarship for OBC students" },
  { id: 50, schemeName: "Agneepath Scheme", category: "Employment", minAge: 17, maxAge: 21, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 1000000, bplRequired: "No", purpose: "Employment", employmentStatus: "Unemployed", disabilityRequired: "No", schemeType: "Central", state: "All", description: "Short-term military service with Seva Nidhi package" },
  { id: 51, schemeName: "Maharashtra Swadhar Yojana", category: "Education", minAge: 16, maxAge: 25, gender: "Any", casteEligible: "SC|ST", incomeLimit: 250000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "Maharashtra", description: "Financial assistance for SC/ST students for higher education expenses" },
  { id: 52, schemeName: "Mahatma Phule Jan Arogya Yojana", category: "Health", minAge: 0, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "State", state: "Maharashtra", description: "Health coverage up to Rs.1.5 lakh for BPL families in Maharashtra" },
  { id: 53, schemeName: "Maharashtra Lek Ladki Yojana", category: "Women Welfare", minAge: 0, maxAge: 18, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 800000, bplRequired: "No", purpose: "Women Welfare", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "Maharashtra", description: "Financial assistance for girl child from birth to higher education" },
  { id: 54, schemeName: "Maharashtra Annasaheb Patil Loan", category: "Employment", minAge: 18, maxAge: 45, gender: "Any", casteEligible: "General|EWS", incomeLimit: 800000, bplRequired: "No", purpose: "Employment", employmentStatus: "Self Employed|Unemployed", disabilityRequired: "No", schemeType: "State", state: "Maharashtra", description: "Interest-free loans for unemployed youth and entrepreneurs" },
  { id: 55, schemeName: "Maharashtra Sanjay Gandhi Niradhar Yojana", category: "Pension", minAge: 18, maxAge: 65, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 21000, bplRequired: "Yes", purpose: "Pension", employmentStatus: "Unemployed", disabilityRequired: "No", schemeType: "State", state: "Maharashtra", description: "Monthly financial assistance for destitute persons in Maharashtra" },
  { id: 56, schemeName: "UP Kisan Karj Rahat Yojana", category: "Farmer Support", minAge: 18, maxAge: 70, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Farmer Support", employmentStatus: "Farmer", disabilityRequired: "No", schemeType: "State", state: "Uttar Pradesh", description: "One-time farm loan waiver up to Rs.1 lakh for UP farmers" },
  { id: 57, schemeName: "UP Mukhyamantri Kanya Sumangala Yojana", category: "Women Welfare", minAge: 0, maxAge: 21, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Women Welfare", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "Uttar Pradesh", description: "Financial support at key life stages for girl child in UP" },
  { id: 58, schemeName: "UP Scholarship Scheme", category: "Education", minAge: 11, maxAge: 30, gender: "Any", casteEligible: "SC|ST|OBC|EWS", incomeLimit: 200000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "Uttar Pradesh", description: "Pre and post matric scholarships for weaker sections in UP" },
  { id: 59, schemeName: "UP Pension Scheme Vridha", category: "Pension", minAge: 60, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 46080, bplRequired: "Yes", purpose: "Pension", employmentStatus: "Any", disabilityRequired: "No", schemeType: "State", state: "Uttar Pradesh", description: "Rs.500/month old age pension for BPL elderly in UP" },
  { id: 60, schemeName: "UP Vishwakarma Shram Samman Yojana", category: "Employment", minAge: 18, maxAge: 60, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 200000, bplRequired: "No", purpose: "Employment", employmentStatus: "Self Employed|Unemployed", disabilityRequired: "No", schemeType: "State", state: "Uttar Pradesh", description: "Skill training and toolkit grant for artisans and traditional workers in UP" },
  { id: 61, schemeName: "Rajasthan Mukhyamantri Chiranjeevi Swasthya Bima", category: "Health", minAge: 0, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 800000, bplRequired: "No", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "State", state: "Rajasthan", description: "Cashless health coverage up to Rs.25 lakh per family in Rajasthan" },
  { id: 62, schemeName: "Rajasthan Aapki Beti Scheme", category: "Women Welfare", minAge: 0, maxAge: 18, gender: "Female", casteEligible: "SC|ST", incomeLimit: 150000, bplRequired: "Yes", purpose: "Women Welfare", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "Rajasthan", description: "Annual grant for girl students from BPL SC/ST families in Rajasthan" },
  { id: 63, schemeName: "Rajasthan Shubh Shakti Yojana", category: "Women Welfare", minAge: 18, maxAge: 55, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 120000, bplRequired: "No", purpose: "Women Welfare", employmentStatus: "Any", disabilityRequired: "No", schemeType: "State", state: "Rajasthan", description: "Rs.55000 assistance to unmarried daughters and women workers in Rajasthan" },
  { id: 64, schemeName: "Rajasthan Free Laptop Yojana", category: "Education", minAge: 14, maxAge: 18, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 100000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "Rajasthan", description: "Free laptops for meritorious Class 8 and Class 10 students in Rajasthan" },
  { id: 65, schemeName: "TN Amma Two Wheeler Scheme", category: "Women Welfare", minAge: 18, maxAge: 40, gender: "Female", casteEligible: "SC|ST|OBC|EWS", incomeLimit: 200000, bplRequired: "No", purpose: "Women Welfare", employmentStatus: "Any", disabilityRequired: "No", schemeType: "State", state: "Tamil Nadu", description: "50% subsidy on two-wheelers for working women in Tamil Nadu" },
  { id: 66, schemeName: "TN Kalaignar Magalir Urimai Thittam", category: "Women Welfare", minAge: 21, maxAge: 60, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 200000, bplRequired: "No", purpose: "Women Welfare", employmentStatus: "Any", disabilityRequired: "No", schemeType: "State", state: "Tamil Nadu", description: "Rs.1000/month financial assistance for women heads of households in TN" },
  { id: 67, schemeName: "TN CM Uzhavar Pathukappu Thittam", category: "Farmer Support", minAge: 18, maxAge: 70, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Farmer Support", employmentStatus: "Farmer", disabilityRequired: "No", schemeType: "State", state: "Tamil Nadu", description: "Crop insurance and financial relief for farmers in Tamil Nadu" },
  { id: 68, schemeName: "TN Dr Muthulakshmi Maternity Benefit Scheme", category: "Health", minAge: 19, maxAge: 45, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 100000, bplRequired: "No", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "State", state: "Tamil Nadu", description: "Rs.18000 maternity assistance for first two live births in Tamil Nadu" },
  { id: 69, schemeName: "Karnataka Mukhyamantri Sandhya Suraksha Yojana", category: "Pension", minAge: 60, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Pension", employmentStatus: "Any", disabilityRequired: "No", schemeType: "State", state: "Karnataka", description: "Rs.600-800/month pension for elderly in Karnataka" },
  { id: 70, schemeName: "Karnataka Vidya Siri Scholarship", category: "Education", minAge: 15, maxAge: 30, gender: "Any", casteEligible: "OBC", incomeLimit: 100000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "Karnataka", description: "Scholarship for OBC students in Karnataka" },
  { id: 71, schemeName: "Karnataka Yuva Nidhi Scheme", category: "Employment", minAge: 21, maxAge: 30, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 200000, bplRequired: "No", purpose: "Employment", employmentStatus: "Unemployed", disabilityRequired: "No", schemeType: "State", state: "Karnataka", description: "Rs.3000/month for unemployed graduates and Rs.1500 for diploma holders in Karnataka" },
  { id: 72, schemeName: "West Bengal Kanyashree Prakalpa", category: "Education", minAge: 13, maxAge: 18, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 120000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "West Bengal", description: "Annual Rs.1000 and Rs.25000 lump sum for girl students in West Bengal" },
  { id: 73, schemeName: "West Bengal Swasthya Sathi", category: "Health", minAge: 0, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 150000, bplRequired: "No", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "State", state: "West Bengal", description: "Health coverage up to Rs.5 lakh per family per year in West Bengal" },
  { id: 74, schemeName: "West Bengal Krishak Bandhu Scheme", category: "Farmer Support", minAge: 18, maxAge: 60, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Farmer Support", employmentStatus: "Farmer", disabilityRequired: "No", schemeType: "State", state: "West Bengal", description: "Rs.10000/year farm assistance and Rs.2 lakh death benefit for farmers in WB" },
  { id: 75, schemeName: "West Bengal Yuvashree Prakalpa", category: "Employment", minAge: 18, maxAge: 45, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 200000, bplRequired: "No", purpose: "Employment", employmentStatus: "Unemployed", disabilityRequired: "No", schemeType: "State", state: "West Bengal", description: "Rs.1500/month for unemployed youth registered with employment exchange in WB" },
  { id: 76, schemeName: "Gujarat Mukhyamantri Mahila Utkarsh Yojana", category: "Women Welfare", minAge: 18, maxAge: 55, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Women Welfare", employmentStatus: "Self Employed|Unemployed", disabilityRequired: "No", schemeType: "State", state: "Gujarat", description: "Zero interest loans up to Rs.1 lakh for women SHGs in Gujarat" },
  { id: 77, schemeName: "Gujarat Namo Saraswati Vigyan Scholarship", category: "Education", minAge: 11, maxAge: 18, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 250000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "Gujarat", description: "Rs.10000-15000/year scholarship for girls studying science in Gujarat" },
  { id: 78, schemeName: "Gujarat Kisan Suryoday Yojana", category: "Farmer Support", minAge: 18, maxAge: 70, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 400000, bplRequired: "No", purpose: "Farmer Support", employmentStatus: "Farmer", disabilityRequired: "No", schemeType: "State", state: "Gujarat", description: "3-phase electricity connection for daytime irrigation to farmers in Gujarat" },
  { id: 79, schemeName: "MP Ladli Laxmi Yojana", category: "Women Welfare", minAge: 0, maxAge: 21, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Women Welfare", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "Madhya Pradesh", description: "Financial benefits in installments totaling Rs.1.18 lakh for girl child in MP" },
  { id: 80, schemeName: "MP Sikho Kamao Yojana", category: "Employment", minAge: 18, maxAge: 29, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 300000, bplRequired: "No", purpose: "Employment", employmentStatus: "Unemployed", disabilityRequired: "No", schemeType: "State", state: "Madhya Pradesh", description: "Rs.8000-10000/month stipend during vocational training in MP" },
  { id: 81, schemeName: "Bihar Mukhyamantri Kanya Utthan Yojana", category: "Education", minAge: 0, maxAge: 25, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 150000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "Bihar", description: "Financial incentive from birth to graduation for girl child in Bihar" },
  { id: 82, schemeName: "Bihar Student Credit Card Scheme", category: "Education", minAge: 18, maxAge: 25, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 450000, bplRequired: "No", purpose: "Education", employmentStatus: "Student", disabilityRequired: "No", schemeType: "State", state: "Bihar", description: "Education loan up to Rs.4 lakh at 4% interest for higher studies in Bihar" },
  { id: 83, schemeName: "Bihar Mukhyamantri Vriddha Pension", category: "Pension", minAge: 60, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 60000, bplRequired: "Yes", purpose: "Pension", employmentStatus: "Any", disabilityRequired: "No", schemeType: "State", state: "Bihar", description: "Rs.400/month old age pension for BPL senior citizens in Bihar" },
  { id: 84, schemeName: "Kerala Karunya Health Scheme", category: "Health", minAge: 0, maxAge: 100, gender: "Any", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 100000, bplRequired: "Yes", purpose: "Health", employmentStatus: "Any", disabilityRequired: "No", schemeType: "State", state: "Kerala", description: "Medical assistance for BPL families for serious illness treatment in Kerala" },
  { id: 85, schemeName: "Kerala Kudumbashree Mission", category: "Employment", minAge: 18, maxAge: 55, gender: "Female", casteEligible: "General|OBC|SC|ST|EWS", incomeLimit: 150000, bplRequired: "No", purpose: "Employment", employmentStatus: "Unemployed|Self Employed", disabilityRequired: "No", schemeType: "State", state: "Kerala", description: "Microfinance and livelihood support for women through SHGs in Kerala" },
];

function checkEligibility(form, scheme) {
  const age = Number(form.age);
  const income = Number(form.income);

  if (age < scheme.minAge || age > scheme.maxAge) return false;
  if (income > 0 && income > scheme.incomeLimit) return false;
  if (scheme.gender !== "Any" && form.gender && form.gender !== scheme.gender) return false;
  
  if (form.caste) {
    const allowed = scheme.casteEligible.split("|");
    if (!allowed.includes(form.caste)) return false;
  }

  if (scheme.bplRequired === "Yes" && form.bpl === "No") return false;
  if (scheme.disabilityRequired === "Yes" && form.disability === "No") return false;

  if (form.employment && scheme.employmentStatus !== "Any") {
    const allowed = scheme.employmentStatus.split("|");
    if (!allowed.includes(form.employment)) return false;
  }

  return true;
}

function SchemeCard({ scheme, formData, selectedScheme, onSelectScheme }) {
  const [expanded, setExpanded] = useState(false);
  const isSelected = selectedScheme?.id === scheme.id;
  const [aiExplanation, setAiExplanation] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!expanded) return;
      setAiLoading(true);
      try {
        const res = await aiService.explainEligibility(formData, [scheme]);
        if (!mounted) return;
        setAiExplanation((res.explanations && res.explanations[0]) || null);
      } catch (e) {
        console.error("AI explain error:", e);
      } finally {
        if (mounted) setAiLoading(false);
      }
    };

    load();
    return () => { mounted = false; };
  }, [expanded, scheme, formData]);

  const reasons = ((aiExplanation && aiExplanation.reasons) || []).map(splitMark);
  const warnings = ((aiExplanation && aiExplanation.warnings) || []).map(splitMark);
  const detailId = `scheme-detail-${scheme.id}`;

  return (
    <li className={`scheme${isSelected ? " is-selected" : ""}`}>
      <div className="scheme-top">
        <div className="scheme-text">
          <h4 className="scheme-name">{scheme.schemeName}</h4>
          <p className="scheme-desc">{scheme.description}</p>
        </div>
        <span className="scheme-tag">{scheme.category}</span>
      </div>

      {expanded && (
        <div className="scheme-detail" id={detailId}>
          <p className="detail-title">Why this scheme fits</p>
          {aiLoading && <p className="muted-line">Checking your details...</p>}

          {!aiLoading && aiExplanation && reasons.length > 0 && (
            <ul className="reason-list">
              {reasons.map((r, i) => (
                <li key={i} className={`reason reason-${r.tone}`}>{r.text}</li>
              ))}
            </ul>
          )}

          {!aiLoading && !aiExplanation && (
            <ul className="reason-list">
              <li className="reason">Age {scheme.minAge}–{scheme.maxAge} years</li>
              {scheme.gender !== "Any" && <li className="reason">For {scheme.gender.toLowerCase()} applicants</li>}
              <li className="reason">Annual income up to ₹{scheme.incomeLimit.toLocaleString("en-IN")}</li>
              {scheme.bplRequired === "Yes" && <li className="reason">BPL status required</li>}
            </ul>
          )}

          {warnings.length > 0 && (
            <div className="warn-block">
              <ul className="reason-list">
                {warnings.map((w, i) => (
                  <li key={i} className="reason reason-warn">{w.text}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="scheme-actions">
        <button
          type="button"
          className="link-btn"
          aria-expanded={expanded}
          aria-controls={detailId}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Hide details" : "Show details"}
        </button>
        <button
          type="button"
          className={`btn btn-outline btn-small${isSelected ? " is-on" : ""}`}
          aria-pressed={isSelected}
          onClick={() => onSelectScheme(isSelected ? null : scheme)}
        >
          {isSelected ? "Selected" : "Select"}
        </button>
      </div>
    </li>
  );
}

function EligibilityForm() {
  const [formData, setFormData] = useState({
    age: "", gender: "", state: "", caste: "", income: "", bpl: "",
    purpose: "", employment: "", disability: "No",
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [recommendationLoading, setRecommendationLoading] = useState(false);

  // Modal states
  const [showConfidenceModal, setShowConfidenceModal] = useState(false);
  const [showExplainer, setShowExplainer] = useState(false);
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [confidenceLoading, setConfidenceLoading] = useState(false);
  const [selectedExplanation, setSelectedExplanation] = useState(null);
  const [selectedExplanationLoading, setSelectedExplanationLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!selectedScheme) {
        setSelectedExplanation(null);
        return;
      }
      setSelectedExplanationLoading(true);
      try {
        const res = await aiService.explainEligibility(formData, [selectedScheme]);
        if (!mounted) return;
        setSelectedExplanation((res.explanations && res.explanations[0]) || null);
      } catch (e) {
        console.error("Error loading selected explanation", e);
      } finally {
        if (mounted) setSelectedExplanationLoading(false);
      }
    };

    load();
    return () => { mounted = false; };
  }, [selectedScheme, formData]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const getAIRecommendation = async (matchedSchemes) => {
    if (matchedSchemes.length === 0) {
      setRecommendationLoading(false);
      return;
    }
    
    setRecommendationLoading(true);
    console.log("🤖 Starting AI recommendation for", matchedSchemes.length, "schemes");
    
    try {
      const apiKey = process.env.REACT_APP_GROQ_API_KEY;
      
      if (!apiKey) {
        console.warn("⚠️ No API key found - using heuristic fallback recommendation");
        const best = heuristicRecommendation(matchedSchemes);
        // compute confidence for heuristic choice
        const schemeObj = matchedSchemes.find(s => s.schemeName === best.bestScheme.schemeName);
        if (schemeObj) {
          const conf = await aiService.getConfidenceScore(best.bestScheme.schemeName, formData, schemeObj);
          best.confidence = conf;
        }
        setRecommendation(best);
        setRecommendationLoading(false);
        return;
      }

      const schemesText = matchedSchemes.map((s, i) => 
        `${i + 1}. ${s.schemeName}: ${s.description} (Income limit: ₹${s.incomeLimit.toLocaleString()}, Age: ${s.minAge}-${s.maxAge})`
      ).join('\n');

      const prompt = `You are a government scheme expert. Based on this user profile and eligible schemes, recommend the SINGLE BEST scheme.

USER PROFILE:
- Age: ${formData.age} years
- Gender: ${formData.gender}
- State: ${formData.state}
- Caste: ${formData.caste}
- Annual Income: ₹${formData.income}
- BPL Status: ${formData.bpl || "Not specified"}
- Purpose/Need: ${formData.purpose}
- Employment: ${formData.employment || "Any"}
- Disability: ${formData.disability}

ELIGIBLE SCHEMES (All these schemes match the criteria):
${schemesText}

Task: Pick the BEST scheme that will benefit them most.

Respond with ONLY this JSON:
{
  "bestScheme": {
    "schemeName": "exact scheme name",
    "reason": "2-3 sentences why this is best for them"
  },
  "overallAdvice": "one sentence summary"
}`;

      console.log("📤 Calling Groq API...");
      
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 500,
          temperature: 0.7
        })
      });

      console.log("📥 Response status:", response.status);

      if (!response.ok) {
        console.error("❌ API Error status", response.status);
        const best = heuristicRecommendation(matchedSchemes);
        setRecommendation(best);
        setRecommendationLoading(false);
        return;
      }

      const data = await response.json();
      console.log("✅ API Response:", data);

      if (data.choices?.[0]?.message?.content) {
        const responseText = data.choices[0].message.content;
        console.log("📝 Response text:", responseText);
        
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try {
            const recommendation = JSON.parse(jsonMatch[0]);
            console.log("✅ Recommendation parsed:", recommendation);
            if (recommendation && recommendation.bestScheme) {
              // after receiving best scheme, compute confidence
              const schemeObj = matchedSchemes.find(s => s.schemeName === recommendation.bestScheme.schemeName);
              if (schemeObj) {
                try {
                  const conf = await aiService.getConfidenceScore(recommendation.bestScheme.schemeName, formData, schemeObj);
                  recommendation.confidence = conf;
                } catch (e) {
                  console.warn("Confidence fetch failed", e);
                }
              }
              setRecommendation(recommendation);
            } else {
              const best = heuristicRecommendation(matchedSchemes);
              const schemeObj = matchedSchemes.find(s => s.schemeName === best.bestScheme.schemeName);
              if (schemeObj) {
                const conf = await aiService.getConfidenceScore(best.bestScheme.schemeName, formData, schemeObj);
                best.confidence = conf;
              }
              setRecommendation(best);
            }
          } catch (e) {
            console.error("Parse error:", e);
            setRecommendation(heuristicRecommendation(matchedSchemes));
          }
        }
      }
    } catch (error) {
      console.error("❌ Error:", error);
      // Fallback using heuristic
      if (matchedSchemes.length > 0) {
        const best = heuristicRecommendation(matchedSchemes);
        const schemeObj = matchedSchemes.find(s => s.schemeName === best.bestScheme.schemeName);
        if (schemeObj) {
          try {
            const conf = await aiService.getConfidenceScore(best.bestScheme.schemeName, formData, schemeObj);
            best.confidence = conf;
          } catch {}
        }
        setRecommendation(best);
      }
    } finally {
      setRecommendationLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setResults(null);
    setRecommendation(null);
    setSelectedScheme(null);
    setTimeout(() => {
      const matched = Schemes.filter((scheme) => {
        if (formData.state && scheme.state !== "All" && scheme.state !== formData.state) return false;
        if (formData.purpose && scheme.purpose !== formData.purpose) return false;
        return checkEligibility(formData, scheme);
      });
      setResults(matched);
      setLoading(false);
      
      // Get AI recommendation if schemes found
      if (matched.length > 0) {
        getAIRecommendation(matched);
      }
    }, 500);
  };

  const handleReset = () => {
    setFormData({ age: "", gender: "", state: "", caste: "", income: "", bpl: "", purpose: "", employment: "", disability: "No" });
    setResults(null);
    setRecommendation(null);
    setSelectedScheme(null);
  };

  const centralResults = results?.filter(s => s.state === "All") ?? [];
  const stateResults = results?.filter(s => s.state !== "All") ?? [];

  const hasState = stateResults.length > 0;
  const hasCentral = centralResults.length > 0;
  const confidence = recommendation && recommendation.confidence;
  const confidencePct = confidence && confidence.confidenceScore != null ? Number(confidence.confidenceScore) : null;

  const summaryParts = [];
  if (hasState) summaryParts.push(`${stateResults.length} from ${formData.state}`);
  if (hasCentral) summaryParts.push(`${centralResults.length} from the Central Government`);

  return (
    <div className="finder">
      <header className="site-header">
        <div className="site-header-inner">
          <span className="wordmark">Government Schemes Finder</span>
        </div>
      </header>

      <main className="finder-main">
        <section className="intro">
          <h1>Find the schemes you qualify for</h1>
          <p>Enter a few details. We check them against central and state schemes and tell you why each one matches.</p>
        </section>

        <div className="finder-grid">
          <form className="sheet" onSubmit={handleSubmit}>
            <fieldset className="group">
              <legend>About you</legend>
              <div className="fields">
                <div className="field">
                  <label htmlFor="age">Age</label>
                  <input id="age" type="number" name="age" value={formData.age} onChange={handleChange} required min="0" max="120" placeholder="In years" />
                </div>
                <div className="field">
                  <label htmlFor="gender">Gender</label>
                  <select id="gender" name="gender" value={formData.gender} onChange={handleChange} required>
                    <option value="">Select</option>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div className="field span-2">
                  <label htmlFor="state">State</label>
                  <select id="state" name="state" value={formData.state} onChange={handleChange} required>
                    <option value="">Select your state</option>
                    {INDIAN_STATES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </fieldset>

            <fieldset className="group">
              <legend>Income and category</legend>
              <div className="fields">
                <div className="field">
                  <label htmlFor="caste">Caste category</label>
                  <select id="caste" name="caste" value={formData.caste} onChange={handleChange} required>
                    <option value="">Select</option>
                    <option>General</option><option>OBC</option><option>SC</option><option>ST</option><option>EWS</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="income">Annual income (₹)</label>
                  <input id="income" type="number" name="income" value={formData.income} onChange={handleChange} required min="0" placeholder="e.g. 250000" />
                </div>
                <div className="field">
                  <label htmlFor="bpl">BPL status<span className="opt">optional</span></label>
                  <select id="bpl" name="bpl" value={formData.bpl} onChange={handleChange}>
                    <option value="">Not sure</option>
                    <option>Yes</option><option>No</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="disability">Disability<span className="opt">optional</span></label>
                  <select id="disability" name="disability" value={formData.disability} onChange={handleChange}>
                    <option>No</option><option>Yes</option>
                  </select>
                </div>
              </div>
            </fieldset>

            <fieldset className="group">
              <legend>What you need</legend>
              <div className="fields">
                <div className="field span-2">
                  <label htmlFor="purpose">Looking for help with</label>
                  <select id="purpose" name="purpose" value={formData.purpose} onChange={handleChange} required>
                    <option value="">Select</option>
                    <option>Health</option><option>Education</option><option>Employment</option>
                    <option>Farmer Support</option><option>Women Welfare</option><option>Pension</option>
                  </select>
                </div>
                <div className="field span-2">
                  <label htmlFor="employment">Employment status<span className="opt">optional</span></label>
                  <select id="employment" name="employment" value={formData.employment} onChange={handleChange}>
                    <option value="">Select</option>
                    <option>Student</option><option>Unemployed</option><option>Self Employed</option>
                    <option>Salaried</option><option>Farmer</option>
                  </select>
                </div>
              </div>
            </fieldset>

            <div className="form-actions">
              <button type="submit" disabled={loading} className="btn">
                {loading ? (<><span className="spinner" aria-hidden="true" />Checking</>) : "Check eligibility"}
              </button>
              <button type="button" onClick={handleReset} className="link-btn">Clear form</button>
            </div>
          </form>

          <section className="results" aria-live="polite">
            {results === null && (
              <div className="empty">
                <h2>Your matches will appear here</h2>
                <p>Fill in the form and choose Check eligibility. You will see:</p>
                <ul>
                  <li>every central and state scheme that fits your details</li>
                  <li>the one scheme we think suits you best, and how sure we are</li>
                  <li>the documents and steps you need to apply</li>
                </ul>
              </div>
            )}

            {results !== null && results.length > 0 && (
              <div className="results-body">
                <div className="results-head">
                  <h2>
                    <span className="count">{results.length}</span>{" "}
                    {results.length === 1 ? "scheme matches" : "schemes match"} your details
                  </h2>
                  {summaryParts.length > 0 && <p>{summaryParts.join(", ")}</p>}
                </div>

                {recommendationLoading && (
                  <div className="best-loading">
                    <span className="spinner is-dark" aria-hidden="true" />
                    Picking the best match for you
                  </div>
                )}

                {recommendation && (
                  <div className="best">
                    <p className="best-label">Best match for you</p>
                    {recommendation.bestScheme && (
                      <>
                        <h3 className="best-name">{recommendation.bestScheme.schemeName}</h3>
                        <p className="best-reason">{recommendation.bestScheme.reason}</p>
                      </>
                    )}
                    {recommendation.overallAdvice && <p className="best-advice">{recommendation.overallAdvice}</p>}

                    {confidencePct !== null && confidencePct > 0 && (
                      <div className="best-confidence">
                        <div className="meter" role="img" aria-label={`Confidence ${confidencePct} percent`}>
                          <span style={{ width: `${Math.max(0, Math.min(100, confidencePct))}%` }} />
                        </div>
                        <span>
                          <strong>{confidencePct}% confident</strong>
                          {confidence.confidenceReason ? `. ${confidence.confidenceReason}` : ""}
                        </span>
                      </div>
                    )}

                    <div className="best-actions">
                      <button type="button" className="btn btn-outline" onClick={() => setShowConfidenceModal(true)}>
                        Confidence score
                      </button>
                      <button type="button" className="btn btn-outline" onClick={() => setShowRoadmap(true)}>
                        Steps to apply
                      </button>
                      <button type="button" className="btn btn-outline" onClick={() => setShowComparison(true)}>
                        Compare schemes
                      </button>
                    </div>
                  </div>
                )}

                {selectedScheme && (
                  <div className="picked">
                    <h3>{selectedScheme.schemeName}</h3>
                    <p>{selectedScheme.description}</p>
                    <div className="picked-body">
                      <div>
                        <ConfidenceScore schemeName={selectedScheme.schemeName} scheme={selectedScheme} formData={formData} />
                      </div>
                      <div className="picked-why">
                        <h4>Why it matches</h4>
                        {selectedExplanationLoading && <p className="muted-line">Checking your details...</p>}
                        {!selectedExplanationLoading && selectedExplanation && (
                          <ul className="reason-list">
                            {(selectedExplanation.reasons || []).slice(0, 4).map(splitMark).map((r, i) => (
                              <li key={i} className={`reason reason-${r.tone}`}>{r.text}</li>
                            ))}
                          </ul>
                        )}
                        {!selectedExplanationLoading && !selectedExplanation && (
                          <p className="muted-line" style={{ animation: "none" }}>Use Show details on a scheme to see its criteria.</p>
                        )}
                        <button type="button" className="btn btn-outline btn-small" onClick={() => setShowExplainer(true)}>
                          Full eligibility breakdown
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {hasState && (
                  <div className="scheme-group">
                    <h3>{formData.state} schemes <span>{stateResults.length}</span></h3>
                    <ul className="scheme-list">
                      {stateResults.map((scheme) => (
                        <SchemeCard
                          key={scheme.id}
                          scheme={scheme}
                          formData={formData}
                          selectedScheme={selectedScheme}
                          onSelectScheme={setSelectedScheme}
                        />
                      ))}
                    </ul>
                  </div>
                )}

                {hasCentral && (
                  <div className="scheme-group">
                    <h3>Central Government schemes <span>{centralResults.length}</span></h3>
                    <ul className="scheme-list">
                      {centralResults.map((scheme) => (
                        <SchemeCard
                          key={scheme.id}
                          scheme={scheme}
                          formData={formData}
                          selectedScheme={selectedScheme}
                          onSelectScheme={setSelectedScheme}
                        />
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {results !== null && results.length === 0 && (
              <div className="none results-body">
                <h2>No schemes match these details</h2>
                <p>Schemes have strict limits, so a small change can make a difference. Try one of these:</p>
                <ul>
                  <li><strong>Income:</strong> most schemes cap it between ₹2 and ₹5 lakh.</li>
                  <li><strong>Employment status:</strong> match it to what you need, such as Farmer for Farmer Support.</li>
                  <li><strong>Looking for help with:</strong> try Health, Education or Women Welfare.</li>
                  <li><strong>Caste category:</strong> SC, ST and OBC unlock more scholarships and loans.</li>
                </ul>
              </div>
            )}
          </section>
        </div>
      </main>

      <ConfidenceModal
        scheme={selectedScheme || recommendation?.bestScheme}
        formData={formData}
        isOpen={showConfidenceModal}
        onClose={() => setShowConfidenceModal(false)}
      />

      <EligibilityExplainer
        schemes={results || []}
        formData={formData}
        isOpen={showExplainer}
        onClose={() => setShowExplainer(false)}
      />

      <RoadmapModal
        schemeName={selectedScheme?.schemeName || recommendation?.bestScheme?.schemeName}
        formData={formData}
        isOpen={showRoadmap}
        onClose={() => setShowRoadmap(false)}
      />

      <ComparisonView
        schemes={results || []}
        formData={formData}
        isOpen={showComparison}
        onClose={() => setShowComparison(false)}
      />
    </div>
  );
}

// simple heuristic used when AI isn't available or fails
function heuristicRecommendation(schemes) {
  if (!schemes || schemes.length === 0) return null;
  let best = null;
  let bestScore = -Infinity;
  schemes.forEach(s => {
    let score = 0;
    const age = Number(s.minAge || 0);
    // arbitrary scoring: lower income and match on range
    if (s.incomeLimit) score += 30 - Math.min(30, s.incomeLimit / 100000);
    score += (s.minAge && s.maxAge ? 20 : 0);
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  });
  return {
    bestScheme: {
      schemeName: best.schemeName,
      reason: `Heuristic picked based on low income limit and broad age range`,
    },
    overallAdvice: `Based on your criteria, ${best.schemeName} appears most suitable.`
  };
}

export default EligibilityForm;