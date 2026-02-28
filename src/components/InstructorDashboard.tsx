import React, { useState, useEffect } from 'react';
import { loadData, saveData, logActivity } from '../db';
import { useAuth } from '../AuthContext';
import { Course, Assignment, Submission, Material } from '../types';
import { 
  BookOpen, 
  Plus, 
  FileText, 
  Upload, 
  MessageSquare, 
  Users, 
  CheckCircle2,
  Clock,
  ChevronRight
} from 'lucide-react';

export const InstructorDashboard: React.FC<{ activeTab: string }> = ({ activeTab }) => {
  const { user } = useAuth();
  const [data, setData] = useState(loadData());
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'assignment' | 'material'>('assignment');
  const [formData, setFormData] = useState({ title: '', description: '', dueDate: '' });

  useEffect(() => {
    setData(loadData());
  }, [activeTab]);

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse) return;
    const newAssignment: Assignment = {
      id: Math.random().toString(36).substr(2, 9),
      courseId: selectedCourse.id,
      title: formData.title,
      description: formData.description,
      dueDate: formData.dueDate,
    };
    const newData = { ...data, assignments: [...data.assignments, newAssignment] };
    setData(newData);
    saveData(newData);
    logActivity(user?.id || '', `Created assignment ${formData.title} for ${selectedCourse.name}`);
    setIsModalOpen(false);
    setFormData({ title: '', description: '', dueDate: '' });
  };

  const myCourses = data.courses.filter(c => c.instructorId === user?.id);

  const renderDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myCourses.map(course => (
          <div 
            key={course.id} 
            onClick={() => { setSelectedCourse(course); }}
            className="bg-white p-6 rounded-[32px] shadow-sm border border-black/5 cursor-pointer hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 bg-[#5A5A40]/10 rounded-2xl flex items-center justify-center text-[#5A5A40] mb-4">
              <BookOpen size={24} />
            </div>
            <h4 className="text-lg font-serif font-bold text-[#1a1a1a]">{course.name}</h4>
            <p className="text-xs font-mono text-[#5A5A40]/40 mt-1">{course.code}</p>
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users size={14} className="text-[#5A5A40]/40" />
                <span className="text-xs font-medium text-[#5A5A40]/60">{course.enrolledStudents.length} Enrolled</span>
              </div>
              <ChevronRight size={16} className="text-[#5A5A40]/40 group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        ))}
        <button className="border-2 border-dashed border-black/10 rounded-[32px] p-6 flex flex-col items-center justify-center gap-3 text-[#5A5A40]/40 hover:border-[#5A5A40]/40 hover:text-[#5A5A40] transition-all min-h-[180px]">
          <Plus size={32} />
          <span className="font-medium">Create New Class</span>
        </button>
      </div>

      <div className="bg-white p-8 rounded-[32px] shadow-sm border border-black/5">
        <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
          <Clock size={20} className="text-[#5A5A40]" />
          Recent Submissions
        </h3>
        <div className="space-y-4">
          {data.submissions.length === 0 ? (
            <p className="text-sm text-[#5A5A40]/40 italic">No submissions yet.</p>
          ) : (
            data.submissions.map(sub => (
              <div key={sub.id} className="flex items-center justify-between p-4 bg-[#F5F5F0] rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#5A5A40]">
                    <FileText size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1a1a1a]">{sub.fileName}</p>
                    <p className="text-xs text-[#5A5A40]/60">Submitted by Student ID: {sub.studentId}</p>
                  </div>
                </div>
                <button className="text-xs font-bold uppercase tracking-wider text-[#5A5A40] hover:underline">Grade Now</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  const renderClassDetails = (course: Course) => (
    <div className="space-y-8">
      <button 
        onClick={() => setSelectedCourse(null)}
        className="text-sm font-medium text-[#5A5A40] flex items-center gap-1 hover:underline"
      >
        ← Back to Classes
      </button>

      <div className="bg-[#5A5A40] p-10 rounded-[40px] text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl font-serif font-bold mb-2">{course.name}</h2>
          <p className="text-[#F5F5F0]/60 font-mono">{course.code}</p>
          <div className="mt-8 flex gap-4">
            <button 
              onClick={() => { setModalType('assignment'); setIsModalOpen(true); }}
              className="bg-white text-[#5A5A40] px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2"
            >
              <Plus size={18} /> Create Assignment
            </button>
            <button className="bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 hover:bg-white/20">
              <Upload size={18} /> Upload Material
            </button>
          </div>
        </div>
        <BookOpen size={200} className="absolute -right-10 -bottom-10 text-white/5 rotate-12" />
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] p-8 w-full max-w-md shadow-2xl border border-black/5">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-serif font-bold">Create Assignment</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-black/5 rounded-full">
                <Plus size={20} className="rotate-45" />
              </button>
            </div>
            <form onSubmit={handleCreateAssignment} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Title</label>
                <input 
                  type="text" required value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" 
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Description</label>
                <textarea 
                  required value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" 
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Due Date</label>
                <input 
                  type="date" required value={formData.dueDate}
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" 
                />
              </div>
              <button type="submit" className="w-full bg-[#5A5A40] text-white py-4 rounded-xl font-semibold mt-4">Create Assignment</button>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-black/5">
            <h3 className="text-lg font-serif font-bold mb-6">Assignments</h3>
            <div className="space-y-4">
              {data.assignments.filter(a => a.courseId === course.id).map(as => (
                <div key={as.id} className="p-5 border border-black/5 rounded-2xl hover:border-[#5A5A40]/20 transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-[#1a1a1a]">{as.title}</h4>
                      <p className="text-sm text-[#5A5A40]/60 mt-1">{as.description}</p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-red-50 text-red-500 px-2 py-1 rounded">Due: {as.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-black/5">
            <h3 className="text-lg font-serif font-bold mb-6">Learning Materials</h3>
            <div className="grid grid-cols-2 gap-4">
              {data.materials.filter(m => m.courseId === course.id).map(mat => (
                <div key={mat.id} className="p-4 bg-[#F5F5F0] rounded-2xl flex items-center gap-3">
                  <FileText size={20} className="text-[#5A5A40]" />
                  <span className="text-sm font-medium text-[#1a1a1a] truncate">{mat.fileName}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-black/5">
            <h3 className="text-lg font-serif font-bold mb-6">Enrolled Students</h3>
            <div className="space-y-4">
              {course.enrolledStudents.map(sid => {
                const student = data.users.find(u => u.id === sid);
                return (
                  <div key={sid} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#5A5A40]/10 rounded-full flex items-center justify-center text-[#5A5A40] text-xs font-bold">
                      {student?.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-[#1a1a1a]">{student?.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-serif font-bold text-[#1a1a1a]">Instructor Dashboard</h2>
        <p className="text-[#5A5A40]/60 mt-1">Manage your classes, materials, and student progress.</p>
      </div>

      {selectedCourse ? renderClassDetails(selectedCourse) : (
        <>
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'classes' && renderDashboard()}
          {activeTab === 'announcements' && (
             <div className="bg-white p-8 rounded-[32px] shadow-sm border border-black/5 max-w-2xl">
              <h3 className="text-xl font-serif font-bold mb-6">Post Class Announcement</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Select Class</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20">
                    {myCourses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Title</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" placeholder="Announcement Title" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Content</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" placeholder="Write your announcement here..."></textarea>
                </div>
                <button className="w-full bg-[#5A5A40] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2">
                  Post Announcement
                </button>
              </form>
            </div>
          )}
          {activeTab === 'messages' && (
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-black/5">
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare size={24} className="text-[#5A5A40]" />
                <h3 className="text-xl font-serif font-bold">Student Messages</h3>
              </div>
              <div className="text-center py-12">
                <p className="text-[#5A5A40]/40 italic">No new messages from students.</p>
              </div>
            </div>
          )}
          {activeTab === 'settings' && (
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-black/5 max-w-2xl">
              <h3 className="text-xl font-serif font-bold mb-6">Profile Settings</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Full Name</label>
                  <input type="text" defaultValue={user?.name} className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Email Address</label>
                  <input type="email" defaultValue={user?.email} className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" />
                </div>
                <button className="bg-[#5A5A40] text-white px-8 py-3 rounded-xl font-semibold">Save Changes</button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
