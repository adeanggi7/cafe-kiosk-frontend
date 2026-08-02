# Cafe Kiosk Frontend

A browser-based cafe ordering interface and an administrator menu management page completed for **산업수학Ⅰ** (*Industrial Mathematics I*).

> This is an educational course prototype and is not an official Korea University service.

## Project Overview

This project provides two browser-based interfaces:

- A customer-facing kiosk for browsing menu items, managing an order, selecting a simulated payment method, and viewing a receipt
- An administrator page for creating, editing, and deleting menu items

The frontend communicates with a REST API using the Fetch API.

## Screenshots

### Customer Ordering Interface

Users can browse menu items by category, add items to the current order, adjust quantities, remove items, and view the total quantity and price.

![Customer ordering interface](images/kiosk-order.png)

### Order Receipt

After a simulated payment method is selected, the interface displays the completed order, payment method, item quantities, and total price.

![Order receipt](images/order-receipt.png)

### Administrator Menu Management

The administrator interface supports adding menu items with a name, price, category, and optional image URL. Existing menu items can also be edited or deleted.

![Administrator menu management](images/admin-add-menu.png)

## Features

### Customer Kiosk

- Loads menu data from the provided API
- Generates category buttons from the menu data
- Filters menu items by category
- Adds menu items to the current order
- Increases, decreases, and removes item quantities
- Calculates the total quantity and price
- Resets the current order
- Provides simulated card, cash, and KakaoPay payment options
- Submits order data and displays a receipt

### Administrator Page

- Provides a demonstration-only administrator login
- Displays menu items received from the API
- Creates, edits, and deletes menu items
- Checks for duplicate menu names on the client side
- Supports existing categories and custom category creation
- Accepts an optional image URL for each menu item

## Project Scope

This public repository contains only the frontend code from the course project.

The server, database, and REST API infrastructure were provided as course materials and are not included here. My work focused on implementing the customer-facing kiosk, client-side order state management, administrator interface, and API integration.

## Technologies

- HTML
- CSS
- JavaScript
- DOM API
- Fetch API
- Font Awesome

## API Endpoints Used

The frontend used the following API routes provided for the course:

```text
GET    /api/menus
POST   /api/menus
PUT    /api/menus/:id
DELETE /api/menus/:id
POST   /api/orders
```

The backend implementation is not included in this public repository.

## Project Structure

```text
cafe-kiosk-frontend/
├── images/
│   ├── admin-add-menu.png
│   ├── kiosk-order.png
│   └── order-receipt.png
├── README.md
├── admin.css
├── admin.html
├── admin.js
├── api.js
├── index.css
├── index.html
└── index.js
```

## Running the Project

This repository contains the frontend only. The pages require a compatible server that provides the API endpoints listed above.

Without the original course API, the interface source and screenshots can be reviewed, but menu loading, menu management, and order submission will not operate normally.

## Demonstration Login

```text
Username: admin
Password: admin
```

This is a hard-coded demonstration login for accessing the administrator page. It is not a secure authentication system.

## What I Learned

- Rendering data dynamically with the DOM API
- Managing cart and order state in the browser
- Handling user interactions with JavaScript events
- Connecting a frontend interface to REST API endpoints
- Organizing customer and administrator interfaces for different tasks
- Distinguishing frontend responsibilities from server and database responsibilities

## Limitations

- The public repository does not include the server, database, or REST API.
- The project does not run as a complete standalone application.
- Administrator authentication is implemented only as a frontend demonstration.
- Payment selection is simulated and is not connected to a real payment service.
- Menu and logo images depend on external URLs.
- Client-side validation is intended for a controlled course environment, not untrusted production input.
- The project is an educational prototype and is not intended for production use.
