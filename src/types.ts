export type UserRole = 'admin' | 'instructor' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  instructorId: string;
  description: string;
  enrolledStudents: string[]; // User IDs
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  authorId: string;
  courseId?: string; // If null, it's a global announcement
  date: string;
}

export interface Material {
  id: string;
  courseId: string;
  title: string;
  fileName: string;
  uploadDate: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  dueDate: string;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  fileName: string;
  submissionDate: string;
  grade?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  timestamp: string;
}
