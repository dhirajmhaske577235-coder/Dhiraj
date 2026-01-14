
import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Upload, 
  History, 
  LayoutDashboard, 
  Settings, 
  LogOut, 
  ChevronRight, 
  Plus, 
  FileText, 
  BrainCircuit, 
  CheckCircle2,
  Moon,
  Sun,
  Menu,
  X,
  Languages,
  ArrowLeft,
  Download
} from 'lucide-react';
import { View, UserProfile, Question, GeneratedNote, QuizQuestion } from './types';
import { SAMPLE_QUESTIONS, SUBJECTS_BY_SEM } from './constants';
import { generateExamNote, analyzeQuestionPaper, generateQuiz } from './services/geminiService';

// Components
const Navbar = ({ activeView, setView, toggleTheme, isDark }: any) => (
  <nav className={`fixed top-0 left-0 right-0 z-50 px-4 h-16 flex items-center justify-between ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} border-b`}>
    <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('dashboard')}>
      <div className="bg-blue-600 p-1.5 rounded-lg">
        <BookOpen className="text-white w-5 h-5" />
      </div>
      <h1 className="font-bold text-xl tracking-tight hidden sm:block">
        PharmaNotes <span className="text-blue-600">AI</span>
      </h1>
    </div>
    <div className="flex items-center gap-2">
      <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
      <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>
      <div className="flex items-center gap-2 p-1 pl-3 bg-blue-50 dark:bg-slate-800 rounded-full border border-blue-100 dark:border-slate-700">
        <span className="text-sm font-medium text-blue-700 dark:text-blue-400">RGUHS 4th Sem</span>
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">JD</div>
      </div>
    </div>
  </nav>
);

