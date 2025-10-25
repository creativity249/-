export const sudanStates = [
    "الخرطوم", "الجزيرة", "البحر الأحمر", "كسلا", "القضارف", "سنار", "النيل الأبيض", "النيل الأزرق", "الشمالية", "نهر النيل",
    "غرب كردفان", "جنوب كردفان", "شمال دارفور", "غرب دارفور", "جنوب دارفور", "شرق دارفور", "وسط دارفور"
];

const allUserTypes = [
    { key: 'graduate', label: 'خريج', icon: 'fa-user-graduate' },
    { key: 'employer', label: 'صاحب عمل', icon: 'fa-building' },
    { key: 'funder', label: 'ممّول', icon: 'fa-hand-holding-usd' },
    { key: 'admin', label: 'مسؤول', icon: 'fa-user-shield' },
];

// For login page, which needs all types including admin
export const userTypes = allUserTypes;

// For registration page, excluding admin
export const registrationUserTypes = allUserTypes.filter(u => u.key !== 'admin');