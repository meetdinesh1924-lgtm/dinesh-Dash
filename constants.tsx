import { 
  PenTool, 
  Share2, 
  Search, 
  Workflow, 
  BookOpen, 
  Palette, 
  Baby, 
  Lightbulb 
} from 'lucide-react';
import { Product, Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'copywriting',
    title: 'Persuasive Copywriting',
    description: 'Compelling narratives that convert visitors into loyal customers. Web copy, email sequences, and ad scripts.',
    icon: PenTool,
    priceStart: '$200',
  },
  {
    id: 'social-strategy',
    title: 'Social Media Strategy',
    description: 'Data-driven content calendars and engagement strategies to grow your brand presence organically.',
    icon: Share2,
    priceStart: '$500',
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    description: 'Technical and on-page SEO to ensure your digital assets rank high and get seen by the right audience.',
    icon: Search,
    priceStart: '$300',
  },
  {
    id: 'automation',
    title: 'Workflow Automation',
    description: 'Streamline your business with Zapier/Make integrations. Save hours by automating repetitive tasks.',
    icon: Workflow,
    priceStart: '$450',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ebook-growth',
    title: 'The Growth Mindset Playbook',
    category: 'E-Book',
    price: '$29',
    image: 'https://picsum.photos/seed/growth/400/500',
    description: 'A comprehensive guide to scaling your digital agency from zero to six figures.',
    popular: true,
  },
  {
    id: 'wall-art-abstract',
    title: 'Neon Dreams Collection',
    category: 'Wall Art',
    price: '$15',
    image: 'https://picsum.photos/seed/neonart/400/500',
    description: 'High-resolution printable digital abstract art for modern office spaces.',
  },
  {
    id: 'kids-story-space',
    title: 'Raju Goes to Mars',
    category: 'Kids',
    price: '$12',
    image: 'https://picsum.photos/seed/kidsbook/400/500',
    description: 'An illustrated interactive storybook about a boy dreaming of space exploration.',
  },
  {
    id: 'coloring-animals',
    title: 'Jungle Safari Coloring Book',
    category: 'Kids',
    price: '$8',
    image: 'https://picsum.photos/seed/coloring/400/500',
    description: '50+ printable pages of intricate animal designs for kids to color.',
  },
  {
    id: 'pdf-problem-solving',
    title: 'Problem Solving Frameworks',
    category: 'Guide',
    price: '$19',
    image: 'https://picsum.photos/seed/solving/400/500',
    description: 'A PDF toolkit containing 10 proven frameworks for tackling complex business problems.',
    popular: true,
  },
  {
    id: 'automation-blueprint',
    title: 'Automation Blueprints',
    category: 'Guide',
    price: '$35',
    image: 'https://picsum.photos/seed/blueprint/400/500',
    description: 'Copy-paste templates for automating your client onboarding process.',
  },
];

export const NAVIGATION_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Digital Store', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];