export type Recipe = {
  id: string
  title: string
  description: string
  author: string
  duration: string
  servings: string
  difficulty: string
  tags: string[]
  accent: string
  palette: string
  country: string
  flag: string
  cost: 'Low' | 'Medium' | 'High'
  calories: number
  image: string
  ingredients: string[]
  instructions: string[]
  tips: string[]
  popular?: boolean
}

const baseRecipes: Recipe[] = [
  {
    id: 'almond-oat-crisp',
    title: 'Almond Oat Crisp',
    description: 'Crunchy oats, toasted almonds, and a cinnamon-maple drizzle for an indulgent morning treat.',
    author: 'June Keller',
    duration: '35 min',
    servings: '2 servings',
    difficulty: 'Easy',
    tags: ['Breakfast', 'Vegan', 'Comfort'],
    accent: 'from-cream to-sand',
    palette: 'bg-cream/90',
    country: 'United States',
    flag: '🇺🇸',
    cost: 'Low',
    calories: 320,
    image: 'https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&fit=crop&w=1200&q=80',
    ingredients: [
      '1 cup rolled oats',
      '1/2 cup sliced almonds',
      '2 tbsp maple syrup',
      '1 tsp cinnamon',
      '1/4 cup coconut oil',
      'Pinch of sea salt'
    ],
    instructions: [
      'Preheat the oven to 180°C (350°F) and line a baking dish with parchment paper.',
      'Mix oats, almonds, cinnamon, and salt in a bowl.',
      'Melt coconut oil and maple syrup together, then stir into the oat mixture.',
      'Spread the crisp evenly in the dish and bake for 25 minutes until golden.',
      'Let cool slightly, then serve warm with yogurt or berries.'
    ],
    tips: [
      'Substitute pecans for almonds for a richer crunch.',
      'Store in an airtight jar for up to 4 days.'
    ],
    popular: true
  },
  {
    id: 'sage-miso-salmon',
    title: 'Sage Miso Salmon',
    description: 'Silky miso glaze and tender fillet with roasted fennel and warm citrus finishing notes.',
    author: 'Miles Hart',
    duration: '28 min',
    servings: '2 servings',
    difficulty: 'Medium',
    tags: ['Dinner', 'Seafood', 'Elegant'],
    accent: 'from-sage to-warm',
    palette: 'bg-sand/90',
    country: 'Japan',
    flag: '🇯🇵',
    cost: 'Medium',
    calories: 420,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    ingredients: [
      '2 salmon fillets',
      '2 tbsp white miso paste',
      '1 tbsp soy sauce',
      '1 tbsp mirin',
      '1 tbsp honey',
      'Fresh sage leaves'
    ],
    instructions: [
      'Whisk miso paste, soy sauce, mirin, and honey until smooth.',
      'Brush the mixture over salmon fillets and let marinate for 15 minutes.',
      'Broil the salmon for 8–10 minutes until the glaze is caramelized.',
      'Serve over roasted fennel and finish with sage leaves.'
    ],
    tips: [
      'Use skin-on salmon to keep the fillet tender while cooking.',
      'Swap sage for basil if you want a brighter herbal finish.'
    ],
    popular: true
  },
  {
    id: 'pear-cardamom-tart',
    title: 'Pear Cardamom Tart',
    description: 'Delicate pastry, caramelized pears, and a whisper of cardamom for a serene dessert.',
    author: 'Avery Bloom',
    duration: '50 min',
    servings: '6 servings',
    difficulty: 'Medium',
    tags: ['Dessert', 'Seasonal', 'Baking'],
    accent: 'from-warm to-cream',
    palette: 'bg-warm/90',
    country: 'France',
    flag: '🇫🇷',
    cost: 'Medium',
    calories: 380,
    image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=1200&q=80',
    ingredients: [
      '1 sheet puff pastry',
      '3 ripe pears, sliced',
      '2 tbsp brown sugar',
      '1 tsp cardamom',
      '1 tbsp melted butter',
      '1 egg, beaten'
    ],
    instructions: [
      'Preheat oven to 190°C (375°F) and arrange pear slices on pastry.',
      'Sprinkle brown sugar and cardamom over the pears.',
      'Brush edges with beaten egg and fold the pastry slightly inward.',
      'Bake for 30 minutes until pastry is golden and pears are tender.'
    ],
    tips: [
      'Use ripe but firm pears so they keep their shape during baking.',
      'Serve with a dollop of mascarpone or crème fraîche.'
    ]
  },
  {
    id: 'turmeric-lentil-salad',
    title: 'Turmeric Lentil Salad',
    description: 'Golden lentils, fresh herbs, and creamy tahini make this bright bowl feel effortless and nourishing.',
    author: 'Imani Rivers',
    duration: '22 min',
    servings: '3 servings',
    difficulty: 'Easy',
    tags: ['Lunch', 'Plant-Based', 'Bright'],
    accent: 'from-sage to-soft',
    palette: 'bg-sage/10',
    country: 'India',
    flag: '🇮🇳',
    cost: 'Low',
    calories: 290,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    ingredients: [
      '1 cup red lentils',
      '1 tsp turmeric',
      '2 tbsp tahini',
      'Juice of 1 lemon',
      'Fresh parsley',
      'Salt and pepper'
    ],
    instructions: [
      'Cook lentils until tender, then drain and cool slightly.',
      'Toss with tahini, lemon juice, turmeric, and seasoning.',
      'Fold in chopped parsley and serve at room temperature.'
    ],
    tips: [
      'Add diced cucumber or cherry tomatoes for extra crunch.',
      'Keep the dressing loose so the salad stays bright and fresh.'
    ],
    popular: true
  },
  {
    id: 'citrus-herb-chicken',
    title: 'Citrus Herb Chicken',
    description: 'Tender chicken with lemon, rosemary, and charred vegetables for a lively weeknight share.',
    author: 'Noah Lim',
    duration: '32 min',
    servings: '4 servings',
    difficulty: 'Easy',
    tags: ['Dinner', 'Protein', 'Fresh'],
    accent: 'from-cream to-soft',
    palette: 'bg-warm/90',
    country: 'Italy',
    flag: '🇮🇹',
    cost: 'Medium',
    calories: 360,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    ingredients: [
      '4 chicken breasts',
      '2 lemons, zested and juiced',
      '2 sprigs rosemary',
      '3 cloves garlic',
      'Olive oil',
      'Salt and pepper'
    ],
    instructions: [
      'Marinate chicken in lemon juice, zest, rosemary, garlic, and olive oil.',
      'Sear each breast in a hot pan until golden, then finish in the oven.',
      'Serve with charred vegetables and a drizzle of pan juices.'
    ],
    tips: [
      'Let the chicken rest before slicing to keep it juicy.',
      'Toast the rosemary in the pan for extra fragrance.'
    ]
  },
  {
    id: 'coconut-lime-sorbet',
    title: 'Coconut Lime Sorbet',
    description: 'A cooling spoonful of tropical mint, bright lime, and soft coconut for a light finish.',
    author: 'Sofia Kim',
    duration: '15 min',
    servings: '4 servings',
    difficulty: 'Easy',
    tags: ['Dessert', 'Light', 'Vegan'],
    accent: 'from-sand to-cream',
    palette: 'bg-cream/90',
    country: 'Thailand',
    flag: '🇹🇭',
    cost: 'Low',
    calories: 180,
    image: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1200&q=80',
    ingredients: [
      '1 can coconut milk',
      '1/2 cup lime juice',
      '1/4 cup sugar',
      '1 tsp lime zest',
      'Fresh mint leaves'
    ],
    instructions: [
      'Whisk coconut milk, lime juice, sugar, and zest together until smooth.',
      'Freeze in an ice cream maker or shallow dish, stirring every 30 minutes.',
      'Serve with mint leaves and extra lime zest.'
    ],
    tips: [
      'Use full-fat coconut milk for extra creaminess.',
      'If you don’t have an ice cream maker, stir every 20 minutes until firm.'
    ]
  },
  {
    id: 'matcha-pistachio-bowl',
    title: 'Matcha Pistachio Bowl',
    description: 'Smooth matcha cream, toasted nuts, and berry compote for a peaceful morning treat.',
    author: 'Milo Chen',
    duration: '18 min',
    servings: '2 servings',
    difficulty: 'Easy',
    tags: ['Breakfast', 'Healthy', 'Balanced'],
    accent: 'from-sage to-cream',
    palette: 'bg-sage/10',
    country: 'Japan',
    flag: '🇯🇵',
    cost: 'Low',
    calories: 330,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    ingredients: [
      '1 cup Greek yogurt',
      '1 tsp matcha powder',
      '1/4 cup crushed pistachios',
      '1/2 cup mixed berries',
      '1 tbsp honey'
    ],
    instructions: [
      'Whisk matcha powder into yogurt until smooth.',
      'Top with crushed pistachios, berries, and a drizzle of honey.',
      'Serve chilled as a bright morning bowl.'
    ],
    tips: [
      'Swap honey with agave for a vegan bowl.',
      'Add a pinch of vanilla for extra warmth.'
    ]
  },
  {
    id: 'roast-veggie-bowl',
    title: 'Roast Veggie Buddha Bowl',
    description: 'Warm grains, roasted squash, and herb tahini swirl into a cozy, low-cost dinner bowl.',
    author: 'Elena Park',
    duration: '27 min',
    servings: '2 servings',
    difficulty: 'Easy',
    tags: ['Dinner', 'Vegan', 'Comfort'],
    accent: 'from-soft to-warm',
    palette: 'bg-cream/90',
    country: 'United States',
    flag: '🇺🇸',
    cost: 'Low',
    calories: 395,
    image: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1200&q=80',
    ingredients: [
      '1 cup cooked quinoa',
      '1 small squash, cubed',
      '1/2 cup chickpeas',
      '2 tbsp tahini',
      '1 tbsp lemon juice',
      'Fresh herbs'
    ],
    instructions: [
      'Roast squash and chickpeas with olive oil and seasoning.',
      'Toss cooked quinoa with tahini, lemon juice, and fresh herbs.',
      'Assemble bowls with roasted veggies, quinoa, and a tahini drizzle.'
    ],
    tips: [
      'Use leftover grains to save prep time.',
      'Add crispy seeds for texture on top.'
    ]
  }
]

