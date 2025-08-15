import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { NavigationHeader } from "@/components/navigation-header";
import { StudyModal } from "@/components/study-modal";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type TopicWithProgress, type QuestionWithProgress } from "@shared/schema";

const DEMO_USER_ID = "demo-user";

export default function StudyPage() {
  const [studyModalOpen, setStudyModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [studyType, setStudyType] = useState<string>("new");
  const [studyQuestions, setStudyQuestions] = useState<QuestionWithProgress[]>([]);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);

  const { data: topics, isLoading: topicsLoading } = useQuery<TopicWithProgress[]>({
    queryKey: ["/api/topics", "progress", DEMO_USER_ID],
  });

  const startStudySession = async () => {
    if (!selectedTopic && studyType !== "random") return;

    setIsLoadingQuestions(true);
    try {
      let response;
      
      if (studyType === "random") {
        response = await fetch(`/api/quiz/random?limit=20`);
      } else if (studyType === "topic" && selectedTopic) {
        response = await fetch(`/api/topics/${selectedTopic}/questions`);
      } else {
        response = await fetch(`/api/users/${DEMO_USER_ID}/${studyType}`);
      }
      
      const questions = await response.json();
      
      if (questions.length === 0) {
        alert("Nema dostupnih pitanja za odabranu opciju.");
        return;
      }

      setStudyQuestions(questions);
      setStudyModalOpen(true);
    } catch (error) {
      console.error("Failed to load questions:", error);
      alert("Greška pri učitavanju pitanja. Pokušajte ponovo.");
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  const getSelectedTopicTitle = () => {
    if (!selectedTopic) return "";
    const topic = topics?.find(t => t.id === selectedTopic);
    return topic?.title || "";
  };

  return (
    <div className="min-h-screen bg-surface">
      <NavigationHeader />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-graduation-cap text-white text-2xl"></i>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Započni učenje</h1>
            <p className="text-gray-600">Odaberi tip učenja i temu za započinjanje sesije</p>
          </div>

          <div className="max-w-lg mx-auto space-y-6">
            {/* Study Type Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tip učenja
              </label>
              <Select value={studyType} onValueChange={setStudyType}>
                <SelectTrigger data-testid="select-study-type">
                  <SelectValue placeholder="Odaberi tip učenja" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">Nova pitanja</SelectItem>
                  <SelectItem value="review">Ponavljanje</SelectItem>
                  <SelectItem value="difficult">Teška pitanja</SelectItem>
                  <SelectItem value="topic">Specifična tema</SelectItem>
                  <SelectItem value="random">Nasumična pitanja</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Topic Selection (visible only for topic-specific study) */}
            {studyType === "topic" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tema
                </label>
                <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                  <SelectTrigger data-testid="select-topic">
                    <SelectValue placeholder="Odaberi temu" />
                  </SelectTrigger>
                  <SelectContent>
                    {topics?.map((topic) => (
                      <SelectItem key={topic.id} value={topic.id}>
                        {topic.order}. {topic.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Study Type Info */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-2">
                {studyType === "new" && "Nova pitanja"}
                {studyType === "review" && "Ponavljanje"}
                {studyType === "difficult" && "Teška pitanja"}
                {studyType === "topic" && "Specifična tema"}
                {studyType === "random" && "Nasumična pitanja"}
              </h3>
              <p className="text-sm text-gray-600">
                {studyType === "new" && "Uči nova pitanja koja nikad prije nisi vidjeo/la."}
                {studyType === "review" && "Ponovi pitanja koja su spremna za pregled na osnovu spaced repetition algoritma."}
                {studyType === "difficult" && "Vježbaj pitanja koja si označio/la kao teška."}
                {studyType === "topic" && "Uči sva pitanja iz odabrane teme."}
                {studyType === "random" && "Nasumični mix pitanja iz svih tema."}
              </p>
            </div>

            {/* Topic Progress (visible for topic selection) */}
            {studyType === "topic" && selectedTopic && (
              <div className="bg-gray-50 rounded-lg p-4">
                {(() => {
                  const topic = topics?.find(t => t.id === selectedTopic);
                  if (!topic) return null;
                  
                  return (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">{topic.title}</h4>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">
                          {topic.learnedQuestions}/{topic.totalQuestions} naučeno
                        </span>
                        <span className="text-sm text-gray-600">
                          {topic.accuracy}% tačnost
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(topic.learnedQuestions / topic.totalQuestions) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Start Button */}
            <Button
              onClick={startStudySession}
              disabled={isLoadingQuestions || topicsLoading || (studyType === "topic" && !selectedTopic)}
              className="w-full py-3 text-lg"
              data-testid="button-start-study-session"
            >
              {isLoadingQuestions ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Učitava se...
                </>
              ) : (
                <>
                  <i className="fas fa-play mr-2"></i>
                  Započni sesiju
                </>
              )}
            </Button>

            {/* Study Tips */}
            <div className="mt-8 bg-green-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
                Savjeti za efikasno učenje
              </h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Studiraj u kratkim sesijama (20-30 minuta)</li>
                <li>• Koristi spaced repetition - ponavljaj gradivo u intervalima</li>
                <li>• Označavaj teška pitanja za dodatno vježbanje</li>
                <li>• Održavaj dnevni niz učenja</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <StudyModal
        isOpen={studyModalOpen}
        onClose={() => {
          setStudyModalOpen(false);
          setStudyQuestions([]);
        }}
        questions={studyQuestions}
        topicTitle={studyType === "topic" ? getSelectedTopicTitle() : undefined}
        userId={DEMO_USER_ID}
      />
    </div>
  );
}
