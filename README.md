# 🥋 DojoSystem - Management System for Dojos and Gyms

Complete web system developed with React and Vite for comprehensive administration of dojos, gyms, and sports centers. Includes client management, memberships, disciplines, payments, attendance tracking, and reports with role-based access control.

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.1.2-646CFF?style=flat&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1.13-38B2AC?style=flat&logo=tailwind-css&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.1.0-000000?style=flat&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=flat&logo=sqlite&logoColor=white)

---

## 📋 Table of Contents

- [Features](#-features)
- [Technologies](#-technologies)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Database](#-database)
- [Roles and Permissions](#-roles-and-permissions)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🎯 Client Management

- ✅ Complete client registration with personal information
- ✅ Membership and discipline assignment
- ✅ RFID card system (unique UID per client)
- ✅ Client statuses: Active, Suspended, Expired
- ✅ Complete payment and attendance history
- ✅ Automatic suspension for non-payment

### 💰 Payment System

- ✅ Payment registration with start and end dates
- ✅ Complete transaction history
- ✅ Alerts for upcoming payment expirations
- ✅ Automatic detection of overdue payments
- ✅ Quick payment registration from dashboard

### 📊 Reports and Statistics

- ✅ Monthly income reports
- ✅ Attendance statistics
- ✅ Active vs suspended clients
- ✅ Analysis by discipline
- ✅ Data export

### 🥋 Discipline Management

- ✅ Create and edit disciplines
- ✅ Schedule and capacity assignment
- ✅ Difficulty levels
- ✅ Assigned instructor

### 💳 Membership Management

- ✅ Monthly and annual memberships
- ✅ Customizable pricing
- ✅ Link to specific disciplines
- ✅ Configurable duration

### 👥 Access Control

- ✅ Role system: Master, Admin, Employee
- ✅ Protected routes by role
- ✅ Employee management (Master only)
- ✅ Secure authentication

### 🎨 Modern Interface

- ✅ Responsive design with Tailwind CSS
- ✅ Icons with Lucide React
- ✅ Intuitive navigation
- ✅ Optimized user experience

---

## 🛠 Technologies

### Frontend

- **React 19.1.1** - UI Library
- **Vite 7.1.2** - Build tool and dev server
- **React Router DOM 7.9.4** - Routing
- **Tailwind CSS 4.1.13** - CSS Framework
- **Lucide React 0.544.0** - Icons

### Backend

- **Express 5.1.0** - Server framework
- **Better-SQLite3 12.4.1** - SQLite database
- **CORS 2.8.5** - CORS handling

### Development Tools

- **ESLint 9.33.0** - Linter
- **Concurrently 9.2.1** - Parallel script execution

---

## 📦 Prerequisites

Before starting, make sure you have installed:

- **Node.js** (version 18 or higher)
- **npm** (version 9 or higher)

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/react-dojosystem.git
cd react-dojosystem
```

### 2. Install dependencies

```bash
npm install
```

### 3. Initialize the database

The database is automatically initialized when running the server for the first time. The schema is located in `database/schema.sql`.

### 4. Run the project

#### Development mode (Frontend + Backend)

```bash
npm run dev
```

#### Backend only

```bash
npm run server
```

#### Frontend only

```bash
npm run client
```

### 5. Access the application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

---

## 🎮 Usage

### Default Credentials

When initializing the database, a Master user is created:

- **Username**: `admin`
- **Password**: `admin`

> ⚠️ **IMPORTANT**: Change these credentials in production.

### System Access

1. Navigate to http://localhost:5173
2. Go to the Login section (`/admin/login`)
3. Enter the credentials
4. You will be redirected to the corresponding panel based on your role

---

## 📁 Project Structure

```
react-dojosystem/
├── database/
│   ├── dojosystem.db          # SQLite database
│   └── schema.sql             # Database schema
├── server/
│   └── index.js               # Express server
├── src/
│   ├── assets/                # Static resources
│   ├── components/            # React components
│   │   ├── PaginaInicio.jsx
│   │   ├── PaginaLogin.jsx
│   │   ├── PanelAdmin.jsx
│   │   ├── PanelAdminMaster.jsx
│   │   ├── PanelEmpleado.jsx
│   │   ├── FormularioCliente.jsx
│   │   ├── GestionDisciplinas.jsx
│   │   ├── GestionMembresias.jsx
│   │   ├── GestionReportes.jsx
│   │   ├── DetalleCliente.jsx
│   │   ├── HistorialPagos.jsx
│   │   └── ...
│   ├── database/              # Database logic
│   │   ├── init.js           # Initialization
│   │   └── queries.js        # SQL queries
│   ├── services/              # API services
│   ├── App.jsx               # Main component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── public/                    # Public files
├── package.json
├── vite.config.js
└── README.md
```

---

## 🔌 API Endpoints

### Authentication

- `POST /api/login` - User login

### Clients

- `GET /api/clientes` - Get all clients
- `GET /api/clientes/:id` - Get client by ID
- `GET /api/clientes/uid/:uid` - Get client by card UID
- `POST /api/clientes` - Create new client
- `PUT /api/clientes/:id` - Update client
- `DELETE /api/clientes/:id` - Delete client
- `POST /api/clientes/:id/suspender` - Suspend client

### Memberships

- `GET /api/membresias` - Get all memberships
- `POST /api/membresias` - Create new membership
- `PUT /api/membresias/:id` - Update membership
- `DELETE /api/membresias/:id` - Delete membership

### Disciplines

- `GET /api/disciplinas` - Get all disciplines
- `POST /api/disciplinas` - Create new discipline
- `PUT /api/disciplinas/:id` - Update discipline
- `DELETE /api/disciplinas/:id` - Delete discipline

### Payments

- `POST /api/pagos` - Register new payment
- `GET /api/pagos/cliente/:id` - Get client payment history
- `GET /api/pagos/pendientes` - Get clients with pending payments
- `GET /api/pagos/ultimo/:id_cliente` - Get client's last payment

### Attendance

- `POST /api/asistencias` - Register attendance
- `GET /api/asistencias` - Get recent attendance records

### Employees

- `GET /api/empleados` - Get all employees
- `POST /api/empleados` - Create new employee
- `PUT /api/empleados/:id` - Update employee
- `DELETE /api/empleados/:id` - Delete employee

### Reports

- `GET /api/reportes/mensual/:mes/:anio` - Get monthly report

### Alerts

- `GET /api/alertas/:id_cliente` - Check client alerts
- `POST /api/suspension-automatica` - Execute automatic suspension

---

## 🗄 Database

The system uses **SQLite** with the following tables:

### Main Tables

1. **Empleado** - System users (Admin, Master, Employee)
2. **Cliente** - Dojo clients
3. **Disciplina** - Offered disciplines/classes
4. **Membresia** - Available membership types
5. **Historial_pago** - Payment records
6. **Asistencia** - Attendance records
7. **Notificaciones** - Alert system

### Relationships

```
Empleado ──┬─→ Cliente (registered by)
           └─→ Disciplina (instructor)

Cliente ──┬─→ Membresia (membership type)
          ├─→ Historial_pago (payments made)
          └─→ Asistencia (attendance records)

Disciplina ──→ Membresia (associated membership)
```

---

## 👤 Roles and Permissions

### 🔴 Master (Main Administrator)

- Full system access
- Employee management
- Client management
- Discipline and membership management
- Report viewing
- Exclusive administration panel

### 🟡 Admin (Administrator)

- Client management
- Discipline and membership management
- Payment and attendance registration
- Report viewing
- Cannot manage employees

### 🟢 Employee

- Attendance registration
- Client information queries
- Payment registration
- Limited system access

---

## 📸 Screenshots

> 💡 Add screenshots of your application here

---

## 🤝 Contributing

Contributions are welcome. To contribute:

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is under the MIT License. See the `LICENSE` file for more details.

---

## 👨‍💻 Author

**Samuel De Jesus Ramirez Peña**

- GitHub: (https://github.com/samjack5)
- Email: samramirez0403@gmail.com

---

## 🙏 Acknowledgments

- Thanks to everyone who contributed to this project
- Inspired by real needs of dojo and gym management

---

**⭐ If this project was useful to you, consider giving it a star on GitHub ⭐**
