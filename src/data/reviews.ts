import type { Review } from '../types';

export const reviews: Review[] = [
  {
    id: 'review-1',
    platform: 'yelp',
    author: 'Sarah M.',
    rating: 5,
    text: "Very cozy spot. I had the tuna melt—very simple but very delicious. I enjoyed my lunch; fast, friendly service; very calm and clean establishment.",
    date: '2024-11-15',
    url: 'https://www.yelp.com/biz/roccos-eats-fresno'
  },
  {
    id: 'review-2',
    platform: 'google',
    author: 'Mike T.',
    rating: 5,
    text: "I had to go downtown to the Fresno County recorder's office... I parked in front of this little eatery and decided to go in and get a burger. This is a nice little place with very friendly staff, and judging by my burger, good food.",
    date: '2024-10-20',
    url: 'https://www.google.com/maps/place/Rocco\'s+Eats'
  },
  {
    id: 'review-3',
    platform: 'yelp',
    author: 'Jennifer L.',
    rating: 5,
    text: 'Great breakfast burritos! The chorizo one is my favorite. Always fresh and made to order. Perfect spot for a quick breakfast downtown.',
    date: '2024-11-10',
    url: 'https://www.yelp.com/biz/roccos-eats-fresno'
  },
  {
    id: 'review-4',
    platform: 'google',
    author: 'David R.',
    rating: 4,
    text: 'The Greek salad is fantastic! Fresh ingredients and generous portions. The staff is always friendly and the place is clean.',
    date: '2024-10-28',
    url: 'https://www.google.com/maps/place/Rocco\'s+Eats'
  },
  {
    id: 'review-5',
    platform: 'yelp',
    author: 'Amanda K.',
    rating: 5,
    text: 'Love this place! The breakfast bowls are amazing and the prices are reasonable. Great location near Selland Arena.',
    date: '2024-11-05',
    url: 'https://www.yelp.com/biz/roccos-eats-fresno'
  }
];