const categoryKeys = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snacks', 'Vegan', 'Seafood', 'Comfort'] as const

type CategoryKey = (typeof categoryKeys)[number]

const countryOptions = [
  { country: 'United States', flag: '🇺🇸' },
  { country: 'Japan', flag: '🇯🇵' },
  { country: 'France', flag: '🇫🇷' },
  { country: 'India', flag: '🇮🇳' },
  { country: 'Italy', flag: '🇮🇹' },
  { country: 'Mexico', flag: '🇲🇽' },
  { country: 'Thailand', flag: '🇹🇭' },
  { country: 'Spain', flag: '🇪🇸' },
  { country: 'Greece', flag: '🇬🇷' },
  { country: 'Brazil', flag: '🇧🇷' },
  { country: 'Morocco', flag: '🇲🇦' },
  { country: 'Korea', flag: '🇰🇷' },
  { country: 'Vietnam', flag: '🇻🇳' },
  { country: 'Canada', flag: '🇨🇦' },
  { country: 'Australia', flag: '🇦🇺' }
]

const categoryMeta: Record<CategoryKey, { palette: string; accent: string; mood: string; tags: string[]; costs: Recipe['cost'][]; difficulties: Recipe['difficulty'][]; calories: [number, number] }> = {
  Breakfast: {
    palette: 'bg-cream/90',
    accent: 'from-sage to-cream',
    mood: 'Bright',
    tags: ['Breakfast', 'Fresh', 'Easy'],
    costs: ['Low', 'Medium'],
    difficulties: ['Easy'],
    calories: [220, 420]
  },
  Lunch: {
    palette: 'bg-sage/10',
    accent: 'from-cream to-sage',
    mood: 'Balanced',
    tags: ['Lunch', 'Comfort', 'Healthy'],
    costs: ['Low', 'Medium'],
    difficulties: ['Easy', 'Medium'],
    calories: [300, 520]
  },
  Dinner: {
    palette: 'bg-warm/90',
    accent: 'from-sand to-warm',
    mood: 'Hearty',
    tags: ['Dinner', 'Protein', 'Savory'],
    costs: ['Medium', 'High'],
    difficulties: ['Medium'],
    calories: [420, 650]
  },
  Dessert: {
    palette: 'bg-pink/10',
    accent: 'from-warm to-cream',
    mood: 'Sweet',
    tags: ['Dessert', 'Decadent', 'Baking'],
    costs: ['Low', 'Medium'],
    difficulties: ['Medium'],
    calories: [240, 520]
  },
  Snacks: {
    palette: 'bg-slate/10',
    accent: 'from-sage to-soft',
    mood: 'Crunchy',
    tags: ['Snacks', 'Quick', 'Portable'],
    costs: ['Low'],
    difficulties: ['Easy'],
    calories: [180, 380]
  },
  Vegan: {
    palette: 'bg-sage/10',
    accent: 'from-cream to-sage',
    mood: 'Plant-based',
    tags: ['Vegan', 'Plant-Based', 'Healthy'],
    costs: ['Low', 'Medium'],
    difficulties: ['Easy', 'Medium'],
    calories: [220, 520]
  },
  Seafood: {
    palette: 'bg-cream/90',
    accent: 'from-sand to-warm',
    mood: 'Coastal',
    tags: ['Seafood', 'Fresh', 'Elegant'],
    costs: ['Medium', 'High'],
    difficulties: ['Medium'],
    calories: [320, 560]
  },
  Comfort: {
    palette: 'bg-sand/90',
    accent: 'from-warm to-cream',
    mood: 'Comfort',
    tags: ['Comfort', 'Homestyle', 'Cozy'],
    costs: ['Low', 'Medium'],
    difficulties: ['Easy', 'Medium'],
    calories: [450, 700]
  }
}

