import React from "react";
import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// Sortable image input component
function SortableImageItem({ item, handleImageChange, handleRemove }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: item.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex gap-2 mb-3 items-center border p-2 rounded bg-gray-50"
    >
      {/* Title input */}
      <div className="w-1/3">
        <input
          type="text"
          placeholder="Image title"
          className="border px-2 py-1 w-full rounded"
          value={item.title || ""}
          onChange={(e) => handleImageChange(item.id, "title", e.target.value)}
        />
      </div>

      {/* File upload */}
      <div className="w-1/3">
        <input
          type="file"
          accept="image/*"
          className="border px-2 py-1 w-full rounded"
          onChange={(e) => handleImageChange(item.id, "file", e.target.files[0])}
        />
      </div>

      {/* Preview */}
      <div className="w-24 h-16 overflow-hidden rounded border">
        {(item.file || item.previewUrl) && (
          <img
            src={item.file ? URL.createObjectURL(item.file) : item.previewUrl}
            alt="preview"
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Remove button */}
      <button
        type="button"
        onClick={() => handleRemove(item.id)}
        className="text-red-600 text-sm hover:underline"
      >
        Remove
      </button>
    </div>
  );
}

// Main image uploader
const ImageUploader = ({ imageInputs, setImageInputs }) => {
  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = imageInputs.findIndex((img) => img.id === active.id);
      const newIndex = imageInputs.findIndex((img) => img.id === over.id);
      setImageInputs(arrayMove(imageInputs, oldIndex, newIndex));
    }
  };

  const handleImageChange = (id, field, value) => {
    setImageInputs((prev) =>
      prev.map((img) => (img.id === id ? { ...img, [field]: value } : img))
    );
  };

  const handleAddImageField = () => {
    if (imageInputs.length >= 7) return;
    setImageInputs((prev) => [
      ...prev,
      { id: Date.now().toString(), title: "", file: null, previewUrl: "" },
    ]);
  };

  const handleRemove = (id) => {
    setImageInputs((prev) => prev.filter((img) => img.id !== id));
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Images (Max 7) – drag to reorder
      </label>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={imageInputs.map((img) => img.id)}
          strategy={verticalListSortingStrategy}
        >
          {imageInputs.map((item) => (
            <SortableImageItem
              key={item.id}
              item={item}
              handleImageChange={handleImageChange}
              handleRemove={handleRemove}
            />
          ))}
        </SortableContext>
      </DndContext>

      {imageInputs.length < 7 && (
        <button
          type="button"
          onClick={handleAddImageField}
          className="text-blue-600 hover:underline mt-2"
        >
          + Add More Images
        </button>
      )}
    </div>
  );
};

export default ImageUploader;

//88888888888888888888888


// import React from "react";
// import {
//   DndContext,
//   closestCenter,
//   useSensor,
//   useSensors,
//   PointerSensor,
// } from "@dnd-kit/core";
// import {
//   arrayMove,
//   SortableContext,
//   useSortable,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";

// // Sortable image input component
// function SortableImageItem({ item, handleImageChange, handleRemove }) {
//   const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
//     id: item.id,
//   });

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//   };

//   return (
//     <div
//       ref={setNodeRef}
//       style={style}
//       {...attributes}
//       {...listeners}
//       className="flex gap-2 mb-3 items-center border p-2 rounded bg-gray-50"
//     >
//       <div className="w-1/3">
//         <input
//           type="text"
//           placeholder="Image title"
//           className="border px-2 py-1 w-full rounded"
//           value={item.title}
//           onChange={(e) => handleImageChange(item.id, "title", e.target.value)}
//         />
//       </div>
//       <div className="w-1/3">
//         <input
//           type="file"
//           accept="image/*"
//           className="border px-2 py-1 w-full rounded"
//           onChange={(e) => handleImageChange(item.id, "file", e.target.files[0])}
//         />
//       </div>
//       <div className="w-24 h-16 overflow-hidden">
//         {item.file && (
//           <img
//             src={URL.createObjectURL(item.file)}
//             alt="preview"
//             className="w-full h-full object-cover rounded"
//           />
//         )}
//       </div>
//       <button
//         type="button"
//         onClick={() => handleRemove(item.id)}
//         className="text-red-600 text-sm hover:underline"
//       >
//         Remove
//       </button>
//     </div>
//   );
// }

// // Main image uploader
// const ImageUploader = ({ imageInputs, setImageInputs }) => {
//   const sensors = useSensors(useSensor(PointerSensor));

//   const handleDragEnd = (event) => {
//     const { active, over } = event;
//     if (active.id !== over.id) {
//       const oldIndex = imageInputs.findIndex((img) => img.id === active.id);
//       const newIndex = imageInputs.findIndex((img) => img.id === over.id);
//       setImageInputs(arrayMove(imageInputs, oldIndex, newIndex));
//     }
//   };

//   const handleImageChange = (id, field, value) => {
//     setImageInputs((prev) =>
//       prev.map((img) => (img.id === id ? { ...img, [field]: value } : img))
//     );
//   };

//   const handleAddImageField = () => {
//     if (imageInputs.length >= 7) return;
//     setImageInputs((prev) => [
//       ...prev,
//       { id: Date.now().toString(), title: "", file: null },
//     ]);
//   };

//   const handleRemove = (id) => {
//     setImageInputs((prev) => prev.filter((img) => img.id !== id));
//   };

//   return (
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-2">
//         Images (Max 7) – drag to reorder
//       </label>

//       <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
//         <SortableContext items={imageInputs.map((img) => img.id)} strategy={verticalListSortingStrategy}>
//           {imageInputs.map((item) => (
//             <SortableImageItem
//               key={item.id}
//               item={item}
//               handleImageChange={handleImageChange}
//               handleRemove={handleRemove}
//             />
//           ))}
//         </SortableContext>
//       </DndContext>

//       {imageInputs.length < 7 && (
//         <button
//           type="button"
//           onClick={handleAddImageField}
//           className="text-blue-600 hover:underline mt-2"
//         >
//           + Add More Images
//         </button>
//       )}
//     </div>
//   );
// };

// export default ImageUploader;
