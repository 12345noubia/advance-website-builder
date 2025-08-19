import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { 
  ArrowLeft,
  Search,
  BookOpen,
  Video,
  MessageCircle,
  Mail,
  ExternalLink,
  Star,
  Clock,
  User,
  Play,
  Download,
  FileText,
  Lightbulb,
  Zap,
  Palette,
  Code,
  Smartphone,
  Globe,
  HelpCircle,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface HelpSectionProps {
  onBack: () => void;
}

export default function HelpSection({ onBack }: HelpSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('getting-started');

  const categories = [
    { id: 'getting-started', name: 'Getting Started', icon: <Zap className="w-4 h-4" /> },
    { id: 'components', name: 'Components', icon: <Palette className="w-4 h-4" /> },
    { id: 'customization', name: 'Customization', icon: <Code className="w-4 h-4" /> },
    { id: 'responsive', name: 'Responsive Design', icon: <Smartphone className="w-4 h-4" /> },
    { id: 'export', name: 'Export & Deploy', icon: <Globe className="w-4 h-4" /> }
  ];

  const tutorials = [
    {
      id: '1',
      title: 'Building Your First Website',
      description: 'Learn the basics of using the drag-and-drop builder',
      duration: '10 min',
      difficulty: 'Beginner',
      type: 'video',
      thumbnail: 'tutorial-1',
      category: 'getting-started'
    },
    {
      id: '2',
      title: 'Working with Components',
      description: 'Master the component library and customization',
      duration: '15 min',
      difficulty: 'Beginner',
      type: 'video',
      thumbnail: 'tutorial-2',
      category: 'components'
    },
    {
      id: '3',
      title: 'Custom Styling and Themes',
      description: 'Create unique designs with custom CSS',
      duration: '20 min',
      difficulty: 'Intermediate',
      type: 'article',
      thumbnail: 'tutorial-3',
      category: 'customization'
    },
    {
      id: '4',
      title: 'Responsive Design Best Practices',
      description: 'Ensure your website looks great on all devices',
      duration: '12 min',
      difficulty: 'Intermediate',
      type: 'video',
      thumbnail: 'tutorial-4',
      category: 'responsive'
    },
    {
      id: '5',
      title: 'Exporting and Deploying',
      description: 'Get your website live on the internet',
      duration: '8 min',
      difficulty: 'Beginner',
      type: 'article',
      thumbnail: 'tutorial-5',
      category: 'export'
    }
  ];

  const faqs = [
    {
      question: 'How do I get started with WebCraft AI?',
      answer: 'Simply sign up for an account, choose your avatar, and start with one of our pre-made templates. The drag-and-drop interface makes it easy to customize your website without any coding knowledge.'
    },
    {
      question: 'Can I export my website to different frameworks?',
      answer: 'Yes! WebCraft AI supports exporting to HTML/CSS/JS, React, Vue.js, Angular, and PHP. You can switch between frameworks and see the generated code in real-time.'
    },
    {
      question: 'Is my website responsive by default?',
      answer: 'Absolutely! All websites built with WebCraft AI are responsive by default. You can preview and customize your design for desktop, tablet, and mobile devices.'
    },
    {
      question: 'Can I use custom components?',
      answer: 'Yes, you can create custom components by combining existing elements or by adding your own HTML/CSS code. Our advanced editor supports custom styling and interactions.'
    },
    {
      question: 'How do I deploy my website?',
      answer: 'You can export your website as a complete package and deploy it to any hosting provider. We also provide one-click deployment options for popular platforms.'
    },
    {
      question: 'Is there a limit to the number of projects?',
      answer: 'Free accounts can create up to 3 projects. Premium accounts have unlimited projects, advanced features, and priority support.'
    }
  ];

  const quickTips = [
    {
      icon: <Lightbulb className="w-5 h-5" />,
      title: 'Use Templates',
      description: 'Start with a template to speed up your workflow'
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: 'Keyboard Shortcuts',
      description: 'Press Ctrl+Z to undo and Ctrl+Y to redo changes'
    },
    {
      icon: <Palette className="w-5 h-5" />,
      title: 'Color Consistency',
      description: 'Use the color picker to maintain a consistent theme'
    },
    {
      icon: <Smartphone className="w-5 h-5" />,
      title: 'Mobile First',
      description: 'Design for mobile devices first, then scale up'
    }
  ];

  const filteredTutorials = tutorials.filter(tutorial => 
    tutorial.category === activeCategory &&
    (searchQuery === '' || 
     tutorial.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
     tutorial.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Advanced':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-sky-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <HelpCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
                    Help Center
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Get the most out of WebCraft AI</p>
                </div>
              </div>
            </div>

            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search tutorials and guides..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-sky-50 dark:bg-gray-800 border-sky-200 dark:border-gray-600"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="outline" className="border-sky-200 text-sky-700 hover:bg-sky-50">
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            How can we help you today?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Find tutorials, guides, and answers to common questions about using WebCraft AI
          </p>
        </motion.div>

        {/* Quick Tips */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Quick Tips</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickTips.map((tip, index) => (
              <Card key={index} className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-sky-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="text-sky-600 dark:text-sky-400 mt-1">
                      {tip.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {tip.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {tip.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Category Sidebar */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-sky-100 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg">Categories</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-1">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors ${
                        activeCategory === category.id
                          ? 'bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300 border-r-2 border-sky-500'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      {category.icon}
                      <span>{category.name}</span>
                      <ChevronRight className="w-4 h-4 ml-auto" />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Content */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Tabs defaultValue="tutorials" className="space-y-6">
              <TabsList className="bg-sky-50 dark:bg-gray-800">
                <TabsTrigger value="tutorials" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Tutorials
                </TabsTrigger>
                <TabsTrigger value="faq" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  FAQ
                </TabsTrigger>
              </TabsList>

              <TabsContent value="tutorials" className="space-y-6">
                <div className="grid gap-6">
                  {filteredTutorials.map((tutorial, index) => (
                    <motion.div
                      key={tutorial.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-sky-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-sky-100 to-blue-200 dark:from-sky-900 dark:to-blue-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              {tutorial.type === 'video' ? (
                                <Video className="w-8 h-8 text-sky-600 dark:text-sky-400" />
                              ) : (
                                <FileText className="w-8 h-8 text-sky-600 dark:text-sky-400" />
                              )}
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                                  {tutorial.title}
                                </h3>
                                <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                  <Play className="w-4 h-4" />
                                </Button>
                              </div>
                              
                              <p className="text-gray-600 dark:text-gray-400 mb-3">
                                {tutorial.description}
                              </p>
                              
                              <div className="flex items-center space-x-4 text-sm">
                                <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                                  <Clock className="w-4 h-4" />
                                  <span>{tutorial.duration}</span>
                                </div>
                                
                                <Badge className={getDifficultyColor(tutorial.difficulty)}>
                                  {tutorial.difficulty}
                                </Badge>
                                
                                <Badge variant="secondary" className="bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-300">
                                  {tutorial.type === 'video' ? 'Video' : 'Article'}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="faq" className="space-y-6">
                <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-sky-100 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle>Frequently Asked Questions</CardTitle>
                    <CardDescription>
                      Find answers to the most common questions about WebCraft AI
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="space-y-2">
                      {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border border-sky-100 dark:border-gray-700 rounded-lg px-4">
                          <AccordionTrigger className="text-left hover:no-underline">
                            <span className="font-medium text-gray-900 dark:text-white">
                              {faq.question}
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className="text-gray-600 dark:text-gray-400 pb-4">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>

        {/* Contact Support Section */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="bg-gradient-to-r from-sky-500 to-blue-600 text-white border-0">
            <CardContent className="p-8">
              <div className="max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold mb-4">Still need help?</h3>
                <p className="text-sky-100 mb-6">
                  Can't find what you're looking for? Our support team is here to help you succeed.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <Button size="lg" className="bg-white text-sky-600 hover:bg-gray-50">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Start Live Chat
                  </Button>
                  <Button size="lg" variant="outline" className="border-sky-200 text-white hover:bg-sky-600">
                    <Mail className="w-5 h-5 mr-2" />
                    Email Support
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}