import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Check, Sparkles, Shuffle } from 'lucide-react';

interface AvatarPickerProps {
  onAvatarSelected: (avatar: string) => void;
  onBack: () => void;
}

export default function AvatarPicker({ onAvatarSelected, onBack }: AvatarPickerProps) {
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const [hoveredAvatar, setHoveredAvatar] = useState<string | null>(null);

  const avatars = [
    {
      id: 'anime-1',
      name: 'Kai',
      description: 'Tech Enthusiast',
      color: 'from-blue-400 to-blue-600',
      bg: 'bg-gradient-to-br from-blue-100 to-blue-200'
    },
    {
      id: 'anime-2',
      name: 'Luna',
      description: 'Creative Designer',
      color: 'from-purple-400 to-purple-600',
      bg: 'bg-gradient-to-br from-purple-100 to-purple-200'
    },
    {
      id: 'anime-3',
      name: 'Zara',
      description: 'Digital Artist',
      color: 'from-pink-400 to-pink-600',
      bg: 'bg-gradient-to-br from-pink-100 to-pink-200'
    },
    {
      id: 'anime-4',
      name: 'Akira',
      description: 'Code Ninja',
      color: 'from-green-400 to-green-600',
      bg: 'bg-gradient-to-br from-green-100 to-green-200'
    },
    {
      id: 'anime-5',
      name: 'Nova',
      description: 'UI/UX Expert',
      color: 'from-orange-400 to-orange-600',
      bg: 'bg-gradient-to-br from-orange-100 to-orange-200'
    },
    {
      id: 'anime-6',
      name: 'Echo',
      description: 'Web Developer',
      color: 'from-teal-400 to-teal-600',
      bg: 'bg-gradient-to-br from-teal-100 to-teal-200'
    },
    {
      id: 'anime-7',
      name: 'Pixel',
      description: 'Game Designer',
      color: 'from-indigo-400 to-indigo-600',
      bg: 'bg-gradient-to-br from-indigo-100 to-indigo-200'
    },
    {
      id: 'anime-8',
      name: 'Sage',
      description: 'Product Manager',
      color: 'from-red-400 to-red-600',
      bg: 'bg-gradient-to-br from-red-100 to-red-200'
    }
  ];

  const handleRandomSelect = () => {
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    setSelectedAvatar(randomAvatar.id);
  };

  const handleConfirm = () => {
    if (selectedAvatar) {
      onAvatarSelected(selectedAvatar);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <motion.button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-sky-600 mb-6 transition-colors"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Sign Up</span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Choose Your Avatar
          </h1>
          <p className="text-lg text-gray-600 mb-4">
            Pick an anime-style character that represents you
          </p>
          
          <Badge className="bg-sky-100 text-sky-700 border-sky-200">
            <Sparkles className="w-4 h-4 mr-2" />
            Express your creativity
          </Badge>
        </motion.div>

        <div className="mb-6 flex justify-center">
          <Button
            variant="outline"
            onClick={handleRandomSelect}
            className="border-sky-200 text-sky-700 hover:bg-sky-50"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Random Pick
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {avatars.map((avatar, index) => (
            <motion.div
              key={avatar.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                  selectedAvatar === avatar.id 
                    ? 'ring-2 ring-sky-500 shadow-lg bg-sky-50' 
                    : 'bg-white/70 backdrop-blur-sm border-sky-100 hover:border-sky-200 hover:shadow-md'
                }`}
                onClick={() => setSelectedAvatar(avatar.id)}
                onMouseEnter={() => setHoveredAvatar(avatar.id)}
                onMouseLeave={() => setHoveredAvatar(null)}
              >
                <CardContent className="p-4">
                  <div className="relative">
                    {/* Avatar Placeholder */}
                    <div className={`w-full aspect-square rounded-xl ${avatar.bg} flex items-center justify-center mb-3 relative overflow-hidden`}>
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${avatar.color} flex items-center justify-center shadow-lg`}>
                        <span className="text-white text-2xl font-bold">
                          {avatar.name[0]}
                        </span>
                      </div>
                      
                      {/* Selection Indicator */}
                      {selectedAvatar === avatar.id && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-2 right-2 w-6 h-6 bg-sky-500 rounded-full flex items-center justify-center"
                        >
                          <Check className="w-4 h-4 text-white" />
                        </motion.div>
                      )}
                      
                      {/* Hover Effect */}
                      {hoveredAvatar === avatar.id && selectedAvatar !== avatar.id && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="absolute inset-0 bg-sky-500/10 rounded-xl"
                        />
                      )}
                    </div>
                    
                    <div className="text-center">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {avatar.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {avatar.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-sm text-gray-600 mb-6">
            Don't worry, you can change your avatar later in your profile settings
          </p>
          
          <Button
            size="lg"
            onClick={handleConfirm}
            disabled={!selectedAvatar}
            className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-3"
          >
            {selectedAvatar ? 'Continue to Dashboard' : 'Select an Avatar'}
            {selectedAvatar && <Check className="ml-2 w-5 h-5" />}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}