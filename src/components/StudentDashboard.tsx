import React, { useState, useEffect } from 'react';
import { loadData, saveData, logActivity } from '../db';
import { useAuth } from '../AuthContext';
import { Course, Assignment, Submission, Material, Announcement } from '../types';
import { 
  BookOpen, 
  Plus, 
  FileText, 
  Upload, 
  MessageSquare, 
  Users, 
  CheckCircle2,
  Clock,
  ChevronRight,
  Megaphone,
  Calendar
} from 'lucide-react';

export const StudentDashboard: React.FC<{ activeTab: string }> = ({ activeTab }) => {
  const { user } = useAuth();
  const [data, setData] = useState(loadData());
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [joinCode, setJoinCode] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [fileName, setFileName] = useState('');

  useEffect(() => {
    setData(loadData());
  }, [activeTab]);

  const handleSubmitAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssignment || !user) return;
    const newSubmission: Submission = {
      id: Math.random().toString(36).substr(2, 9),
      assignmentId: selectedAssignment.id,
      studentId: user.id,
      fileName: fileName || 'assignment_submission.pdf',
      submissionDate: new Date().toISOString(),
    };
    const newData = { ...data, submissions: [...data.submissions, newSubmission] };
    setData(newData);
    saveData(newData);
    logActivity(user.id, `Submitted assignment ${selectedAssignment.title}`);
    setIsModalOpen(false);
    setSelectedAssignment(null);
    setFileName('');
    alert('Assignment submitted successfully!');
  };

  const myCourses = data.courses.filter(c => c.enrolledStudents.includes(user?.id || ''));

  const handleJoinClass = (e: React.FormEvent) => {
    e.preventDefault();
    const course = data.courses.find(c => c.code === joinCode);
    if (course) {
      if (course.enrolledStudents.includes(user?.id || '')) {
        alert('You are already enrolled in this class.');
      } else {
        const newData = { ...data };
        const courseIndex = newData.courses.findIndex(c => c.id === course.id);
        newData.courses[courseIndex].enrolledStudents.push(user?.id || '');
        setData(newData);
        saveData(newData);
        logActivity(user?.id || '', `Joined class ${course.name}`);
        setJoinCode('');
        alert(`Successfully joined ${course.name}!`);
      }
    } else {
      alert('Invalid class code.');
    }
  };

  const renderDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myCourses.map(course => (
          <div 
            key={course.id} 
            onClick={() => setSelectedCourse(course)}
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
                <span className="text-xs font-medium text-[#5A5A40]/60">Class Active</span>
              </div>
              <ChevronRight size={16} className="text-[#5A5A40]/40 group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        ))}
        <div className="bg-[#5A5A40]/5 border-2 border-dashed border-[#5A5A40]/20 rounded-[32px] p-6 flex flex-col items-center justify-center gap-4 min-h-[180px]">
          <h4 className="text-sm font-bold text-[#5A5A40]">Join a New Class</h4>
          <form onSubmit={handleJoinClass} className="w-full space-y-2">
            <input 
              type="text" 
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              placeholder="Enter Class Code" 
              className="w-full px-4 py-2 rounded-xl border border-black/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20"
            />
            <button className="w-full bg-[#5A5A40] text-white py-2 rounded-xl text-xs font-bold uppercase tracking-wider">Join Class</button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-black/5">
          <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
            <Calendar size={20} className="text-[#5A5A40]" />
            Upcoming Deadlines
          </h3>
          <div className="space-y-4">
            {data.assignments.filter(a => myCourses.some(c => c.id === a.courseId)).map(as => (
              <div key={as.id} className="flex items-center justify-between p-4 bg-[#F5F5F0] rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#5A5A40]">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1a1a1a]">{as.title}</p>
                    <p className="text-xs text-[#5A5A40]/60">{data.courses.find(c => c.id === as.courseId)?.name}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-500">Due: {as.dueDate}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-black/5">
          <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
            <Megaphone size={20} className="text-[#5A5A40]" />
            Latest Announcements
          </h3>
          <div className="space-y-4">
            {data.announcements.slice(0, 3).map(ann => (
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
          <div className="mt-8">
            <span className="bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">
              Instructor: {data.users.find(u => u.id === course.instructorId)?.name}
            </span>
          </div>
        </div>
        <BookOpen size={200} className="absolute -right-10 -bottom-10 text-white/5 rotate-12" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-black/5">
            <h3 className="text-lg font-serif font-bold mb-6">Assignments</h3>
            <div className="space-y-4">
              {data.assignments.filter(a => a.courseId === course.id).map(as => {
                const isSubmitted = data.submissions.some(s => s.assignmentId === as.id && s.studentId === user?.id);
                return (
                  <div key={as.id} className="p-5 border border-black/5 rounded-2xl hover:border-[#5A5A40]/20 transition-all flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-[#1a1a1a]">{as.title}</h4>
                      <p className="text-sm text-[#5A5A40]/60 mt-1">{as.description}</p>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-red-500 mt-2">Due: {as.dueDate}</p>
                    </div>
                    {isSubmitted ? (
                      <span className="flex items-center gap-1 text-emerald-500 text-xs font-bold uppercase tracking-wider">
                        <CheckCircle2 size={16} /> Submitted
                      </span>
                    ) : (
                      <button 
                        onClick={() => { setSelectedAssignment(as); setIsModalOpen(true); }}
                        className="bg-[#5A5A40] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                      >
                        <Upload size={14} /> Submit
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {isModalOpen && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
              <div className="bg-white rounded-[32px] p-8 w-full max-w-md shadow-2xl border border-black/5">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-serif font-bold">Submit Assignment</h3>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-black/5 rounded-full">
                    <Plus size={20} className="rotate-45" />
                  </button>
                </div>
                <p className="text-sm text-[#5A5A40]/60 mb-6">Submitting for: <span className="font-bold text-[#1a1a1a]">{selectedAssignment?.title}</span></p>
                <form onSubmit={handleSubmitAssignment} className="space-y-4">
                  <div className="border-2 border-dashed border-black/10 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 text-[#5A5A40]/40">
                    <Upload size={32} />
                    <p className="text-xs font-medium">Click to select or drag and drop file</p>
                    <input 
                      type="text" 
                      placeholder="Simulated file name (e.g. solution.zip)"
                      value={fileName}
                      onChange={(e) => setFileName(e.target.value)}
                      className="w-full mt-4 px-4 py-2 rounded-xl border border-black/10 text-xs text-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                  <button type="submit" className="w-full bg-[#5A5A40] text-white py-4 rounded-xl font-semibold mt-4">Submit Assignment</button>
                </form>
              </div>
            </div>
          )}

          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-black/5">
            <h3 className="text-lg font-serif font-bold mb-6">Learning Materials</h3>
            <div className="grid grid-cols-2 gap-4">
              {data.materials.filter(m => m.courseId === course.id).map(mat => (
                <div key={mat.id} className="p-4 bg-[#F5F5F0] rounded-2xl flex items-center gap-3 cursor-pointer hover:bg-[#5A5A40]/5 transition-all">
                  <FileText size={20} className="text-[#5A5A40]" />
                  <span className="text-sm font-medium text-[#1a1a1a] truncate">{mat.fileName}</span>
                </div>
              ))}
              {data.materials.filter(m => m.courseId === course.id).length === 0 && (
                <p className="text-sm text-[#5A5A40]/40 italic col-span-2">No materials uploaded yet.</p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-black/5">
            <h3 className="text-lg font-serif font-bold mb-6">My Grades</h3>
            <div className="space-y-4">
              {data.submissions.filter(s => s.studentId === user?.id && data.assignments.find(a => a.id === s.assignmentId)?.courseId === course.id).map(sub => (
                <div key={sub.id} className="flex justify-between items-center py-2 border-b border-black/5 last:border-0">
                  <span className="text-sm text-[#5A5A40]/60">{data.assignments.find(a => a.id === sub.assignmentId)?.title}</span>
                  <span className="text-sm font-bold text-[#1a1a1a]">{sub.grade || 'Pending'}</span>
                </div>
              ))}
              {data.submissions.filter(s => s.studentId === user?.id && data.assignments.find(a => a.id === s.assignmentId)?.courseId === course.id).length === 0 && (
                <p className="text-sm text-[#5A5A40]/40 italic">No grades available.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-serif font-bold text-[#1a1a1a]">Student Dashboard</h2>
        <p className="text-[#5A5A40]/60 mt-1">Access your classes, materials, and track your progress.</p>
      </div>

      {selectedCourse ? renderClassDetails(selectedCourse) : (
        <>
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'classes' && renderDashboard()}
          {activeTab === 'announcements' && (
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-black/5">
              <h3 className="text-xl font-serif font-bold mb-6">All Announcements</h3>
              <div className="space-y-6">
                {data.announcements.map(ann => (
                  <div key={ann.id} className="p-6 bg-[#F5F5F0] rounded-3xl">
                    <h4 className="text-lg font-bold text-[#1a1a1a]">{ann.title}</h4>
                    <p className="text-sm text-[#5A5A40]/60 mt-2">{ann.content}</p>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="w-6 h-6 bg-[#5A5A40] rounded-full flex items-center justify-center text-white text-[10px]">A</div>
                      <span className="text-xs font-medium text-[#5A5A40]/40 uppercase tracking-widest">{new Date(ann.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'messages' && (
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-black/5">
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare size={24} className="text-[#5A5A40]" />
                <h3 className="text-xl font-serif font-bold">Instructor Messages</h3>
              </div>
              <div className="text-center py-12">
                <p className="text-[#5A5A40]/40 italic">No messages from instructors.</p>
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
