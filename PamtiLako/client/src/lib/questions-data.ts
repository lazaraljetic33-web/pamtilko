import { type InsertQuestion } from "@shared/schema";

export const questionsData: Record<string, InsertQuestion[]> = {
  "pojam-ustava": [
    {
      topicId: "pojam-ustava",
      question: "Šta je ustav prema definiciji?",
      options: [
        "Najviši opšti pravni akt u sistemu opštih pravnih akata jedne države",
        "Običajni pravni dokument koji reguliše svakodnevne odnose", 
        "Podzakonski akt koji izdaje vlada",
        "Međunarodni sporazum između država"
      ],
      correctAnswer: 0,
      explanation: "Ustav je najviši opšti pravni akt u sistemu opštih pravnih akata jedne države, koji uređuje najbitnije odnose u državi: samu državnu organizaciju i ovlašćenja državnih organa, kao i slobode i prava građana.",
      difficulty: 1
    },
    {
      topicId: "pojam-ustava",
      question: "Ko može podnijeti prijedlog o promjeni ustava Republike Srpske?",
      options: [
        "Samo predsjednik republike",
        "Predsjednik republike, vlada i najmanje 30 zastupnika narodne skupštine",
        "Samo vlada",
        "Bilo koji građanin"
      ],
      correctAnswer: 1,
      explanation: "Prijedlog o promjeni ustava (RS) mogu podnijeti predsjednik republike, vlada i najmanje 30 zastupnika narodne skupštine.",
      difficulty: 2
    },
    {
      topicId: "pojam-ustava", 
      question: "Koliko mora proći minimalno za ponovno prijedlaganje istog prijedloga promjene ustava ako se ne usvoji?",
      options: [
        "1 mjesec",
        "2 mjeseca", 
        "3 mjeseca",
        "6 mjeseci"
      ],
      correctAnswer: 2,
      explanation: "Ako se prijedlog o promjeni ustava ne usvoji, minimalno mora proći 3 mjeseca za ponovno prijedlaganje istog prijedloga.",
      difficulty: 2
    }
  ],
  "odnos-ustava": [
    {
      topicId: "odnos-ustava",
      question: "Na čemu se zasniva odnos između ustava i ostalih pravnih normi u savremenim pravnim sistemima?",
      options: [
        "Principu jednakosti svih akata",
        "Principu hijerarhije pravnih akata",
        "Principu slučajnog redosleda",
        "Principu najnovijeg akta"
      ],
      correctAnswer: 1,
      explanation: "U savremenim pravnim sistemima odnos između ustava i ostalih pravnih normi riješen je primjenom principa hijerarhije pravnih akata, odnosno hijerarhije pravnih normi.",
      difficulty: 1
    },
    {
      topicId: "odnos-ustava",
      question: "Koje mjesto ima ustavno pravo u pravnom sistemu?",
      options: [
        "Na dnu hijerarhije",
        "U sredini hijerarhije",
        "Centralno mjesto, na vrhu hijerarhije",
        "Van hijerarhije"
      ],
      correctAnswer: 2,
      explanation: "Ustav je osnovni formalni izvor prava za svaku granu prava, tako da ustavno pravo ima centralno mjesto u pravnom sistemu, odnosno na vrhu je hijerarhije.",
      difficulty: 1
    }
  ]
};

// Funkcija za kreiranje pitanja u storage-u
export async function initializeQuestionsInStorage() {
  // Ova funkcija će biti pozvana kada se prvi put pokrene aplikacija
  // da inicijalizuje pitanja na osnovu topics u storage-u
  return questionsData;
}
