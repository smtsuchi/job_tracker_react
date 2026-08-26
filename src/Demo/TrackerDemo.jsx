import React from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import { reorderColumnMap } from "../reorder";
import JobListColumnDemo from './JobListColumnDemo';

const TrackerDemo = ({ columnMap, setColumnMap }) => {
    

    return (
        <DragDropContext
            onDragEnd={({ destination, source }) => {
                if (!destination) { return; }
                console.log('drag end')
                const { reorderedMap } = reorderColumnMap(columnMap, source, destination)
                if (reorderedMap !== columnMap) {
                    setColumnMap(reorderedMap)
                }

            }}>
            <div className="drag-container no-select h-[50vh]">
                {Object.entries(columnMap).map(([column, jobList]) => (
                    <JobListColumnDemo
                        internalScroll
                        key={column}
                        listId={column}
                        listType="CARD"
                        jobList={jobList}
                        className='drag-column'
                    >
                    </JobListColumnDemo>
                ))}
            </div>
        </DragDropContext>)

};
export default TrackerDemo