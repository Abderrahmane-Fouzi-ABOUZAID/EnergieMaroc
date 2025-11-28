// Mock Database for EnergieMaroc E-Learning Platform

export interface Lesson {
  id: string
  title: string
  duration: string
  completed: boolean
  content: string
}

export interface Course {
  id: string
  title: string
  description: string
  category: string
  duration: string
  level: 'Débutant' | 'Intermédiaire' | 'Avancé'
  thumbnail: string
  lessons: Lesson[]
  instructor: string
}

export interface User {
  id: string
  name: string
  email: string
  role: string
  avatar: string
  enrolledCourses: string[]
}

// Mock courses data
const courses: Course[] = [
  {
    id: 'ai-solar-optimization',
    title: 'IA pour l\'Optimisation des Panneaux Solaires',
    description: 'Apprenez à utiliser l\'intelligence artificielle pour maximiser le rendement des installations solaires. Ce cours couvre les algorithmes de prédiction et l\'optimisation en temps réel.',
    category: 'Énergie Solaire',
    duration: '4 heures',
    level: 'Intermédiaire',
    thumbnail: '☀️',
    instructor: 'Dr. Amina Benali',
    lessons: [
      {
        id: 'lesson-1',
        title: 'Introduction à l\'IA dans le solaire',
        duration: '45 min',
        completed: true,
        content: 'Cette leçon introduit les concepts fondamentaux de l\'IA appliquée à l\'énergie solaire...'
      },
      {
        id: 'lesson-2',
        title: 'Algorithmes de prédiction météorologique',
        duration: '60 min',
        completed: true,
        content: 'Découvrez comment les modèles de machine learning peuvent prédire la production solaire...'
      },
      {
        id: 'lesson-3',
        title: 'Optimisation du positionnement des panneaux',
        duration: '55 min',
        completed: false,
        content: 'Utilisez l\'IA pour déterminer l\'angle optimal des panneaux solaires...'
      },
      {
        id: 'lesson-4',
        title: 'Maintenance prédictive avec l\'IA',
        duration: '50 min',
        completed: false,
        content: 'Apprenez à anticiper les pannes grâce aux algorithmes de maintenance prédictive...'
      }
    ]
  },
  {
    id: 'ai-wind-turbines',
    title: 'Machine Learning pour les Éoliennes',
    description: 'Découvrez comment le machine learning améliore l\'efficacité des parcs éoliens. De la prédiction du vent à l\'optimisation de la production.',
    category: 'Énergie Éolienne',
    duration: '5 heures',
    level: 'Avancé',
    thumbnail: '🌬️',
    instructor: 'Ing. Youssef El Amrani',
    lessons: [
      {
        id: 'lesson-1',
        title: 'Fondamentaux du ML pour l\'éolien',
        duration: '50 min',
        completed: true,
        content: 'Introduction au machine learning appliqué aux systèmes éoliens...'
      },
      {
        id: 'lesson-2',
        title: 'Prédiction de la vitesse du vent',
        duration: '65 min',
        completed: false,
        content: 'Modèles de deep learning pour la prévision éolienne...'
      },
      {
        id: 'lesson-3',
        title: 'Optimisation du rendement des turbines',
        duration: '70 min',
        completed: false,
        content: 'Algorithmes d\'optimisation pour maximiser la production...'
      },
      {
        id: 'lesson-4',
        title: 'Détection d\'anomalies par IA',
        duration: '55 min',
        completed: false,
        content: 'Utilisez l\'IA pour détecter les problèmes avant qu\'ils ne surviennent...'
      },
      {
        id: 'lesson-5',
        title: 'Étude de cas: Parc éolien intelligent',
        duration: '60 min',
        completed: false,
        content: 'Analyse complète d\'un projet réel d\'intégration de l\'IA...'
      }
    ]
  },
  {
    id: 'ai-grid-management',
    title: 'Gestion Intelligente des Réseaux Électriques',
    description: 'Maîtrisez les techniques d\'IA pour la gestion des smart grids. Équilibrage de charge, prédiction de la demande et intégration des énergies renouvelables.',
    category: 'Réseaux Intelligents',
    duration: '6 heures',
    level: 'Avancé',
    thumbnail: '⚡',
    instructor: 'Dr. Fatima Zahra Idrissi',
    lessons: [
      {
        id: 'lesson-1',
        title: 'Introduction aux Smart Grids',
        duration: '45 min',
        completed: false,
        content: 'Les fondamentaux des réseaux électriques intelligents...'
      },
      {
        id: 'lesson-2',
        title: 'Prédiction de la demande énergétique',
        duration: '60 min',
        completed: false,
        content: 'Modèles de prévision de consommation avec l\'IA...'
      },
      {
        id: 'lesson-3',
        title: 'Équilibrage intelligent du réseau',
        duration: '70 min',
        completed: false,
        content: 'Algorithmes pour équilibrer offre et demande en temps réel...'
      },
      {
        id: 'lesson-4',
        title: 'Intégration des sources renouvelables',
        duration: '65 min',
        completed: false,
        content: 'Gérer l\'intermittence des énergies renouvelables...'
      },
      {
        id: 'lesson-5',
        title: 'Cybersécurité des réseaux intelligents',
        duration: '55 min',
        completed: false,
        content: 'Protéger les infrastructures critiques avec l\'IA...'
      },
      {
        id: 'lesson-6',
        title: 'Projet final: Simulation de réseau',
        duration: '75 min',
        completed: false,
        content: 'Mettez en pratique vos connaissances dans une simulation...'
      }
    ]
  },
  {
    id: 'chatgpt-productivity',
    title: 'ChatGPT pour la Productivité au Travail',
    description: 'Apprenez à utiliser ChatGPT et les LLM pour automatiser vos tâches quotidiennes, rédiger des rapports et améliorer votre productivité.',
    category: 'Productivité',
    duration: '3 heures',
    level: 'Débutant',
    thumbnail: '🤖',
    instructor: 'Sara Bennani',
    lessons: [
      {
        id: 'lesson-1',
        title: 'Introduction à ChatGPT',
        duration: '30 min',
        completed: true,
        content: 'Découvrez les capacités de ChatGPT et comment l\'utiliser efficacement...'
      },
      {
        id: 'lesson-2',
        title: 'Rédaction de rapports techniques',
        duration: '45 min',
        completed: true,
        content: 'Utilisez l\'IA pour rédiger des rapports professionnels...'
      },
      {
        id: 'lesson-3',
        title: 'Automatisation des emails',
        duration: '40 min',
        completed: true,
        content: 'Gagnez du temps avec la rédaction assistée par IA...'
      },
      {
        id: 'lesson-4',
        title: 'Analyse de données avec l\'IA',
        duration: '50 min',
        completed: false,
        content: 'Exploitez vos données avec l\'aide de l\'IA...'
      }
    ]
  },
  {
    id: 'ai-maintenance-predictive',
    title: 'Maintenance Prédictive par Intelligence Artificielle',
    description: 'Réduisez les temps d\'arrêt et optimisez la maintenance de vos équipements grâce aux techniques d\'IA et d\'analyse prédictive.',
    category: 'Maintenance',
    duration: '4 heures',
    level: 'Intermédiaire',
    thumbnail: '🔧',
    instructor: 'Ing. Karim Tazi',
    lessons: [
      {
        id: 'lesson-1',
        title: 'Principes de la maintenance prédictive',
        duration: '40 min',
        completed: false,
        content: 'Les bases de la maintenance prédictive et ses avantages...'
      },
      {
        id: 'lesson-2',
        title: 'Collecte et analyse des données IoT',
        duration: '55 min',
        completed: false,
        content: 'Exploitez les données des capteurs pour la maintenance...'
      },
      {
        id: 'lesson-3',
        title: 'Modèles de prédiction de défaillances',
        duration: '60 min',
        completed: false,
        content: 'Créez des modèles ML pour anticiper les pannes...'
      },
      {
        id: 'lesson-4',
        title: 'Mise en production et monitoring',
        duration: '50 min',
        completed: false,
        content: 'Déployez vos modèles en environnement industriel...'
      }
    ]
  },
  {
    id: 'ai-environmental-impact',
    title: 'IA pour l\'Évaluation de l\'Impact Environnemental',
    description: 'Utilisez l\'IA pour mesurer, analyser et réduire l\'empreinte carbone de vos projets d\'énergie renouvelable.',
    category: 'Environnement',
    duration: '3.5 heures',
    level: 'Intermédiaire',
    thumbnail: '🌍',
    instructor: 'Dr. Nadia Chraibi',
    lessons: [
      {
        id: 'lesson-1',
        title: 'Mesure de l\'empreinte carbone',
        duration: '45 min',
        completed: false,
        content: 'Méthodes et outils pour quantifier les émissions...'
      },
      {
        id: 'lesson-2',
        title: 'Analyse du cycle de vie avec l\'IA',
        duration: '55 min',
        completed: false,
        content: 'Automatisez l\'analyse du cycle de vie de vos projets...'
      },
      {
        id: 'lesson-3',
        title: 'Optimisation environnementale',
        duration: '50 min',
        completed: false,
        content: 'Algorithmes pour minimiser l\'impact environnemental...'
      },
      {
        id: 'lesson-4',
        title: 'Reporting et conformité réglementaire',
        duration: '40 min',
        completed: false,
        content: 'Générez des rapports conformes aux normes avec l\'IA...'
      }
    ]
  }
]

