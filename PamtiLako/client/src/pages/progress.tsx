import { useQuery } from "@tanstack/react-query";
import { NavigationHeader } from "@/components/navigation-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { type StudyStats, type TopicWithProgress, type StudySession } from "@shared/schema";

const DEMO_USER_ID = "demo-user";

export default function ProgressPage() {
  const { data: stats, isLoading: statsLoading } = useQuery<StudyStats>({
    queryKey: ["/api/users", DEMO_USER_ID, "stats"],
  });

  const { data: topics, isLoading: topicsLoading } = useQuery<TopicWithProgress[]>({
    queryKey: ["/api/topics", "progress", DEMO_USER_ID],
  });

  const { data: sessions, isLoading: sessionsLoading } = useQuery<StudySession[]>({
    queryKey: ["/api/users", DEMO_USER_ID, "sessions"],
  });

  const getOverallProgress = () => {
    if (!stats) return 0;
    return Math.round((stats.learnedQuestions / stats.totalQuestions) * 100);
  };

  const getStreakDescription = (streak: number) => {
    if (streak === 0) return "Započni svoj niz učenja danas!";
    if (streak === 1) return "Odličan početak! Nastavi tako.";
    if (streak < 7) return `${streak} dana uzastopno. Izvrsno!`;
    if (streak < 30) return `${streak} dana uzastopno. Fantastično!`;
    return `${streak} dana uzastopno. Nevjeroatan uspjeh!`;
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('bs-BA', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  const getTopicStatusBadge = (topic: TopicWithProgress) => {
    if (topic.learnedQuestions === 0) {
      return <Badge variant="secondary">Novo</Badge>;
    }
    if (topic.accuracy >= 85) {
      return <Badge className="bg-secondary text-white">Savladano</Badge>;
    }
    if (topic.accuracy >= 70) {
      return <Badge className="bg-accent text-white">U toku</Badge>;
    }
    return <Badge className="bg-primary text-white">Početak</Badge>;
  };

  return (
    <div className="min-h-screen bg-surface">
      <NavigationHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Napredak učenja</h1>
          <p className="text-gray-600">Pregled vašeg napretka kroz sve teme ustavnog prava</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Progress Section */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Overall Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <i className="fas fa-chart-line text-primary"></i>
                  <span>Ukupni napredak</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {statsLoading ? (
                  <div className="space-y-4">
                    <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-600">
                        Napredak kroz sve teme
                      </span>
                      <span className="text-sm font-bold text-gray-900" data-testid="overall-progress-percentage">
                        {getOverallProgress()}%
                      </span>
                    </div>
                    <Progress value={getOverallProgress()} className="h-3" data-testid="overall-progress-bar" />
                    <div className="grid grid-cols-3 gap-4 pt-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary" data-testid="progress-total-questions">
                          {stats?.totalQuestions || 0}
                        </div>
                        <div className="text-sm text-gray-600">Ukupno pitanja</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-secondary" data-testid="progress-learned-questions">
                          {stats?.learnedQuestions || 0}
                        </div>
                        <div className="text-sm text-gray-600">Naučeno</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-accent" data-testid="progress-review-questions">
                          {stats?.forReview || 0}
                        </div>
                        <div className="text-sm text-gray-600">Za ponavljanje</div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Topics Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <i className="fas fa-list text-primary"></i>
                  <span>Napredak po temama</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {topicsLoading ? (
                  <div className="space-y-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="flex items-center space-x-4 p-4 border rounded-lg animate-pulse">
                        <div className="w-10 h-10 bg-gray-200 rounded"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-full"></div>
                        </div>
                        <div className="w-16 h-6 bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {topics?.map((topic) => {
                      const progressPercentage = topic.totalQuestions > 0 
                        ? Math.round((topic.learnedQuestions / topic.totalQuestions) * 100)
                        : 0;
                      
                      return (
                        <div 
                          key={topic.id} 
                          className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                          data-testid={`topic-progress-${topic.id}`}
                        >
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <i className={`${topic.icon} text-gray-600`}></i>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-medium text-gray-900 truncate">
                                {topic.order}. {topic.title}
                              </h3>
                              {getTopicStatusBadge(topic)}
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">
                                  {topic.learnedQuestions}/{topic.totalQuestions} pitanja
                                </span>
                                <span className="text-gray-600">
                                  {topic.accuracy}% tačnost
                                </span>
                              </div>
                              <Progress value={progressPercentage} className="h-2" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Sessions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <i className="fas fa-history text-primary"></i>
                  <span>Nedavne sesije</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {sessionsLoading ? (
                  <div className="space-y-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border rounded animate-pulse">
                        <div className="space-y-2">
                          <div className="h-4 bg-gray-200 rounded w-32"></div>
                          <div className="h-3 bg-gray-200 rounded w-24"></div>
                        </div>
                        <div className="h-6 bg-gray-200 rounded w-16"></div>
                      </div>
                    ))}
                  </div>
                ) : sessions && sessions.length > 0 ? (
                  <div className="space-y-3">
                    {sessions.map((session) => (
                      <div 
                        key={session.id} 
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                        data-testid={`session-${session.id}`}
                      >
                        <div>
                          <div className="flex items-center space-x-2">
                            <i className={`fas ${
                              session.sessionType === 'study' ? 'fa-book' :
                              session.sessionType === 'quiz' ? 'fa-question-circle' : 'fa-repeat'
                            } text-gray-500`}></i>
                            <span className="font-medium text-gray-900 capitalize">
                              {session.sessionType === 'study' ? 'Učenje' :
                               session.sessionType === 'quiz' ? 'Quiz' : 'Ponavljanje'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            {formatDate(session.startedAt)}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            {session.correctAnswers}/{session.questionsAnswered}
                          </div>
                          <div className="text-xs text-gray-500">
                            {session.questionsAnswered > 0 
                              ? Math.round((session.correctAnswers / session.questionsAnswered) * 100)
                              : 0}% tačnost
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <i className="fas fa-calendar-times text-gray-400 text-4xl mb-4"></i>
                    <p className="text-gray-600">Nema zabeleženih sesija učenja</p>
                    <p className="text-sm text-gray-500 mt-1">Započnite učenje da vidite ovdje svoj napredak</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            
            {/* Study Streak */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <i className="fas fa-fire text-accent"></i>
                  <span>Niz učenja</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2" data-testid="streak-count">
                    {stats?.weekStreak || 0}
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    {stats?.weekStreak === 1 ? 'dan' : 'dana'} uzastopno
                  </div>
                  <p className="text-sm text-gray-700">
                    {getStreakDescription(stats?.weekStreak || 0)}
                  </p>
                </div>
                
                {/* Weekly Calendar */}
                <div className="mt-6">
                  <div className="grid grid-cols-7 gap-1">
                    {['P', 'U', 'S', 'Č', 'P', 'S', 'N'].map((day, i) => (
                      <div key={i} className="text-center text-xs text-gray-500 mb-1">
                        {day}
                      </div>
                    ))}
                    {Array.from({ length: 7 }).map((_, i) => {
                      const isActive = i < (stats?.weekStreak || 0);
                      return (
                        <div 
                          key={i}
                          className={`aspect-square rounded-sm ${
                            isActive ? 'bg-secondary' : 'bg-gray-200'
                          } transition-colors`}
                          data-testid={`calendar-day-${i}`}
                        ></div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <i className="fas fa-chart-bar text-primary"></i>
                  <span>Performanse</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Ukupna tačnost</span>
                  <span className="font-bold text-gray-900" data-testid="overall-accuracy">
                    {stats && stats.totalQuestions > 0 
                      ? Math.round((stats.learnedQuestions / stats.totalQuestions) * 100)
                      : 0}%
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Najbolja tema</span>
                  <span className="font-bold text-secondary" data-testid="best-topic">
                    {topics && topics.length > 0 
                      ? topics.reduce((best, current) => 
                          current.accuracy > best.accuracy ? current : best
                        ).accuracy + '%'
                      : 'N/A'
                    }
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Tema za poboljšanje</span>
                  <span className="font-bold text-accent" data-testid="improvement-topic">
                    {topics && topics.length > 0 
                      ? topics
                          .filter(t => t.learnedQuestions > 0)
                          .reduce((worst, current) => 
                            current.accuracy < worst.accuracy ? current : worst,
                            topics.find(t => t.learnedQuestions > 0) || topics[0]
                          ).accuracy + '%'
                      : 'N/A'
                    }
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <i className="fas fa-bolt text-accent"></i>
                  <span>Brze akcije</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <button 
                  className="w-full flex items-center justify-between p-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={() => window.location.href = "/study"}
                  data-testid="button-continue-learning"
                >
                  <span>Nastavi učenje</span>
                  <i className="fas fa-arrow-right"></i>
                </button>
                
                <button 
                  className="w-full flex items-center justify-between p-3 bg-accent text-white rounded-lg hover:bg-orange-600 transition-colors"
                  onClick={() => window.location.href = "/quiz"}
                  data-testid="button-take-quiz"
                >
                  <span>Pokreni quiz</span>
                  <i className="fas fa-arrow-right"></i>
                </button>
                
                <button 
                  className="w-full flex items-center justify-between p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  onClick={() => window.location.href = "/"}
                  data-testid="button-dashboard"
                >
                  <span>Početna stranica</span>
                  <i className="fas fa-arrow-right"></i>
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
