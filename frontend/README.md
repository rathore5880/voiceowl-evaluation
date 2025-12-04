Frontend – Next.js + React Query

This is a small Next.js app used to call the transcription API.

What it does
- Lets you enter an audio URL and send it to the backend.
- Shows a simple success message with the created id.
- Lists stored transcriptions using the GET endpoint.

Running locally
1. Go to the frontend folder:
   cd frontend

2. Optionally set the backend URL in .env.local:
   NEXT_PUBLIC_API_BASE_URL=http://localhost:4000

3. Install dependencies:
   npm install

4. Start the dev server:
   npm run dev

The app will be available on http://localhost:3000.
