import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { 
  Plus, 
  Search, 
  Grid3X3, 
  MoreVertical, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Moon, 
  Sun,
  Sparkles,
  Clock,
  Globe,
  Eye,
  Edit,
  Trash2,
  Copy,
  Calendar,
  TrendingUp,
  Users,
  Download,
  Share2,
  FileText,
  Camera,
  ShoppingBag,
  Briefcase,
  PenTool,
  Zap
} from 'lucide-react';

interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
}

interface Project {
  id: string;
  name: string;
  template: string;
  lastModified: string;
  thumbnail: string;
}

interface DashboardProps {
  user: User;
  onProjectSelect: (project: Project) => void;
  onLogout: () => void;
  onNavigateToHelp: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Dashboard({ user, onProjectSelect, onLogout, onNavigateToHelp, darkMode, onToggleDarkMode }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('projects');

  const projects = [
    {
      id: '1',
      name: 'Portfolio Website',
      template: 'Portfolio',
      lastModified: '2 hours ago',
      thumbnail: 'portfolio-thumb'
    },
    {
      id: '2',
      name: 'Business Landing',
      template: 'Business',
      lastModified: '1 day ago',
      thumbnail: 'business-thumb'
    },
    {
      id: '3',
      name: 'Photography Blog',
      template: 'Blog',
      lastModified: '3 days ago',
      thumbnail: 'blog-thumb'
    }
  ];

  const templates = [
    {
      id: 'portfolio',
      name: 'Portfolio',
      description: 'Showcase your work beautifully',
      category: 'Creative',
      icon: <PenTool className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600',
      popular: true
    },
    {
      id: 'business',
      name: 'Business Landing',
      description: 'Convert visitors into customers',
      category: 'Business',
      icon: <Briefcase className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
      popular: true
    },
    {
      id: 'blog',
      name: 'Blog',
      description: 'Share your thoughts and stories',
      category: 'Content',
      icon: <FileText className="w-6 h-6" />,
      color: 'from-green-500 to-green-600',
      popular: false
    },
    {
      id: 'ecommerce',
      name: 'E-commerce Store',
      description: 'Sell products online',
      category: 'Business',
      icon: <ShoppingBag className="w-6 h-6" />,
      color: 'from-orange-500 to-orange-600',
      popular: true
    },
    {
      id: 'photography',
      name: 'Photography',
      description: 'Display stunning photo galleries',
      category: 'Creative',
      icon: <Camera className="w-6 h-6" />,
      color: 'from-pink-500 to-pink-600',
      popular: false
    },
    {
      id: 'saas',
      name: 'SaaS Landing',
      description: 'Promote your software product',
      category: 'Tech',
      icon: <Zap className="w-6 h-6" />,
      color: 'from-yellow-500 to-yellow-600',
      popular: false
    }
  ];

  const stats = [
    { label: 'Total Projects', value: '12', icon: <Grid3X3 className="w-5 h-5" />, change: '+2' },
    { label: 'This Month', value: '4', icon: <Calendar className="w-5 h-5" />, change: '+1' },
    { label: 'Views', value: '1.2K', icon: <Eye className="w-5 h-5" />, change: '+15%' },
    { label: 'Downloads', value: '89', icon: <Download className="w-5 h-5" />, change: '+8' }
  ];

  const createNewProject = (templateId: string) => {
    const template = templates.find(t => t.id === templateId);
    const newProject = {
      id: Date.now().toString(),
      name: `New ${template?.name || 'Project'}`,
      template: template?.name || 'Custom',
      lastModified: 'Just now',
      thumbnail: `${templateId}-thumb`
    };
    onProjectSelect(newProject);
  };

  const getAvatarGradient = (avatarId: string) => {
    const gradients = [
      'from-blue-400 to-blue-600',
      'from-purple-400 to-purple-600',
      'from-pink-400 to-pink-600',
      'from-green-400 to-green-600',
      'from-orange-400 to-orange-600',
      'from-teal-400 to-teal-600',
      'from-indigo-400 to-indigo-600',
      'from-red-400 to-red-600'
    ];
    return gradients[avatarId?.length % gradients.length] || gradients[0];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-sky-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
                WebCraft AI
              </span>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search projects and templates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-sky-50 dark:bg-gray-800 border-sky-200 dark:border-gray-600"
                />
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleDarkMode}
                className="text-gray-600 dark:text-gray-300"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center space-x-3 hover:bg-sky-50 dark:hover:bg-gray-800 rounded-lg p-2 transition-colors">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className={`bg-gradient-to-r ${getAvatarGradient(user.avatar)} text-white`}>
                        {user.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-left hidden sm:block">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
                    </div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={onNavigateToHelp}>
                    <HelpCircle className="mr-2 h-4 w-4" />
                    Help & Support
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout} className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Continue building amazing websites or start fresh with a new template.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {stats.map((stat, index) => (
            <Card key={stat.label} className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-sky-100 dark:border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  </div>
                  <div className="text-sky-600 dark:text-sky-400">
                    {stat.icon}
                  </div>
                </div>
                <div className="mt-2">
                  <Badge variant="secondary" className="text-xs bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                    {stat.change}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="bg-sky-50 dark:bg-gray-800">
                <TabsTrigger value="projects" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">
                  My Projects
                </TabsTrigger>
                <TabsTrigger value="templates" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">
                  Templates
                </TabsTrigger>
              </TabsList>

              <Button 
                onClick={() => setActiveTab('templates')}
                className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Project
              </Button>
            </div>

            <TabsContent value="projects" className="space-y-6">
              {projects.length === 0 ? (
                <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-sky-100 dark:border-gray-700">
                  <CardContent className="p-12 text-center">
                    <div className="w-16 h-16 bg-sky-100 dark:bg-sky-900 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Grid3X3 className="w-8 h-8 text-sky-600 dark:text-sky-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No projects yet</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      Start building your first website with our templates
                    </p>
                    <Button 
                      onClick={() => setActiveTab('templates')}
                      className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white"
                    >
                      Browse Templates
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-sky-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300 group">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-lg text-gray-900 dark:text-white mb-1">
                                {project.name}
                              </CardTitle>
                              <CardDescription className="flex items-center space-x-2">
                                <Badge variant="secondary" className="text-xs">
                                  {project.template}
                                </Badge>
                                <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                                  <Clock className="w-3 h-3 mr-1" />
                                  {project.lastModified}
                                </span>
                              </CardDescription>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="mr-2 h-4 w-4" />
                                  Preview
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="mr-2 h-4 w-4" />
                                  Rename
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Copy className="mr-2 h-4 w-4" />
                                  Duplicate
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Share2 className="mr-2 h-4 w-4" />
                                  Share
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div 
                            className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg h-32 cursor-pointer flex items-center justify-center mb-4 hover:scale-105 transition-transform duration-300"
                            onClick={() => onProjectSelect(project)}
                          >
                            <Globe className="w-8 h-8 text-gray-400 dark:text-gray-300" />
                          </div>
                          <Button 
                            onClick={() => onProjectSelect(project)}
                            className="w-full bg-sky-500 hover:bg-sky-600 text-white"
                          >
                            Continue Editing
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="templates" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Choose a Template</h2>
                <div className="flex items-center space-x-4">
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">
                    <Sparkles className="w-3 h-3 mr-1" />
                    Popular
                  </Badge>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((template, index) => (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-sky-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300 group">
                      <CardContent className="p-6">
                        <div className="relative mb-4">
                          <div className={`w-full h-32 bg-gradient-to-r ${template.color} rounded-lg flex items-center justify-center mb-4`}>
                            <div className="text-white">
                              {template.icon}
                            </div>
                          </div>
                          {template.popular && (
                            <Badge className="absolute top-2 right-2 bg-yellow-500 text-white text-xs">
                              Popular
                            </Badge>
                          )}
                        </div>
                        
                        <div className="mb-4">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {template.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            {template.description}
                          </p>
                          <Badge variant="outline" className="text-xs">
                            {template.category}
                          </Badge>
                        </div>

                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => createNewProject(template.id)}
                            className="flex-1 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white"
                          >
                            Use Template
                          </Button>
                          <Button variant="outline" size="sm" className="border-sky-200 dark:border-gray-600">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}