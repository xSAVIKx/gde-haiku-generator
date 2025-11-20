# ![icon <](./public/favicon.svg) GDE Haiku Generator

This is a web application that generates haikus based on selected themes related to Google technologies and communities. Built with Next.js and powered by Google's Gemini AI model via Genkit, it offers a simple and creative experience.

## Features

- **AI-Powered Haiku Generation**: Select from themes like Google, GDE, GDG, or DevFest to inspire a unique 5-7-5 haiku.
- **Persistent History**: Your most recent haikus are automatically saved in your browser, so you can revisit them later.
- **Easy Interaction**: Copy haikus to your clipboard, share them with others, or remove them from your history with a single click.
- **Responsive Design**: A clean and modern interface that works beautifully on both desktop and mobile devices.

## Tech Stack

- **Framework**: Next.js (with React Server Components & Actions)
- **Generative AI**: Google Gemini via Genkit
- **UI**: ShadCN UI & Tailwind CSS
- **State Management**: React `useActionState` and `useState` hooks
- **Persistence**: Browser `localStorage` for client-side history

To get started, take a look at the main application component in `src/app/page.tsx`.
