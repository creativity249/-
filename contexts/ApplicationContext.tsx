import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { Job, Application, TrainingCourse, DashboardCourse } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { useNotification } from '@/contexts/NotificationContext';

interface ApplicationContextType {
  applications: Application[];
  applyForJob: (job: Job, cvFile: File) => void;
  isJobApplied: (jobId: number) => boolean;
  registeredCourses: DashboardCourse[];
  registerForCourse: (course: TrainingCourse) => void;
  isCourseRegistered: (courseId: number) => boolean;
}

const ApplicationContext = createContext<ApplicationContextType | undefined>(undefined);

export const ApplicationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [applications, setApplications] = useState<Application[]>([]);
  const [registeredCourses, setRegisteredCourses] = useState<DashboardCourse[]>([]);

  // Load data from localStorage when user logs in or on initial load
  useEffect(() => {
    if (user) {
      const savedApps = localStorage.getItem(`jobApplications_${user.id}`);
      const savedCourses = localStorage.getItem(`registeredCourses_${user.id}`);
      if (savedApps) setApplications(JSON.parse(savedApps));
      if (savedCourses) setRegisteredCourses(JSON.parse(savedCourses));
    } else {
      // Clear data when user logs out
      setApplications([]);
      setRegisteredCourses([]);
    }
  }, [user]);

  const applyForJob = (job: Job, cvFile: File) => {
    if (!user) return;
    const newApplication: Application = {
      job,
      cvFileName: cvFile.name,
      appliedAt: new Date().toISOString(),
    };
    
    setApplications(prev => {
      const updatedApplications = [...prev, newApplication];
      localStorage.setItem(`jobApplications_${user.id}`, JSON.stringify(updatedApplications));
      return updatedApplications;
    });
    showNotification(`تم تقديم طلبك بنجاح لوظيفة: "${job.title}"`);
  };

  const isJobApplied = (jobId: number): boolean => {
    return applications.some(app => app.job.id === jobId);
  };

  const registerForCourse = (course: TrainingCourse) => {
    if (!user) return;
    const newRegistration: DashboardCourse = {
        course,
        registeredAt: new Date().toISOString(),
    };

    setRegisteredCourses(prev => {
        const updatedCourses = [...prev, newRegistration];
        localStorage.setItem(`registeredCourses_${user.id}`, JSON.stringify(updatedCourses));
        return updatedCourses;
    });
    showNotification(`تم تسجيلك بنجاح في دورة: "${course.title}"`);
  };

  const isCourseRegistered = (courseId: number): boolean => {
    return registeredCourses.some(reg => reg.course.id === courseId);
  };

  return (
    <ApplicationContext.Provider value={{ applications, applyForJob, isJobApplied, registeredCourses, registerForCourse, isCourseRegistered }}>
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplication = (): ApplicationContextType => {
  const context = useContext(ApplicationContext);
  if (context === undefined) {
    throw new Error('useApplication must be used within an ApplicationProvider');
  }
  return context;
};