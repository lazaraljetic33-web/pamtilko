import { type TopicWithProgress } from "@shared/schema";

interface TopicCardProps {
  topic: TopicWithProgress;
  onClick: () => void;
}

export function TopicCard({ topic, onClick }: TopicCardProps) {
  const getStatusColor = () => {
    if (topic.learnedQuestions === 0) return "gray";
    if (topic.accuracy >= 85) return "green";
    if (topic.accuracy >= 70) return "orange";
    return "blue";
  };

  const getStatusText = () => {
    if (topic.learnedQuestions === 0) return "Novo";
    return `${topic.accuracy}% tačnost`;
  };

  const getProgressWidth = () => {
    if (topic.totalQuestions === 0) return "0%";
    return `${Math.round((topic.learnedQuestions / topic.totalQuestions) * 100)}%`;
  };

  const statusColor = getStatusColor();
  const colorClasses = {
    gray: { badge: "bg-gray-400", progress: "bg-gray-400" },
    green: { badge: "bg-secondary", progress: "bg-secondary" },
    orange: { badge: "bg-accent", progress: "bg-accent" },
    blue: { badge: "bg-primary", progress: "bg-primary" }
  };

  const colors = colorClasses[statusColor as keyof typeof colorClasses];

  const getIconColor = () => {
    const iconColors = {
      "fas fa-book": "text-secondary",
      "fas fa-layer-group": "text-primary", 
      "fas fa-landmark": "text-purple-600",
      "fas fa-balance-scale": "text-indigo-600",
      "fas fa-users": "text-secondary",
      "fas fa-crown": "text-yellow-600",
      "fas fa-user-tie": "text-blue-600",
      "fas fa-gavel": "text-gray-700",
      "fas fa-language": "text-green-600",
      "fas fa-shield-alt": "text-red-600",
      "fas fa-building": "text-gray-600",
      "fas fa-vote-yea": "text-primary"
    };
    return iconColors[topic.icon as keyof typeof iconColors] || "text-gray-600";
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
      data-testid={`topic-card-${topic.id}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-2" data-testid={`topic-title-${topic.id}`}>
            {topic.order}. {topic.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3" data-testid={`topic-description-${topic.id}`}>
            {topic.description}
          </p>
        </div>
        <div className={`w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
          <i className={`${topic.icon} ${getIconColor()}`}></i>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span 
            className={`text-xs text-white px-2 py-1 rounded-full ${colors.badge}`}
            data-testid={`topic-progress-badge-${topic.id}`}
          >
            {topic.learnedQuestions}/{topic.totalQuestions} pitanja
          </span>
          <span 
            className="text-xs text-gray-500"
            data-testid={`topic-status-${topic.id}`}
          >
            {getStatusText()}
          </span>
        </div>
        <div className="w-full max-w-24 bg-gray-200 rounded-full h-2 ml-4">
          <div 
            className={`h-2 rounded-full ${colors.progress} transition-all duration-300`} 
            style={{ width: getProgressWidth() }}
            data-testid={`topic-progress-bar-${topic.id}`}
          ></div>
        </div>
      </div>
    </div>
  );
}
