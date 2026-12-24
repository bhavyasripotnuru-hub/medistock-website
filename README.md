# MediStock | Medical Inventory Management System

**A Web-Based Platform for Smarter Medical Stock Management**

---

## 01. About MediStock

MediStock is a web application developed to make medical inventory operations more organized, accessible and efficient. It brings medicine stock information and inventory activities into a single platform, with dedicated workspaces for managers and staff.

The system focuses on simplifying inventory handling, improving stock visibility and reducing the effort involved in routine inventory operations.

Built with Python and Flask, the project also explores the use of AWS cloud infrastructure to support application deployment and cloud-based operations.

## 02. The Problem We're Addressing

Managing medical supplies requires continuous attention to stock availability, inventory records and day-to-day coordination.

When these activities rely heavily on manual processes, several difficulties can arise:

- Maintaining accurate medicine stock records.
- Identifying products that need replenishment.
- Keeping inventory information organized.
- Coordinating inventory activities between managers and staff.
- Accessing updated stock information efficiently.

### Our Approach

MediStock introduces a centralized digital inventory platform where managers and staff can access their respective workspaces and perform inventory-related activities through a common application.

The goal is to make inventory operations easier to manage, monitor and maintain.

## 03. Core Functionalities

### Manager Workspace
- Dedicated management dashboard.
- Medicine inventory administration.
- Stock availability monitoring.
- Staff-related management.
- Access to organized inventory information.

### Staff Workspace
- Dedicated staff dashboard.
- Access to medicine records.
- Inventory-related operations.
- Simplified daily workflow.

### Application Features
- Role-specific interfaces.
- Centralized inventory information.
- Web-based access.
- Structured inventory management.

*The feature list should reflect the functionality implemented in the current application.*

## 04. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Python, Flask |
| Cloud Platform | Amazon Web Services (AWS) |
| Version Control | Git |
| Code Repository | GitHub |

## 05. Codebase Organization

The project separates application logic, frontend templates and static resources to keep development organized.

```text
medistock-website/
│
├── app.py
│
├── templates/
│   └── HTML application pages
│
├── static/
│   ├── css/
│   ├── js/
│   └── images/
│
├── requirements.txt
├── .gitignore
└── README.md
```

## 06. How the Application Works

MediStock follows a layered web application approach.

### Application Flow

```mermaid
flowchart TD
    A[User] --> B[Web Interface]
    B --> C[Flask Application]
    C --> D{User Role}
    D --> E[Manager Workspace]
    D --> F[Staff Workspace]
    E --> G[Inventory Operations]
    F --> G
    G --> H[Application Data Layer]
    H --> I[AWS Cloud Environment]
```

### Architecture Components

**Presentation Layer**

Responsible for the visual interface and user interactions using HTML, CSS and JavaScript.

**Backend Layer**

Flask manages application routes, processes requests and connects the user interface with application logic.

**Data Management Layer**

Handles the application's inventory-related information and data operations.

**Cloud Infrastructure Layer**

AWS provides the cloud environment explored for hosting and supporting the application.

## 07. Flask Application

Flask serves as the backend foundation of MediStock.

It connects the user-facing pages with the application's processing logic.

Its responsibilities include:

- Defining application routes.
- Processing incoming requests.
- Rendering HTML templates.
- Managing application workflows.
- Supporting manager and staff interfaces.
- Handling communication between application components.

The lightweight nature of Flask makes it suitable for developing and extending the application.

## 08. AWS Cloud Environment

MediStock incorporates Amazon Web Services as part of its cloud computing implementation.

The cloud component focuses on moving beyond a locally executed application towards a cloud-hosted environment.

### Cloud Integration Goals

- Provide an environment for application hosting.
- Explore cloud infrastructure management.
- Support access to the application through cloud deployment.
- Understand application deployment and configuration in AWS.

### AWS Infrastructure

Amazon EC2 is relevant to the project's cloud-hosting approach. It provides virtual computing capacity for running web applications.

AWS service configurations and deployment details depend on the actual resources integrated into the project.

## 09. Getting Started

### Requirements

- Python 3.x
- Git
- Visual Studio Code or another code editor

### Download the Project

```bash
git clone https://github.com/bhavyasripotnuru-hub/medistock-website.git
```

### Open the Project Directory

```bash
cd medistock-website
```

### Install Required Packages

```bash
pip install -r requirements.txt
```

### Start the Application

```bash
python app.py
```

### Access the Application

Open your browser and visit:

`http://127.0.0.1:5000`

## 10. Development & Version Control

Git and GitHub are used to maintain the project source code and support collaborative development.

The repository provides a shared location for:

- Maintaining project files.
- Tracking code changes.
- Collaborating with team members.
- Managing development updates.



## 11. Project Information

| Detail | Description |
|---|---|
| Project | MediStock |
| Category | Medical Inventory Management |
| Application Type | Web Application |
| Backend Framework | Flask |
| Cloud Platform | AWS |
| Development Status | Under Development |

---

**MediStock**

*Organizing Medical Inventory. Simplifying Management.*
