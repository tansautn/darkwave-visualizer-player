import React from 'react';
import {DragDropContext, Draggable, Droppable} from 'react-beautiful-dnd';
import {CloudIcon, GripVertical, Music} from 'lucide-react';
import {Input} from "@/components/ui/input";
import {tokenizeTitle} from '@/utils/titleTokens';

/* `useSvg` gates the animated disco mosaic for the "Zuko" token. Off → plain
   text: when Animated title is disabled, and whenever the playlist is dimmed
   (the animated SVG over the visualizer costs rendered frames). */
const renderTitle = (title, useSvg) => tokenizeTitle(title).map((token, i) => (
  token.isZuko && useSvg
    ? <img key={i} src="/assets/zuko_disco_centered.svg?t=1" alt="Zuko" style={{height: '1.8em', verticalAlign: 'middle', display: 'inline-block', margin: '-12px'}} />
    : token.isZuko ? 'Zuko' : token.text
));

const Sidebar = ({ playlist, currentTrack, onTrackSelect, onReorder, playlistName, onPlaylistNameChange, effects = true, active = true }) => {
  const useSvg = effects && active;

  const onDragEnd = (result) => {
    if (!result.destination) return;
    onReorder(result.source.index, result.destination.index);
  };

  return (
    <div className="h-full p-4">
      <Input
        type="text"
        value={playlistName}
        onChange={(e) => onPlaylistNameChange(e.target.value)}
        className="mb-4 mt-[30px] bg-transparent text-white"
        placeholder="Playlist Name"
      />
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="playlist">
          {(provided) => (
            <ul {...provided.droppableProps} ref={provided.innerRef} className="h-[calc(100%-3.5rem)] overflow-y-auto">
              {playlist.map((track, index) => (
                <Draggable key={track.id} draggableId={track.id} index={index}>
                  {(provided, snapshot) => (
                    <li
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={`flex items-center p-2 mb-2 rounded ${
                        currentTrack && currentTrack.id === track.id
                          ? 'bg-blue-600 bg-opacity-50'
                          : 'bg-gray-700 bg-opacity-50'
                      } ${snapshot.isDragging ? 'opacity-50' : ''}`}
                    >
                      <div {...provided.dragHandleProps} className="mr-2 cursor-move">
                        <GripVertical size={16} />
                      </div>
                      <div
                        className="flex-grow cursor-pointer select-text"
                        onClick={() => onTrackSelect(track)}
                      >
                        {track.type === 'local' ? <Music size={16} className="inline mr-2" /> :
                         track.type === 'soundcloud' ? <CloudIcon size={16} className="inline mr-2" /> : null}
                        {renderTitle(track.title, useSvg)}
                      </div>
                    </li>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};

export default Sidebar;
