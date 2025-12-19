import { useGame } from './GameContext';
import { PlayerStats } from './PlayerStats';
import { ZoneNav } from './ZoneNav';
import { Overview } from './zones/Overview';
import { Workspace } from './zones/Workspace';
import { GameLounge } from './zones/GameLounge';
import { MeetingRoom } from './zones/MeetingRoom';
import { Cafeteria } from './zones/Cafeteria';
import { Profile } from './zones/Profile';
import { BurnoutOverlay } from './BurnoutOverlay';
import { LearningSummary } from './LearningSummary';

export function GameInterface() {
  const { currentZone, player } = useGame();

  const isBurnedOut = player.mood <= 0;

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <PlayerStats />
        <ZoneNav />
        
        <div className="relative">
          {isBurnedOut && <BurnoutOverlay />}
          
          {currentZone === 'overview' && <Overview />}
          {currentZone === 'workspace' && <Workspace />}
          {currentZone === 'lounge' && <GameLounge />}
          {currentZone === 'meeting' && <MeetingRoom />}
          {currentZone === 'cafeteria' && <Cafeteria />}
          {currentZone === 'profile' && <Profile />}
        </div>
      </div>

      <LearningSummary />
    </div>
  );
}