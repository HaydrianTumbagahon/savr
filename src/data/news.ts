export type NewsArticle = {
  id: string
  title: string
  excerpt: string
  source: string
  publishedAt: string
  readingTime: string
  views: number
  url?: string
  topicSlug: string
  topic: string
}

export type NewsTopic = {
  slug: string
  title: string
  tag: string
  excerpt: string
  description: string
  detail: string
  icon: string
  articles: Array<Omit<NewsArticle, 'topicSlug' | 'topic'>>
}

export const newsTopics: NewsTopic[] = [
  {
    slug: 'food-news',
    title: 'Food News',
    tag: 'Food News',
    icon: '📰',
    excerpt: 'Seasonal menus that deliver flavor without fuss, crafted for effortless weekday dining.',
    description: 'A steady pulse of new restaurant menus, ingredient launches, and chef-driven meal plans for busy cooks who want flavor with less fuss.',
    detail: 'This topic covers recipe launches, restaurant reviews, and kitchen trends from trusted food sources. Expect expert commentary on pantry staples, meal planning, and everyday dishes that are both accessible and exciting.',
    articles: [
      {
        id: 'food-news-1',
        title: 'Weeknight menus are shifting toward warm bowls and slow braises',
        excerpt: 'Restaurants are leaning into layered broths and simple prep that still feels polished at home.',
        source: 'Food52',
        publishedAt: '2026-06-24T10:15:00Z',
        readingTime: '4 min read',
        views: 14200
        ,
        url: 'https://food52.com/recipes/weeknight-bowls'
      },
      {
        id: 'food-news-2',
        title: 'New pantry launches make plant-based cooking feel easier',
        excerpt: 'Shelf-stable sauces, grain blends, and bold condiments are helping home cooks stay creative.',
        source: 'Serious Eats',
        publishedAt: '2026-06-24T08:40:00Z',
        readingTime: '3 min read',
        views: 12500
        ,
        url: 'https://www.seriouseats.com/plant-based-pantry-launches'
      },
      {
        id: 'food-news-3',
        title: 'Small kitchens, big flavor: the latest appliance trends',
        excerpt: 'Compact ovens and multipurpose cookers are still winning fans for their effortless results.',
        source: 'Bon Appétit',
        publishedAt: '2026-06-23T17:30:00Z',
        readingTime: '5 min read',
        views: 9800
        ,
        url: 'https://www.bonappetit.com/appliance-trends'
      }
    ]
  },
  {
    slug: 'wellness',
    title: 'Wellness',
    tag: 'Wellness',
    icon: '💆',
    excerpt: 'Slow simmering, simple plating, and mindful ingredients are creating a gentler dinner routine.',
    description: 'Insights and ideas for cooking that feels good in body and mind, from calming breakfasts to restorative supper bowls.',
    detail: 'Wellness news connects kitchen practices with balanced meals, mindful preparation, and feel-good recipe reviews. Read about how everyday cooking can support energy, calm, and nourishment.',
    articles: [
      {
        id: 'wellness-1',
        title: 'The calm cooking trend reshaping home kitchens',
        excerpt: 'Mindful meal prep and gentle seasoning are making simple dishes feel more nourishing.',
        source: 'NYT Cooking',
        publishedAt: '2026-06-24T09:00:00Z',
        readingTime: '4 min read',
        views: 15800
        ,
        url: 'https://cooking.nytimes.com/calm-cooking-trend'
      },
      {
        id: 'wellness-2',
        title: 'Hydrating breakfasts for slow mornings',
        excerpt: 'Overnight oats, citrus bowls, and soft porridges are taking over early-riser routines.',
        source: 'The Kitchn',
        publishedAt: '2026-06-24T07:15:00Z',
        readingTime: '3 min read',
        views: 13300
        ,
        url: 'https://www.thekitchn.com/hydrating-breakfasts'
      },
      {
        id: 'wellness-3',
        title: 'Everyday kitchen rituals that reduce stress',
        excerpt: 'From tea steeping to gentle chopping, these simple actions create a more relaxed cooking rhythm.',
        source: 'Minimalist Baker',
        publishedAt: '2026-06-23T15:20:00Z',
        readingTime: '5 min read',
        views: 8900
        ,
        url: 'https://minimalistbaker.com/kitchen-rituals'
      }
    ]
  },
  {
    slug: 'breakfast',
    title: 'Breakfast',
    tag: 'Breakfast',
    icon: '🥣',
    excerpt: 'From nutty granolas to citrus-infused porridges, these staples make morning prep feel luxurious.',
    description: 'Early-morning recipes, pantry ideas, and bright beverage pairings for a breakfast routine that starts the day with ease.',
    detail: 'Breakfast coverage highlights recipe launches, review-worthy pantry items, and morning meal trends. It helps you discover satisfying starts to the day with fresh ingredients and smart prep.',
    articles: [
      {
        id: 'breakfast-1',
        title: 'New pantry staples for dreamy breakfasts',
        excerpt: 'Crisp grains, tart preserves, and gentle spices are making breakfast feel more indulgent without the fuss.',
        source: 'Bon Appétit',
        publishedAt: '2026-06-24T06:45:00Z',
        readingTime: '4 min read',
        views: 14700
        ,
        url: 'https://www.bonappetit.com/pantry-staples-breakfast'
      },
      {
        id: 'breakfast-2',
        title: 'Bright breakfasts for slower weekend mornings',
        excerpt: 'Yogurt bowls, skillet pancakes, and fresh fruit pairings create a relaxed start to the day.',
        source: 'Epicurious',
        publishedAt: '2026-06-23T18:10:00Z',
        readingTime: '4 min read',
        views: 11200
        ,
        url: 'https://www.epicurious.com/bright-breakfasts'
      },
      {
        id: 'breakfast-3',
        title: 'Easy eggs-forward recipes that still feel special',
        excerpt: 'Eggs, toast, and layered toppings are the building blocks for quick meals with tonal depth.',
        source: 'Food Network',
        publishedAt: '2026-06-23T11:50:00Z',
        readingTime: '3 min read',
        views: 10300
        ,
        url: 'https://www.foodnetwork.com/easy-eggs-recipes'
      }
    ]
  }
]

export const latestNews: NewsArticle[] = newsTopics
  .flatMap((topic) =>
    topic.articles.map((article) => ({
      ...article,
      topicSlug: topic.slug,
      topic: topic.title
    }))
  )
  .sort((a, b) => {
    if (b.views !== a.views) return b.views - a.views
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  })
