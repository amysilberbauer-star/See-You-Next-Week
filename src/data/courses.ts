export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  summary: string;
  /** Leave empty until the video is recorded and signed off. */
  videoUrl?: string;
  activity: { title: string; steps: string[]; colours?: { label: string; hex: string }[] };
  questions: string[];
};

export type Course = {
  id: string;
  title: string;
  description: string;
  free: boolean;
  lessons: Lesson[];
};

const FEELING_COLOURS = [
  { label: 'Happy', hex: '#E9C46A' },
  { label: 'Sad', hex: '#8FA9D6' },
  { label: 'Angry', hex: '#D98B73' },
  { label: 'Worried', hex: '#A897C9' },
  { label: 'Calm', hex: '#8DBFA8' },
];

export const FREE_COURSES: Course[] = [
  {
    id: 'feelings',
    title: 'All About My Feelings',
    description: 'Learn the names of feelings, where we feel them, and that every feeling is allowed.',
    free: true,
    lessons: [
      {
        id: 'feelings-1', title: 'Hello, feelings', minutes: 5,
        summary: 'Everyone has feelings, every day. Today we learn some of their names.',
        activity: { title: 'Make a feelings list', steps: ['Write or draw 5 feelings you know.', 'Draw a face for each one.', 'Circle the one you felt today.'] },
        questions: ['Which feeling was easiest to draw?', 'Which feeling do you feel most often?', 'Who could you tell about your feelings?'],
      },
      {
        id: 'feelings-2', title: 'Where do I feel it?', minutes: 6,
        summary: 'Feelings live in our bodies too: a tight tummy, hot cheeks, a heavy chest.',
        activity: { title: 'Body map', steps: ['Draw an outline of a person.', 'Colour where you feel worry, anger and happiness.', 'Use a different colour for each feeling.'] },
        questions: ['Where in your body do you feel worried?', 'What does your body do when you are happy?', 'What helps your body feel calm?'],
      },
      {
        id: 'feelings-3', title: 'My Feelings Heart', minutes: 6,
        summary: 'Every feeling is allowed. In this video we find out which feelings you are carrying today.',
        activity: { title: 'Draw a heart, then colour in your feelings', steps: ['Draw a big heart on paper.', 'Choose a colour for each feeling.', 'Colour more space for the bigger feelings.'], colours: FEELING_COLOURS },
        questions: ['Which colour takes up the most space?', 'What happened today that brought that feeling?', 'Is there a feeling you would like more of? What could help?', 'Who is a grown-up you could show your heart to?'],
      },
      {
        id: 'feelings-4', title: 'When feelings get big', minutes: 6,
        summary: 'Sometimes a feeling grows so big it is hard to think. That is normal, and it passes.',
        activity: { title: 'Feelings thermometer', steps: ['Draw a thermometer from 1 to 5.', 'Write what a 1 feels like and what a 5 feels like.', 'Mark where you are right now.'] },
        questions: ['What number are you at today?', 'What makes your number go up?', 'What brings it down again?'],
      },
      {
        id: 'feelings-5', title: 'My calm-down breath', minutes: 5,
        summary: 'A slow breath is a tool you always carry with you.',
        activity: { title: 'Balloon breathing', steps: ['Put your hands on your tummy.', 'Breathe in slowly and fill your tummy like a balloon.', 'Breathe out slowly. Do this 5 times.'] },
        questions: ['How did your body feel after 5 breaths?', 'When could you use balloon breathing?'],
      },
      {
        id: 'feelings-6', title: 'Who is in my circle?', minutes: 6,
        summary: 'We all need people we can talk to. Let us find yours.',
        activity: { title: 'My circle of trust', steps: ['Draw yourself in the middle of the page.', 'Draw a circle around you.', 'Inside it, write or draw the grown-ups you trust.'] },
        questions: ['Who is in your circle?', 'Who would you talk to if something was wrong at school?', 'Who would you talk to if something was wrong at home?'],
      },
    ],
  },
  {
    id: 'brave',
    title: 'Being Me, Being Brave',
    description: 'Kind thoughts about yourself, trying hard things and being a good friend.',
    free: true,
    lessons: [
      {
        id: 'brave-1', title: 'I am special', minutes: 5,
        summary: 'There is only one you. Let us notice what makes you, you.',
        activity: { title: 'All about me star', steps: ['Draw a big star.', 'In each point, write something you are good at or like about yourself.'] },
        questions: ['Which point was easiest to fill in?', 'What would a friend add to your star?'],
      },
      {
        id: 'brave-2', title: 'Kind words to myself', minutes: 5,
        summary: 'The way we talk to ourselves matters. Let us practise kind words.',
        activity: { title: 'Kind words card', steps: ['Fold a page in half like a card.', 'Write a kind sentence to yourself inside.', 'Keep it somewhere you will see it.'] },
        questions: ['What unkind thing do you sometimes say to yourself?', 'What could you say instead?'],
      },
      {
        id: 'brave-3', title: 'Trying hard things', minutes: 6,
        summary: 'Being brave does not mean you are not scared. It means you try anyway.',
        activity: { title: 'My brave ladder', steps: ['Draw a ladder with 4 steps.', 'Write something a little bit hard on the bottom step.', 'Write harder things on the steps above.'] },
        questions: ['What is on your bottom step?', 'Who could help you climb it?'],
      },
      {
        id: 'brave-4', title: 'When I make a mistake', minutes: 5,
        summary: 'Everyone makes mistakes. They help our brains grow.',
        activity: { title: 'Oops to oh!', steps: ['Think of a mistake you made.', 'Draw what happened.', 'Draw what you learned from it.'] },
        questions: ['How did you feel when you made the mistake?', 'What would you tell a friend who made the same mistake?'],
      },
      {
        id: 'brave-5', title: 'Being a good friend', minutes: 6,
        summary: 'Friends listen, share and are kind. We can practise all three.',
        activity: { title: 'Friendship recipe', steps: ['Write a recipe for a good friend.', 'List the ingredients, like "2 cups of listening".'] },
        questions: ['What is the most important ingredient?', 'Which ingredient do you bring to your friendships?'],
      },
      {
        id: 'brave-6', title: 'Asking for help', minutes: 5,
        summary: 'Asking for help is one of the bravest things you can do.',
        activity: { title: 'Help hand', steps: ['Trace your hand on paper.', 'On each finger, write one person or place you can ask for help.'] },
        questions: ['Which finger would you go to first?', 'What words could you use to ask for help?'],
      },
    ],
  },
];

export function findLesson(lessonId: string): { course: Course; lesson: Lesson; index: number } | undefined {
  for (const course of FREE_COURSES) {
    const index = course.lessons.findIndex((l) => l.id === lessonId);
    if (index >= 0) return { course, lesson: course.lessons[index], index };
  }
  return undefined;
}