// Mock user data
const currentUser: User = {
  id: 'user-1',
  name: 'Mohammed Alami',
  email: 'm.alami@energiemaroc.ma',
  role: 'Ingénieur Technique',
  avatar: '👷',
  enrolledCourses: ['ai-solar-optimization', 'ai-wind-turbines', 'chatgpt-productivity', 'ai-maintenance-predictive']
}

// Composable for accessing mock database
export const useDatabase = () => {
  const getCourses = (): Course[] => {
    return courses
  }

  const getCourseById = (id: string): Course | undefined => {
    return courses.find(course => course.id === id)
  }

  const getEnrolledCourses = (): Course[] => {
    return courses.filter(course => currentUser.enrolledCourses.includes(course.id))
  }

  const getCurrentUser = (): User => {
    return currentUser
  }

  const getCourseProgress = (courseId: string): number => {
    const course = getCourseById(courseId)
    if (!course) return 0
    const completedLessons = course.lessons.filter(lesson => lesson.completed).length
    return Math.round((completedLessons / course.lessons.length) * 100)
  }

  const getOverallProgress = (): number => {
    const enrolled = getEnrolledCourses()
    if (enrolled.length === 0) return 0
    const totalProgress = enrolled.reduce((acc, course) => acc + getCourseProgress(course.id), 0)
    return Math.round(totalProgress / enrolled.length)
  }

  const toggleLessonComplete = (courseId: string, lessonId: string): void => {
    const course = courses.find(c => c.id === courseId)
    if (course) {
      const lesson = course.lessons.find(l => l.id === lessonId)
      if (lesson) {
        lesson.completed = !lesson.completed
      }
    }
  }

  const getCoursesByCategory = (): Record<string, Course[]> => {
    return courses.reduce((acc, course) => {
      if (!acc[course.category]) {
        acc[course.category] = []
      }
      acc[course.category].push(course)
      return acc
    }, {} as Record<string, Course[]>)
  }

  return {
    getCourses,
    getCourseById,
    getEnrolledCourses,
    getCurrentUser,
    getCourseProgress,
    getOverallProgress,
    toggleLessonComplete,
    getCoursesByCategory
  }
}
