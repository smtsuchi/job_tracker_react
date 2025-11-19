import React from 'react';
import { Droppable, Draggable } from 'react-beautiful-dnd';
import JobBoxDemo from './JobBoxDemo';

const JobListColumnDemo = ({jobList, listId, listType, internalScroll, isCombineEnabled}) => {
    const renderBoard = (dropProvided) => {
        return (
            <div style={{display:'flex', flexDirection:'column', flexGrow:1, height:'100%'}} ref={dropProvided.innerRef}>
                {jobList.map((job,i)=>(
                    <Draggable key={job.id} draggableId={job.id} index={i}>
                        {(dragProvided)=>(
                            <div 
                                {...dragProvided.dragHandleProps}
                                {...dragProvided.draggableProps}
                                ref={dragProvided.innerRef}
                            >
                                <JobBoxDemo job={job} />
                            </div>
                        )}
                    </Draggable>
                ))}
            </div>
        )
    };


  return (
    <Droppable
        droppableId={listId}
        type={listType}
        direction='vertical'
        isCombineEnabled={isCombineEnabled}
        >
            {(dropProvided)=>(
                <div {...dropProvided.droppableProps} className="drag-column">
                    <div>
                        <h1>{dropProvided.droppableProps['data-rbd-droppable-id'].toUpperCase()}</h1>
                        <h4>{jobList.length} Jobs</h4>
                    </div>
                    {internalScroll?(
                        <div style={{flexGrow:1, height:'100%'}}>
                            {renderBoard(dropProvided)}
                        </div>)
                        :
                        (<div>
                            {renderBoard(dropProvided)}
                        </div>
                    )}
                    {dropProvided.placeholder}
                </div>
            )}

    </Droppable>
  )
};
export default JobListColumnDemo;