import { User, Course, Announcement, Material, Assignment, Submission, Message, ActivityLog } from './types';

const STORAGE_KEY = 'cLMS_data';

interface AppData {
  users: User[];
  courses: Course[];
  announcements: Announcement[];
  materials: Material[];
  assignments: Assignment[];
  submissions: Submission[];
  messages: Message[];
  activityLogs: ActivityLog[];
}

const initialData: AppData = {
  users: [
    { id: '1', name: 'Admin User', email: 'admin@clms.com', role: 'admin' },
    { id: '2', name: 'Mrs. Cherry', email: 'cherry@clms.com', role: 'instructor' },
    { id: '3', name: 'Kurt Edrian', email: 'kurt@clms.com', role: 'student' },
  ],
  courses: [
    { id: 'c1', name: 'Information Management', code: 'Comp 010', instructorId: '2', description: 'database.', enrolledStudents: ['3'] },
    { id: 'c2', name: 'Quantitative Methods with Modeling and Simulations', code: 'Comp 014', instructorId: '2', description: 'math.', enrolledStudents: [] },
  ],
  announcements: [
    { id: 'a1', title: 'Welcome to cLMS', content: 'We are excited to have you here!', authorId: '1', date: new Date().toISOString() },
  ],
  materials: [],
  assignments: [
    { id: 'as1', courseId: 'c1', title: 'First Program', description: 'Write a basic sql code.', dueDate: '2026-03-15' },
  ],
  submissions: [],
  messages: [],
  activityLogs: [
    { id: 'l1', userId: '1', action: 'System initialized', timestamp: new Date().toISOString() },
  ],
};

export const loadData = (): AppData => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
  return initialData;
};

export const saveData = (data: AppData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const logActivity = (userId: string, action: string) => {
  const data = loadData();
  const newLog: ActivityLog = {
    id: Math.random().toString(36).substr(2, 9),
    userId,
    action,
    timestamp: new Date().toISOString(),
  };
  data.activityLogs.unshift(newLog);
  saveData(data);
};
