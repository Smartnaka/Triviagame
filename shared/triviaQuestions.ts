export interface TriviaQuestion {
  id: string;
  category: 'science' | 'history' | 'popculture' | 'sports';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  answers: string[];
  correctAnswer: number;
  points: number;
}

export const triviaQuestions: TriviaQuestion[] = [
  {
    id: 'sci_easy_1',
    category: 'science',
    difficulty: 'easy',
    question: 'What is the chemical symbol for water?',
    answers: ['H2O', 'CO2', 'O2', 'NaCl'],
    correctAnswer: 0,
    points: 100
  },
  {
    id: 'sci_easy_2',
    category: 'science',
    difficulty: 'easy',
    question: 'What planet is known as the Red Planet?',
    answers: ['Venus', 'Jupiter', 'Mars', 'Saturn'],
    correctAnswer: 2,
    points: 100
  },
  {
    id: 'sci_easy_3',
    category: 'science',
    difficulty: 'easy',
    question: 'How many bones are in the adult human body?',
    answers: ['186', '206', '226', '246'],
    correctAnswer: 1,
    points: 100
  },
  {
    id: 'sci_medium_1',
    category: 'science',
    difficulty: 'medium',
    question: 'What is the powerhouse of the cell?',
    answers: ['Nucleus', 'Ribosome', 'Mitochondria', 'Chloroplast'],
    correctAnswer: 2,
    points: 200
  },
  {
    id: 'sci_medium_2',
    category: 'science',
    difficulty: 'medium',
    question: 'What is the speed of light in vacuum?',
    answers: ['299,792 km/s', '199,792 km/s', '399,792 km/s', '99,792 km/s'],
    correctAnswer: 0,
    points: 200
  },
  {
    id: 'sci_medium_3',
    category: 'science',
    difficulty: 'medium',
    question: 'What element has the atomic number 79?',
    answers: ['Silver', 'Platinum', 'Gold', 'Copper'],
    correctAnswer: 2,
    points: 200
  },
  {
    id: 'sci_hard_1',
    category: 'science',
    difficulty: 'hard',
    question: 'What is the Heisenberg Uncertainty Principle related to?',
    answers: ['Quantum mechanics', 'Thermodynamics', 'General relativity', 'Classical mechanics'],
    correctAnswer: 0,
    points: 300
  },
  {
    id: 'sci_hard_2',
    category: 'science',
    difficulty: 'hard',
    question: 'What is the half-life of Carbon-14?',
    answers: ['5,730 years', '2,730 years', '10,730 years', '1,730 years'],
    correctAnswer: 0,
    points: 300
  },
  {
    id: 'hist_easy_1',
    category: 'history',
    difficulty: 'easy',
    question: 'In which year did World War II end?',
    answers: ['1943', '1944', '1945', '1946'],
    correctAnswer: 2,
    points: 100
  },
  {
    id: 'hist_easy_2',
    category: 'history',
    difficulty: 'easy',
    question: 'Who was the first President of the United States?',
    answers: ['Thomas Jefferson', 'George Washington', 'John Adams', 'Benjamin Franklin'],
    correctAnswer: 1,
    points: 100
  },
  {
    id: 'hist_easy_3',
    category: 'history',
    difficulty: 'easy',
    question: 'What ancient wonder was located in Egypt?',
    answers: ['Colossus of Rhodes', 'Hanging Gardens', 'Great Pyramid of Giza', 'Temple of Artemis'],
    correctAnswer: 2,
    points: 100
  },
  {
    id: 'hist_medium_1',
    category: 'history',
    difficulty: 'medium',
    question: 'What year did the Berlin Wall fall?',
    answers: ['1987', '1988', '1989', '1990'],
    correctAnswer: 2,
    points: 200
  },
  {
    id: 'hist_medium_2',
    category: 'history',
    difficulty: 'medium',
    question: 'Who was the longest-reigning British monarch before Elizabeth II?',
    answers: ['Victoria', 'George III', 'Edward VII', 'Henry VIII'],
    correctAnswer: 0,
    points: 200
  },
  {
    id: 'hist_medium_3',
    category: 'history',
    difficulty: 'medium',
    question: 'What empire did Genghis Khan found?',
    answers: ['Ottoman Empire', 'Roman Empire', 'Mongol Empire', 'Persian Empire'],
    correctAnswer: 2,
    points: 200
  },
  {
    id: 'hist_hard_1',
    category: 'history',
    difficulty: 'hard',
    question: 'In what year was the Magna Carta signed?',
    answers: ['1215', '1315', '1415', '1515'],
    correctAnswer: 0,
    points: 300
  },
  {
    id: 'hist_hard_2',
    category: 'history',
    difficulty: 'hard',
    question: 'What was the name of the first written legal code?',
    answers: ['Hammurabi Code', 'Justinian Code', 'Napoleonic Code', 'Twelve Tables'],
    correctAnswer: 0,
    points: 300
  },
  {
    id: 'pop_easy_1',
    category: 'popculture',
    difficulty: 'easy',
    question: 'Who sang "Thriller"?',
    answers: ['Prince', 'Michael Jackson', 'Madonna', 'Whitney Houston'],
    correctAnswer: 1,
    points: 100
  },
  {
    id: 'pop_easy_2',
    category: 'popculture',
    difficulty: 'easy',
    question: 'What is the name of the coffee shop in the TV show "Friends"?',
    answers: ['Central Perk', 'Coffee House', 'Java Joe\'s', 'The Daily Grind'],
    correctAnswer: 0,
    points: 100
  },
  {
    id: 'pop_easy_3',
    category: 'popculture',
    difficulty: 'easy',
    question: 'Who directed the movie "Titanic"?',
    answers: ['Steven Spielberg', 'James Cameron', 'Martin Scorsese', 'Christopher Nolan'],
    correctAnswer: 1,
    points: 100
  },
  {
    id: 'pop_medium_1',
    category: 'popculture',
    difficulty: 'medium',
    question: 'What year did the first iPhone release?',
    answers: ['2005', '2006', '2007', '2008'],
    correctAnswer: 2,
    points: 200
  },
  {
    id: 'pop_medium_2',
    category: 'popculture',
    difficulty: 'medium',
    question: 'Which band released the album "Abbey Road"?',
    answers: ['The Rolling Stones', 'The Beatles', 'Led Zeppelin', 'Pink Floyd'],
    correctAnswer: 1,
    points: 200
  },
  {
    id: 'pop_medium_3',
    category: 'popculture',
    difficulty: 'medium',
    question: 'What is the highest-grossing film of all time (not adjusted for inflation)?',
    answers: ['Titanic', 'Avatar', 'Avengers: Endgame', 'Star Wars'],
    correctAnswer: 1,
    points: 200
  },
  {
    id: 'pop_hard_1',
    category: 'popculture',
    difficulty: 'hard',
    question: 'What was Netflix\'s first original series?',
    answers: ['Stranger Things', 'House of Cards', 'Orange is the New Black', 'Lilyhammer'],
    correctAnswer: 3,
    points: 300
  },
  {
    id: 'pop_hard_2',
    category: 'popculture',
    difficulty: 'hard',
    question: 'Who was the first winner of American Idol?',
    answers: ['Carrie Underwood', 'Kelly Clarkson', 'Fantasia Barrino', 'Clay Aiken'],
    correctAnswer: 1,
    points: 300
  },
  {
    id: 'sport_easy_1',
    category: 'sports',
    difficulty: 'easy',
    question: 'How many players are on a soccer team on the field?',
    answers: ['9', '10', '11', '12'],
    correctAnswer: 2,
    points: 100
  },
  {
    id: 'sport_easy_2',
    category: 'sports',
    difficulty: 'easy',
    question: 'What sport is played at Wimbledon?',
    answers: ['Golf', 'Cricket', 'Tennis', 'Badminton'],
    correctAnswer: 2,
    points: 100
  },
  {
    id: 'sport_easy_3',
    category: 'sports',
    difficulty: 'easy',
    question: 'How many points is a touchdown worth in American football?',
    answers: ['5', '6', '7', '8'],
    correctAnswer: 1,
    points: 100
  },
  {
    id: 'sport_medium_1',
    category: 'sports',
    difficulty: 'medium',
    question: 'What country won the first FIFA World Cup in 1930?',
    answers: ['Brazil', 'Argentina', 'Uruguay', 'Italy'],
    correctAnswer: 2,
    points: 200
  },
  {
    id: 'sport_medium_2',
    category: 'sports',
    difficulty: 'medium',
    question: 'How many Grand Slam tennis tournaments are there per year?',
    answers: ['2', '3', '4', '5'],
    correctAnswer: 2,
    points: 200
  },
  {
    id: 'sport_medium_3',
    category: 'sports',
    difficulty: 'medium',
    question: 'What is the diameter of a basketball hoop in inches?',
    answers: ['16', '18', '20', '22'],
    correctAnswer: 1,
    points: 200
  },
  {
    id: 'sport_hard_1',
    category: 'sports',
    difficulty: 'hard',
    question: 'Who holds the record for most home runs in a single MLB season?',
    answers: ['Babe Ruth', 'Mark McGwire', 'Barry Bonds', 'Sammy Sosa'],
    correctAnswer: 2,
    points: 300
  },
  {
    id: 'sport_hard_2',
    category: 'sports',
    difficulty: 'hard',
    question: 'What is the only country to have played in every World Cup?',
    answers: ['Germany', 'Argentina', 'Italy', 'Brazil'],
    correctAnswer: 3,
    points: 300
  }
];

export function getQuestionsByCategory(category: string, difficulty?: string): TriviaQuestion[] {
  return triviaQuestions.filter(q => {
    if (difficulty) {
      return q.category === category && q.difficulty === difficulty;
    }
    return q.category === category;
  });
}

export function getRandomQuestions(count: number, category?: string, difficulty?: string): TriviaQuestion[] {
  let pool = triviaQuestions;
  
  if (category && category !== 'all') {
    pool = pool.filter(q => q.category === category);
  }
  
  if (difficulty && difficulty !== 'all') {
    pool = pool.filter(q => q.difficulty === difficulty);
  }
  
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
