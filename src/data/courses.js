const courses = [
  {
    id: '1',
    title: 'Beginner Yoga Journey',
    description: 'A perfect introduction to yoga for complete beginners. Learn foundational poses, breathing techniques, and build flexibility and strength at a gentle pace.',
    level: 'Beginner',
    price: 49.99,
    duration: '4 weeks',
    sessions: 12,
    instructor: 'Sarah Johnson',
    image: 'https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    suitable: ['beginners', 'women', 'men'],
    weeklyCommitment: 3,
    features: [
      'Foundational poses and alignment',
      'Basic breathing techniques',
      'Introduction to yoga philosophy',
      'Gentle stretching for flexibility'
    ],
    curriculum: [
      {
        week: 1,
        title: 'Getting Started',
        lessons: [
          { title: 'Introduction to Yoga', duration: '15 min', videoUrl: '#' },
          { title: 'Basic Standing Poses', duration: '30 min', videoUrl: '#' },
          { title: 'Proper Breathing Techniques', duration: '20 min', videoUrl: '#' }
        ]
      },
      {
        week: 2,
        title: 'Building Foundation',
        lessons: [
          { title: 'Sun Salutations', duration: '25 min', videoUrl: '#' },
          { title: 'Gentle Flow Sequence', duration: '35 min', videoUrl: '#' },
          { title: 'Relaxation Techniques', duration: '15 min', videoUrl: '#' }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Core Power Yoga',
    description: 'Build strength, stability, and confidence with this power yoga series focused on core engagement. Perfect for those looking to intensify their practice.',
    level: 'Intermediate',
    price: 59.99,
    duration: '6 weeks',
    sessions: 18,
    instructor: 'Michael Chen',
    image: 'https://images.pexels.com/photos/4056535/pexels-photo-4056535.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    suitable: ['intermediate', 'women', 'men'],
    weeklyCommitment: 3,
    features: [
      'Dynamic sequences for core activation',
      'Advanced breathing techniques',
      'Challenging balance poses',
      'Increased strength and stamina'
    ],
    curriculum: [
      {
        week: 1,
        title: 'Core Fundamentals',
        lessons: [
          { title: 'Core Activation Basics', duration: '25 min', videoUrl: '#' },
          { title: 'Power Vinyasa Flow', duration: '45 min', videoUrl: '#' },
          { title: 'Plank Variations', duration: '30 min', videoUrl: '#' }
        ]
      },
      {
        week: 2,
        title: 'Strength Building',
        lessons: [
          { title: 'Arm Balances Intro', duration: '40 min', videoUrl: '#' },
          { title: 'Core Power Flow', duration: '50 min', videoUrl: '#' },
          { title: 'Abdominal Strengthening', duration: '25 min', videoUrl: '#' }
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'Gentle Yoga for Seniors',
    description: 'A specialized program designed for seniors focusing on gentle movements, improved mobility, and relaxation techniques to enhance quality of life.',
    level: 'Beginner',
    price: 39.99,
    duration: '8 weeks',
    sessions: 16,
    instructor: 'Eleanor Gray',
    image: 'https://images.pexels.com/photos/3759660/pexels-photo-3759660.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    suitable: ['seniors', 'women', 'men', 'beginners'],
    weeklyCommitment: 2,
    features: [
      'Chair yoga options',
      'Joint-friendly movements',
      'Focus on balance and stability',
      'Relaxation and mindfulness practices'
    ],
    curriculum: [
      {
        week: 1,
        title: 'Introduction to Movement',
        lessons: [
          { title: 'Seated Stretches', duration: '20 min', videoUrl: '#' },
          { title: 'Gentle Standing Flow', duration: '25 min', videoUrl: '#' },
          { title: 'Relaxation Practice', duration: '15 min', videoUrl: '#' }
        ]
      },
      {
        week: 2,
        title: 'Building Mobility',
        lessons: [
          { title: 'Joint Mobility Exercises', duration: '25 min', videoUrl: '#' },
          { title: 'Balance Foundations', duration: '20 min', videoUrl: '#' },
          { title: 'Breathing for Vitality', duration: '15 min', videoUrl: '#' }
        ]
      }
    ]
  },
  {
    id: '4',
    title: 'Prenatal Yoga',
    description: 'Support your pregnancy journey with safe, nurturing yoga practices designed specifically for expectant mothers at all stages of pregnancy.',
    level: 'All Levels',
    price: 69.99,
    duration: '12 weeks',
    sessions: 24,
    instructor: 'Aisha Patel',
    image: 'https://images.pexels.com/photos/396133/pexels-photo-396133.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    suitable: ['women', 'prenatal', 'beginners', 'intermediate'],
    weeklyCommitment: 2,
    features: [
      'Trimester-specific practices',
      'Safe modifications for pregnancy',
      'Breathing for labor preparation',
      'Community support and resources'
    ],
    curriculum: [
      {
        week: 1,
        title: 'First Trimester Foundations',
        lessons: [
          { title: 'Safe Yoga During Pregnancy', duration: '15 min', videoUrl: '#' },
          { title: 'Gentle First Trimester Flow', duration: '30 min', videoUrl: '#' },
          { title: 'Morning Sickness Relief', duration: '15 min', videoUrl: '#' }
        ]
      },
      {
        week: 2,
        title: 'Building Strength',
        lessons: [
          { title: 'Pelvic Floor Awareness', duration: '20 min', videoUrl: '#' },
          { title: 'Standing Poses for Stability', duration: '30 min', videoUrl: '#' },
          { title: 'Relaxation for Two', duration: '15 min', videoUrl: '#' }
        ]
      }
    ]
  },
  {
    id: '5',
    title: 'Advanced Vinyasa Flow',
    description: 'Challenge yourself with this dynamic, advanced practice that combines creative sequencing, inversions, and advanced poses for experienced yogis.',
    level: 'Advanced',
    price: 79.99,
    duration: '6 weeks',
    sessions: 18,
    instructor: 'David Rodriguez',
    image: 'https://images.pexels.com/photos/4534680/pexels-photo-4534680.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    suitable: ['advanced', 'women', 'men'],
    weeklyCommitment: 4,
    features: [
      'Advanced asana practice',
      'Inversion workshops',
      'Complex sequencing',
      'Deep flexibility training'
    ],
    curriculum: [
      {
        week: 1,
        title: 'Advanced Foundations',
        lessons: [
          { title: 'Advanced Vinyasa Techniques', duration: '40 min', videoUrl: '#' },
          { title: 'Headstand Preparation', duration: '35 min', videoUrl: '#' },
          { title: 'Flow State Practice', duration: '60 min', videoUrl: '#' }
        ]
      },
      {
        week: 2,
        title: 'Inversions & Arm Balances',
        lessons: [
          { title: 'Handstand Workshop', duration: '45 min', videoUrl: '#' },
          { title: 'Arm Balance Flow', duration: '55 min', videoUrl: '#' },
          { title: 'Inversion Safety', duration: '25 min', videoUrl: '#' }
        ]
      }
    ]
  },
  {
    id: '6',
    title: 'Yoga for Athletes',
    description: 'Designed specifically for athletes looking to enhance performance, increase flexibility, and prevent injuries with targeted yoga practices.',
    level: 'Intermediate',
    price: 69.99,
    duration: '8 weeks',
    sessions: 24,
    instructor: 'Marcus Johnson',
    image: 'https://images.pexels.com/photos/28054/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    suitable: ['athletes', 'women', 'men', 'intermediate', 'advanced'],
    weeklyCommitment: 3,
    features: [
      'Sport-specific stretching',
      'Recovery practices',
      'Performance enhancement',
      'Injury prevention'
    ],
    curriculum: [
      {
        week: 1,
        title: 'Flexibility Foundations',
        lessons: [
          { title: 'Athletic Flexibility Assessment', duration: '20 min', videoUrl: '#' },
          { title: 'Lower Body Deep Release', duration: '40 min', videoUrl: '#' },
          { title: 'Recovery Basics', duration: '30 min', videoUrl: '#' }
        ]
      },
      {
        week: 2,
        title: 'Performance Enhancement',
        lessons: [
          { title: 'Core for Power Generation', duration: '35 min', videoUrl: '#' },
          { title: 'Balance and Proprioception', duration: '40 min', videoUrl: '#' },
          { title: 'Pre-Competition Routine', duration: '25 min', videoUrl: '#' }
        ]
      }
    ]
  }
]

export default courses