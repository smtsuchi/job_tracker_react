export const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex,1);
    result.splice(endIndex,0,removed);

    return result
};

export const reorderColumnMap = (columnMap, source, destination) => {
    const current = [...columnMap[source.droppableId]];
    const next = [...columnMap[destination.droppableId]];
    const target = current[source.index];

    // if nothing changes
    if (source.droppableId === destination.droppableId && source.index === destination.index) {return {reorderedMap: columnMap, columnsChanged:[]};}

    // moveing to same list
    if (source.droppableId === destination.droppableId) {
        const reordered = reorder(current, source.index, destination.index);
        return {reorderedMap: {
            ...columnMap,
            [source.droppableId]: reordered
        },
        columnsChanged: [source.droppableId]
    };
    };

    current.splice(source.index, 1);
    next.splice(destination.index, 0, target);

    return {reorderedMap: {
        ...columnMap,
        [source.droppableId]: current,
        [destination.droppableId]: next
    },
    columnsChanged: [source.droppableId, destination.droppableId]
}; 
};