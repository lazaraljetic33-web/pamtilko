import { type InsertQuestion } from "@shared/schema";

export const constitutionalLawQuestions: Record<string, InsertQuestion[]> = {
  // Pojam ustava, postupak za promjenu i donošenje ustava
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
    },
    {
      topicId: "pojam-ustava",
      question: "Kakva većina je potrebna u narodnoj skupštini da se odluči o prijedlogu promjene ustava?",
      options: [
        "Obična većina (50% + 1)",
        "Dvije trećine od ukupnih glasova",
        "Tri četvrtine od ukupnih glasova",
        "Jednoglasno"
      ],
      correctAnswer: 1,
      explanation: "O prijedlogu da se pristupi promjeni ustava odlučuje narodna skupština većinskim glasom (dvije trećine od ukupnih glasova).",
      difficulty: 2
    },
    {
      topicId: "pojam-ustava",
      question: "Ustavi mogu biti klasifikovani kao:",
      options: [
        "Samo pisani",
        "Samo nepisani",
        "Pisani i nepisani, rigidni i fleksibilni",
        "Samo rigidni"
      ],
      correctAnswer: 2,
      explanation: "Ustavi mogu biti pisani i nepisani, rigidni i fleksibilni.",
      difficulty: 1
    }
  ],

  // Odnos ustava i drugih pravnih normi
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
    },
    {
      topicId: "odnos-ustava",
      question: "Ko je na vrhu nadležnosti svih pravnih normi u BiH?",
      options: [
        "Predsjedništvo BiH",
        "Parlamentarna skupština BiH",
        "Ustavni sud BiH",
        "Vijeće ministara BiH"
      ],
      correctAnswer: 2,
      explanation: "Na vrhu nadležnosti svih pravnih normi u BiH je ustavni sud BiH.",
      difficulty: 2
    },
    {
      topicId: "odnos-ustava",
      question: "Šta Ustav Republike Srpske nalaže o odnosu drugih zakona prema ustavu?",
      options: [
        "Ostali zakoni mogu biti u suprotnosti sa ustavom",
        "Svi ostali zakoni, statuti i opšti pravni akti moraju biti u saglasnosti sa ustavom Republike Srpske",
        "Ustav je samo preporuka",
        "Ostali zakoni imaju prednost nad ustavom"
      ],
      correctAnswer: 1,
      explanation: "Ustav Republike Srpske nalaže da svi ostali zakoni, statuti i opšti pravni akti moraju biti u saglasnosti sa ustavom Republike Srpske.",
      difficulty: 2
    }
  ],

  // Ustav i ustavno uređenje BiH
  "ustav-bih": [
    {
      topicId: "ustav-bih",
      question: "Kada je potpisan Ustav BiH?",
      options: [
        "14. decembra 1995. godine",
        "21. novembra 1995. godine",
        "1. januara 1996. godine",
        "15. oktobra 1995. godine"
      ],
      correctAnswer: 0,
      explanation: "Ustav BiH je potpisan 14. decembra 1995. godine.",
      difficulty: 1
    },
    {
      topicId: "ustav-bih",
      question: "Tekst ustava BiH je:",
      options: [
        "1. aneks usvojenog mirovnog sporazuma",
        "2. aneks usvojenog mirovnog sporazuma",
        "3. aneks usvojenog mirovnog sporazuma",
        "4. aneks usvojenog mirovnog sporazuma"
      ],
      correctAnswer: 3,
      explanation: "Tekst ustava BiH je 4. aneks usvojenog mirovnog sporazuma.",
      difficulty: 2
    },
    {
      topicId: "ustav-bih",
      question: "BiH je definisana kao:",
      options: [
        "Federalna država",
        "Unitarna država",
        "Demokratska država koja funkcioniše u skladu sa zakonom i na osnovu slobodnih i demokratskih izbora",
        "Konfederalna država"
      ],
      correctAnswer: 2,
      explanation: "BiH je definisana kao demokratska država koja funkcioniše u skladu sa zakonom i na osnovu slobodnih i demokratskih izbora.",
      difficulty: 1
    },
    {
      topicId: "ustav-bih",
      question: "Od kojih entiteta se sastoji BiH?",
      options: [
        "Federacije BiH i Brčko Distrikta",
        "Federacije BiH i Republike Srpske",
        "Republike Srpske i Brčko Distrikta",
        "Tri kantona"
      ],
      correctAnswer: 1,
      explanation: "BiH je ustavom definisana kao država koja se sastoji iz 2 entiteta: Federacije BiH i Republike Srpske.",
      difficulty: 1
    },
    {
      topicId: "ustav-bih",
      question: "Ko određuje državljanstvo BiH?",
      options: [
        "Entiteti",
        "Parlamentarna skupština BiH",
        "Predsjedništvo BiH",
        "Ustavni sud BiH"
      ],
      correctAnswer: 1,
      explanation: "Postoji državljanstvo BiH kojeg određuje parlamentarna skupština i državljanstvo entiteta kojeg određuju entiteti.",
      difficulty: 2
    }
  ],

  // Nadležnosti i odnosi između BiH i entiteta
  "nadleznosti-bih": [
    {
      topicId: "nadleznosti-bih",
      question: "Za koju oblast su nadležne institucije BiH?",
      options: [
        "Samo unutrašnju politiku",
        "Vanjsku politiku, vanjskotrgovinsku i carinsku politiku, monetarnu politiku",
        "Samo monetarnu politiku",
        "Samo carinsku politiku"
      ],
      correctAnswer: 1,
      explanation: "Institucije BiH su nadležne između ostalog za vanjsku politiku, vanjskotrgovinsku i carinsku politiku, monetarnu politiku, finansiranje institucija i međunarodnih obaveza BiH, politiku useljivanja i izbjeglica, provođenje međunarodnih i međuentitetskih pravnih propisa.",
      difficulty: 2
    },
    {
      topicId: "nadleznosti-bih",
      question: "Da li entiteti imaju pravo uspostavljanja paralelnih odnosa sa susjednim državama?",
      options: [
        "Ne, to je zabranjeno",
        "Da, bez ograničenja",
        "Da, sukladno suverenitetu i teritorijalnom integritetu BiH",
        "Samo uz odobrenje Predsjedništva"
      ],
      correctAnswer: 2,
      explanation: "Institucije entiteta imaju pravo uspostavljati paralelne odnose sa susjednim državama sukladno suverenitetu i teritorijalnom integritetu BiH.",
      difficulty: 2
    },
    {
      topicId: "nadleznosti-bih",
      question: "Pod čijom nadležnosti su vladine funkcije koje ustavom nisu izričito dodijeljene institucijama BiH?",
      options: [
        "Parlamentarne skupštine BiH",
        "Predsjedništva BiH",
        "Entiteta",
        "Ustavnog suda BiH"
      ],
      correctAnswer: 2,
      explanation: "Sve vladine funkcije koje ustavom nisu izričito dodijeljene institucijama BiH su pod nadležnosti entiteta.",
      difficulty: 2
    },
    {
      topicId: "nadleznosti-bih",
      question: "Šta se dešava ako entiteti donose odluke koje se protive ustavu?",
      options: [
        "Ništa se ne dešava",
        "Entiteti se pokoravaju ustavu BiH",
        "Ustav se mijenja",
        "Entiteti mogu ignorisati ustav"
      ],
      correctAnswer: 1,
      explanation: "Za sve odluke koje se protive ustavu, entiteti se pokoravaju ustavu BiH.",
      difficulty: 1
    },
    {
      topicId: "nadleznosti-bih",
      question: "Da li entiteti mogu sklapati sporazume sa državama?",
      options: [
        "Ne, to je zabranjeno",
        "Da, bez ograničenja",
        "Da, uz saglasnost parlamentarne skupštine",
        "Samo unutar BiH"
      ],
      correctAnswer: 2,
      explanation: "Svaki entitet može sklapati sporazume sa državama uz saglasnost parlamentarne skupštine.",
      difficulty: 2
    }
  ],

  // Parlamentarna skupština BiH
  "parlamentarna-skupstina": [
    {
      topicId: "parlamentarna-skupstina",
      question: "Od koliko domova se sastoji Parlamentarna skupština BiH?",
      options: [
        "Jednog doma",
        "Dva doma",
        "Tri doma",
        "Četiri doma"
      ],
      correctAnswer: 1,
      explanation: "Parlamentarna skupština ima dva doma: dom naroda i zastupnički dom.",
      difficulty: 1
    },
    {
      topicId: "parlamentarna-skupstina",
      question: "Od koliko delegata se sastoji Dom naroda?",
      options: [
        "10 delegata",
        "15 delegata (10 iz Federacije i 5 iz RS)",
        "20 delegata",
        "42 delegata"
      ],
      correctAnswer: 1,
      explanation: "Dom naroda se sastoji od 15 delegata (10 iz Federacije i 5 iz RS).",
      difficulty: 2
    },
    {
      topicId: "parlamentarna-skupstina",
      question: "Ko bira delegate iz Federacije u Dom naroda?",
      options: [
        "Građani direktno",
        "Delegati Doma naroda Federacije",
        "Predsjedništvo BiH",
        "Narodna skupština RS"
      ],
      correctAnswer: 1,
      explanation: "Delegate iz Federacije biraju delegati Doma naroda Federacije.",
      difficulty: 2
    },
    {
      topicId: "parlamentarna-skupstina",
      question: "Od koliko članova se sastoji Zastupnički dom?",
      options: [
        "15 članova",
        "28 članova (dvije trećine iz Federacije, jedna iz RS)",
        "42 člana (dvije trećine iz Federacije, jedna iz RS)",
        "60 članova"
      ],
      correctAnswer: 2,
      explanation: "Zastupnički dom se sastoji od 42 člana (dvije trećine iz Federacije, jedna iz RS).",
      difficulty: 2
    },
    {
      topicId: "parlamentarna-skupstina",
      question: "Kako se biraju članovi Zastupničkog doma?",
      options: [
        "Indirektno preko entiteta",
        "Direktno iz entiteta sukladno prema izbornom zakonu",
        "Imenuje ih Predsjedništvo",
        "Biraju ih lokalne skupštine"
      ],
      correctAnswer: 1,
      explanation: "Biraju se direktno iz entiteta sukladno prema izbornom zakonu.",
      difficulty: 2
    },
    {
      topicId: "parlamentarna-skupstina",
      question: "Šta je potrebno za donošenje zakona u Parlamentarnoj skupštini?",
      options: [
        "Saglasnost samo jednog doma",
        "Saglasnost oba doma",
        "Saglasnost Predsjedništva",
        "Saglasnost entiteta"
      ],
      correctAnswer: 1,
      explanation: "Za donošenje zakona potrebna je saglasnost oba doma, a oni odlučuju glasanjem (dvije trećine potrebne uglavnom).",
      difficulty: 2
    }
  ],

  // Predsjedništvo BiH
  "predsjednistvo-bih": [
    {
      topicId: "predsjednistvo-bih",
      question: "Od koliko članova se sastoji Predsjedništvo BiH?",
      options: [
        "Jednog člana",
        "Dva člana",
        "3 člana (bošnjak, hrvat i srbin)",
        "Pet članova"
      ],
      correctAnswer: 2,
      explanation: "Predsjedništvo BiH se sastoji iz 3 člana, bošnjaka, hrvata i srbina, koji su izabrani direktno iz entiteta.",
      difficulty: 1
    },
    {
      topicId: "predsjednistvo-bih",
      question: "Kako se biraju članovi Predsjedništva?",
      options: [
        "Indirektno preko parlamenta",
        "Direktno iz entiteta glasanjem prema izbornom zakonu",
        "Imenuje ih Parlamentarna skupština",
        "Biraju se žrebom"
      ],
      correctAnswer: 1,
      explanation: "Biraju se glasanjem prema izbornom zakonu, svaki građanin glasa za popunjavanje mjesta.",
      difficulty: 2
    },
    {
      topicId: "predsjednistvo-bih",
      question: "Koliko je trajao mandat članova Predsjedništva na prvim izborima?",
      options: [
        "1 godina",
        "2 godine",
        "3 godine",
        "4 godine"
      ],
      correctAnswer: 1,
      explanation: "Mandat članova na prvim izborima traje (trajao) 2 godine, a budućih (sadašnjih) 4 godine.",
      difficulty: 2
    },
    {
      topicId: "predsjednistvo-bih",
      question: "Da li članovi Predsjedništva imaju pravo na uzastopni mandat?",
      options: [
        "Ne, nemaju nikakvo pravo na ponovni mandat",
        "Da, imaju pravo na jedan uzastopni mandat",
        "Da, mogu se birati neograničeno",
        "Da, ali samo dvije godine"
      ],
      correctAnswer: 1,
      explanation: "Članovi imaju pravo na jedan uzastopni mandat, a sljedeće 4 godine nemaju pravo da budu birani.",
      difficulty: 2
    },
    {
      topicId: "predsjednistvo-bih",
      question: "Za šta je nadležno Predsjedništvo BiH?",
      options: [
        "Samo unutrašnju politiku",
        "Vođenje vanjske politike BiH, imenovanje veleposlanika BiH",
        "Samo vojnu politiku",
        "Samo ekonomsku politiku"
      ],
      correctAnswer: 1,
      explanation: "Predsjedništvo je nadležno za vođenje vanjske politike BiH, imenovanje veleposlanika BiH (Federacija ne može izabrati više od dvije trećine), zastupanje BiH u međunarodnim organizacijama i institucijama, vođenje pregovora o sklapanju međunarodnih ugovora, izvršavanje odluka parlamentarne skupštine.",
      difficulty: 2
    }
  ],

  // Savjet ministara BiH
  "savjet-ministara": [
    {
      topicId: "savjet-ministara",
      question: "Ko imenuje predsjedavajućeg Vijeća ministara?",
      options: [
        "Parlamentarna skupština",
        "Predsjedništvo BiH",
        "Entiteti",
        "Ustavni sud"
      ],
      correctAnswer: 1,
      explanation: "Predsjedništvo imenuje predsjedavajućeg Vijeća ministara.",
      difficulty: 2
    },
    {
      topicId: "savjet-ministara",
      question: "Ko imenuje ministre u Vijeću ministara?",
      options: [
        "Parlamentarna skupština",
        "Predsjedavajući Vijeća ministara",
        "Predsjedništvo BiH",
        "Entiteti"
      ],
      correctAnswer: 1,
      explanation: "Predsjedavajući imenuje ministra vanjskih poslova, ministra za vanjsku trgovinu i druge ministre.",
      difficulty: 2
    },
    {
      topicId: "savjet-ministara",
      question: "Da li Federacija može imenovati više od dvije trećine svih ministara?",
      options: [
        "Da, može",
        "Ne, ne može imenovati više od dvije trećine svih ministara",
        "Može imenovanje samo polovinu",
        "Nema ograničenja"
      ],
      correctAnswer: 1,
      explanation: "Federacija ne može imenovati više od dvije trećine svih ministara.",
      difficulty: 2
    },
    {
      topicId: "savjet-ministara",
      question: "Šta se dešava ako Parlamentarna skupština izglasa nepovjerenje Vijeću ministara?",
      options: [
        "Ništa se ne dešava",
        "Vijeće ministara dužno je dati ostavku",
        "Mijenja se ustav",
        "Raspuštaju se entiteti"
      ],
      correctAnswer: 1,
      explanation: "Vijeće ministara dužno je dati ostavku ako mu Parlamentarna skupština izglasi nepovjerenje.",
      difficulty: 2
    },
    {
      topicId: "savjet-ministara",
      question: "Koja ministarstva postoje u Vijeću ministara BiH?",
      options: [
        "Samo ministarstvo vanjskih poslova",
        "Ministarstva: inostranih poslova, sigurnosti, odbrane, finansije i trezora, pravde, vanjske trgovine i ekonomski odnosa, komunikacije i prometa, ljudskih prava i izbjeglica, civilnih poslova",
        "Samo tri ministarstva",
        "Ministarstva po entitetima"
      ],
      correctAnswer: 1,
      explanation: "Imaju ministarstva: inostranih poslova, sigurnosti, odbrane, finansije i trezora, pravde, vanjske trgovine i ekonomski odnosa, komunikacije i prometa, ljudskih prava i izbjeglica, civilnih poslova.",
      difficulty: 3
    }
  ],

  // Osnovna načela ustava RS
  "osnovna-nacela-rs": [
    {
      topicId: "osnovna-nacela-rs",
      question: "Na čemu se temelji ustavno uređenje Republike Srpske?",
      options: [
        "Samo na parlamentarnoj demokratiji",
        "Garantovanju i zaštiti ljudskih sloboda i prava, obezbjeđenju ravnopravnosti konstitutivnih naroda, socijalnoj pravdi",
        "Samo na tržišnoj privredi",
        "Samo na višestranačkom sistemu"
      ],
      correctAnswer: 1,
      explanation: "Ustavno uređenje RS temelji se na: garantovanju i zaštiti ljudskih sloboda i prava, obezbjeđenju ravnopravnosti konstitutivnih naroda, socijalnoj pravdi, tržišnoj privredi, višestranačkom sistemu, parlamentarnoj demokratiji i podijeli vlasti, slobodnim izborima, lokalnoj samoupravi, zaštiti prava manjina.",
      difficulty: 2
    },
    {
      topicId: "osnovna-nacela-rs",
      question: "Da li ustavno uređenje RS uključuje tržišnu privredu?",
      options: [
        "Ne, ne uključuje",
        "Da, tržišna privreda je jedno od osnova",
        "Samo djelomično",
        "Nije definirano"
      ],
      correctAnswer: 1,
      explanation: "Tržišna privreda je jedna od osnova na kojima se temelji ustavno uređenje RS.",
      difficulty: 1
    },
    {
      topicId: "osnovna-nacela-rs",
      question: "Da li je lokalna samouprava jedan od temelja ustavnog uređenja RS?",
      options: [
        "Ne, nije",
        "Da, lokalna samouprava je jedan od temelja",
        "Samo u određenim slučajevima",
        "Nije jasno definirano"
      ],
      correctAnswer: 1,
      explanation: "Lokalna samouprava je jedan od temelja na kojima se zasniva ustavno uređenje RS.",
      difficulty: 1
    },
    {
      topicId: "osnovna-nacela-rs",
      question: "Da li ustavno uređenje RS uključuje zaštitu prava manjina?",
      options: [
        "Ne, ne uključuje",
        "Da, zaštita prava manjina je jedan od temelja",
        "Samo za određene manjine",
        "Nije spomenuto"
      ],
      correctAnswer: 1,
      explanation: "Zaštita prava manjina je jedan od temelja ustavnog uređenja RS.",
      difficulty: 1
    }
  ],

  // Pismo, jezik i državna obilježja u RS
  "pismo-jezik-rs": [
    {
      topicId: "pismo-jezik-rs",
      question: "Koji su službeni jezici u Republici Srpskoj?",
      options: [
        "Samo srpski jezik",
        "Jezik srpskoga naroda, jezik bošnjačkog naroda i jezik hrvatskog naroda",
        "Samo bosanski jezik",
        "Engleski i srpski"
      ],
      correctAnswer: 1,
      explanation: "Službeni jezici u RS su jezik srpskoga naroda, jezik bošnjačkog naroda i jezik hrvatskog naroda.",
      difficulty: 1
    },
    {
      topicId: "pismo-jezik-rs",
      question: "Koja su službena pisma u Republici Srpskoj?",
      options: [
        "Samo ćirilica",
        "Samo latinica",
        "Ćirilica i latinica",
        "Samo arapsko pismo"
      ],
      correctAnswer: 2,
      explanation: "Službena pisma su ćirilica i latinica.",
      difficulty: 1
    },
    {
      topicId: "pismo-jezik-rs",
      question: "Da li druge jezičke grupe mogu koristiti svoje jezike u službenoj upotrebi?",
      options: [
        "Ne, to nije dozvoljeno",
        "Da, na mjestima gdje žive druge jezičke grupe u službenoj upotrebi su i njihovi jezici i pisma na način određen zakonom",
        "Samo u privatnom razgovoru",
        "Samo uz posebnu dozvolu"
      ],
      correctAnswer: 1,
      explanation: "Na mjestima gdje žive druge jezičke grupe u službenoj upotrebi su i njihovi jezici i pisma na način određen zakonom.",
      difficulty: 2
    },
    {
      topicId: "pismo-jezik-rs",
      question: "Šta Republika Srpska ima kao državna obilježja?",
      options: [
        "Samo zastavu",
        "Zastavu, grb i himnu",
        "Samo himnu",
        "Samo grb"
      ],
      correctAnswer: 1,
      explanation: "Republika ima zastavu, grb i himnu.",
      difficulty: 1
    },
    {
      topicId: "pismo-jezik-rs",
      question: "Kako se određuje izgled, muzika i tekst državnih obilježja RS?",
      options: [
        "Odlukom vlade",
        "Ustavnim zakonom",
        "Referendumom",
        "Predsjedničkim dekretom"
      ],
      correctAnswer: 1,
      explanation: "Izgled, muzika i tekst se određuje ustavnim zakonom.",
      difficulty: 2
    }
  ],

  // Ustavna prava i slobode
  "ustavna-prava": [
    {
      topicId: "ustavna-prava",
      question: "Da li su građani RS ravnopravni u slobodama, pravima i dužnostima?",
      options: [
        "Ne, nisu",
        "Da, građani RS su ravnopravni u slobodama, pravima i dužnostima i jednaki pred zakonima",
        "Samo djelomično",
        "Ovisi o nacionalnosti"
      ],
      correctAnswer: 1,
      explanation: "Građani RS su ravnopravni u slobodama, pravima i dužnostima i jednaki pred zakonima.",
      difficulty: 1
    },
    {
      topicId: "ustavna-prava",
      question: "Da li svako ima pravo na život?",
      options: [
        "Ne, to nije garantovano",
        "Da, svako ima pravo na život",
        "Samo građani RS",
        "Samo određene kategorije"
      ],
      correctAnswer: 1,
      explanation: "Svako ima pravo na život.",
      difficulty: 1
    },
    {
      topicId: "ustavna-prava",
      question: "Kada se lične slobode mogu lišiti?",
      options: [
        "Nikad",
        "Samo po postupcima određenim zakonom",
        "Po želji vlasti",
        "Bez ograničenja"
      ],
      correctAnswer: 1,
      explanation: "Svako ima pravo na slobodu i ličnu bezbjednost (lične slobode se mogu lišiti samo po postupcima određenim zakonom).",
      difficulty: 2
    },
    {
      topicId: "ustavna-prava",
      question: "Sa koliko godina građanin stiče pravo glasanja?",
      options: [
        "16 godina",
        "18 godina",
        "21 godina",
        "25 godina"
      ],
      correctAnswer: 1,
      explanation: "Svaki građanin kad napuni 18 godina ima pravo glasanja i pravo da bude birani.",
      difficulty: 1
    },
    {
      topicId: "ustavna-prava",
      question: "Da li svako ima pravo na slobodno kretanje po teritoriji entiteta?",
      options: [
        "Ne, to nije garantovano",
        "Da, svako ima pravo slobodnog kretanja po teritoriji entiteta",
        "Samo građani RS",
        "Samo uz dozvolu"
      ],
      correctAnswer: 1,
      explanation: "Svako ima pravo slobodnog kretanja po teritoriji entiteta.",
      difficulty: 1
    },
    {
      topicId: "ustavna-prava",
      question: "Da li je pravo na brak garantovano ustavom?",
      options: [
        "Ne, nije",
        "Da, svako ima pravo na brak (određen zakonom)",
        "Samo određene kategorije",
        "Nije jasno definirano"
      ],
      correctAnswer: 1,
      explanation: "Svako ima pravo na brak (određen zakonom).",
      difficulty: 1
    }
  ],

  // Prava i dužnosti republike
  "prava-duznosti-republike": [
    {
      topicId: "prava-duznosti-republike",
      question: "Ko vrši prava i dužnosti Republike Srpske?",
      options: [
        "Građani direktno",
        "Ustavom određeni republički organi",
        "Međunarodne organizacije",
        "Entiteti"
      ],
      correctAnswer: 1,
      explanation: "Prava i dužnosti Republike vrše ustavom određeni republički organi.",
      difficulty: 1
    },
    {
      topicId: "prava-duznosti-republike",
      question: "Šta republički organi utvrđuju, donose i izvršavaju?",
      options: [
        "Samo politiku",
        "Politiku, donose i izvršavaju zakone i druge propise i akte, i vrše zaštitu ustavnosti i zakonitosti",
        "Samo zakone",
        "Samo međunarodne sporazume"
      ],
      correctAnswer: 1,
      explanation: "Republički organi utvrđuju politiku, donose i izvršavaju zakone i druge propise i akte, i vrše zaštitu ustavnosti i zakonitosti.",
      difficulty: 2
    },
    {
      topicId: "prava-duznosti-republike",
      question: "Šta je Republika dužna da obezbjedi i uredi?",
      options: [
        "Samo bezbjednost",
        "Integritet, ustavni poredak i teritorijalnu cjelokupnost RS, bezbjednost, ustavnost i zakonitost, ljudska prava i njihovu zaštitu",
        "Samo ekonomiju",
        "Samo obrazovanje"
      ],
      correctAnswer: 1,
      explanation: "Republika je dužna da obezbjedi i uredi: integritet, ustavni poredak i teritorijalnu cjelokupnost RS, bezbjednost, ustavnost i zakonitost, ljudska prava i njihovu zaštitu, bankarski i poreski sistem, sistem javnih službi, zaštitu svojine, radne odnose i zaštitu na radu, zdravstvenu zaštitu, obrazovanje, zaštitu sredine, javno informisanje, međunarodnu saradnju.",
      difficulty: 3
    },
    {
      topicId: "prava-duznosti-republike",
      question: "Da li je Republika dužna da uredi sistem javnih službi?",
      options: [
        "Ne, to nije njena dužnost",
        "Da, sistem javnih službi je jedna od dužnosti Republike",
        "Samo djelomično",
        "To rade entiteti"
      ],
      correctAnswer: 1,
      explanation: "Sistem javnih službi je jedna od oblasti koje Republika mora da obezbjedi i uredi.",
      difficulty: 1
    }
  ],

  // Narodna skupština RS
  "narodna-skupstina-rs": [
    {
      topicId: "narodna-skupstina-rs",
      question: "Kakvu vlast ostvaruje Narodna skupština RS?",
      options: [
        "Samo izvršnu vlast",
        "Ustavotvornu i zakonodavnu vlast",
        "Samo sudsku vlast",
        "Samo kontrolnu vlast"
      ],
      correctAnswer: 1,
      explanation: "Narodna skupština ostvaruje ustavotvornu i zakonodavnu vlast.",
      difficulty: 1
    },
    {
      topicId: "narodna-skupstina-rs",
      question: "O čemu Narodna skupština odlučuje?",
      options: [
        "Samo o zakonima",
        "O promjeni ustava, donosi zakone, donosi plan razvoja i budžet, utvrđuje teritorijalnu organizaciju republike",
        "Samo o budžetu",
        "Samo o izborima"
      ],
      correctAnswer: 1,
      explanation: "Narodna skupština odlučuje o promjeni ustava, donosi zakone, donosi plan razvoja i budžet, utvrđuje teritorijalnu organizaciju republike, raspisuje izbore za narodne poslanike i predsjednika republike, bira i imenuje funkcionere, vrši kontrolu rada vlade i druge poslove u skladu sa ustavom.",
      difficulty: 2
    },
    {
      topicId: "narodna-skupstina-rs",
      question: "Da li Narodna skupština bira i imenuje funkcionere?",
      options: [
        "Ne, to nije njena nadležnost",
        "Da, bira i imenuje funkcionere",
        "Samo bira",
        "Samo imenuje"
      ],
      correctAnswer: 1,
      explanation: "Narodna skupština bira i imenuje funkcionere kao jednu od svojih nadležnosti.",
      difficulty: 1
    },
    {
      topicId: "narodna-skupstina-rs",
      question: "Da li Narodna skupština vrši kontrolu rada vlade?",
      options: [
        "Ne, to nije njena uloga",
        "Da, vrši kontrolu rada vlade",
        "Samo djelomično",
        "To rade sudovi"
      ],
      correctAnswer: 1,
      explanation: "Narodna skupština vrši kontrolu rada vlade kao jednu od svojih nadležnosti.",
      difficulty: 1
    },
    {
      topicId: "narodna-skupstina-rs",
      question: "Ko raspisuje izbore za narodne poslanike i predsjednika republike?",
      options: [
        "Vlada",
        "Narodna skupština",
        "Predsjednik republike",
        "Ustavni sud"
      ],
      correctAnswer: 1,
      explanation: "Narodna skupština raspisuje izbore za narodne poslanike i predsjednika republike.",
      difficulty: 2
    }
  ]
};

// Function to populate questions in storage during initialization
export function getQuestionsForTopic(topicSlug: string): InsertQuestion[] {
  return constitutionalLawQuestions[topicSlug] || [];
}

export function getAllQuestions(): InsertQuestion[] {
  return Object.values(constitutionalLawQuestions).flat();
}
