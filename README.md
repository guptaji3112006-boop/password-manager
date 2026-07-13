#  VAULIX - Your Secure Password Manager

## Overview

VAULIX is a modern, secure, and user-friendly password manager designed to help you store, manage, and retrieve your online credentials with ease. Built with a focus on simplicity and security, VAULIX ensures your sensitive information is kept safe and accessible only to you.

## Features

*   **Secure Storage**: Safely store website URLs, usernames, and passwords.
*   **Instant Copy**: Quickly copy usernames, passwords, or website URLs to your clipboard with a single click.
*   **New Tab Opening**: Click on any stored website URL to open it directly in a new browser tab.
*   **Password Visibility Toggle**: Easily show or hide passwords for convenient viewing.
*   **Edit & Delete**: Update existing entries or remove them from your vault.
*   **Security Tips**: Get helpful reminders on best practices for online security.
*   **User-Friendly Interface**: Clean and intuitive design for a smooth experience.


## Technologies Used

*   **Frontend**:
    *   [React](https://react.dev/): A JavaScript library for building user interfaces.
    *   [Vite](https://vitejs.dev/): A fast build tool for modern web projects.
    *   [Tailwind CSS](https://tailwindcss.com/): A utility-first CSS framework for rapid UI development.
*   **State Management**: React's built-in `useState` and `useEffect` hooks.
*   **Local Storage**: For persistent storage of passwords in the browser.
*   **Icons**: Lordicon for animated icons.
*   **Notifications**: React Toastify for user feedback.
*   **Unique IDs**: uuid for generating unique identifiers for each password entry.

## Getting Started

Follow these steps to get VAULIX up and running on your local machine.

### Prerequisites

Make sure you have Node.js and npm (or yarn) installed.

*   Node.js (LTS version recommended)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/password-manager.git
    cd password-manager
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    # or
    yarn dev
    ```

    This will start the application, usually accessible at `http://localhost:5173`.

## Usage

1.  **Add a new password**: Enter the website URL, username, and password in the respective input fields and click the "Save Password" button.
2.  **View passwords**: Your saved passwords will appear in a table below the input form.
3.  **Copy credentials**: Click the copy icon next to any field (website, username, or password) to copy its content to the clipboard.
4.  **Open URL**: Click on the website URL in the table to open it in a new tab.
5.  **Edit/Delete**: Use the edit and delete icons in the "Action" column to modify or remove entries.
6.  **Security Tips**: Click the warning icon next to the "Save Password" button for quick security advice.

## Contributing

Contributions are welcome! If you have suggestions for improvements or new features, please open an issue or submit a pull request.



## Contact

Developed by Ratnesh Gupta.
*   LinkedIn https://www.linkedin.com/in/ratnesh-gupta-4a6bb137a/
