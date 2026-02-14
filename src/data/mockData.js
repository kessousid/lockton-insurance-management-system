import { TrendingUp, Users, AlertCircle, FileText, Briefcase } from 'lucide-react';

export const stats = [
    {
        title: "Total Written Premium",
        value: "$42.5M",
        change: "+12.5%",
        isPositive: true,
        icon: TrendingUp,
        colorClass: "text-primary bg-blue-100"
    },
    {
        title: "Active Clients",
        value: "1,248",
        change: "+4.2%",
        isPositive: true,
        icon: Users,
        colorClass: "text-secondary bg-amber-100"
    },
    {
        title: "Pending Renewals (30d)",
        value: "28",
        change: "Needs Attention",
        isPositive: false,
        icon: AlertCircle,
        colorClass: "text-danger bg-red-100"
    },
];

export const aiInsights = [
    {
        id: 1,
        type: 'risk',
        client: 'Acme Logistics',
        message: 'High churn risk detected due to recent claim denial. Suggested action: Schedule review meeting.',
        action: 'Schedule Meeting',
        severity: 'high',
        detail: {
            riskScore: 87,
            currentPremium: '$125,000',
            renewalDate: '2025-08-15',
            lastContact: '2025-05-01',
            claimHistory: '3 claims in last 12 months (1 denied)',
            recommendation: 'Schedule an in-person meeting with the CFO to discuss claim resolution and retention incentives. Consider offering a 5% premium discount on renewal as a goodwill gesture.',
            impactIfLost: '$125,000 annual premium revenue',
        }
    },
    {
        id: 2,
        type: 'opportunity',
        client: 'TechGlobal Inc.',
        message: 'Cyber liability coverage gap identified. Peer comparison shows 85% adoption.',
        action: 'Send Proposal',
        severity: 'medium',
        detail: {
            currentCoverage: ['General Liability', 'D&O'],
            missingCoverage: 'Cyber Liability',
            estimatedPremium: '$28,000 - $35,000',
            industryAdoption: '85% of similar tech companies carry cyber coverage',
            recommendation: 'Prepare a tailored cyber liability proposal highlighting recent industry breaches. Send comparison with peer companies to demonstrate coverage necessity.',
            potentialRevenue: '$28,000+ new annual premium',
        }
    },
    {
        id: 3,
        type: 'reminder',
        client: 'Atlas Construction',
        message: 'Policy renewal in 45 days. Early renewal incentives available.',
        action: 'View Policy',
        severity: 'low',
        detail: {
            policyNumber: 'WC-442-1192',
            policyType: 'Workers Compensation',
            currentPremium: '$65,000',
            expiryDate: '2025-06-30',
            daysUntilExpiry: 45,
            renewalOptions: ['Standard renewal at current terms', 'Bundled renewal with Property (8% discount)', 'Multi-year lock-in (3 years, 12% discount)'],
            recommendation: 'Contact client within the next 2 weeks to discuss renewal options. The bundled renewal offer is most competitive.',
        }
    }
];

export const revenueData = {
    '6months': [
        { name: 'Jan', value: 2.4 },
        { name: 'Feb', value: 3.1 },
        { name: 'Mar', value: 2.8 },
        { name: 'Apr', value: 3.5 },
        { name: 'May', value: 4.2 },
        { name: 'Jun', value: 4.8 },
    ],
    'ytd': [
        { name: 'Jan', value: 2.4 },
        { name: 'Feb', value: 3.1 },
        { name: 'Mar', value: 2.8 },
        { name: 'Apr', value: 3.5 },
        { name: 'May', value: 4.2 },
        { name: 'Jun', value: 4.8 },
        { name: 'Jul', value: 5.1 },
        { name: 'Aug', value: 4.6 },
        { name: 'Sep', value: 5.8 },
        { name: 'Oct', value: 6.2 },
        { name: 'Nov', value: 5.9 },
        { name: 'Dec', value: 7.1 },
    ],
};

