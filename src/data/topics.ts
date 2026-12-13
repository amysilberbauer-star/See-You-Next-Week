// Focused support topics (paid). Titles are in a child's words, with the
// grown-up term underneath. Every video must be signed off before release.

export type Topic = {
  id: string;
  title: string;
  label: string;
  description: string;
  videos: string[];
  /** Topics where a child may disclose abuse or self-harm get an extra notice. */
  sensitive?: boolean;
};

export const TOPICS: Topic[] = [
  { id: 'sad', title: 'When I feel sad a lot', label: 'Low mood and depression', sensitive: true,
    description: 'For when sadness stays for a long time, or nothing feels fun any more.',
    videos: ['Sad days and sad weeks', 'Little things that help', 'Sleep, food and feelings', 'Talking to someone', 'My good-day plan', 'Noticing the light'] },
  { id: 'worry', title: 'Worries and fears', label: 'Anxiety',
    description: 'For tummy-ache worries, scary thoughts and feeling nervous a lot.',
    videos: ['What is worry?', 'My worry monster', 'Breathing my worries smaller', 'Facing fears step by step', 'Worry time', 'Brave thoughts'] },
  { id: 'grief', title: 'When someone dies', label: 'Grief and loss', sensitive: true,
    description: 'For missing someone who has died, and all the feelings that come with it.',
    videos: ['What happens when someone dies', 'All the feelings of missing', 'Remembering together', 'My memory box', 'Special days', 'Carrying love with me'] },
  { id: 'anger', title: 'Big angry feelings', label: 'Anger',
    description: 'For when anger feels too big and comes out in ways you do not want.',
    videos: ['Anger is allowed', 'My anger volcano', 'Stop, breathe, think', 'Safe ways to let it out', 'Saying sorry', 'Calm-down corner'] },
  { id: 'bullying', title: 'When others are unkind', label: 'Bullying', sensitive: true,
    description: 'For being teased, left out, hurt or bullied, at school or online.',
    videos: ['What is bullying?', 'It is not your fault', 'Telling a grown-up', 'Staying safe online', 'Being an upstander', 'Building my confidence'] },
  { id: 'home', title: 'Changes at home', label: 'Divorce, moving and new family',
    description: 'For when your family changes: parents separating, moving, or a new family member.',
    videos: ['Families change', 'Two homes', 'Moving to a new place', 'New people in my family', 'What I can and cannot control', 'My feelings about change'] },
  { id: 'body', title: 'My body belongs to me', label: 'Staying safe', sensitive: true,
    description: 'Safe and unsafe touch, secrets and surprises, and who to tell.',
    videos: ['My body is mine', 'Safe and unsafe touch', 'Secrets and surprises', 'My safety network', 'It is never your fault'] },
  { id: 'lonely', title: 'Feeling left out', label: 'Loneliness and friendship',
    description: 'For feeling alone, finding friends and keeping them.',
    videos: ['Everyone feels lonely sometimes', 'Making a friend', 'Joining in', 'When friends fight', 'Being my own friend', 'Finding my people'] },
];
