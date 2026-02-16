import type { Word } from '../types/word';
import type { ActivityType, ActivityConfig } from '../types/activity';
import { PicturePick } from './activities/PicturePick';
import { SayAndShow } from './activities/SayAndShow';
import { SpellBuilder } from './activities/SpellBuilder';

interface ActivityRouterProps {
  type: ActivityType;
  word: Word;
  config: ActivityConfig;
  onComplete: (correct: boolean, responseTimeMs: number) => void;
}

/**
 * Routes to the appropriate activity component based on type.
 * This is the main component to use when running a session.
 */
export function ActivityRouter({
  type,
  word,
  config,
  onComplete,
}: ActivityRouterProps) {
  switch (type) {
    case 'picture-pick':
      return <PicturePick word={word} onComplete={onComplete} config={config} />;

    case 'say-and-show':
      return <SayAndShow word={word} onComplete={onComplete} config={config} />;

    case 'spell-builder':
      return <SpellBuilder word={word} onComplete={onComplete} config={config} />;

    case 'sound-stomp':
      // TODO: Implement SoundStomp activity
      return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-sky-200 to-garden-100">
          <div className="text-4xl font-nunito font-bold text-garden-700">
            Sound Stomp - Coming Soon! 🦶
          </div>
        </div>
      );

    case 'missing-letter':
      // TODO: Implement MissingLetter activity
      return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-sun-200 to-petal-100">
          <div className="text-4xl font-nunito font-bold text-garden-700">
            Missing Letter - Coming Soon! 🔤
          </div>
        </div>
      );

    case 'story-time':
      // TODO: Implement StoryTime activity
      return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-petal-200 to-sky-100">
          <div className="text-4xl font-nunito font-bold text-garden-700">
            Story Time - Coming Soon! 📖
          </div>
        </div>
      );

    default:
      return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
          <div className="text-4xl font-nunito font-bold text-red-600">
            Unknown activity type: {type}
          </div>
        </div>
      );
  }
}
