# Integrating Clerk for Authentication

This guide provides instructions to replace the mock `useAuth` hook with a production-ready Clerk implementation.

## 1. Set up your Clerk Application

1.  Go to the [Clerk Dashboard](https://dashboard.clerk.com/) and create a new application.
2.  Select "React" as your framework.
3.  Note down your **Publishable Key** from the API Keys section. It will look like `pk_test_...`.

## 2. Install Clerk React SDK

Since this environment doesn't use a package manager, you'll need to add Clerk's script to your `index.html`. For a local setup, you would run `npm install @clerk/clerk-react`.

## 3. Configure Environment Variables

In your project's environment variable settings, add your Clerk Publishable Key:

```
VITE_CLERK_PUBLISHABLE_KEY=your_publishable_key_here
```

(Replace `VITE_` with the appropriate prefix for your build tool, e.g., `REACT_APP_` for Create React App).

## 4. Wrap Your Application with `<ClerkProvider>`

Update your main entry point (`index.tsx`) to wrap the `<App />` component with `<ClerkProvider>`. This makes Clerk's authentication state available throughout your app.

**File: `index.tsx`**

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ClerkProvider } from '@clerk/clerk-react';

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <App />
    </ClerkProvider>
  </React.StrictMode>
);
```

## 5. Update the Header Component

Replace the mock login/logout buttons with Clerk's pre-built components. They handle all the UI and logic for signing in, signing up, and managing user profiles.

**File: `components/Header.tsx`**

```tsx
import React from 'react';
import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import { BriefcaseIcon } from './IconComponents';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <BriefcaseIcon className="w-8 h-8 text-indigo-600" />
          <h1 className="text-2xl font-bold text-gray-800">
            Gemini Job Board
          </h1>
        </div>
        <div>
          <SignedOut>
            {/* You can add Clerk's <SignInButton /> and <SignUpButton /> here */}
            <a href="/sign-in" className="px-4 py-2 text-sm font-medium text-indigo-600">Sign In</a>
          </SignedOut>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>
    </header>
  );
};

export default Header;
```

## 6. Accessing User Data and Roles

Clerk allows you to store metadata for users, which is perfect for assigning roles like 'student' or 'recruiter'.

1.  **In the Clerk Dashboard:** Go to **Users**, select a user, and in the **Metadata** section, add public metadata:
    ```json
    {
      "role": "recruiter",
      "companyId": "comp-google"
    }
    ```
2.  **In your components:** Use the `useUser` hook from Clerk to access the logged-in user's information and their role from the metadata.

**Example: `App.tsx`**

```tsx
import React from 'react';
import Header from './components/Header';
import JobListings from './components/JobListings';
import RecruiterDashboard from './components/RecruiterDashboard';
import StudentDashboard from './components/StudentDashboard';
import { useUser } from '@clerk/clerk-react';

const App: React.FC = () => {
  const { isLoaded, isSignedIn, user } = useUser();

  // You can get the user's role from their public metadata
  const userRole = user?.publicMetadata?.role;

  if (!isLoaded) {
    // Handle loading state, maybe show a spinner
    return <div>Loading...</div>;
  }

  const renderContent = () => {
    if (!isSignedIn) {
      return <JobListings />;
    }
    if (userRole === 'recruiter') {
      return <RecruiterDashboard />;
    }
    if (userRole === 'student') {
      return <StudentDashboard />;
    }
    // Fallback for signed-in users without a role
    return <JobListings />;
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        {renderContent()}
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>&copy; 2024 Gemini Job Board. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
```

## 7. Cleanup

You can now safely delete the `hooks/useAuth.tsx` file as it has been fully replaced by Clerk's functionality.
