import React from 'react';
import StoryMarker from './StoryMarker';

const TreeOverlay = ({
  stories,
  activeProgram,
  selectedStoryId,
  isTreeInView,
  onSelectStory,
}) => {
  return (
    <div
      className="tree-interactive-overlay"
      role="group"
      aria-label="أوراق حكايات الأثر التفاعلية"
    >
      {stories.map((story) => {
        const isDimmed =
          activeProgram !== 'ALL' && story.program !== activeProgram;
        const isSelected = selectedStoryId === story.id;

        return (
          <StoryMarker
            key={story.id}
            story={story}
            isSelected={isSelected}
            isDimmed={isDimmed}
            isTreeInView={isTreeInView}
            onSelect={onSelectStory}
          />
        );
      })}
    </div>
  );
};

export default TreeOverlay;
