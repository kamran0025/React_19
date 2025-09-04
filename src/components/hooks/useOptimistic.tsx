'use client';
import { useOptimistic, useState } from 'react';
import { useFormStatus } from 'react-dom';

// ✅ Submit Button Component
function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`px-4 py-2 rounded ${
        pending ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white'
      }`}
    >
      {pending ? 'Posting...' : 'Post Comment'}
    </button>
  );
}

// ✅ Server action (can be async server function)
async function submitComment(formData: FormData) {
  'use server';
  const newComment = formData.get('comment')?.toString();
  // simulate delay
  await new Promise((res) => setTimeout(res, 1500));
  return newComment;
}

// ✅ Main Comment Form Component
export default function UseOptimistic() {
  const [comments, setComments] = useState<string[]>([]);
  
  // useOptimistic: value = comments, function = optimistic update logic
  const [optimisticComments, addOptimisticComment] = useOptimistic(
    comments,
    (state, newComment: string) => [...state, newComment]
  );

  const handleSubmit = async (formData: FormData) => {
    const comment = formData.get('comment')?.toString();
    if (!comment) return;

    // Optimistically add comment
    addOptimisticComment(comment);

    // Real server call
    const savedComment = await submitComment(formData);
    setComments((prev) => [...prev, savedComment]);
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <form action={handleSubmit} className="mb-4">
        <textarea
          name="comment"
          rows={3}
          placeholder="Write your comment..."
          className="w-full p-2 border border-gray-300 rounded mb-2"
        />
        <SubmitButton />
      </form>

      <div>
        <h3 className="font-bold mb-2">Comments:</h3>
        <ul className="space-y-2">
          {optimisticComments.map((cmt, idx) => (
            <li
              key={idx}
              className="border border-gray-200 bg-white p-2 rounded shadow-sm"
            >
              {cmt}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
