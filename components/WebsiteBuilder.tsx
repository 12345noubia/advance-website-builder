import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { 
  ArrowLeft,
  Monitor,
  Tablet,
  Smartphone,
  Code,
  Download,
  Share2,
  Settings,
  Save,
  Undo,
  Redo,
  Eye,
  EyeOff,
  Moon,
  Sun,
  Sparkles,
  Plus,
  Grid3X3,
  Type,
  Image,
  Video,
  Square as ButtonIcon,
  Layout,
  Menu,
  Minus,
  Copy,
  Trash2,
  Move,
  Palette,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  ChevronDown,
  X,
  LogOut,
  HelpCircle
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

interface WebsiteBuilderProps {
  user: User;
  project: Project;
  onBack: () => void;
  onLogout: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

interface Component {
  id: string;
  type: string;
  name: string;
  icon: React.ReactNode;
  properties: Record<string, any>;
}

interface DroppedComponent extends Component {
  x: number;
  y: number;
  width: number;
  height: number;
}

export default function WebsiteBuilder({ user, project, onBack, onLogout, darkMode, onToggleDarkMode }: WebsiteBuilderProps) {
  const [selectedDevice, setSelectedDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [selectedComponent, setSelectedComponent] = useState<DroppedComponent | null>(null);
  const [droppedComponents, setDroppedComponents] = useState<DroppedComponent[]>([]);
  const [showGrid, setShowGrid] = useState(true);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedCodeLanguage, setSelectedCodeLanguage] = useState('html');
  const [draggedComponent, setDraggedComponent] = useState<Component | null>(null);

  const components: Component[] = [
    {
      id: 'header',
      type: 'layout',
      name: 'Header',
      icon: <Layout className="w-4 h-4" />,
      properties: { backgroundColor: '#ffffff', height: 80, sticky: true }
    },
    {
      id: 'hero',
      type: 'layout',
      name: 'Hero Section',
      icon: <Grid3X3 className="w-4 h-4" />,
      properties: { backgroundColor: '#f8fafc', padding: 80, alignment: 'center' }
    },
    {
      id: 'text',
      type: 'content',
      name: 'Text Block',
      icon: <Type className="w-4 h-4" />,
      properties: { text: 'Your text here', fontSize: 16, color: '#000000', fontWeight: 'normal' }
    },
    {
      id: 'button',
      type: 'interactive',
      name: 'Button',
      icon: <ButtonIcon className="w-4 h-4" />,
      properties: { text: 'Click me', backgroundColor: '#3b82f6', color: '#ffffff', padding: 12 }
    },
    {
      id: 'image',
      type: 'media',
      name: 'Image',
      icon: <Image className="w-4 h-4" />,
      properties: { src: 'https://via.placeholder.com/300x200', alt: 'Image', width: 300, height: 200 }
    },
    {
      id: 'video',
      type: 'media',
      name: 'Video',
      icon: <Video className="w-4 h-4" />,
      properties: { src: '', width: 400, height: 225, autoplay: false }
    },
    {
      id: 'navigation',
      type: 'layout',
      name: 'Navigation',
      icon: <Menu className="w-4 h-4" />,
      properties: { items: ['Home', 'About', 'Services', 'Contact'], backgroundColor: '#ffffff' }
    },
    {
      id: 'footer',
      type: 'layout',
      name: 'Footer',
      icon: <Layout className="w-4 h-4" />,
      properties: { backgroundColor: '#1f2937', color: '#ffffff', padding: 40 }
    }
  ];

  const componentCategories = [
    { id: 'layout', name: 'Layout', components: components.filter(c => c.type === 'layout') },
    { id: 'content', name: 'Content', components: components.filter(c => c.type === 'content') },
    { id: 'interactive', name: 'Interactive', components: components.filter(c => c.type === 'interactive') },
    { id: 'media', name: 'Media', components: components.filter(c => c.type === 'media') }
  ];

  const codeLanguages = [
    { id: 'html', name: 'HTML/CSS/JS' },
    { id: 'react', name: 'React' },
    { id: 'vue', name: 'Vue.js' },
    { id: 'angular', name: 'Angular' },
    { id: 'php', name: 'PHP' }
  ];

  const getDeviceStyles = () => {
    switch (selectedDevice) {
      case 'tablet':
        return { width: 768, height: 1024 };
      case 'mobile':
        return { width: 375, height: 667 };
      default:
        return { width: '100%', height: '100%' };
    }
  };

  const handleDragStart = (component: Component) => {
    setDraggedComponent(component);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedComponent) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newComponent: DroppedComponent = {
      ...draggedComponent,
      id: `${draggedComponent.id}-${Date.now()}`,
      x,
      y,
      width: 200,
      height: 100
    };

    setDroppedComponents([...droppedComponents, newComponent]);
    setDraggedComponent(null);
  };

  const handleComponentSelect = (component: DroppedComponent) => {
    setSelectedComponent(component);
  };

  const updateComponentProperty = (property: string, value: any) => {
    if (!selectedComponent) return;

    setDroppedComponents(prev =>
      prev.map(comp =>
        comp.id === selectedComponent.id
          ? { ...comp, properties: { ...comp.properties, [property]: value } }
          : comp
      )
    );

    setSelectedComponent(prev => prev ? {
      ...prev,
      properties: { ...prev.properties, [property]: value }
    } : null);
  };

  const deleteComponent = (componentId: string) => {
    setDroppedComponents(prev => prev.filter(comp => comp.id !== componentId));
    if (selectedComponent?.id === componentId) {
      setSelectedComponent(null);
    }
  };

  const generateCode = () => {
    // This would generate actual code based on the components and their properties
    const htmlComponents = droppedComponents.map(comp => {
      switch (comp.type) {
        case 'text':
          return `<p style="color: ${comp.properties.color}; font-size: ${comp.properties.fontSize}px;">${comp.properties.text}</p>`;
        case 'button':
          return `<button style="background-color: ${comp.properties.backgroundColor}; color: ${comp.properties.color}; padding: ${comp.properties.padding}px;">${comp.properties.text}</button>`;
        case 'image':
          return `<img src="${comp.properties.src}" alt="${comp.properties.alt}" width="${comp.properties.width}" height="${comp.properties.height}" />`;
        default:
          return `<div><!-- ${comp.name} component --></div>`;
      }
    }).join('\n    ');

    switch (selectedCodeLanguage) {
      case 'react':
        return `import React from 'react';

export default function MyWebsite() {
  return (
    <div className="website-container">
      ${htmlComponents}
    </div>
  );
}`;
      case 'vue':
        return `<template>
  <div class="website-container">
    ${htmlComponents}
  </div>
</template>

<script>
export default {
  name: 'MyWebsite'
}
</script>`;
      case 'angular':
        return `import { Component } from '@angular/core';

@Component({
  selector: 'app-my-website',
  template: \`
    <div class="website-container">
      ${htmlComponents}
    </div>
  \`
})
export class MyWebsiteComponent {}`;
      case 'php':
        return `<?php
echo '<div class="website-container">';
${htmlComponents.split('\n').map(line => `echo '${line.trim()}';`).join('\n')}
echo '</div>';
?>`;
      default:
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${project.name}</title>
</head>
<body>
    <div class="website-container">
        ${htmlComponents}
    </div>
</body>
</html>`;
    }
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
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Top Toolbar */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <Separator orientation="vertical" className="h-6" />
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-sky-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-gray-900 dark:text-white text-sm">{project.name}</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Last saved: {project.lastModified}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Undo className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Redo className="w-4 h-4" />
          </Button>
          
          <Separator orientation="vertical" className="h-6" />
          
          <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            <Button
              variant={selectedDevice === 'desktop' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setSelectedDevice('desktop')}
              className="px-3"
            >
              <Monitor className="w-4 h-4" />
            </Button>
            <Button
              variant={selectedDevice === 'tablet' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setSelectedDevice('tablet')}
              className="px-3"
            >
              <Tablet className="w-4 h-4" />
            </Button>
            <Button
              variant={selectedDevice === 'mobile' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setSelectedDevice('mobile')}
              className="px-3"
            >
              <Smartphone className="w-4 h-4" />
            </Button>
          </div>
          
          <Separator orientation="vertical" className="h-6" />
          
          <Button variant="ghost" size="sm" onClick={() => setShowGrid(!showGrid)}>
            {showGrid ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </Button>
          
          <Button variant="ghost" size="sm" onClick={() => setShowCodeModal(true)}>
            <Code className="w-4 h-4" />
          </Button>
          
          <Button variant="ghost" size="sm" onClick={() => setShowExportModal(true)}>
            <Download className="w-4 h-4" />
          </Button>
          
          <Button variant="ghost" size="sm">
            <Share2 className="w-4 h-4" />
          </Button>
          
          <Button size="sm" className="bg-sky-500 hover:bg-sky-600 text-white">
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <Avatar className="w-6 h-6">
                  <AvatarFallback className={`bg-gradient-to-r ${getAvatarGradient(user.avatar)} text-white text-xs`}>
                    {user.name[0]}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onToggleDarkMode}>
                {darkMode ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <HelpCircle className="mr-2 h-4 w-4" />
                Help
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onLogout} className="text-red-600">
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Left Sidebar - Components */}
        <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
          <div className="p-4">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Components</h2>
            
            <Tabs defaultValue="layout" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2 text-xs">
                <TabsTrigger value="layout">Layout</TabsTrigger>
                <TabsTrigger value="content">Content</TabsTrigger>
              </TabsList>
              
              <TabsContent value="layout" className="space-y-2">
                {componentCategories.filter(cat => cat.id === 'layout' || cat.id === 'interactive').map(category => (
                  <div key={category.id} className="space-y-2">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">{category.name}</h3>
                    {category.components.map(component => (
                      <div
                        key={component.id}
                        draggable
                        onDragStart={() => handleDragStart(component)}
                        className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-move hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                      >
                        <div className="text-gray-600 dark:text-gray-300">
                          {component.icon}
                        </div>
                        <span className="text-sm text-gray-900 dark:text-white">{component.name}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </TabsContent>
              
              <TabsContent value="content" className="space-y-2">
                {componentCategories.filter(cat => cat.id === 'content' || cat.id === 'media').map(category => (
                  <div key={category.id} className="space-y-2">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">{category.name}</h3>
                    {category.components.map(component => (
                      <div
                        key={component.id}
                        draggable
                        onDragStart={() => handleDragStart(component)}
                        className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-move hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                      >
                        <div className="text-gray-600 dark:text-gray-300">
                          {component.icon}
                        </div>
                        <span className="text-sm text-gray-900 dark:text-white">{component.name}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Main Canvas */}
        <div className="flex-1 bg-gray-100 dark:bg-gray-800 overflow-auto">
          <div className="p-8 flex justify-center">
            <div
              className="bg-white dark:bg-gray-900 shadow-xl rounded-lg overflow-hidden relative"
              style={getDeviceStyles()}
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
            >
              {showGrid && (
                <div 
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage: 'linear-gradient(#ddd 1px, transparent 1px), linear-gradient(90deg, #ddd 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }}
                />
              )}
              
              {droppedComponents.length === 0 ? (
                <div className="h-96 flex items-center justify-center text-gray-400 dark:text-gray-500">
                  <div className="text-center">
                    <Grid3X3 className="w-12 h-12 mx-auto mb-4" />
                    <p>Drag components here to start building</p>
                  </div>
                </div>
              ) : (
                droppedComponents.map(component => (
                  <div
                    key={component.id}
                    className={`absolute border-2 cursor-pointer transition-all ${
                      selectedComponent?.id === component.id 
                        ? 'border-sky-500 bg-sky-50/50' 
                        : 'border-transparent hover:border-gray-300'
                    }`}
                    style={{
                      left: component.x,
                      top: component.y,
                      width: component.width,
                      height: component.height
                    }}
                    onClick={() => handleComponentSelect(component)}
                  >
                    <div className="p-2 h-full flex items-center justify-center text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 rounded">
                      {component.name}
                    </div>
                    
                    {selectedComponent?.id === component.id && (
                      <div className="absolute -top-8 right-0 flex space-x-1">
                        <Button size="sm" variant="outline" className="h-6 w-6 p-0">
                          <Copy className="w-3 h-3" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-6 w-6 p-0 text-red-600"
                          onClick={() => deleteComponent(component.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar - Properties */}
        <div className="w-80 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 overflow-y-auto">
          <div className="p-4">
            {selectedComponent ? (
              <div className="space-y-6">
                <div>
                  <h2 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {selectedComponent.name} Properties
                  </h2>
                  <Badge variant="secondary" className="text-xs">
                    {selectedComponent.type}
                  </Badge>
                </div>

                <div className="space-y-4">
                  {/* General Properties */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Position & Size</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="width" className="text-xs">Width</Label>
                        <Input
                          id="width"
                          type="number"
                          value={selectedComponent.width}
                          onChange={(e) => {
                            const newWidth = parseInt(e.target.value);
                            setSelectedComponent(prev => prev ? { ...prev, width: newWidth } : null);
                          }}
                          className="h-8"
                        />
                      </div>
                      <div>
                        <Label htmlFor="height" className="text-xs">Height</Label>
                        <Input
                          id="height"
                          type="number"
                          value={selectedComponent.height}
                          onChange={(e) => {
                            const newHeight = parseInt(e.target.value);
                            setSelectedComponent(prev => prev ? { ...prev, height: newHeight } : null);
                          }}
                          className="h-8"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Component-specific Properties */}
                  {selectedComponent.type === 'content' && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Text Properties</h3>
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor="text" className="text-xs">Text Content</Label>
                          <Input
                            id="text"
                            value={selectedComponent.properties.text || ''}
                            onChange={(e) => updateComponentProperty('text', e.target.value)}
                            className="h-8"
                          />
                        </div>
                        <div>
                          <Label htmlFor="fontSize" className="text-xs">Font Size</Label>
                          <Slider
                            value={[selectedComponent.properties.fontSize || 16]}
                            onValueChange={(value) => updateComponentProperty('fontSize', value[0])}
                            max={48}
                            min={8}
                            step={1}
                            className="mt-2"
                          />
                          <span className="text-xs text-gray-500">{selectedComponent.properties.fontSize || 16}px</span>
                        </div>
                        <div>
                          <Label htmlFor="color" className="text-xs">Text Color</Label>
                          <div className="flex items-center space-x-2 mt-1">
                            <input
                              type="color"
                              value={selectedComponent.properties.color || '#000000'}
                              onChange={(e) => updateComponentProperty('color', e.target.value)}
                              className="w-8 h-8 rounded border border-gray-300"
                            />
                            <Input
                              value={selectedComponent.properties.color || '#000000'}
                              onChange={(e) => updateComponentProperty('color', e.target.value)}
                              className="h-8"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedComponent.type === 'interactive' && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Button Properties</h3>
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor="buttonText" className="text-xs">Button Text</Label>
                          <Input
                            id="buttonText"
                            value={selectedComponent.properties.text || ''}
                            onChange={(e) => updateComponentProperty('text', e.target.value)}
                            className="h-8"
                          />
                        </div>
                        <div>
                          <Label htmlFor="backgroundColor" className="text-xs">Background Color</Label>
                          <div className="flex items-center space-x-2 mt-1">
                            <input
                              type="color"
                              value={selectedComponent.properties.backgroundColor || '#3b82f6'}
                              onChange={(e) => updateComponentProperty('backgroundColor', e.target.value)}
                              className="w-8 h-8 rounded border border-gray-300"
                            />
                            <Input
                              value={selectedComponent.properties.backgroundColor || '#3b82f6'}
                              onChange={(e) => updateComponentProperty('backgroundColor', e.target.value)}
                              className="h-8"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
                <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select a component to edit its properties</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Code Preview Modal */}
      <Dialog open={showCodeModal} onOpenChange={setShowCodeModal}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Generated Code</DialogTitle>
            <DialogDescription>
              Choose your preferred framework and copy the generated code
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <Select value={selectedCodeLanguage} onValueChange={setSelectedCodeLanguage}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {codeLanguages.map(lang => (
                  <SelectItem key={lang.id} value={lang.id}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <div className="bg-gray-900 rounded-lg p-4 overflow-auto max-h-96">
              <pre className="text-green-400 text-sm">
                <code>{generateCode()}</code>
              </pre>
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => navigator.clipboard.writeText(generateCode())}>
                <Copy className="w-4 h-4 mr-2" />
                Copy Code
              </Button>
              <Button onClick={() => setShowCodeModal(false)}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Export Modal */}
      <Dialog open={showExportModal} onOpenChange={setShowExportModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Export Project</DialogTitle>
            <DialogDescription>
              Download your complete website project
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Button className="h-20 flex flex-col items-center justify-center space-y-2">
                <Download className="w-6 h-6" />
                <span>Download ZIP</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                <Code className="w-6 h-6" />
                <span>Export Code</span>
              </Button>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <p>Your download will include:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Generated code files</li>
                <li>CSS stylesheets</li>
                <li>Images and assets</li>
                <li>Project configuration</li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}