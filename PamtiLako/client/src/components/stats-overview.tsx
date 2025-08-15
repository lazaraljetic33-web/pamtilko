import { type StudyStats } from "@shared/schema";

interface StatsOverviewProps {
  stats: StudyStats;
  isLoading?: boolean;
}

export function StatsOverview({ stats, isLoading }: StatsOverviewProps) {
  const statCards = [
    {
      title: "Ukupno pitanja",
      value: stats.totalQuestions,
      icon: "fas fa-question-circle",
      color: "blue",
      testId: "stat-total-questions"
    },
    {
      title: "Naučeno",
      value: stats.learnedQuestions,
      icon: "fas fa-check-circle", 
      color: "green",
      testId: "stat-learned"
    },
    {
      title: "Za ponavljanje",
      value: stats.forReview,
      icon: "fas fa-clock",
      color: "orange", 
      testId: "stat-review"
    },
    {
      title: "Tjedni streak",
      value: stats.weekStreak,
      icon: "fas fa-fire",
      color: "purple",
      testId: "stat-streak"
    }
  ];

  const colorClasses = {
    blue: { bg: "bg-blue-100", text: "text-primary", statText: "text-primary" },
    green: { bg: "bg-green-100", text: "text-secondary", statText: "text-secondary" },
    orange: { bg: "bg-orange-100", text: "text-accent", statText: "text-accent" }, 
    purple: { bg: "bg-purple-100", text: "text-purple-600", statText: "text-gray-900" }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="animate-pulse">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-16"></div>
                </div>
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {statCards.map((card) => {
        const colors = colorClasses[card.color as keyof typeof colorClasses];
        return (
          <div 
            key={card.testId}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            data-testid={card.testId}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{card.title}</p>
                <p className={`text-2xl font-bold ${colors.statText}`}>
                  {card.value}
                </p>
              </div>
              <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center`}>
                <i className={`${card.icon} ${colors.text} text-xl`}></i>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
