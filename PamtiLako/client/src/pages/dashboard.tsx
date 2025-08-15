import { useQuery } from "@tanstack/react-query";
import { NavigationHeader } from "@/components/navigation-header";
import { StatsOverview } from "@/components/stats-overview";
import { TopicCard } from "@/components/topic-card";
import { StudyModal } from "@/components/study-modal";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { type StudyStats, type TopicWithProgress, type QuestionWithProgress } from "@shared/schema";

const DEMO_USER_ID = "demo-user";

export default function Dashboard() {
  const [studyModalOpen, setStudyModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<TopicWithProgress | null>(null);
  const [studyQuestions, setStudyQuestions] = useState<QuestionWithProgress[]>([]);
  const [showAllTopics, setShowAllTopics] = useState(false);

  const { data: stats, isLoading: statsLoading } = useQuery<StudyStats>({
    queryKey: ["/api/users", DEMO_USER_ID, "stats"],
  });

  const { data: topics, isLoading: topicsLoading } = useQuery<TopicWithProgress[]>({
    queryKey: ["/api/topics", "progress", DEMO_USER_ID],
  });

  const { data: newQuestions } = useQuery<QuestionWithProgress[]>({
    queryKey: ["/api/users", DEMO_USER_ID, "new"],
    enabled: false,
  });

  const { data: reviewQuestions } = useQuery<QuestionWithProgress[]>({
    queryKey: ["/api/users", DEMO_USER_ID, "review"],
    enabled: false,
  });

  const { data: difficultQuestions } = useQuery<QuestionWithProgress[]>({
    queryKey: ["/api/users", DEMO_USER_ID, "difficult"],
    enabled: false,
  });

  const handleTopicClick = async (topic: TopicWithProgress) => {
    setSelectedTopic(topic);
    
    try {
      const response = await fetch(`/api/topics/${topic.id}/questions`);
      const questions = await response.json();
      setStudyQuestions(questions);
      setStudyModalOpen(true);
    } catch (error) {
      console.error("Failed to load questions:", error);
    }
  };

  const handleStudyTypeClick = async (type: "new" | "review" | "difficult") => {
    let questions: QuestionWithProgress[] = [];
    
    try {
      const response = await fetch(`/api/users/${DEMO_USER_ID}/${type}`);
      questions = await response.json();
      
      if (questions.length === 0) {
        alert("Nema dostupnih pitanja za ovaj tip učenja.");
        return;
      }
      
      setSelectedTopic(null);
      setStudyQuestions(questions);
      setStudyModalOpen(true);
    } catch (error) {
      console.error("Failed to load questions:", error);
    }
  };

  const displayedTopics = topics ? (showAllTopics ? topics : topics.slice(0, 6)) : [];

  return (
    <div className="min-h-screen bg-surface">
      <NavigationHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsOverview stats={stats || {
          totalQuestions: 0,
          learnedQuestions: 0, 
          forReview: 0,
          weekStreak: 0,
          todayNewQuestions: 0,
          todayReviewQuestions: 0,
          todayDifficultQuestions: 0
        }} isLoading={statsLoading} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Topics Grid */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Teme za učenje</h2>
              <Button onClick={() => handleStudyTypeClick("new")} data-testid="button-start-learning">
                <i className="fas fa-play mr-2"></i>Započni učenje
              </Button>
            </div>
            
            {topicsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
                      </div>
                      <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="h-5 bg-gray-200 rounded w-16"></div>
                        <div className="h-4 bg-gray-200 rounded w-12"></div>
                      </div>
                      <div className="w-24 h-2 bg-gray-200 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {displayedTopics.map((topic) => (
                  <TopicCard 
                    key={topic.id}
                    topic={topic}
                    onClick={() => handleTopicClick(topic)}
                  />
                ))}
              </div>
            )}

            {topics && topics.length > 6 && (
              <div className="mt-6 text-center">
                <Button 
                  variant="secondary"
                  onClick={() => setShowAllTopics(!showAllTopics)}
                  data-testid="button-toggle-topics"
                >
                  <i className={`fas ${showAllTopics ? 'fa-chevron-up' : 'fa-chevron-down'} mr-2`}></i>
                  {showAllTopics ? 'Prikaži manje' : `Prikaži sve teme (${topics.length - 6} više)`}
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar Actions */}
          <div className="space-y-6">
            {/* Study Today Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Danas za učenje</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <i className="fas fa-brain text-white text-sm"></i>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Nova pitanja</p>
                      <p className="text-sm text-gray-600" data-testid="text-new-questions">
                        {stats?.todayNewQuestions || 0} kartica
                      </p>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => handleStudyTypeClick("new")}
                    data-testid="button-study-new"
                  >
                    Uči
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                      <i className="fas fa-repeat text-white text-sm"></i>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Ponavljanje</p>
                      <p className="text-sm text-gray-600" data-testid="text-review-questions">
                        {stats?.todayReviewQuestions || 0} kartice
                      </p>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    variant="secondary"
                    onClick={() => handleStudyTypeClick("review")}
                    data-testid="button-study-review"
                  >
                    Ponovi
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <i className="fas fa-exclamation-triangle text-white text-sm"></i>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Teška pitanja</p>
                      <p className="text-sm text-gray-600" data-testid="text-difficult-questions">
                        {stats?.todayDifficultQuestions || 0} kartica
                      </p>
                    </div>
                  </div>
                  <Button 
                    size="sm"
                    className="bg-accent hover:bg-orange-600"
                    onClick={() => handleStudyTypeClick("difficult")}
                    data-testid="button-study-difficult"
                  >
                    Vježbaj
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Brze akcije</h3>
              <div className="space-y-3">
                <button 
                  className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  data-testid="button-random-quiz"
                >
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-random text-gray-600"></i>
                    <span>Nasumični quiz</span>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400 text-sm"></i>
                </button>
                
                <button 
                  className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  data-testid="button-create-card"
                >
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-plus text-gray-600"></i>
                    <span>Stvori karticu</span>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400 text-sm"></i>
                </button>
                
                <button 
                  className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  data-testid="button-detailed-stats"
                >
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-chart-line text-gray-600"></i>
                    <span>Detaljne statistike</span>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400 text-sm"></i>
                </button>
              </div>
            </div>

            {/* Study Streak */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Niz učenja</h3>
                <div className="flex items-center space-x-1">
                  <i className="fas fa-fire text-accent"></i>
                  <span className="font-bold text-accent" data-testid="text-streak-days">
                    {stats?.weekStreak || 0}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-3">
                {Array.from({ length: 7 }).map((_, i) => {
                  const isActive = i < (stats?.weekStreak || 0);
                  return (
                    <div 
                      key={i}
                      className={`w-6 h-6 rounded-sm ${isActive ? 'bg-secondary' : 'bg-gray-200'}`} 
                      title={['Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub', 'Ned'][i]}
                      data-testid={`streak-day-${i}`}
                    ></div>
                  );
                })}
              </div>
              <p className="text-sm text-gray-600">
                {stats?.weekStreak ? `Nastavi niz - učiš ${stats.weekStreak} dana uzastopno!` : 'Započni svoj niz učenja danas!'}
              </p>
            </div>
          </div>
        </div>
      </main>

      <StudyModal
        isOpen={studyModalOpen}
        onClose={() => {
          setStudyModalOpen(false);
          setSelectedTopic(null);
          setStudyQuestions([]);
        }}
        questions={studyQuestions}
        topicTitle={selectedTopic?.title}
        userId={DEMO_USER_ID}
      />

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around">
          <button className="flex flex-col items-center space-y-1 py-2 text-primary" data-testid="mobile-nav-home">
            <i className="fas fa-home text-xl"></i>
            <span className="text-xs">Početna</span>
          </button>
          
          <button className="flex flex-col items-center space-y-1 py-2 text-gray-500" data-testid="mobile-nav-study">
            <i className="fas fa-book-open text-xl"></i>
            <span className="text-xs">Učenje</span>
          </button>
          
          <button className="flex flex-col items-center space-y-1 py-2 text-gray-500" data-testid="mobile-nav-quiz">
            <i className="fas fa-quiz text-xl"></i>
            <span className="text-xs">Quiz</span>
          </button>
          
          <button className="flex flex-col items-center space-y-1 py-2 text-gray-500" data-testid="mobile-nav-stats">
            <i className="fas fa-chart-bar text-xl"></i>
            <span className="text-xs">Statistike</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
