// Fix: Create type definitions based on usage across the application.
export interface User {
    id: number;
    firstName: string; // Used for graduate, or contact person for employer/funder
    lastName: string;
    email: string;
    type: 'graduate' | 'employer' | 'funder' | 'admin';
    profilePicture?: string;
    
    // Graduate specific
    major?: string;
    university?: string;
    state?: string;
    residence?: string;
    graduationYear?: number;

    // Employer specific
    companyName?: string;
    industry?: string;

    // Funder specific
    funderName?: string; // Can be individual's name or organization's name
    funderType?: 'individual' | 'organization';
    investmentInterests?: string;
    funderState?: string; // State where the funder is interested in investing
}

export interface Job {
    id: number;
    title: string;
    company: string;
    location: string;
    type: string; // e.g., 'دوام كامل'
    category: string;
    logo: string; // FontAwesome class name e.g., 'fa-react'
    qualifications?: string;
    postedDate?: string; // ISO date string
    expiryDate?: string; // ISO date string
    postedBy?: number; // Employer's user ID
}

export interface SuccessStory {
    id: number;
    name: string;
    role: string;
    story: string;
    image: string; // URL
}

export interface NewsArticle {
    id: number;
    title: string;
    date: string;
    image: string; // URL
}

export interface TrainingCourse {
    id: number;
    title: string;
    instructor: string;
    duration: string;
    image: string; // URL
    category: string;
    description: string;
    fee: number;
}

export interface Application {
    job: Job;
    cvFileName: string;
    appliedAt: string; // ISO date string
}

export interface DashboardCourse {
    course: TrainingCourse;
    registeredAt: string; // ISO date string
}