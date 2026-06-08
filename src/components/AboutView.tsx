import React from 'react';
import { CheckCircle2, ChevronRight, Circle, PlayCircle, Star, Users, Video } from 'lucide-react';
import { feedPosts, groupMembers } from '../data';
import communityCover from '../assets/images/community_cover_1780921151047.png';
import courseUi from '../assets/images/course_ui_design_1780921166820.png';
import courseFrontend from '../assets/images/course_frontend_1780921179542.png';

export function AboutView() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
      
      {/* Main Content Column */}
      <div className="lg:col-span-8 flex flex-col gap-12 md:gap-16">
        
        {/* Section 1: Community Hero */}
        <section className="flex flex-col">
          <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden border border-flock-border mb-6">
            <img src={communityCover} alt="Community Cover" className="w-full h-full object-cover" />
          </div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex gap-6 items-end">
              <div className="w-24 h-24 rounded-2xl bg-white border border-flock-border flex items-center justify-center p-2 -mt-12 relative z-10 shadow-sm">
                 <div className="w-full h-full rounded-xl bg-flock-accent flex items-center justify-center text-white font-bold text-4xl">
                   F
                 </div>
              </div>
              <div className="pb-1">
                <h1 className="text-3xl font-bold text-flock-text mb-2 tracking-tight">Flock Creator Hub</h1>
                <p className="text-base text-flock-muted">A modern community platform for creators and educators to build paid or free groups.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 pb-1">
              <button className="bg-flock-card border border-flock-border text-flock-text px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                Browse Community
              </button>
              <button className="bg-flock-accent text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-flock-accent/90 transition-colors">
                Start Here
              </button>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-8 mt-8 pt-6 border-t border-flock-border">
            <div className="flex flex-col">
              <span className="text-2xl font-semibold text-flock-text">2,408</span>
              <span className="text-sm font-medium text-flock-muted uppercase tracking-wider">Members</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-semibold text-flock-text">12</span>
              <span className="text-sm font-medium text-flock-muted uppercase tracking-wider">Courses</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-semibold text-flock-text">45</span>
              <span className="text-sm font-medium text-flock-muted uppercase tracking-wider">Events</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-semibold text-flock-text">8,092</span>
              <span className="text-sm font-medium text-flock-muted uppercase tracking-wider">Discussions</span>
            </div>
          </div>
        </section>

        {/* Section 2: Start Here (Onboarding) */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-flock-text">Start Here</h2>
            <span className="text-sm font-medium text-flock-muted">1/5 Completed</span>
          </div>
          
          <div className="bg-flock-card border border-flock-border rounded-xl p-2">
            <div className="relative">
              <div className="absolute left-6 top-8 bottom-8 w-px bg-flock-border" />
              
              <div className="flexitems-start p-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group">
                <div className="flex gap-4">
                  <div className="relative z-10 w-5 h-5 mt-0.5 rounded-full bg-white text-flock-success">
                    <CheckCircle2 size={20} className="fill-current text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-flock-text mb-1">Introduce Yourself</h3>
                    <p className="text-sm text-flock-muted group-hover:text-flock-text transition-colors">Say hi and tell us what you're working on.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start p-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group">
                <div className="flex gap-4">
                  <div className="relative z-10 w-5 h-5 mt-0.5 rounded-full bg-white text-flock-border group-hover:text-flock-muted transition-colors">
                    <Circle size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-flock-text mb-1">Watch Welcome Video</h3>
                    <p className="text-sm text-flock-muted group-hover:text-flock-text transition-colors">A 2-minute overview of how to get the most out of Flock.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start p-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group">
                <div className="flex gap-4">
                  <div className="relative z-10 w-5 h-5 mt-0.5 rounded-full bg-white text-flock-border group-hover:text-flock-muted transition-colors">
                    <Circle size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-flock-text mb-1">Read Community Guidelines</h3>
                    <p className="text-sm text-flock-muted group-hover:text-flock-text transition-colors">How we keep this space high-signal and supportive.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start p-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group">
                <div className="flex gap-4">
                  <div className="relative z-10 w-5 h-5 mt-0.5 rounded-full bg-white text-flock-border group-hover:text-flock-muted transition-colors">
                    <Circle size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-flock-text mb-1">Complete Your Profile</h3>
                    <p className="text-sm text-flock-muted group-hover:text-flock-text transition-colors">Add your photo, bio, and social links.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start p-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group">
                <div className="flex gap-4">
                  <div className="relative z-10 w-5 h-5 mt-0.5 rounded-full bg-white text-flock-border group-hover:text-flock-muted transition-colors">
                    <Circle size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-flock-text mb-1">Explore First Course</h3>
                    <p className="text-sm text-flock-muted group-hover:text-flock-text transition-colors">Dive into the foundation modules.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 3: Featured Courses */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-flock-text">Featured Courses</h2>
            <button className="text-sm font-medium text-flock-muted hover:text-flock-text flex items-center gap-1 transition-colors">
              View all <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Course Card 1 */}
            <div className="bg-flock-card border border-flock-border rounded-xl overflow-hidden group flex flex-col cursor-pointer">
              <div className="w-full aspect-[16/9] border-b border-flock-border overflow-hidden">
                <img src={courseUi} alt="UI Design Fundamentals" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs font-medium text-flock-muted mb-3">
                  <span className="flex items-center gap-1"><Video size={14} /> 24 Lessons</span>
                  <span>•</span>
                  <span>4h 30m</span>
                </div>
                <h3 className="text-lg font-bold text-flock-text leading-snug mb-2">UI Design Foundations</h3>
                <p className="text-sm text-flock-muted mb-6 flex-1 line-clamp-2">Master the core principles of typography, color, spacing, and modern interface design.</p>
                
                <div className="flex items-center justify-between flex-wrap gap-4 mt-auto">
                  <div className="flex items-center gap-2">
                    <img src={groupMembers[0].avatar} alt="Instructor" className="w-6 h-6 rounded-full" />
                    <span className="text-sm font-medium text-flock-text">{groupMembers[0].name}</span>
                  </div>
                  <div className="flex items-center gap-3 w-full md:w-auto mt-2 md:mt-0">
                     <div className="flex-1 md:w-24 bg-gray-100 rounded-full h-1.5">
                        <div className="bg-flock-accent h-1.5 rounded-full w-[45%]"></div>
                     </div>
                     <span className="text-xs font-medium text-flock-muted">45%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Course Card 2 */}
            <div className="bg-flock-card border border-flock-border rounded-xl overflow-hidden group flex flex-col cursor-pointer">
              <div className="w-full aspect-[16/9] border-b border-flock-border overflow-hidden">
                <img src={courseFrontend} alt="Frontend Mastery" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs font-medium text-flock-muted mb-3">
                  <span className="flex items-center gap-1"><Video size={14} /> 32 Lessons</span>
                  <span>•</span>
                  <span>8h 15m</span>
                </div>
                <h3 className="text-lg font-bold text-flock-text leading-snug mb-2">Modern Frontend Engineering</h3>
                <p className="text-sm text-flock-muted mb-6 flex-1 line-clamp-2">Build robust, performant React applications with modern tooling and architecture patterns.</p>
                
                <div className="flex items-center justify-between flex-wrap gap-4 mt-auto">
                  <div className="flex items-center gap-2">
                    <img src={groupMembers[1].avatar} alt="Instructor" className="w-6 h-6 rounded-full" />
                    <span className="text-sm font-medium text-flock-text">{groupMembers[1].name}</span>
                  </div>
                  <button className="bg-flock-card border border-flock-border text-flock-text px-4 py-1.5 rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors">
                    Start Learning
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

      </div>

      {/* Right Sidebar Column */}
      <div className="lg:col-span-4 flex flex-col gap-12">
        
        {/* Section 4: Upcoming Events */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-flock-text">Upcoming Events</h2>
            <button className="text-sm font-medium text-flock-muted hover:text-flock-text transition-colors">
              Calendar
            </button>
          </div>
          
          <div className="flex flex-col gap-4">
            {/* Event 1 */}
            <div className="bg-flock-card border border-flock-border rounded-xl p-5 hover:border-gray-300 transition-colors cursor-pointer group">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm font-semibold text-flock-accent mb-1">TOMORROW, 10:00 AM</div>
                  <h3 className="text-base font-bold text-flock-text leading-tight">Weekly Q&A Coaching Call</h3>
                </div>
                <div className="w-12 h-12 rounded-lg bg-gray-50 border border-flock-border flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold text-flock-muted uppercase leading-none mb-1">Oct</span>
                  <span className="text-lg font-bold text-flock-text leading-none">12</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <img src={groupMembers[0].avatar} className="w-6 h-6 rounded-full border border-white" />
                    <img src={groupMembers[1].avatar} className="w-6 h-6 rounded-full border border-white" />
                    <img src={groupMembers[2].avatar} className="w-6 h-6 rounded-full border border-white" />
                  </div>
                  <span className="text-xs font-medium text-flock-muted">+42 attending</span>
                </div>
                <button className="text-sm font-medium text-flock-text bg-gray-50 border border-flock-border px-3 py-1.5 rounded-md hover:bg-gray-100 transition-colors">
                  RSVP
                </button>
              </div>
            </div>

            {/* Event 2 */}
            <div className="bg-flock-card border border-flock-border rounded-xl p-5 hover:border-gray-300 transition-colors cursor-pointer group">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm font-semibold text-flock-accent mb-1">THU, OCT 15, 2:00 PM</div>
                  <h3 className="text-base font-bold text-flock-text leading-tight">Design System Workshop</h3>
                </div>
                <div className="w-12 h-12 rounded-lg bg-gray-50 border border-flock-border flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold text-flock-muted uppercase leading-none mb-1">Oct</span>
                  <span className="text-lg font-bold text-flock-text leading-none">15</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <img src={groupMembers[3].avatar} className="w-6 h-6 rounded-full border border-white" />
                    <img src={groupMembers[0].avatar} className="w-6 h-6 rounded-full border border-white" />
                  </div>
                  <span className="text-xs font-medium text-flock-muted">+18 attending</span>
                </div>
                <button className="text-sm font-medium text-flock-text bg-gray-50 border border-flock-border px-3 py-1.5 rounded-md hover:bg-gray-100 transition-colors">
                  RSVP
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Community Highlights */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-flock-text">Community Highlights</h2>
          </div>
          
          <div className="flex flex-col gap-4">
            
            <div className="bg-flock-card border border-flock-border rounded-xl p-5 cursor-pointer hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-2 text-xs font-medium text-flock-muted mb-3">
                <span className="bg-gray-100 px-2 py-1 rounded-md text-flock-text">Wins 🚀</span>
                <span>•</span>
                <span>2d ago</span>
              </div>
              <h3 className="text-base font-semibold text-flock-text mb-2 line-clamp-2">Just landed my first freelance client using the cold email templates!</h3>
              <div className="flex items-center justify-between mt-4 border-t border-gray-100 pt-4">
                <div className="flex items-center gap-2">
                  <img src={groupMembers[1].avatar} className="w-5 h-5 rounded-full" />
                  <span className="text-sm text-flock-muted font-medium">{groupMembers[1].name}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-flock-muted font-medium">
                  <span className="flex items-center gap-1">↑ 124</span>
                  <span className="flex items-center gap-1">💬 32</span>
                </div>
              </div>
            </div>

            <div className="bg-flock-card border border-flock-border rounded-xl p-5 cursor-pointer hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-2 text-xs font-medium text-flock-muted mb-3">
                <span className="bg-gray-100 px-2 py-1 rounded-md text-flock-text">Resources 📚</span>
                <span>•</span>
                <span>4d ago</span>
              </div>
              <h3 className="text-base font-semibold text-flock-text mb-2 line-clamp-2">Compiled a list of my top 50 design inspirations for minimal SaaS apps.</h3>
              <div className="flex items-center justify-between mt-4 border-t border-gray-100 pt-4">
                <div className="flex items-center gap-2">
                  <img src={groupMembers[3].avatar} className="w-5 h-5 rounded-full" />
                  <span className="text-sm text-flock-muted font-medium">{groupMembers[3].name}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-flock-muted font-medium">
                  <span className="flex items-center gap-1">↑ 89</span>
                  <span className="flex items-center gap-1">💬 15</span>
                </div>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
