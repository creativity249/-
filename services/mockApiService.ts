import type { User, Job, SuccessStory, NewsArticle, TrainingCourse } from '@/types';

// Mock data
const jobs: Job[] = [
    { id: 1, title: 'مطور واجهات أمامية (React)', company: 'شركة تك برو', location: 'الخرطوم', type: 'دوام كامل', category: 'التقنية', logo: 'fa-react' },
    { id: 2, title: 'محاسب مالي', company: 'البنك الوطني', location: 'أم درمان', type: 'دوام كامل', category: 'المالية', logo: 'fa-university' },
    { id: 3, title: 'طبيب عام', company: 'مستشفى الأمل', location: 'بحري', type: 'دوام جزئي', category: 'الصحية', logo: 'fa-hospital' },
    { id: 4, title: 'مدرس لغة إنجليزية', company: 'مدارس المستقبل الدولية', location: 'الخرطوم', type: 'دوام كامل', category: 'التعليمية', logo: 'fa-school' },
    { id: 5, title: 'مهندس برمجيات (Backend)', company: 'شركة سودا سوفت', location: 'الخرطوم', type: 'دوام كامل', category: 'التقنية', logo: 'fa-server' },
    { id: 6, title: 'مسؤول تسويق رقمي', company: 'وكالة كرييتف مايندز', location: 'عن بعد', type: 'دوام كامل', category: 'المالية', logo: 'fa-bullhorn' },
    { id: 7, title: 'ممرض/ممرضة', company: 'مركز الشفاء الطبي', location: 'أم درمان', type: 'دوام كامل', category: 'الصحية', logo: 'fa-user-md' },
];