export const clientPolicies = [
    {
        id: 'POL-001',
        type: 'Commercial General Liability',
        carrier: 'Chubb',
        policyNumber: '359-23-4421',
        effectiveDate: '2025-01-01',
        expiryDate: '2026-01-01',
        premium: '$42,500',
        status: 'Active'
    },
    {
        id: 'POL-002',
        type: 'Cyber Liability',
        carrier: 'Beazley',
        policyNumber: 'CYB-992-8831',
        effectiveDate: '2025-03-15',
        expiryDate: '2026-03-15',
        premium: '$18,200',
        status: 'Active'
    },
    {
        id: 'POL-003',
        type: 'Workers Compensation',
        carrier: 'Travelers',
        policyNumber: 'WC-442-1192',
        effectiveDate: '2024-06-30',
        expiryDate: '2025-06-30',
        premium: '$65,000',
        status: 'Pending Renewal'
    }
];

export const activeClaims = [
    {
        id: 'CLM-2025-081',
        policyType: 'Workers Compensation',
        dateOfLoss: '2025-04-12',
        status: 'Under Review',
        amount: '$12,500',
        description: 'Employee slip and fall in warehouse sector B.'
    },
    {
        id: 'CLM-2025-042',
        policyType: 'Commercial Property',
        dateOfLoss: '2025-02-28',
        status: 'Approved',
        amount: '$4,200',
        description: 'Water damage repair from pipe leak.'
    }
];

export const lossRatioData = {
    global: [
        { name: 'Property', value: 62000, color: '#002B49' },
        { name: 'Casualty', value: 45000, color: '#C5A069' },
        { name: 'Cyber', value: 28000, color: '#10B981' },
        { name: 'D&O', value: 15000, color: '#64748B' },
    ],
    na: [
        { name: 'Property', value: 38000, color: '#002B49' },
        { name: 'Casualty', value: 29000, color: '#C5A069' },
        { name: 'Cyber', value: 22000, color: '#10B981' },
        { name: 'D&O', value: 11000, color: '#64748B' },
    ],
    gcc: [
        { name: 'Property', value: 18000, color: '#002B49' },
        { name: 'Marine', value: 14000, color: '#C5A069' },
        { name: 'Energy', value: 12000, color: '#10B981' },
        { name: 'Motor', value: 8000, color: '#64748B' },
    ],
    eu: [
        { name: 'Property', value: 22000, color: '#002B49' },
        { name: 'Casualty', value: 18000, color: '#C5A069' },
        { name: 'Cyber', value: 15000, color: '#10B981' },
        { name: 'D&O', value: 9000, color: '#64748B' },
    ],
};

export const carrierData = {
    global: [
        { name: 'Chubb', value: 12.5 },
        { name: 'Travelers', value: 8.2 },
        { name: 'AIG', value: 6.8 },
        { name: 'Beazley', value: 4.5 },
        { name: 'Zurich', value: 3.9 },
    ],
    na: [
        { name: 'Chubb', value: 9.1 },
        { name: 'Travelers', value: 7.8 },
        { name: 'AIG', value: 5.2 },
        { name: 'Hartford', value: 3.6 },
        { name: 'Liberty', value: 2.9 },
    ],
    gcc: [
        { name: 'AXA Gulf', value: 4.8 },
        { name: 'Oman Ins.', value: 3.5 },
        { name: 'RSA ME', value: 2.9 },
        { name: 'Tawuniya', value: 2.1 },
        { name: 'ADNIC', value: 1.7 },
    ],
    eu: [
        { name: 'Allianz', value: 7.2 },
        { name: 'AXA', value: 5.9 },
        { name: 'Zurich', value: 4.8 },
        { name: 'Munich Re', value: 3.4 },
        { name: 'Generali', value: 2.8 },
    ],
};

export const regionTotals = {
    global: '$150K',
    na: '$100K',
    gcc: '$52K',
    eu: '$64K',
};
