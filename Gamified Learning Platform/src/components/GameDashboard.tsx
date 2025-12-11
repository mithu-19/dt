import { useState } from 'react';
import { PlayerData, Quest } from '../App';
import { WorldMap } from './WorldMap';
import { QuestBoard } from './QuestBoard';
import { SkillTree } from './SkillTree';
import { Achievements } from './Achievements';
import { Leaderboard } from './Leaderboard';
import { PlayerStats } from './PlayerStats';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface GameDashboardProps {
  playerData: PlayerData;
  onQuestComplete: (quest: Quest, score: number, timeTaken: number) => void;
  onSkillUpgrade: (skillId: string) => void;
}

export function GameDashboard({ playerData, onQuestComplete, onSkillUpgrade }: GameDashboardProps) {
  const [selectedRealm, setSelectedRealm] = useState<string | null>(null);

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header with player stats */}
        <PlayerStats playerData={playerData} />

        {/* Main content */}
        <Tabs defaultValue="world" className="mt-6">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800/50 border border-slate-700">
            <TabsTrigger value="world" className="data-[state=active]:bg-purple-600">
              World Map
            </TabsTrigger>
            <TabsTrigger value="quests" className="data-[state=active]:bg-purple-600">
              Quests
            </TabsTrigger>
            <TabsTrigger value="skills" className="data-[state=active]:bg-purple-600">
              Skill Tree
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-purple-600">
              Achievements
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="data-[state=active]:bg-purple-600">
              Leaderboard
            </TabsTrigger>
          </TabsList>

          <TabsContent value="world" className="mt-6">
            <WorldMap 
              character={playerData.character!}
              onRealmSelect={setSelectedRealm}
              selectedRealm={selectedRealm}
            />
          </TabsContent>

          <TabsContent value="quests" className="mt-6">
            <QuestBoard 
              playerData={playerData}
              selectedRealm={selectedRealm}
              onQuestComplete={onQuestComplete}
            />
          </TabsContent>

          <TabsContent value="skills" className="mt-6">
            <SkillTree 
              playerData={playerData}
              onSkillUpgrade={onSkillUpgrade}
            />
          </TabsContent>

          <TabsContent value="achievements" className="mt-6">
            <Achievements playerData={playerData} />
          </TabsContent>

          <TabsContent value="leaderboard" className="mt-6">
            <Leaderboard currentPlayer={playerData} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}