const titleAdjectives = ['Golden', 'Silken', 'Spiced', 'Herbed', 'Smoky', 'Citrus', 'Velvet', 'Roasted', 'Creamy', 'Glazed']
const recipeNouns = ['Bowl', 'Salad', 'Tart', 'Toast', 'Skillet', 'Tacos', 'Stew', 'Bites', 'Platter', 'Bowl']
const authors = ['June Keller', 'Miles Hart', 'Avery Bloom', 'Imani Rivers', 'Noah Lim', 'Sofia Kim', 'Milo Chen', 'Elena Park', 'Leila Brooks', 'Omar Fields']

function randomPick<T>(items: T[], index: number) {
  return items[index % items.length]
}

function generateRecipeName(category: CategoryKey, index: number) {
  const adjective = randomPick(titleAdjectives, index)
  const noun = randomPick(recipeNouns, index)
  return `${adjective} ${category.toLowerCase()} ${noun}`
}

function generateRecipeDescription(category: CategoryKey, country: string) {
  return `A ${category.toLowerCase()} inspired by ${country}, with gentle flavors, easy steps, and calming textures.`
}

function generateIngredients(category: CategoryKey, index: number) {
  const staples = ['olive oil', 'sea salt', 'black pepper', 'garlic', 'lemon', 'fresh herbs']
  return [
    `1 ${randomPick(['cup', 'bowl', 'tray'], index)} of ${category.toLowerCase()} base`,
    `2 tbsp ${randomPick(['olive oil', 'soy sauce', 'tahini', 'maple syrup'], index + 1)}`,
    `1 ${randomPick(['lemon', 'lime', 'orange'], index + 2)}`,
    `1 cup ${randomPick(['vegetables', 'grains', 'fruit', 'legumes'], index + 3)}`,
    `1 tsp ${randomPick(['cumin', 'paprika', 'thyme', 'rosemary'], index + 4)}`,
    randomPick(staples, index + 5)
  ]
}