const successStories: SuccessStory[] = [
    { id: 1, name: 'أحمد علي', role: 'مطور برمجيات في شركة تك برو', story: 'من خلال المنصة، وجدت وظيفة أحلامي التي تتناسب مع مهاراتي. التدريب الذي حصلت عليه كان له دور كبير في تأهيلي.', image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2EwYzRmZiIvPjwvc3ZnPg==' },
    { id: 2, name: 'فاطمة محمد', role: 'صاحبة مشروع "حلويات فاطمة"', story: 'الدعم والتمويل الذي قدمه لي الجهاز ساعدني في تحويل فكرتي إلى مشروع ناجح. أنا ممتنة لهذه الفرصة.', image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2JkZDNmZiIvPjwvc3ZnPg==' },
    { id: 3, name: 'خالد عمر', role: 'مدير مالي في البنك الوطني', story: 'المنصة كانت الجسر الذي عبرت به من التخرج إلى سوق العمل. أنصح كل الخريجين بالتسجيل والاستفادة من خدماتها.', image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2E4ZGFmZiIvPjwvc3ZnPg==' },
];

const newsArticles: NewsArticle[] = [
    { id: 1, title: 'الجهاز يطلق مبادرة "ألف مبرمج" لتدريب الخريجين', date: '15 أغسطس 2025', image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2NjY2NjYyIvPjwvc3ZnPg==' },
    { id: 2, title: 'شراكة استراتيجية مع كبرى الشركات لتوفير فرص عمل', date: '10 أغسطس 2025', image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2I4YjhiOCIvPjwvc3ZnPg==' },
    { id: 3, title: 'انطلاق فعاليات ملتقى التوظيف السنوي للخريجين', date: '5 أغسطس 2025', image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2QxZDFkMSIvPjwvc3ZnPg==' },
    { id: 4, title: 'ورشة عمل حول مهارات المقابلات الشخصية', date: '1 أغسطس 2025', image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2M1YzVjNSIvPjwvc3ZnPg==' },
];

const trainingCourses: TrainingCourse[] = [
    { id: 1, title: 'تطوير تطبيقات الويب الحديثة', instructor: 'م. محمد عبدالله', duration: '8 أسابيع', image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2FhYWFhYSIvPjwvc3ZnPg==', category: 'التقنية', description: 'دورة مكثفة لتعلم أحدث تقنيات تطوير الويب مثل React و Node.js.', fee: 50000 },
    { id: 2, title: 'أساسيات التسويق الرقمي', instructor: 'أ. سارة خالد', duration: '6 أسابيع', image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2IyYjJiMiIvPjwvc3ZnPg==', category: 'التسويق', description: 'تعلم كيفية بناء استراتيجيات تسويق ناجحة عبر الإنترنت.', fee: 35000 },
    { id: 3, title: 'إدارة المشاريع الاحترافية (PMP)', instructor: 'م. علي أحمد', duration: '10 أسابيع', image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2M5YzljOSIvPjwvc3ZnPg==', category: 'الإدارة', description: 'تأهيل المشاركين لاجتياز امتحان PMP الدولي.', fee: 75000 },
    { id: 4, title: 'اللغة الإنجليزية للأعمال', instructor: 'أ. إيمان حسن', duration: '12 أسبوع', image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSIjY2NjIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=', category: 'اللغات', description: 'تطوير مهارات التواصل باللغة الإنجليزية في بيئة العمل.', fee: 40000 },
];

const allGraduates: User[] = [
    { id: 101, firstName: 'علي', lastName: 'حسن', email: 'ali.h@email.com', type: 'graduate', university: 'جامعة الخرطوم', major: 'هندسة حاسوب', graduationYear: 2022, state: 'الخرطوم' },
    { id: 102, firstName: 'مريم', lastName: 'إبراهيم', email: 'mariam.i@email.com', type: 'graduate', university: 'جامعة الجزيرة', major: 'محاسبة', graduationYear: 2023, state: 'الجزيرة' },
    { id: 103, firstName: 'يوسف', lastName: 'صالح', email: 'yusuf.s@email.com', type: 'graduate', university: 'جامعة السودان', major: 'طب', graduationYear: 2022, state: 'الخرطوم' },
];

const allEmployers: User[] = [
    { id: 201, firstName: 'سارة', lastName: 'خالد', email: 'sara.k@employer.com', type: 'employer', companyName: 'شركة تك برو', industry: 'تكنولوجيا' },
    { id: 202, firstName: 'أحمد', lastName: 'مصطفى', email: 'ahmed.m@employer.com', type: 'employer', companyName: 'البنك الوطني', industry: 'مالية' },
];

const allFunders: User[] = [
    { id: 301, firstName: 'عمر', lastName: 'يوسف', email: 'omar.y@funder.com', type: 'funder', funderName: 'صندوق الاستثمار الوطني', funderType: 'organization', investmentInterests: 'تكنولوجيا, زراعة' },
];

// Mock API functions
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getStatsData = async () => {
    await delay(500);
    return [
        { icon: 'fa-user-plus', endValue: 15000, label: 'خريج مسجل', suffix: '+', link: '/register' },
        { icon: 'fa-briefcase', endValue: 5000, label: 'فرصة عمل', suffix: '+' },
        { icon: 'fa-user-graduate', endValue: 3200, label: 'خريج تم توظيفه', suffix: '+' },
        { icon: 'fa-building', endValue: 450, label: 'شركة شريكة' },
        { icon: 'fa-chalkboard-teacher', endValue: 120, label: 'دورة تدريبية' },
        { icon: 'fa-lightbulb', endValue: 95, label: 'مشروع تم تمويله' },
        { icon: 'fa-users', endValue: 8500, label: 'مستفيد من التدريب', suffix: '+' },
        { icon: 'fa-handshake', endValue: 25000, label: 'مستفيد إجمالي', suffix: '+' },
    ];
};

export const getJobsData = async (): Promise<Job[]> => {
    await delay(1000);
    return jobs;
};

export const getJobById = async (id: number): Promise<Job | null> => {
    await delay(500);
    return jobs.find(job => job.id === id) || null;
};

export const getSuccessStories = async (): Promise<SuccessStory[]> => {
    await delay(1200);
    return successStories;
};

export const getNewsData = async (): Promise<NewsArticle[]> => {
    await delay(800);
    return newsArticles;
};

export const getNewsArticleById = async (id: number): Promise<NewsArticle | null> => {
    await delay(400);
    return newsArticles.find(article => article.id === id) || null;
};

export const getTrainingCourses = async (): Promise<TrainingCourse[]> => {
    await delay(900);
    return trainingCourses;
};

export const getChatbotResponse = async (message: string): Promise<{ message: string }> => {
    await delay(1500);
    if (message.includes('وظائف')) {
        return { message: 'يمكنك تصفح أحدث الوظائف من خلال قائمة "خدماتنا" ثم اختيار "تصفح الوظائف". هل هناك شيء آخر أستطيع مساعدتك به؟' };
    }
    if (message.includes('تدريب')) {
        return { message: 'لدينا مجموعة متنوعة من البرامج التدريبية لتأهيلك لسوق العمل. يمكنك الاطلاع عليها من قائمة "خدماتنا" ثم "التدريب والتأهيل".' };
    }
    return { message: 'شكراً لتواصلك. كيف يمكنني خدمتك بشكل أفضل؟ يمكنك السؤال عن الوظائف، التدريب، أو التمويل.' };
};

// Admin data functions
export const getAllGraduates = async (): Promise<User[]> => {
    await delay(700);
    return allGraduates;
};

export const getAllEmployers = async (): Promise<User[]> => {
    await delay(700);
    return allEmployers;
};

export const getAllFunders = async (): Promise<User[]> => {
    await delay(700);
    return allFunders;
};