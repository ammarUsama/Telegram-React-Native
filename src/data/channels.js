// Fictional channels and broadcast posts for the course demo.
const NOW = Date.now();
const MIN = 60 * 1000;

export const channels = [
  {
    id: 'ch1',
    name: 'React Native Daily',
    description: 'Tips, patterns and news about React Native and Expo - posted daily.',
    link: 't.me/reactnativedaily',
    subscriberCount: 48213,
    muted: false,

    posts: [
      {
        id: 'p1',
        type: 'text',
        text: 'useState is the simplest way to make a component remember something between renders. We will use it everywhere in this project.',
        time: '09:12',
        ts: NOW - 50 * MIN,
        views: 1240,
        reactions: [{ emoji: '👍', count: 58 }, { emoji: '🔥', count: 21 }],
      },
      {
        id: 'p2',
        type: 'image',
        imageColor: '#6EC9CB',
        mediaUri: 'demo:study',
        caption: 'Today\'s UI pattern: a reusable MessageBubble component that handles both incoming and outgoing messages.',
        time: '14:30',
        ts: NOW - 35 * MIN,
        views: 980,
        reactions: [{ emoji: '❤️', count: 102 }, { emoji: '👏', count: 34 }],
      },
      {
        id: 'p3',
        type: 'text',
        text: 'Reminder: props let a single component display different data every time it is used. One MessageBubble, many messages.',
        time: 'Yesterday',
        ts: NOW - 20 * MIN,
        views: 2310,
        reactions: [{ emoji: '👍', count: 76 }],
      },
    ],
  },
];

export function getChannelById(id) {
  return channels.find((channel) => channel.id === id);
}

let nextChannelNumber = channels.length + 1;
export function createChannel({ name, description }) {
  const channel = {
    id: `ch${Date.now()}-${nextChannelNumber++}`,
    name,
    description,
    link: `t.me/${name.toLowerCase().replace(/\s+/g, '')}`,
    subscriberCount: 12,
    muted: false,

    posts: [
      { id: 'welcome-text', type: 'text', text: 'Welcome to ' + name + '! This is a sample broadcast post.', ts: Date.now() - 60000, views: 12, reactions: [{ emoji: '👍', count: 2 }] },
      { id: 'welcome-image', type: 'image', mediaUri: 'demo:study', caption: 'A sample image post for the course project.', ts: Date.now(), views: 5, reactions: [{ emoji: '❤️', count: 1 }] },
    ],
  };
  return channel;
}
