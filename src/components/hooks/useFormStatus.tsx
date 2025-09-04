'use client';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending, data } = useFormStatus();

  return (
    <>
      <button type="submit" disabled={pending} className="border px-3 py-1 rounded bg-blue-500 text-white">
        {pending ? 'Submitting...' : 'Submit'}
      </button>
      <p className="mt-2 text-gray-600">
        {data ? `Requesting ${data.get("username")}...` : ''}
      </p>
    </>
  );
}

export default function UseFormStatus() {
  async function requestUsername(formData: FormData) {
    'use server';
    console.log('Requested username:', formData.get('username'));
    await new Promise((res) => setTimeout(res, 1500));
  }

  return (
    <form action={requestUsername} className="p-4 border max-w-sm mx-auto mt-10 space-y-4 bg-white rounded shadow">
      <h3 className="text-lg font-bold">Request a Username</h3>
      <input
        type="text"
        name="username"
        className="w-full px-3 py-2 border rounded"
        placeholder="Enter username"
      />
      <SubmitButton />
    </form>
  );
}

// import React from 'react'
// import { useFormStatus } from 'react-dom'

// const UseFormStatus = () => {
//   const {pending, data} = useFormStatus()
//   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault()
//     console.log('Requested username:', event.currentTarget.username.value)
//     console.log({pending, data})
//   }
//   return (
//     <form onSubmit={handleSubmit} className="p-4 border max-w-sm mx-auto mt-10 space-y-4 bg-white rounded shadow">
//       <h3 className="text-lg font-bold">Request a Username</h3>
//       <input
//         type="text"
//         name="username"
//         className="w-full px-3 py-2 border rounded"
//         placeholder="Enter username"
//       />
//       <button
//         type="submit"
//         disabled={pending}
//         className="border px-3 py-1 rounded bg-blue-500 text-white"
//       >
//         {pending ? 'Submitting...' : 'Submit'}
//       </button>
//       <p className="mt-2 text-gray-600">
//         {data ? `Requesting ${data.get("username")}...` : ''}
//       </p>
//     </form>
//   )
// }

// export default UseFormStatus
