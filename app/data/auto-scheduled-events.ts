// 직접 수집한 UFC 예정 대회 목록을 화면 일정에 보조 데이터로 제공한다.
export type AutoScheduledBout = { left: string; leftKo: string; right: string; rightKo: string; weight: string; section: "main" | "prelims" | "announced" };
export type AutoScheduledEvent = { id: string; title: string; date: string; sourceUrl: string; subtitle?: string; startUtc?: string; prelimsUtc?: string; venue?: string; city?: string; bouts?: AutoScheduledBout[] };

export const AUTO_SCHEDULED_EVENTS: AutoScheduledEvent[] = [
  {
    "id": "ufcstats-2027-01-17-rodriguez-vs-garcia",
    "title": "Rodriguez vs Garcia",
    "date": "2027-01-17",
    "sourceUrl": "https://www.ufc.com/event/ufc-fight-night-january-16-2027",
    "startUtc": "2027-01-17T01:00:00Z",
    "prelimsUtc": "2027-01-16T22:00:00Z",
    "venue": "American Airlines Center Dallas , TX United States",
    "bouts": [
      {
        "left": "Yair Rodriguez",
        "leftKo": "Yair Rodriguez",
        "right": "Steve Garcia",
        "rightKo": "Steve Garcia",
        "weight": "Featherweight",
        "section": "main"
      },
      {
        "left": "Daniel Rodriguez",
        "leftKo": "Daniel Rodriguez",
        "right": "Roberto Soldić",
        "rightKo": "Roberto Soldić",
        "weight": "Welterweight",
        "section": "announced"
      },
      {
        "left": "Chidi Njokuani",
        "leftKo": "Chidi Njokuani",
        "right": "Ignacio Bahamondes",
        "rightKo": "Ignacio Bahamondes",
        "weight": "Welterweight",
        "section": "announced"
      },
      {
        "left": "Geoff Neal",
        "leftKo": "Geoff Neal",
        "right": "Chris Curtis",
        "rightKo": "Chris Curtis",
        "weight": "Welterweight",
        "section": "announced"
      },
      {
        "left": "Diego Ferreira",
        "leftKo": "Diego Ferreira",
        "right": "MarQuel Mederos",
        "rightKo": "MarQuel Mederos",
        "weight": "Lightweight",
        "section": "announced"
      },
      {
        "left": "Magomed Zaynukov",
        "leftKo": "Magomed Zaynukov",
        "right": "Piero Guaylupo",
        "rightKo": "Piero Guaylupo",
        "weight": "Lightweight",
        "section": "announced"
      }
    ]
  },
  {
    "id": "ufcstats-2027-01-24-brady-vs-bonfim",
    "title": "Brady vs Bonfim",
    "date": "2027-01-24",
    "sourceUrl": "https://www.ufc.com/event/ufc-fight-night-january-23-2027",
    "startUtc": "2027-01-24T01:00:00Z",
    "prelimsUtc": "2027-01-23T22:00:00Z",
    "venue": "Meta APEX Las Vegas , NV United States",
    "bouts": [
      {
        "left": "Sean Brady",
        "leftKo": "Sean Brady",
        "right": "Gabriel Bonfim",
        "rightKo": "Gabriel Bonfim",
        "weight": "Welterweight",
        "section": "main"
      },
      {
        "left": "Pat Sabatini",
        "leftKo": "Pat Sabatini",
        "right": "Vinicius Oliveira",
        "rightKo": "Vinicius Oliveira",
        "weight": "Featherweight",
        "section": "announced"
      },
      {
        "left": "Curtis Blaydes",
        "leftKo": "Curtis Blaydes",
        "right": "Tyrell Fortune",
        "rightKo": "Tyrell Fortune",
        "weight": "Heavyweight",
        "section": "announced"
      },
      {
        "left": "Neil Magny",
        "leftKo": "Neil Magny",
        "right": "Daniil Donchenko",
        "rightKo": "Daniil Donchenko",
        "weight": "Welterweight",
        "section": "announced"
      },
      {
        "left": "Azamat Bekoev",
        "leftKo": "Azamat Bekoev",
        "right": "Eric McConico",
        "rightKo": "Eric McConico",
        "weight": "Middleweight",
        "section": "announced"
      },
      {
        "left": "Yadier del Valle",
        "leftKo": "Yadier del Valle",
        "right": "Ezra Elliot",
        "rightKo": "Ezra Elliot",
        "weight": "Featherweight",
        "section": "announced"
      },
      {
        "left": "Damian Piwowarczyk",
        "leftKo": "Damian Piwowarczyk",
        "right": "Felipe Franco",
        "rightKo": "Felipe Franco",
        "weight": "Light Heavyweight",
        "section": "announced"
      },
      {
        "left": "Trent Miller",
        "leftKo": "Trent Miller",
        "right": "Nick Klein",
        "rightKo": "Nick Klein",
        "weight": "Middleweight",
        "section": "announced"
      },
      {
        "left": "Ramon Taveras",
        "leftKo": "Ramon Taveras",
        "right": "Roman Puga",
        "rightKo": "Roman Puga",
        "weight": "Featherweight",
        "section": "announced"
      },
      {
        "left": "Jamall Emmers",
        "leftKo": "Jamall Emmers",
        "right": "Ramiro Jimenez",
        "rightKo": "Ramiro Jimenez",
        "weight": "Featherweight",
        "section": "announced"
      },
      {
        "left": "Anna Melisano",
        "leftKo": "Anna Melisano",
        "right": "Marina Spasić",
        "rightKo": "Marina Spasić",
        "weight": "Women's Strawweight",
        "section": "announced"
      },
      {
        "left": "Ty Miller",
        "leftKo": "Ty Miller",
        "right": "Christopher Alvidrez",
        "rightKo": "Christopher Alvidrez",
        "weight": "Welterweight",
        "section": "announced"
      },
      {
        "left": "Smilla Sundell",
        "leftKo": "Smilla Sundell",
        "right": "Melissa Mullins",
        "rightKo": "Melissa Mullins",
        "weight": "Women's Bantamweight",
        "section": "announced"
      }
    ]
  },
  {
    "id": "ufcstats-2027-01-31-van-vs-kape",
    "title": "Van vs Kape",
    "date": "2027-01-31",
    "sourceUrl": "https://www.ufc.com/event/ufc-336",
    "startUtc": "2027-01-31T01:00:00Z",
    "prelimsUtc": "2027-01-30T23:00:00Z",
    "venue": "Scotiabank Arena Toronto ON Canada",
    "bouts": [
      {
        "left": "Joshua Van",
        "leftKo": "Joshua Van",
        "right": "Manel Kape",
        "rightKo": "Manel Kape",
        "weight": "Flyweight Title",
        "section": "main"
      },
      {
        "left": "Carlos Prates",
        "leftKo": "Carlos Prates",
        "right": "Michael Morales",
        "rightKo": "Michael Morales",
        "weight": "Welterweight Interim Title",
        "section": "announced"
      },
      {
        "left": "Gable Steveson",
        "leftKo": "Gable Steveson",
        "right": "Terrance Chatman",
        "rightKo": "Terrance Chatman",
        "weight": "Heavyweight",
        "section": "announced"
      },
      {
        "left": "Lance Gibson Jr.",
        "leftKo": "Lance Gibson Jr.",
        "right": "Michael Johnson",
        "rightKo": "Michael Johnson",
        "weight": "Lightweight",
        "section": "announced"
      },
      {
        "left": "Marc-Andre Barriault",
        "leftKo": "Marc-Andre Barriault",
        "right": "Tresean Gore",
        "rightKo": "Tresean Gore",
        "weight": "Middleweight",
        "section": "announced"
      },
      {
        "left": "Serhiy Sidey",
        "leftKo": "Serhiy Sidey",
        "right": "Louis Lee Scott",
        "rightKo": "Louis Lee Scott",
        "weight": "Bantamweight",
        "section": "announced"
      },
      {
        "left": "Tanner Boser",
        "leftKo": "Tanner Boser",
        "right": "José Montanha",
        "rightKo": "José Montanha",
        "weight": "Heavyweight",
        "section": "announced"
      },
      {
        "left": "Cam Nelson",
        "leftKo": "Cam Nelson",
        "right": "Sean Clancy Jr.",
        "rightKo": "Sean Clancy Jr.",
        "weight": "Welterweight",
        "section": "announced"
      },
      {
        "left": "Julien Leblanc",
        "leftKo": "Julien Leblanc",
        "right": "Vlasto Čepo",
        "rightKo": "Vlasto Čepo",
        "weight": "Middleweight",
        "section": "announced"
      }
    ]
  },
  {
    "id": "ufcstats-2027-02-07-salkilld-vs-saint-denis",
    "title": "Salkilld vs Saint Denis",
    "date": "2027-02-07",
    "sourceUrl": "https://www.ufc.com/event/ufc-fight-night-february-06-2027",
    "startUtc": "2027-02-07T01:00:00Z",
    "prelimsUtc": "2027-02-06T22:00:00Z",
    "venue": "Afterpay Arena Sydney Olympic Park NSW Australia",
    "bouts": [
      {
        "left": "Quillan Salkilld",
        "leftKo": "Quillan Salkilld",
        "right": "Benoît Saint Denis",
        "rightKo": "Benoît Saint Denis",
        "weight": "Lightweight",
        "section": "main"
      },
      {
        "left": "Bogdan Guskov",
        "leftKo": "Bogdan Guskov",
        "right": "Robert Whittaker",
        "rightKo": "Robert Whittaker",
        "weight": "Light Heavyweight",
        "section": "announced"
      },
      {
        "left": "Modestas Bukauskas",
        "leftKo": "Modestas Bukauskas",
        "right": "Jimmy Crute",
        "rightKo": "Jimmy Crute",
        "weight": "Light Heavyweight",
        "section": "announced"
      },
      {
        "left": "Nina Milošević",
        "leftKo": "Nina Milošević",
        "right": "Josiane Nunes",
        "rightKo": "Josiane Nunes",
        "weight": "Women's Bantamweight",
        "section": "announced"
      },
      {
        "left": "Ben Johnston",
        "leftKo": "Ben Johnston",
        "right": "Preston La Grange",
        "rightKo": "Preston La Grange",
        "weight": "Middleweight",
        "section": "announced"
      },
      {
        "left": "Jonathan Micallef",
        "leftKo": "Jonathan Micallef",
        "right": "Sam Patterson",
        "rightKo": "Sam Patterson",
        "weight": "Welterweight",
        "section": "announced"
      },
      {
        "left": "Marwan Rahiki",
        "leftKo": "Marwan Rahiki",
        "right": "JooSang Yoo",
        "rightKo": "JooSang Yoo",
        "weight": "Featherweight",
        "section": "announced"
      },
      {
        "left": "Kaan Ofli",
        "leftKo": "Kaan Ofli",
        "right": "Joanderson Brito",
        "rightKo": "Joanderson Brito",
        "weight": "Featherweight",
        "section": "announced"
      }
    ]
  },
  {
    "id": "ufcstats-2027-02-14-pyfer-vs-nickal",
    "title": "Pyfer vs Nickal",
    "date": "2027-02-14",
    "sourceUrl": "https://www.ufc.com/event/ufc-fight-night-february-13-2027",
    "startUtc": "2027-02-14T01:00:00Z",
    "prelimsUtc": "2027-02-13T22:00:00Z",
    "venue": "Rocket Arena Cleveland , OH United States",
    "bouts": [
      {
        "left": "Joe Pyfer",
        "leftKo": "Joe Pyfer",
        "right": "Bo Nickal",
        "rightKo": "Bo Nickal",
        "weight": "Middleweight",
        "section": "main"
      },
      {
        "left": "Cody Garbrandt",
        "leftKo": "Cody Garbrandt",
        "right": "Carlos Vera",
        "rightKo": "Carlos Vera",
        "weight": "Bantamweight",
        "section": "announced"
      },
      {
        "left": "Manon Fiorot",
        "leftKo": "Manon Fiorot",
        "right": "Wang Cong",
        "rightKo": "Wang Cong",
        "weight": "Women's Flyweight",
        "section": "announced"
      },
      {
        "left": "Jovan Leka",
        "leftKo": "Jovan Leka",
        "right": "Thomas Petersen",
        "rightKo": "Thomas Petersen",
        "weight": "Heavyweight",
        "section": "announced"
      },
      {
        "left": "Taner Trembley",
        "leftKo": "Taner Trembley",
        "right": "Manolo Zecchini",
        "rightKo": "Manolo Zecchini",
        "weight": "Featherweight",
        "section": "announced"
      },
      {
        "left": "Mitch Raposo",
        "leftKo": "Mitch Raposo",
        "right": "Alex Perez",
        "rightKo": "Alex Perez",
        "weight": "Flyweight",
        "section": "announced"
      },
      {
        "left": "Sean King III",
        "leftKo": "Sean King III",
        "right": "Ollie Schmid",
        "rightKo": "Ollie Schmid",
        "weight": "Featherweight",
        "section": "announced"
      },
      {
        "left": "Cezary Oleksiejczuk",
        "leftKo": "Cezary Oleksiejczuk",
        "right": "Ryan Loder",
        "rightKo": "Ryan Loder",
        "weight": "Middleweight",
        "section": "announced"
      }
    ]
  },
  {
    "id": "ufcstats-2027-02-21-strickland-vs-imavov-2",
    "title": "Strickland vs Imavov 2",
    "date": "2027-02-21",
    "sourceUrl": "https://www.ufc.com/event/ufc-337",
    "startUtc": "2027-02-21T01:00:00Z",
    "prelimsUtc": "2027-02-20T23:00:00Z",
    "venue": "Kia Center Orlando , FL United States",
    "bouts": [
      {
        "left": "Sean Strickland",
        "leftKo": "Sean Strickland",
        "right": "Nassourdine Imavov",
        "rightKo": "Nassourdine Imavov",
        "weight": "Middleweight Title",
        "section": "main"
      },
      {
        "left": "Jorge Masvidal",
        "leftKo": "Jorge Masvidal",
        "right": "Mike Perry",
        "rightKo": "Mike Perry",
        "weight": "Welterweight",
        "section": "announced"
      },
      {
        "left": "Caio Borralho",
        "leftKo": "Caio Borralho",
        "right": "Gregory Rodrigues",
        "rightKo": "Gregory Rodrigues",
        "weight": "Middleweight",
        "section": "announced"
      },
      {
        "left": "Anthony Wint",
        "leftKo": "Anthony Wint",
        "right": "Allen Frye Jr.",
        "rightKo": "Allen Frye Jr.",
        "weight": "Heavyweight",
        "section": "announced"
      },
      {
        "left": "Charles Jourdain",
        "leftKo": "Charles Jourdain",
        "right": "Rob Font",
        "rightKo": "Rob Font",
        "weight": "Bantamweight",
        "section": "announced"
      },
      {
        "left": "Maycee Barber",
        "leftKo": "Maycee Barber",
        "right": "Carli Judice",
        "rightKo": "Carli Judice",
        "weight": "Women's Flyweight",
        "section": "announced"
      },
      {
        "left": "Ryan Gandra",
        "leftKo": "Ryan Gandra",
        "right": "Brunno Ferreira",
        "rightKo": "Brunno Ferreira",
        "weight": "Middleweight",
        "section": "announced"
      },
      {
        "left": "Jéssica Andrade",
        "leftKo": "Jéssica Andrade",
        "right": "Tina Black",
        "rightKo": "Tina Black",
        "weight": "Women's Strawweight",
        "section": "announced"
      },
      {
        "left": "Luis Hernandez",
        "leftKo": "Luis Hernandez",
        "right": "Mickey Gall",
        "rightKo": "Mickey Gall",
        "weight": "Middleweight",
        "section": "announced"
      },
      {
        "left": "Billy Quarantillo",
        "leftKo": "Billy Quarantillo",
        "right": "Adam Livingston",
        "rightKo": "Adam Livingston",
        "weight": "Lightweight",
        "section": "announced"
      },
      {
        "left": "Mike Davis",
        "leftKo": "Mike Davis",
        "right": "Richie Miranda",
        "rightKo": "Richie Miranda",
        "weight": "Lightweight",
        "section": "announced"
      }
    ]
  },
  {
    "id": "ufcstats-2027-02-28-fiziev-vs-ribovics",
    "title": "Fiziev vs Ribovics",
    "date": "2027-02-28",
    "sourceUrl": "https://www.ufc.com/event/ufc-fight-night-february-27-2027",
    "startUtc": "2027-02-28T01:00:00Z",
    "prelimsUtc": "2027-02-27T22:00:00Z",
    "venue": "Meta APEX Las Vegas , NV United States",
    "bouts": [
      {
        "left": "Rafael Fiziev",
        "leftKo": "Rafael Fiziev",
        "right": "Esteban Ribovics",
        "rightKo": "Esteban Ribovics",
        "weight": "Lightweight",
        "section": "main"
      }
    ]
  },
  {
    "id": "ufcstats-2027-03-07-tbd-vs-tbd",
    "title": "TBD vs TBD",
    "date": "2027-03-07",
    "sourceUrl": "https://www.ufc.com/event/ufc-fight-night-march-06-2027",
    "startUtc": "2027-03-07T01:00:00Z",
    "prelimsUtc": "2027-03-06T22:00:00Z",
    "venue": "Meta APEX Las Vegas , NV United States"
  }
];
