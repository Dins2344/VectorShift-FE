// draggableNode.js

export const DraggableNode = ({ type, label, icon }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType }
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  const Icon = icon

  return (
    <div
      className="flex flex-col gap-2 min-h-16 min-w-20 justify-center items-center shadow-xl rounded-md cursor-grab"
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
      title={`Drag to add ${label} node`}
    >
      <Icon size={25} className="text-gray-700" />
      <p className="text-gray-700 font-semibold">{label}</p>
    </div>
  );
};