function generateInstructions(index: number) {
  return [
    'Prepare the main ingredients with a gentle chop and light seasoning.',
    'Combine everything in a single pan or bowl and cook until tender.',
    'Finish with fresh herbs and a bright squeeze of citrus before serving.'
  ]
}

function generateTips(index: number) {
  return [
    'Adjust the seasoning to your taste before plating.',
    'Serve warm for the best texture and flavor.'
  ]
}

const generatedRecipes: Recipe[] = categoryKeys.flatMap((category, categoryIndex) => {
  const meta = categoryMeta[category]

  return Array.from({ length: 50 }, (_, index) => {
    const entry = categoryIndex * 50 + index
    const country = countryOptions[(categoryIndex * 7 + index) % countryOptions.length]
    const difficulty = randomPick(meta.difficulties, index)
    const cost = randomPick(meta.costs, index)
    const calorieRange = meta.calories
    const calories = calorieRange[0] + ((index * 14) % (calorieRange[1] - calorieRange[0] + 1))

    return {
      id: `${category.toLowerCase()}-${country.country.toLowerCase().replace(/\s+/g, '-')}-${index + 1}`,
      title: generateRecipeName(category, index),
      description: generateRecipeDescription(category, country.country),
      author: randomPick(authors, entry),
      duration: `${20 + ((index * 5) % 41)} min`,
      servings: `${2 + ((index + 1) % 4)} servings`,
      difficulty,
      tags: [category, ...meta.tags, country.country],
      accent: meta.accent,
      palette: meta.palette,
      country: country.country,
      flag: country.flag,
      cost,
      calories,
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
      ingredients: generateIngredients(category, index),
      instructions: generateInstructions(index),
      tips: generateTips(index),
      popular: index % 5 === 0
    }
  })
})

export const recipes: Recipe[] = [...baseRecipes, ...generatedRecipes]