const Sidebar = ({ activeView, setView, isDark }: any) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'input', icon: Upload, label: 'New Paper' },
    { id: 'history', icon: History, label: 'Saved Notes' },
    { id: 'quiz', icon: BrainCircuit, label: 'Quiz Mode' },
  ];

  return (
    <aside className={`fixed left-0 top-16 bottom-0 w-64 hidden md:flex flex-col p-4 border-r ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
      <div className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeView === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </div>
      <button className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-500 transition-colors">
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Logout</span>
      </button>
    </aside>
  );
};

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [isDark, setIsDark] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    university: 'RGUHS',
    semester: '4th Sem',
    onboarded: false
  });
  const [loading, setLoading] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [note, setNote] = useState<GeneratedNote | null>(null);
  const [history, setHistory] = useState<GeneratedNote[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('pharmaNotesHistory');
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  const toggleTheme = () => setIsDark(!isDark);

  const handleGenerateNote = async (q: Question) => {
    setLoading(true);
    setSelectedQuestion(q);
    try {
      const result = await generateExamNote(q.text, q.marks, true);
      const newNote: GeneratedNote = {
        id: Date.now().toString(),
        questionId: q.id,
        questionText: q.text,
        marks: q.marks,
        content: result,
        createdAt: new Date().toISOString()
      };
      setNote(newNote);
      const updatedHistory = [newNote, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('pharmaNotesHistory', JSON.stringify(updatedHistory));
      setView('notes');
    } catch (error) {
      console.error(error);
      alert("Failed to generate note. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuiz = async () => {
    setLoading(true);
    try {
      const questions = await generateQuiz("Pharmaceutics", "Drug Absorption");
      setQuizQuestions(questions);
      setView('quiz');
    } catch (e) {
      alert("Error starting quiz");
    } finally {
      setLoading(false);
    }
  };

  if (view === 'landing') {
    return (
      <div className={`min-h-screen ${isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
        <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col items-center text-center">
          <div className="bg-blue-600 p-4 rounded-3xl mb-8 animate-bounce shadow-xl shadow-blue-500/20">
            <BookOpen className="text-white w-12 h-12" />
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Clear B.Pharm Exams <br />
            <span className="text-blue-600">With AI Models.</span>
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 mb-12 max-w-2xl leading-relaxed">
            The only study companion designed for <span className="font-bold text-slate-800 dark:text-slate-200 underline decoration-blue-500">RGUHS Pattern</span>. 
            Upload papers, get model answers, and master diagrams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <button 
              onClick={() => setView('onboarding')}
              className="px-10 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30 flex items-center justify-center gap-2"
            >
              Get Started for Free <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { icon: FileText, title: 'Exam Pattern Focused', desc: 'Answers strictly follow RGUHS length requirements for 2, 5, and 10 marks.' },
              { icon: Languages, title: 'Hinglish Explanations', desc: 'Complex concepts simplified in Hindi + English mix for better clarity.' },
              { icon: BrainCircuit, title: 'Revision Quizzes', desc: 'AI-generated MCQs to test your knowledge before the big day.' }
            ].map((feat, idx) => (
              <div key={idx} className={`p-6 rounded-3xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} transition-transform hover:-translate-y-1`}>
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-4">
                  <feat.icon className="text-blue-600 w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feat.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (view === 'onboarding') {
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 ${isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
        <div className={`max-w-md w-full p-8 rounded-3xl border shadow-2xl ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
          <h2 className="text-2xl font-bold mb-2">Complete Profile</h2>
          <p className="text-slate-500 mb-8">Tell us about your university to personalize notes.</p>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">University</label>
              <select className={`w-full p-3 rounded-xl border appearance-none ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}>
                <option>RGUHS, Karnataka</option>
                <option>PCI - General</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Current Semester</label>
              <div className="grid grid-cols-2 gap-2">
                {['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'].map(s => (
                  <button 
                    key={s} 
                    onClick={() => setProfile({...profile, semester: `${s} Sem` as any})}
                    className={`p-3 rounded-xl border text-sm font-medium transition-all ${profile.semester.includes(s) ? 'bg-blue-600 text-white border-blue-600' : 'hover:bg-slate-100 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-600'}`}
                  >
                    {s} Sem
                  </button>
                ))}
              </div>
            </div>
            <button 
              onClick={() => setView('dashboard')}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/20"
            >
              Start Learning
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <Navbar activeView={view} setView={setView} toggleTheme={toggleTheme} isDark={isDark} />
      <Sidebar activeView={view} setView={setView} isDark={isDark} />

      <main className="md:ml-64 pt-24 pb-12 px-4 sm:px-8">
        {loading && (
          <div className="fixed inset-0 z-[100] bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <h3 className="text-xl font-bold animate-pulse text-blue-600">Generating AI Notes...</h3>
            <p className="text-slate-500 mt-2">Checking RGUHS answer patterns</p>
          </div>
        )}

        {view === 'dashboard' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Welcome back, Student!</h2>
                <p className="text-slate-500 mt-1">Ready to ace your {profile.semester} exams?</p>
              </div>
              <button 
                onClick={() => setView('input')}
                className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20"
              >
                <Plus className="w-5 h-5" /> Analyze New Paper
              </button>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className={`p-6 rounded-3xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'} shadow-sm`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-green-100 text-green-600 rounded-2xl"><CheckCircle2 className="w-6 h-6" /></div>
                  <span className="text-xs font-bold text-slate-400 uppercase">Preparation</span>
                </div>
                <h3 className="text-4xl font-extrabold mb-1">65%</h3>
                <p className="text-slate-500 text-sm">Course Completion</p>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-4">
                  <div className="bg-green-500 h-2 rounded-full w-[65%]"></div>
                </div>
              </div>

              <div className={`p-6 rounded-3xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'} shadow-sm`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl"><FileText className="w-6 h-6" /></div>
                  <span className="text-xs font-bold text-slate-400 uppercase">Papers</span>
                </div>
                <h3 className="text-4xl font-extrabold mb-1">{history.length}</h3>
                <p className="text-slate-500 text-sm">Generated Notes</p>
                <button onClick={() => setView('history')} className="mt-4 text-blue-600 text-xs font-bold hover:underline flex items-center gap-1">
                  VIEW HISTORY <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className={`p-6 rounded-3xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'} shadow-sm`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-purple-100 text-purple-600 rounded-2xl"><BrainCircuit className="w-6 h-6" /></div>
                  <span className="text-xs font-bold text-slate-400 uppercase">Quiz</span>
                </div>
                <h3 className="text-4xl font-extrabold mb-1">12</h3>
                <p className="text-slate-500 text-sm">Practice Sessions</p>
                <button onClick={handleStartQuiz} className="mt-4 text-purple-600 text-xs font-bold hover:underline flex items-center gap-1">
                  PRACTICE NOW <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            <section>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <FileText className="text-blue-600 w-5 h-5" /> Recent Questions (Sample Paper)
              </h3>
              <div className="space-y-4">
                {SAMPLE_QUESTIONS.map((q) => (
                  <div 
                    key={q.id}
                    className={`group p-5 rounded-2xl border ${isDark ? 'bg-slate-900 border-slate-800 hover:border-blue-600' : 'bg-white border-slate-100 hover:border-blue-200'} transition-all cursor-pointer flex items-center justify-between`}
                    onClick={() => handleGenerateNote(q)}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`mt-1 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        q.marks === 10 ? 'bg-red-50 text-red-600' : q.marks === 5 ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {q.marks}
                      </div>
                      <div>
                        <p className="font-semibold leading-tight group-hover:text-blue-600 transition-colors">{q.text}</p>
                        <div className="flex gap-4 mt-2">
                          <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-slate-500">{q.subject}</span>
                          {q.isRepeated && <span className="text-xs px-2 py-0.5 bg-yellow-50 text-yellow-600 rounded font-bold">REPEATED 3x</span>}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'input' && (
          <div className="max-w-2xl mx-auto">
            <button onClick={() => setView('dashboard')} className="flex items-center gap-2 text-slate-500 mb-6 hover:text-blue-600">
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </button>
            <h2 className="text-3xl font-bold mb-8">Analyze Question Paper</h2>
            <div className={`p-8 rounded-3xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-6`}>
              <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-3xl group hover:border-blue-400 transition-colors cursor-pointer bg-slate-50 dark:bg-slate-800/50">
                <Upload className="w-12 h-12 text-slate-400 group-hover:text-blue-500 mb-4 transition-colors" />
                <p className="font-bold text-center">Drag & Drop RGUHS Question Paper</p>
                <p className="text-xs text-slate-500 mt-2">Supports PDF, JPG, PNG (Max 10MB)</p>
                <input type="file" className="hidden" id="file-upload" />
                <label htmlFor="file-upload" className="mt-6 px-6 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-full font-bold text-sm shadow-sm hover:shadow-md transition-all">
                  Browse Files
                </label>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 dark:border-slate-700"></div></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="px-2 bg-white dark:bg-slate-900 text-slate-400 font-bold">OR PASTE TEXT</span></div>
              </div>

              <textarea 
                className={`w-full h-40 p-4 rounded-2xl border focus:ring-2 focus:ring-blue-500 outline-none transition-all ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                placeholder="Paste the questions here to extract marks and identify repeated ones..."
              ></textarea>

              <button 
                onClick={() => setView('dashboard')}
                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-xl shadow-blue-500/20"
              >
                Scan with AI
              </button>
            </div>
          </div>
        )}

        {view === 'notes' && note && (
          <div className="max-w-4xl mx-auto space-y-6">
             <header className="flex items-center justify-between sticky top-[64px] z-40 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md py-4 border-b border-slate-200 dark:border-slate-800">
                <button onClick={() => setView('dashboard')} className="flex items-center gap-2 text-slate-500 hover:text-blue-600">
                  <ArrowLeft className="w-4 h-4" /> Dashboard
                </button>
                <div className="flex gap-2">
                  <button className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800"><Download className="w-5 h-5" /></button>
                  <button className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700">Download PDF</button>
                </div>
             </header>

             <article className={`p-8 sm:p-12 rounded-3xl border shadow-xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex items-center gap-3 mb-8">
                  <span className={`px-4 py-1 rounded-full text-sm font-bold ${note.marks === 10 ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                    {note.marks} MARKS
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="text-slate-500 font-medium">Exam-Ready Model Answer</span>
                </div>

                <h1 className="text-3xl font-extrabold mb-10 leading-tight">{note.questionText}</h1>

                <section className="space-y-10">
                  <div>
                    <h3 className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-4">Definition</h3>
                    <p className="text-xl leading-relaxed font-medium">{note.content.definition}</p>
                  </div>

                  <div className="space-y-8">
                    {note.content.headings.map((h, i) => (
                      <div key={i} className="border-l-4 border-blue-500 pl-6 py-2">
                        <h4 className="text-xl font-bold mb-4">{h.title}</h4>
                        <ul className="space-y-3">
                          {h.points.map((p, pi) => (
                            <li key={pi} className="flex items-start gap-3">
                              <span className="mt-2 w-1.5 h-1.5 bg-slate-300 rounded-full shrink-0"></span>
                              <span className="text-slate-700 dark:text-slate-300 leading-relaxed">{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {note.content.diagramInstruction && (
                    <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-900/50">
                      <h4 className="flex items-center gap-2 font-bold mb-3">
                        <Plus className="w-5 h-5 text-blue-600" /> Diagram Suggestion
                      </h4>
                      <p className="text-sm italic text-slate-600 dark:text-slate-400 leading-relaxed">{note.content.diagramInstruction}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10 border-t border-slate-100 dark:border-slate-800">
                    <div>
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Keywords to Underline</h3>
                      <div className="flex flex-wrap gap-2">
                        {note.content.keywords.map(k => (
                          <span key={k} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-bold border border-slate-200 dark:border-slate-700">{k}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Exam Tips</h3>
                      <ul className="space-y-2">
                        {note.content.examTips.map(t => (
                          <li key={t} className="text-sm text-green-600 font-medium flex gap-2">
                            <CheckCircle2 className="w-4 h-4 shrink-0" /> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {note.content.hinglishExplanation && (
                    <div className="mt-12 p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-200 dark:border-slate-700">
                      <h4 className="flex items-center gap-2 font-bold mb-4 text-orange-600 uppercase tracking-widest text-xs">
                        <Languages className="w-4 h-4" /> Conceptual Clarity (Hinglish)
                      </h4>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed italic">{note.content.hinglishExplanation}</p>
                    </div>
                  )}
                </section>
             </article>
          </div>
        )}

        {view === 'quiz' && quizQuestions.length > 0 && (
          <div className="max-w-3xl mx-auto py-12">
            <h2 className="text-3xl font-bold mb-8 text-center">Practice Quiz</h2>
            <div className="space-y-8">
              {quizQuestions.map((q, idx) => (
                <div key={idx} className={`p-8 rounded-3xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <p className="text-sm font-bold text-blue-600 mb-2">QUESTION {idx + 1}</p>
                  <h3 className="text-xl font-bold mb-6">{q.question}</h3>
                  <div className="space-y-3 mb-6">
                    {q.options.map((opt, oIdx) => (
                      <button key={oIdx} className={`w-full text-left p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-slate-800 transition-all flex items-center justify-between group`}>
                        <span>{opt}</span>
                        <div className="w-5 h-5 rounded-full border border-slate-300 group-hover:border-blue-500"></div>
                      </button>
                    ))}
                  </div>
                  <details className="cursor-pointer group">
                    <summary className="text-sm font-bold text-slate-400 hover:text-blue-600 transition-colors">SEE CORRECT ANSWER & EXPLANATION</summary>
                    <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/50 rounded-2xl">
                      <p className="font-bold text-green-600 mb-2">Answer: {q.options[q.correctAnswer]}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{q.explanation}</p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <button onClick={() => setView('dashboard')} className="px-12 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-xl shadow-blue-500/20 transition-all">
                End Session
              </button>
            </div>
          </div>
        )}

        {view === 'history' && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Generated Notes Library</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {history.length > 0 ? history.map((h) => (
                <div 
                  key={h.id} 
                  className={`p-6 rounded-3xl border hover:shadow-xl transition-all cursor-pointer ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
                  onClick={() => {
                    setNote(h);
                    setView('notes');
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${h.marks === 10 ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>{h.marks}M</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">{new Date(h.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-4 line-clamp-2 leading-snug">{h.questionText}</h3>
                  <div className="flex items-center gap-2 text-blue-600 text-sm font-bold">
                    View Answer <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              )) : (
                <div className="col-span-full py-20 text-center space-y-4">
                  <div className="bg-slate-100 dark:bg-slate-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                    <History className="text-slate-400 w-8 h-8" />
                  </div>
                  <p className="text-slate-500 font-medium">No saved notes yet.</p>
                  <button onClick={() => setView('dashboard')} className="text-blue-600 font-bold hover:underline">Start analyzing papers</button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
