import React, { useState, useEffect } from 'react';
import { loadData, saveData, logActivity } from '../db';
import { User, Course, Announcement, ActivityLog } from '../types';
import { 
  Users, 
  BookOpen, 
  Megaphone, 
  Plus, 
  Trash2, 
  Edit2, 
  Clock,
  CheckCircle2
} from 'lucide-react';

export const AdminDashboard: React.FC<{ activeTab: string }> = ({ activeTab }) => {
  const [data, setData] = useState(loadData());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'user' | 'course' | 'announcement'>('user');
  const [formData, setFormData] = useState({ name: '', email: '', role: 'student' as any, code: '', description: '', title: '', content: '' });

  useEffect(() => {
    setData(loadData());
  }, [activeTab]);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      role: formData.role,
    };
    const newData = { ...data, users: [...data.users, newUser] };
    setData(newData);
    saveData(newData);
    logActivity('1', `Added user ${formData.name}`);
    setIsModalOpen(false);
    setFormData({ name: '', email: '', role: 'student', code: '', description: '', title: '', content: '' });
  };

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    const newCourse: Course = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      code: formData.code,
      instructorId: '2', // Default to Dr. Smith for demo
      description: formData.description,
      enrolledStudents: [],
    };
    const newData = { ...data, courses: [...data.courses, newCourse] };
    setData(newData);
    saveData(newData);
    logActivity('1', `Created course ${formData.name}`);
    setIsModalOpen(false);
    setFormData({ name: '', email: '', role: 'student', code: '', description: '', title: '', content: '' });
  };

  const stats = [
    { label: 'Total Users', value: data.users.length, icon: Users, color: 'bg-blue-500' },
    { label: 'Total Courses', value: data.courses.length, icon: BookOpen, color: 'bg-emerald-500' },
    { label: 'Announcements', value: data.announcements.length, icon: Megaphone, color: 'bg-amber-500' },
  ];

  const handleDeleteUser = (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      const newData = { ...data, users: data.users.filter(u => u.id !== id) };
      setData(newData);
      saveData(newData);
      logActivity('1', `Deleted user ${id}`);
    }
  };

  const renderDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-[24px] shadow-sm border border-black/5 flex items-center gap-4">
            <div className={`${stat.color} p-4 rounded-2xl text-white`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-[#5A5A40]/60 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-[#1a1a1a]">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-black/5">
          <h3 className="text-lg font-serif font-bold mb-6 flex items-center gap-2">
            <Clock size={20} className="text-[#5A5A40]" />
            Recent Activity
          </h3>
          <div className="space-y-4">
            {data.activityLogs.slice(0, 5).map((log) => (
              <div key={log.id} className="flex items-start gap-3 pb-4 border-b border-black/5 last:border-0">
                <div className="mt-1 w-2 h-2 rounded-full bg-[#5A5A40]" />
                <div>
                  <p className="text-sm font-medium text-[#1a1a1a]">{log.action}</p>
                  <p className="text-xs text-[#5A5A40]/40">{new Date(log.timestamp).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-black/5">
          <h3 className="text-lg font-serif font-bold mb-6 flex items-center gap-2">
            <Megaphone size={20} className="text-[#5A5A40]" />
            Latest Announcements
          </h3>
          <div className="space-y-4">
            {data.announcements.slice(0, 3).map((ann) => (
              <div key={ann.id} className="p-4 bg-[#F5F5F0] rounded-2xl">
                <p className="text-sm font-bold text-[#1a1a1a]">{ann.title}</p>
                <p className="text-xs text-[#5A5A40]/60 mt-1 line-clamp-2">{ann.content}</p>
                <p className="text-[10px] text-[#5A5A40]/40 mt-2 uppercase tracking-wider">{new Date(ann.date).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="bg-white rounded-[32px] shadow-sm border border-black/5 overflow-hidden">
      <div className="p-6 border-b border-black/5 flex justify-between items-center">
        <h3 className="text-xl font-serif font-bold">Manage Users</h3>
        <button 
          onClick={() => { setModalType('user'); setIsModalOpen(true); }}
          className="bg-[#5A5A40] text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-[#4A4A30] transition-all"
        >
          <Plus size={18} /> Add User
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F5F5F0]">
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#5A5A40]/60">Name</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#5A5A40]/60">Email</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#5A5A40]/60">Role</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#5A5A40]/60">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y border-black/5">
            {data.users.map((u) => (
              <tr key={u.id} className="hover:bg-[#F5F5F0]/50 transition-all">
                <td className="px-6 py-4 text-sm font-medium text-[#1a1a1a]">{u.name}</td>
                <td className="px-6 py-4 text-sm text-[#5A5A40]/60">{u.email}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    u.role === 'admin' ? 'bg-blue-100 text-blue-600' :
                    u.role === 'instructor' ? 'bg-emerald-100 text-emerald-600' :
                    'bg-amber-100 text-amber-600'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="p-2 text-[#5A5A40]/40 hover:text-[#5A5A40] transition-all"><Edit2 size={16} /></button>
                  <button 
                    onClick={() => handleDeleteUser(u.id)}
                    className="p-2 text-red-300 hover:text-red-500 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCourses = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.courses.map((course) => (
        <div key={course.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-black/5 group hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-[#5A5A40]/10 rounded-2xl flex items-center justify-center text-[#5A5A40]">
              <BookOpen size={24} />
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
              <button className="p-2 text-[#5A5A40]/40 hover:text-[#5A5A40]"><Edit2 size={16} /></button>
              <button className="p-2 text-red-300 hover:text-red-500"><Trash2 size={16} /></button>
            </div>
          </div>
          <h4 className="text-lg font-serif font-bold text-[#1a1a1a]">{course.name}</h4>
          <p className="text-xs font-mono text-[#5A5A40]/40 mt-1">{course.code}</p>
          <p className="text-sm text-[#5A5A40]/60 mt-4 line-clamp-2">{course.description}</p>
          <div className="mt-6 pt-6 border-t border-black/5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Users size={14} className="text-[#5A5A40]/40" />
              <span className="text-xs font-medium text-[#5A5A40]/60">{course.enrolledStudents.length} Students</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40]/40">Active</span>
          </div>
        </div>
      ))}
      <button 
        onClick={() => { setModalType('course'); setIsModalOpen(true); }}
        className="border-2 border-dashed border-black/10 rounded-[32px] p-6 flex flex-col items-center justify-center gap-3 text-[#5A5A40]/40 hover:border-[#5A5A40]/40 hover:text-[#5A5A40] transition-all min-h-[200px]"
      >
        <Plus size={32} />
        <span className="font-medium">Create New Course</span>
      </button>
    </div>
  );

  const renderModal = () => {
    if (!isModalOpen) return null;

    return (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
        <div className="bg-white rounded-[32px] p-8 w-full max-w-md shadow-2xl border border-black/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-serif font-bold">
              {modalType === 'user' ? 'Add New User' : 'Create New Course'}
            </h3>
            <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-black/5 rounded-full">
              <Plus size={20} className="rotate-45" />
            </button>
          </div>

          <form onSubmit={modalType === 'user' ? handleAddUser : handleAddCourse} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Name</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" 
                placeholder={modalType === 'user' ? "Full Name" : "Course Name"}
              />
            </div>

            {modalType === 'user' ? (
              <>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Email</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" 
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Role</label>
                  <select 
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value as any})}
                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20"
                  >
                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Course Code</label>
                  <input 
                    type="text" 
                    required
                    value={formData.code}
                    onChange={(e) => setFormData({...formData, code: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" 
                    placeholder="e.g. CS101"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Description</label>
                  <textarea 
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" 
                    placeholder="Course description..."
                  />
                </div>
              </>
            )}

            <button type="submit" className="w-full bg-[#5A5A40] text-white py-4 rounded-xl font-semibold mt-4">
              {modalType === 'user' ? 'Add User' : 'Create Course'}
            </button>
          </form>
        </div>
      </div>
    );
  };

  const renderLogs = () => (
    <div className="bg-white rounded-[32px] shadow-sm border border-black/5 overflow-hidden">
      <div className="p-6 border-b border-black/5">
        <h3 className="text-xl font-serif font-bold">System Activity Logs</h3>
      </div>
      <div className="p-6 space-y-4">
        {data.activityLogs.map((log) => (
          <div key={log.id} className="flex items-center justify-between py-3 border-b border-black/5 last:border-0">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-[#F5F5F0] rounded-full flex items-center justify-center text-[#5A5A40]">
                <Clock size={14} />
              </div>
              <div>
                <p className="text-sm font-medium text-[#1a1a1a]">{log.action}</p>
                <p className="text-xs text-[#5A5A40]/40">User ID: {log.userId}</p>
              </div>
            </div>
            <p className="text-xs text-[#5A5A40]/40 font-mono">{new Date(log.timestamp).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-serif font-bold text-[#1a1a1a] capitalize">{activeTab}</h2>
        <p className="text-[#5A5A40]/60 mt-1">Manage your institution's core resources and users.</p>
      </div>

      {activeTab === 'dashboard' && renderDashboard()}
      {activeTab === 'users' && renderUsers()}
      {activeTab === 'courses' && renderCourses()}
      {activeTab === 'logs' && renderLogs()}
      {renderModal()}
      {activeTab === 'announcements' && (
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-black/5 max-w-2xl">
          <h3 className="text-xl font-serif font-bold mb-6">Post New Announcement</h3>
          <form className="space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Title</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" placeholder="Announcement Title" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Content</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" placeholder="Write your announcement here..."></textarea>
            </div>
            <button className="w-full bg-[#5A5A40] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2">
              <Megaphone size={20} /> Post Announcement
            </button>
          </form>
        </div>
      )}
      {activeTab === 'settings' && (
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-black/5 max-w-2xl">
          <h3 className="text-xl font-serif font-bold mb-6">System Settings</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-[#F5F5F0] rounded-2xl">
              <div>
                <p className="font-bold text-[#1a1a1a]">Maintenance Mode</p>
                <p className="text-xs text-[#5A5A40]/60">Restrict access to the system</p>
              </div>
              <div className="w-12 h-6 bg-black/10 rounded-full relative cursor-pointer">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-[#F5F5F0] rounded-2xl">
              <div>
                <p className="font-bold text-[#1a1a1a]">User Registration</p>
                <p className="text-xs text-[#5A5A40]/60">Allow new students to sign up</p>
              </div>
              <div className="w-12 h-6 bg-[#5A5A40] rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
